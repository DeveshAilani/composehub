export interface NarrationChunk {
  id: string
  text: string
  rawText: string
  element: HTMLElement
  isHeading: boolean
  pauseAfterMs: number
  partIndex: number
  partCount: number
}

const ABBREVIATIONS: Array<[RegExp, string]> = [
  [/\be\.g\.,?/gi, 'for example,'],
  [/\bi\.e\.,?/gi, 'that is,'],
  [/\betc\./gi, 'and so on.'],
  [/\bvs\.?/gi, 'versus'],
  [/\bQ&A\b/g, 'Q and A'],
  [/\bQ&As\b/g, 'Q and As'],
  [/\bUI\b/g, 'U I'],
  [/\bUX\b/g, 'U X'],
  [/\bAPI\b/g, 'A P I'],
  [/\bAPIs\b/g, 'A P Is'],
  [/\bSDK\b/g, 'S D K'],
  [/\bMVVM\b/g, 'M V V M'],
  [/\bMVI\b/g, 'M V I'],
  [/\bUDF\b/g, 'U D F'],
  [/\bDI\b/g, 'D I'],
  [/\bIR\b/g, 'I R'],
  [/\bANR\b/g, 'A N R'],
  [/\bAPK\b/g, 'A P K'],
  [/\bXML\b/g, 'X M L'],
  [/\bJSON\b/g, 'J-SON'],
  [/\bSQL\b/g, 'S Q L'],
  [/\bCLI\b/g, 'C L I'],
  [/\bIDE\b/g, 'I D E'],
  [/\bTTS\b/g, 'T T S'],
  [/\bFPS\b/g, 'frames per second'],
  [/\bCPU\b/g, 'C P U'],
  [/\bGPU\b/g, 'G P U'],
  [/\bRAM\b/g, 'ram'],
  [/\bOOM\b/g, 'out of memory'],
  [/\bJVM\b/g, 'J V M'],
  [/\bKMP\b/g, 'K M P'],
  [/\bKSP\b/g, 'K S P'],
  [/\bKAPT\b/g, 'K A P T'],
  [/\bDSL\b/g, 'D S L'],
  [/\bDSLs\b/g, 'D S Ls'],
  [/\bOOP\b/g, 'O O P'],
  [/\bSAM\b/g, 'sam'],
  [/\bGC\b/g, 'garbage collection'],
  [/\bPECS\b/g, 'pecks'],
  [/\bCPS\b/g, 'C P S'],
  [/\bDTO\b/g, 'D T O'],
  [/\bDTOs\b/g, 'D T Os'],
  [/\bAOSP\b/g, 'A O S P'],
  [/\bIO\b/g, 'I O'],
  [/\bOS\b/g, 'O S'],
  [/\bCAS\b/g, 'compare and swap'],
  [/\bFIFO\b/g, 'first in first out'],
  [/\bLIFO\b/g, 'last in first out'],
  [/\bLRU\b/g, 'L R U'],
  [/\bSPI\b/g, 'S P I'],
  [/\bART\b/g, 'Android Runtime'],
  [/\bAOT\b/g, 'ahead of time'],
  [/\bJIT\b/g, 'just in time'],
  [/\bDEX\b/g, 'dex'],
  [/\bCOW\b/g, 'copy on write'],
  [/\bHPROF\b/g, 'H prof'],
  [/\bFIR\b/g, 'F I R'],
  [/\bSTW\b/g, 'stop the world'],
  [/\bNPE\b/g, 'null pointer exception'],
  [/\bTLAB\b/g, 'T lab'],
  [/\bJMM\b/g, 'Java Memory Model'],
  [/\bDB\b/g, 'database'],
  [/\bSQLite\b/g, 'S Q Lite'],
  [/\bWAL\b/g, 'write ahead log'],
  [/\bSSOT\b/g, 'single source of truth'],
  [/\bPKCE\b/g, 'pixie'],
  [/\bJWT\b/g, 'J W T'],
  [/\bTLS\b/g, 'T L S'],
  [/\bSSL\b/g, 'S S L'],
  [/\bOWASP\b/g, 'O wasp'],
  [/\bNDK\b/g, 'N D K'],
  [/\bJNI\b/g, 'J N I'],
  [/\bABI\b/g, 'A B I'],
  [/\bAAB\b/g, 'A A B'],
  [/\bMAT\b/g, 'M A T'],
  [/\bAIDL\b/g, 'A I D L'],
  [/\bIPC\b/g, 'I P C'],
  [/\bAMS\b/g, 'Activity Manager Service'],
  [/\bWMS\b/g, 'Window Manager Service'],
  [/\bPMS\b/g, 'Package Manager Service'],
  [/\bMVP\b/g, 'M V P'],
  [/\bMVC\b/g, 'M V C'],
  [/\bSOLID\b/g, 'solid'],
  [/\bDRY\b/g, 'D R Y'],
  [/\bKISS\b/g, 'kiss'],
  [/\bYAGNI\b/g, 'yagni'],
  [/\bSDUI\b/g, 'server driven U I'],
  [/\bBFF\b/g, 'backend for frontend'],
  [/\bSSE\b/g, 'server sent events'],
  [/\bLLM\b/g, 'L L M'],
  [/\bLLMs\b/g, 'L L Ms'],
  [/\bRAG\b/g, 'rag'],
  [/\bDSA\b/g, 'D S A'],
  [/\bBFS\b/g, 'breadth first search'],
  [/\bDFS\b/g, 'depth first search'],
  [/\bDP\b/g, 'dynamic programming'],
  [/\bLCA\b/g, 'lowest common ancestor'],
]

/**
 * Splits camelCase / PascalCase identifiers (e.g. `rememberSaveable`, `LazyColumn`)
 * into separate spoken words so neural TTS pronounces them clearly.
 */
function splitCamelCase(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
}

/**
 * Normalizes educational prose, headings, and inline code tokens into natural
 * spoken English without altering the underlying meaning.
 */
export function normalizeTextForSpeech(raw: string, isHeading = false): string {
  let text = raw.replace(/\s+/g, ' ').trim()
  if (!text) return ''

  // Remove decorative leading numbering or emoji-only prefixes if followed by text
  text = text.replace(/^[•·▪▸▹\-–—]\s+/, '')

  // Expand interview Q&A prefixes for teacher-like narration
  text = text
    .replace(/^Q:\s*/i, 'Question: ')
    .replace(/^A:\s*/i, 'Answer: ')

  // Replace arrows, dot-chains, and technical connectors with natural phrasing
  text = text
    .replace(/\s*(?:→|=>|->)\s*/g, ', leading to ')
    .replace(/\s*←\s*/g, ' from ')
    .replace(/\b([A-Za-z]+)\.([a-z][A-Za-z0-9]*)\b/g, '$1 dot $2')
    .replace(/\s*\/\s*/g, ' or ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<([A-Za-z0-9_,\s]+)>/g, ' of $1')
    .replace(/\(\s*\)/g, '')
    .replace(/[@#]/g, '')

  // Expand abbreviations before camelCase splitting
  for (const [pattern, replacement] of ABBREVIATIONS) {
    text = text.replace(pattern, replacement)
  }

  // Split camelCase identifiers (only tokens with mixed case, >= 4 chars)
  text = text.replace(/\b[A-Za-z][a-z0-9]+[A-Z][A-Za-z0-9]*\b/g, (token) => splitCamelCase(token))

  // Collapse repeated punctuation / whitespace
  text = text
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/,\s*,+/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim()

  if (!text) return ''

  // Ensure terminal punctuation for natural falling intonation
  if (!/[.!?…:]$/.test(text)) {
    text += isHeading ? '.' : '.'
  }

  return text
}

/**
 * Splits a long paragraph into sentence-sized chunks (~240 chars max) so audio
 * generation starts quickly and progress/pause/resume feel responsive.
 */
function splitIntoSentences(text: string, maxLen = 240): string[] {
  if (text.length <= maxLen) return [text]

  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean)
  const chunks: string[] = []
  let current = ''

  for (const sentence of sentences) {
    if (!current) {
      current = sentence
    } else if (current.length + 1 + sentence.length <= maxLen) {
      current += ' ' + sentence
    } else {
      chunks.push(current)
      current = sentence
    }
  }
  if (current) chunks.push(current)

  return chunks
}

/**
 * Extracts ordered, speakable narration chunks from an article container.
 */
export function extractNarrationChunks(container: HTMLElement): NarrationChunk[] {
  const candidates = Array.from(
    container.querySelectorAll('h1, h2, h3, h4, p, li, blockquote')
  ) as HTMLElement[]

  const candidateSet = new Set(candidates)
  const chunks: NarrationChunk[] = []
  let chunkCounter = 0

  for (const el of candidates) {
    // Skip code blocks, hidden elements, and non-content widgets
    if (el.closest('pre, [aria-hidden="true"], nav, button')) continue

    // Avoid duplicate narration when a <p> sits inside a <li> or <blockquote>
    let parent = el.parentElement
    let hasMatchedAncestor = false
    while (parent && parent !== container) {
      if (candidateSet.has(parent)) {
        hasMatchedAncestor = true
        break
      }
      parent = parent.parentElement
    }
    if (hasMatchedAncestor) continue

    const rawText = (el.textContent || '').trim()
    if (!rawText) continue

    const isHeading = /^H[1-4]$/.test(el.tagName)
    const normalized = normalizeTextForSpeech(rawText, isHeading)
    if (!normalized) continue

    // Keep chunk 0 short (120 chars) for instant playback start, and subsequent chunks
    // ~420 chars (~25-30s of speech) so background synthesis stays far ahead of playback
    const maxLen = chunkCounter === 0 ? 120 : 420
    const parts = splitIntoSentences(normalized, maxLen)
    parts.forEach((part, idx) => {
      const isLastPart = idx === parts.length - 1
      chunks.push({
        id: `chunk-${chunkCounter++}`,
        text: part,
        rawText,
        element: el,
        isHeading,
        pauseAfterMs: isHeading ? 420 : isLastPart ? 300 : 110,
        partIndex: idx,
        partCount: parts.length,
      })
    })
  }

  return chunks
}
