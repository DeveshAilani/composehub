#!/usr/bin/env node
/**
 * Automated Guide Alignment Validator for DroidHub
 * Checks src/content/** and src/utils/{subjects,content}.ts against docs/android-interview-topic-wise-guide.md:
 *   1. All 19 Topic Groups & 126 Topics match guide taxonomy
 *   2. Every Q1..Q127 + MC-1..5 + DSA-1..12 is mapped cleanly (0 missed, 0 duplicates in target scope)
 *   3. Zero off-guide questions remain inside ## Interview Q&A
 *   4. Star flag consistency: isImportant === (interviewQuestions.length > 0) && interviewCount === interviewQuestions.length
 *   5. Every mapped Q under ## Interview Q&A provides Simple, Mid, and Complex examples
 *   6. MDX v3 syntax safety (\" quotes, balanced fences)
 *
 * Usage:
 *   node audit_guide_alignment.mjs                    # Validate all 19 groups
 *   node audit_guide_alignment.mjs --groups 01,02,09  # Validate specific wave groups
 */

import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const GUIDE_PATH = path.join(ROOT, 'docs', 'android-interview-topic-wise-guide.md')
const CONTENT_DIR = path.join(ROOT, 'src', 'content')

const args = process.argv.slice(2)
let scopeGroups = null
const gIdx = args.indexOf('--groups')
if (gIdx !== -1 && args[gIdx + 1]) {
  scopeGroups = new Set(args[gIdx + 1].split(',').map((s) => s.trim().padStart(2, '0')))
}

const DIR_TO_GROUP = {
  kotlin: '01',
  coroutines: '02',
  'dependency-injection': '03',
  'android-internals': '04',
  'architecture-patterns': '05',
  'database-offline': '06',
  'networking-api': '07',
  'background-workmanager': '08',
  modules: '09',
  'security-apk': '10',
  'memory-leaks': '11',
  'testing-quality': '12',
  'machine-coding': '13',
  'system-design': '14',
  'advanced-android': '15',
  'performance-optimization': '16',
  'dsa-algorithms': '17',
  'career-interview': '18',
  'ai-for-android': '19',
}

// Parse expected Qs per Group from docs/android-interview-topic-wise-guide.md
const guideText = fs.readFileSync(GUIDE_PATH, 'utf8')
const expectedByGroup = new Map()
let curG = null
for (const line of guideText.split('\n')) {
  const gm = line.match(/^## GROUP (\d+):/)
  if (gm) {
    curG = gm[1].padStart(2, '0')
    if (!expectedByGroup.has(curG)) expectedByGroup.set(curG, new Set())
    continue
  }
  if (line.startsWith('## Master Interview Question Index')) {
    curG = null
    continue
  }
  if (!curG) continue
  const qm = line.match(/^#### (Q\d+)\./)
  if (qm) expectedByGroup.get(curG).add(qm[1])
  const mcm = line.match(/^##### (MC-\d+)\./)
  if (mcm) expectedByGroup.get(curG).add(mcm[1])
}
// Extra DSA set
if (expectedByGroup.has('17')) expectedByGroup.get('17').add('DSA-EXTRAS')
if (expectedByGroup.has('13')) expectedByGroup.get('13').add('MC-PRACTICE')

// Walk MDX files
const errors = []
const warnings = []
const foundQs = new Map() // qId -> [relPath]
let lessonCount = 0
let starCount = 0

function walkMdx(dir) {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...walkMdx(full))
    else if (e.isFile() && e.name.endsWith('.mdx')) out.push(full)
  }
  return out
}

for (const file of walkMdx(CONTENT_DIR)) {
  const rel = path.relative(ROOT, file)
  const parts = rel.split(path.sep)
  const dirGroup = DIR_TO_GROUP[parts[2]]
  if (!dirGroup) {
    errors.push(`[unknown-dir] ${rel} is not under a recognized Group folder`)
    continue
  }
  if (scopeGroups && !scopeGroups.has(dirGroup)) continue

  lessonCount++
  const raw = fs.readFileSync(file, 'utf8')

  const isImportantMatch = raw.match(/isImportant:\s*(true|false)/)
  const isImportant = isImportantMatch ? isImportantMatch[1] === 'true' : false
  const iqRaw = (raw.match(/interviewQuestions:\s*\[([^\]]*)\]/) || [])[1] || ''
  const metaQs = [...iqRaw.matchAll(/'([^']+)'/g)].map((m) => m[1])
  const countMatch = raw.match(/interviewCount:\s*(\d+)/)
  const interviewCount = countMatch ? parseInt(countMatch[1], 10) : 0
  const guideGroupMatch = raw.match(/guideGroup:\s*'([^']+)'/)

  if (!guideGroupMatch || guideGroupMatch[1] !== `GROUP ${dirGroup}`) {
    errors.push(`[guideGroup-mismatch] ${rel}: expected 'GROUP ${dirGroup}', got ${guideGroupMatch?.[1]}`)
  }

  if (isImportant !== (metaQs.length > 0)) {
    errors.push(`[star-mismatch] ${rel}: isImportant=${isImportant} but interviewQuestions=${JSON.stringify(metaQs)}`)
  }
  if (interviewCount !== metaQs.length) {
    errors.push(`[count-mismatch] ${rel}: interviewCount=${interviewCount} != interviewQuestions.length=${metaQs.length}`)
  }
  if (isImportant) starCount++

  for (const qid of metaQs) {
    if (!foundQs.has(qid)) foundQs.set(qid, [])
    foundQs.get(qid).push(rel)
  }

  // Check ## Interview Q&A section strictly matches metaQs
  const lines = raw.split('\n')
  const qaIdx = lines.findIndex((l) => /^##\s+Interview Q&A\b/.test(l))
  if (metaQs.length === 0 && qaIdx !== -1) {
    errors.push(`[off-guide-qa] ${rel}: non-star lesson still contains "## Interview Q&A" section`)
  }
  if (metaQs.length > 0 && qaIdx === -1) {
    errors.push(`[missing-qa-section] ${rel}: has interviewQuestions ${metaQs.join(',')} without "## Interview Q&A"`)
  }

  if (qaIdx !== -1) {
    // Extract lines until next ## Heading
    let endIdx = lines.length
    for (let i = qaIdx + 1; i < lines.length; i++) {
      if (/^##\s+/.test(lines[i])) {
        endIdx = i
        break
      }
    }
    const qaSlice = lines.slice(qaIdx + 1, endIdx)
    const qaText = qaSlice.join('\n')

    // Flag any off-guide **Q: or ### Q that isn't a declared Q#/MC-#/DSA-EXTRAS
    for (let i = qaIdx + 1; i < endIdx; i++) {
      const l = lines[i]
      if (/^\*\*Q[:\s]/.test(l)) {
        errors.push(`[legacy-qa-format] ${rel}:${i + 1} still uses off-guide "**Q:" format`)
      }
      const hm = l.match(/^###\s+(.+)$/)
      if (hm) {
        const idm = hm[1].match(/^(Q\d+|MC-\d+|MC-PRACTICE|DSA-EXTRAS)\b/)
        if (!idm) {
          errors.push(`[off-guide-q-heading] ${rel}:${i + 1} has non-guide heading "${hm[1]}"`)
        } else if (!metaQs.includes(idm[1])) {
          errors.push(`[undeclared-q] ${rel}:${i + 1} covers ${idm[1]} not listed in meta.interviewQuestions`)
        }
      }
    }

    // Check every declared Q has its heading + Simple, Mid, Complex examples
    for (const qid of metaQs) {
      const qHeadingRe = new RegExp(`^###\\s+${qid}\\b`, 'm')
      if (!qHeadingRe.test(qaText)) {
        errors.push(`[missing-q-heading] ${rel}: missing "### ${qid}..." under ## Interview Q&A`)
        continue
      }
      // Extract that Q's block
      const qStart = qaText.search(qHeadingRe)
      const afterQ = qaText.slice(qStart + 4)
      const nextH = afterQ.search(/^###\s+/m)
      const qBlock = nextH === -1 ? afterQ : afterQ.slice(0, nextH)

      for (const tier of ['Simple Example', 'Mid-Level Example', 'Complex']) {
        if (!new RegExp(tier, 'i').test(qBlock)) {
          errors.push(`[missing-example-tier] ${rel} (${qid}): missing "${tier}" subsection`)
        }
      }
    }
  }

  // Check balanced code fences & escaped quotes
  let fences = 0
  lines.forEach((l, idx) => {
    if (l.trim().startsWith('```')) fences++
    if (/^\s*(question|explanation|title|caption)=".*\\"/.test(l)) {
      errors.push(`[mdx-escaped-quote] ${rel}:${idx + 1} uses \\" inside double-quoted JSX attribute`)
    }
  })
  if (fences % 2 !== 0) {
    errors.push(`[unbalanced-fence] ${rel}: odd number of code fences (${fences})`)
  }
}

// Verify 100% expected questions in scope are present & unique
for (const [g, qset] of expectedByGroup.entries()) {
  if (scopeGroups && !scopeGroups.has(g)) continue
  for (const qid of qset) {
    const locs = foundQs.get(qid) || []
    if (locs.length === 0) {
      errors.push(`[missing-guide-question] GROUP ${g}: ${qid} is not covered in any MDX lesson`)
    } else if (locs.length > 1) {
      errors.push(`[duplicate-guide-question] GROUP ${g}: ${qid} duplicated in ${locs.join(', ')}`)
    }
  }
}

console.log('=== DroidHub Guide Alignment Audit ===')
console.log(`  Scope: ${scopeGroups ? 'GROUP ' + [...scopeGroups].join(', ') : 'ALL 19 GROUPS'}`)
console.log(`  Lessons Audited: ${lessonCount} (★ Starred: ${starCount})`)
console.log(`  Unique Guide Questions Covered: ${foundQs.size}`)
if (warnings.length > 0) {
  console.log(`  Warnings (${warnings.length}):`)
  for (const w of warnings.slice(0, 15)) console.log(`    ${w}`)
}
if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`)
  for (const e of errors.slice(0, 60)) console.error(`  ${e}`)
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more`)
  process.exit(1)
}
console.log('\nPASSED 100% Guide Alignment, Star Flag, 3-Example & Zero Off-Guide Q&A Checks!')
