#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'src', 'content')

if (!fs.existsSync(CONTENT_DIR)) {
  console.error('Error: src/content directory not found. Run from project root.')
  process.exit(1)
}

const subjectDirs = fs
  .readdirSync(CONTENT_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)

const allLessons = []
const errors = []

for (const subjectDir of subjectDirs) {
  const subjectPath = path.join(CONTENT_DIR, subjectDir)
  const moduleDirs = fs
    .readdirSync(subjectPath, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)

  for (const modDir of moduleDirs) {
    const modPath = path.join(subjectPath, modDir)
    const files = fs.readdirSync(modPath).filter((f) => f.endsWith('.mdx'))

    for (const file of files) {
      const filePath = path.join(modPath, file)
      const relPath = path.relative(ROOT, filePath)
      const content = fs.readFileSync(filePath, 'utf8')

      const slugMatch = content.match(/slug:\s*'([^']+)'/)
      const moduleMatch = content.match(/module:\s*'([^']+)'/)
      const titleMatch = content.match(/title:\s*(?:'([^']+)'|"([^"]+)")/)

      if (!slugMatch) {
        errors.push(`[missing-slug] ${relPath}`)
        continue
      }
      if (!moduleMatch) {
        errors.push(`[missing-module] ${relPath}`)
        continue
      }
      if (!titleMatch) {
        errors.push(`[missing-title] ${relPath}`)
      }

      const slug = slugMatch[1]
      const metaModule = moduleMatch[1]

      if (metaModule !== modDir) {
        errors.push(`[module-mismatch] ${relPath}: meta.module="${metaModule}" != folder "${modDir}"`)
      }

      // Check escaped \" inside double-quoted JSX attributes (breaks @mdx-js/rollup)
      const lines = content.split('\n')
      lines.forEach((line, idx) => {
        if (/^\s*(question|explanation|title|caption)=".*\\"/.test(line)) {
          errors.push(
            `[mdx-escaped-quote] ${relPath}:${idx + 1} uses \\" inside double-quoted JSX prop; switch to prop={'...'}`
          )
        }
      })

      const prereqRaw = (content.match(/prerequisites:\s*\[([^\]]*)\]/) || [])[1] || ''
      const relatedRaw = (content.match(/related:\s*\[([^\]]*)\]/) || [])[1] || ''
      const prereqs = [...prereqRaw.matchAll(/'([^']+)'/g)].map((m) => m[1])
      const related = [...relatedRaw.matchAll(/'([^']+)'/g)].map((m) => m[1])

      allLessons.push({
        subjectDir,
        modDir,
        file,
        relPath,
        slug,
        prereqs,
        related,
      })
    }
  }
}

// Check duplicate slugs globally across all subjects
const seenSlugs = new Map()
const seenModules = new Set(allLessons.map((l) => l.modDir))
const warnings = []

for (const lesson of allLessons) {
  if (seenSlugs.has(lesson.slug)) {
    errors.push(
      `[duplicate-slug] "${lesson.slug}" in ${lesson.relPath} and ${seenSlugs.get(lesson.slug)}`
    )
  } else {
    seenSlugs.set(lesson.slug, lesson.relPath)
  }
}

// Check prerequisites & related references exist
for (const lesson of allLessons) {
  for (const ref of [...lesson.prereqs, ...lesson.related]) {
    if (!seenSlugs.has(ref)) {
      if (lesson.subjectDir === 'modules' && seenModules.has(ref)) {
        warnings.push(`[legacy-module-ref] ${lesson.relPath} references module slug "${ref}"`)
      } else {
        errors.push(`[broken-ref] ${lesson.relPath} references unknown slug "${ref}"`)
      }
    }
  }
}

// Print summary per subject directory
const countsBySubject = new Map()
for (const lesson of allLessons) {
  if (!countsBySubject.has(lesson.subjectDir)) {
    countsBySubject.set(lesson.subjectDir, { modules: new Set(), lessons: 0 })
  }
  const entry = countsBySubject.get(lesson.subjectDir)
  entry.modules.add(lesson.modDir)
  entry.lessons += 1
}

console.log('DroidHub Content Verification Summary:')
for (const [dir, stats] of countsBySubject.entries()) {
  console.log(`  - ${dir}: ${stats.modules.size} modules, ${stats.lessons} lessons`)
}
console.log(`  Total unique slugs: ${seenSlugs.size}`)

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`)
  for (const warn of warnings) console.log(`  ${warn}`)
}

if (errors.length > 0) {
  console.error(`\nFound ${errors.length} error(s):`)
  for (const err of errors) console.error(`  ${err}`)
  process.exit(1)
}

console.log('\nAll MDX metadata, cross-references, and JSX quote checks passed!')
