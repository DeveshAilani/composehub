import { KokoroTTS } from 'kokoro-js'

const MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX'

let ttsInstance: KokoroTTS | null = null
let initPromise: Promise<KokoroTTS> | null = null

interface WorkerRequest {
  type: 'init' | 'synthesize'
  id?: number
  text?: string
  voice?: string
  speed?: number
}

async function ensureModel(): Promise<KokoroTTS> {
  if (ttsInstance) return ttsInstance
  if (initPromise) return initPromise

  initPromise = KokoroTTS.from_pretrained(MODEL_ID, {
    dtype: 'q8',
    device: 'wasm',
    progress_callback: (info: { status?: string; progress?: number; file?: string }) => {
      self.postMessage({
        type: 'progress',
        status: info.status ?? 'loading',
        progress: typeof info.progress === 'number' ? Math.round(info.progress) : undefined,
        file: info.file,
      })
    },
  })
    .then(async (instance) => {
      ttsInstance = instance
      // Warm up ONNX WASM kernels once so the first real sentence synthesizes fast
      try {
        await instance.generate('Hi.', {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          voice: 'af_heart' as any,
          speed: 1,
        })
      } catch {
        // Ignore warmup errors
      }
      self.postMessage({ type: 'ready' })
      return instance
    })
    .catch((err) => {
      initPromise = null
      throw err
    })

  return initPromise
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const msg = event.data
  try {
    if (msg.type === 'init') {
      await ensureModel()
      return
    }

    if (msg.type === 'synthesize' && typeof msg.id === 'number') {
      const tts = await ensureModel()
      const text = (msg.text || '').trim()
      if (!text) {
        self.postMessage({ type: 'error', id: msg.id, message: 'Empty text' })
        return
      }

      const audio = await tts.generate(text, {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        voice: (msg.voice || 'af_heart') as any,
        speed: msg.speed ?? 1,
      })

      const blob = audio.toBlob()
      self.postMessage({ type: 'audio', id: msg.id, blob })
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    self.postMessage({ type: 'error', id: msg.id, message })
  }
}
