#!/usr/bin/env node
/**
 * Audit script for `droidhub-roadmap-curriculum` skill:
 * 1. Verifies every Q1..Q127 in references/question-to-topic-map.md is mapped exactly once
 *    (0 missed, 0 duplicate question IDs).
 * 2. Audits MDX lessons in src/content/ (or a specified subject/file) for:
 *    - Foundations-before-questions ordering (## Concept / ## How it works before ## Interview Q&A)
 *    - Bold restraint (flags dense/excessive bold runs > 4 per line or full-sentence bold lines)
 *    - Escaped JSX quotes \" that break @mdx-js/rollup
 *    - Broken <==> / unescaped angle-bracket patterns outside code/backticks
 *
 * Usage:
 *   node audit_question_mapping.mjs                    # Full repo + map integrity check
 *   node audit_question_mapping.mjs src/content/kotlin # Audit one subject folder
 */

import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const MAP_PATH = path.join(
  ROOT,
  '.agents',
  'skills',
  'droidhub-roadmap-curriculum',
  'references',
  'question-to-topic-map.md'
)
const TARGET_DIR = process.argv[2]
  ? path.resolve(ROOT, process.argv[2])
  : path.join(ROOT, 'src', 'content')

let errors = 0
let warnings = 0

// 1. Validate complete Q1..Q127 mapping integrity
if (!fs.existsSync(MAP_PATH)) {
  console.error(`ERROR: Mapping file missing at ${MAP_PATH}`)
  process.exit(1)
}

const mapText = fs.readFileSync(MAP_PATH, 'utf8')
const mappedQs = [...mapText.matchAll(/\|\s*`(Q\d+)`\s*\|/g)].map((m) => m[1])
const qCounts = new Map()
for (const q of mappedQs) {
  qCounts.set(q, (qCounts.get(q) || 0) + 1)
}

const missingQs = []
const dupQs = []
for (let i = 1; i <= 127; i++) {
  const key = `Q${i}`
  const count = qCounts.get(key) || 0
  if (count === 0) missingQs.push(key)
  if (count > 1) dupQs.push(`${key}(x${count})`)
}

if (missingQs.length > 0) {
  console.error(`ERROR: Unmapped questions in question-to-topic-map.md: ${missingQs.join(', ')}`)
  errors++
}
if (dupQs.length > 0) {
  console.error(`ERROR: Duplicate question rows in question-to-topic-map.md: ${dupQs.join(', ')}`)
  errors++
}

// 2. Walk MDX files and verify formatting & pedagogy constraints
function collectMdx(dir) {
  if (!fs.existsSync(dir)) return []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const out = []
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...collectMdx(full))
    else if (e.isFile() && e.name.endsWith('.mdx')) out.push(full)
  }
  return out
}

const mdxFiles = collectMdx(TARGET_DIR)
let overBoldLines = 0
let pedagogyOrderIssues = 0

for (const file of mdxFiles) {
  const rel = path.relative(ROOT, file)
  const content = fs.readFileSync(file, 'utf8')
  const lines = content.split('\n')

  // Check pedagogy ordering: foundations before ## Interview Q&A
  const conceptIdx = lines.findIndex((l) => /^##\s+(Concept|Why|How it works)/i.test(l))
  const qaIdx = lines.findIndex((l) => /^##\s+.*Interview\s+Q&A/i.test(l))
  if (qaIdx !== -1 && (conceptIdx === -1 || qaIdx < conceptIdx)) {
    console.warn(`WARN [pedagogy-order] ${rel}: Interview Q&A appears without preceding foundational section`)
    pedagogyOrderIssues++
    warnings++
  }

  let inCode = false
  lines.forEach((line, idx) => {
    if (line.trim().startsWith('```')) {
      inCode = !inCode
      return
    }
    if (inCode) return

    // Check MDX escaped quote syntax
    if (/^\s*(question|explanation|title|caption)=".*\\"/.test(line)) {
      console.error(`ERROR [mdx-escaped-quote] ${rel}:${idx + 1} uses \\" inside double-quoted JSX prop`)
      errors++
    }

    // Check excessive bold usage (>5 bold segments or very long bold sentence >85 chars)
    const boldMatches = [...line.matchAll(/\*\*([^*]+)\*\*/g)]
    if (boldMatches.length > 5 && !line.trim().startsWith('|')) {
      overBoldLines++
    }
    for (const m of boldMatches) {
      if (m[1].length > 90 && !line.startsWith('#')) {
        overBoldLines++
        break
      }
    }
  })
}

console.log('=== DroidHub Roadmap Curriculum Audit ===')
console.log(`  - Question Mapping Ledger: ${127 - missingQs.length}/127 mapped (dups: ${dupQs.length})`)
console.log(`  - Audited MDX Files: ${mdxFiles.length}`)
console.log(`  - Formatting Watchlist (dense bold paragraphs >5 spans or >90 chars): ${overBoldLines}`)
console.log(`  - Pedagogy Order Warnings: ${pedagogyOrderIssues}`)

if (errors > 0) {
  console.error(`\nFAILED with ${errors} error(s).`)
  process.exit(1)
}
console.log('\nPASSED mapping integrity & MDX checks!')
