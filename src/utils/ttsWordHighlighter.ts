export interface WordSpan {
  range: Range
  text: string
  weight: number
}

function getWordWeight(word: string): number {
  let weight = Math.max(2, word.length)
  if (/[.!?…]$/.test(word)) weight += 5
  else if (/[,;:]$/.test(word)) weight += 2.5
  return weight
}

/**
 * Collects DOM Ranges for every word inside an element without mutating React's DOM.
 */
export function collectElementWords(element: HTMLElement): WordSpan[] {
  if (typeof document === 'undefined') return []

  const words: WordSpan[] = []
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode() as Text | null

  while (node) {
    const parentEl = node.parentElement
    if (parentEl && !parentEl.closest('button, [aria-hidden="true"]')) {
      const text = node.nodeValue || ''
      const regex = /\S+/g
      let match: RegExpExecArray | null
      while ((match = regex.exec(text)) !== null) {
        const range = document.createRange()
        range.setStart(node, match.index)
        range.setEnd(node, match.index + match[0].length)
        words.push({
          range,
          text: match[0],
          weight: getWordWeight(match[0]),
        })
      }
    }
    node = walker.nextNode() as Text | null
  }

  return words
}

/**
 * Returns the word slice for a specific sentence chunk inside an element.
 */
export function getChunkWordSpans(
  element: HTMLElement,
  partIndex: number,
  partCount: number
): WordSpan[] {
  const allWords = collectElementWords(element)
  if (allWords.length === 0 || partCount <= 1) return allWords

  const start = Math.floor((partIndex * allWords.length) / partCount)
  const end = Math.floor(((partIndex + 1) * allWords.length) / partCount)
  return allWords.slice(start, Math.max(start + 1, end))
}

/**
 * Picks the active word for a normalized playback ratio [0, 1] using
 * character-length + punctuation weights for natural cadence alignment.
 */
export function pickWordAtRatio(words: WordSpan[], ratio: number): WordSpan | null {
  if (words.length === 0) return null
  const clamped = Math.min(Math.max(ratio, 0), 0.9999)
  const totalWeight = words.reduce((sum, w) => sum + w.weight, 0)
  if (totalWeight <= 0) return words[0]

  const target = clamped * totalWeight
  let acc = 0
  for (const w of words) {
    acc += w.weight
    if (acc >= target) return w
  }
  return words[words.length - 1]
}

export function highlightWordRange(range: Range | null) {
  if (typeof CSS === 'undefined' || !('highlights' in CSS) || typeof Highlight === 'undefined') {
    return
  }
  if (!range) {
    CSS.highlights.delete('tts-word')
    return
  }
  CSS.highlights.set('tts-word', new Highlight(range))
}

export function clearWordHighlight() {
  if (typeof CSS === 'undefined' || !('highlights' in CSS)) return
  CSS.highlights.delete('tts-word')
}
