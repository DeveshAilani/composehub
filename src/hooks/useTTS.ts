import { useState, useCallback, useRef, useEffect } from 'react';

interface TTSState {
  playing: boolean;
  paused: boolean;
  progress: number;
  currentParagraph: number;
  speed: number;
  supported: boolean;
}

export function useTTS() {
  const [state, setState] = useState<TTSState>({
    playing: false,
    paused: false,
    progress: 0,
    currentParagraph: 0,
    speed: 1,
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  });
  
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const paragraphsRef = useRef<HTMLElement[]>([]);
  const currentIndexRef = useRef(0);
  const isPausedRef = useRef(false);
  
  const speakParagraph = useCallback((element: HTMLElement, index: number, onEnd: () => void) => {
    if (!state.supported) return;
    
    const text = element.textContent || '';
    if (!text.trim()) {
      onEnd();
      return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = state.speed;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onstart = () => {
      setState(prev => ({ ...prev, currentParagraph: index, playing: true, paused: false }));
      element.classList.add('tts-active');
    };
    
    utterance.onend = () => {
      element.classList.remove('tts-active');
      onEnd();
    };
    
    utterance.onerror = (e) => {
      console.error('TTS error:', e);
      element.classList.remove('tts-active');
      onEnd();
    };
    
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [state.speed, state.supported]);
  
  const play = useCallback((elements: HTMLElement[], startIndex = 0) => {
    if (!state.supported) return;
    
    paragraphsRef.current = elements;
    currentIndexRef.current = startIndex;
    isPausedRef.current = false;
    
    const playNext = (index: number) => {
      if (index >= elements.length || isPausedRef.current) return;
      
      speakParagraph(elements[index], index, () => {
        const progress = ((index + 1) / elements.length) * 100;
        setState(prev => ({ ...prev, progress }));
        playNext(index + 1);
      });
    };
    
    window.speechSynthesis.cancel();
    playNext(startIndex);
  }, [state.supported, speakParagraph]);
  
  const pause = useCallback(() => {
    if (!state.supported) return;
    isPausedRef.current = true;
    window.speechSynthesis.pause();
    setState(prev => ({ ...prev, paused: true, playing: false }));
  }, [state.supported]);
  
  const resume = useCallback(() => {
    if (!state.supported) return;
    isPausedRef.current = false;
    window.speechSynthesis.resume();
    setState(prev => ({ ...prev, paused: false, playing: true }));
  }, [state.supported]);
  
  const stop = useCallback(() => {
    if (!state.supported) return;
    isPausedRef.current = true;
    window.speechSynthesis.cancel();
    paragraphsRef.current.forEach(el => el.classList.remove('tts-active'));
    setState(prev => ({ ...prev, playing: false, paused: false, progress: 0, currentParagraph: 0 }));
  }, [state.supported]);
  
  const skipForward = useCallback(() => {
    if (!state.supported) return;
    window.speechSynthesis.cancel();
    const nextIndex = Math.min(currentIndexRef.current + 1, paragraphsRef.current.length - 1);
    play(paragraphsRef.current, nextIndex);
  }, [state.supported, play]);
  
  const skipBackward = useCallback(() => {
    if (!state.supported) return;
    window.speechSynthesis.cancel();
    const prevIndex = Math.max(currentIndexRef.current - 1, 0);
    play(paragraphsRef.current, prevIndex);
  }, [state.supported, play]);
  
  const setSpeed = useCallback((speed: number) => {
    setState(prev => ({ ...prev, speed }));
    if (utteranceRef.current) {
      utteranceRef.current.rate = speed;
    }
  }, []);
  
  useEffect(() => {
    return () => {
      if (state.supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [state.supported]);
  
  return {
    ...state,
    play,
    pause,
    resume,
    stop,
    skipForward,
    skipBackward,
    setSpeed,
  };
}