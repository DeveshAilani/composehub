import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  Star,
} from 'lucide-react'
import { SubjectIcon } from '../components/SubjectIcon'
import {
  ACTIVE_SUBJECTS,
  type ActiveSubjectSlug,
  type PriorityTier,
  type SubjectInfo,
} from '../utils/subjects'
import { getAllSubjectModules, getModulesBySubject } from '../utils/modules'
import { formatDurationHHMM, formatTitle, isTopicImportant } from '../utils/content'
import { useProgress } from '../contexts/ProgressContext'

const PRIORITY_FILTERS: Array<{ id: 'all' | PriorityTier; label: string }> = [
  { id: 'all', label: 'All 19 Groups' },
  { id: 'critical', label: 'Critical Priority' },
  { id: 'high', label: 'High Priority' },
  { id: 'modern', label: 'Modern AI' },
]

export default function HomePage() {
  const { completed } = useProgress()
  const [priorityFilter, setPriorityFilter] = useState<'all' | PriorityTier>('all')
  const [importantOnly, setImportantOnly] = useState(false)

  const allModules = useMemo(() => getAllSubjectModules(), [])

  const subjectStats = useMemo(() => {
    const map = new Map<
      ActiveSubjectSlug,
      {
        modulesCount: number
        topicsCount: number
        importantCount: number
        totalMinutes: number
        completedCount: number
        percent: number
        nextSlug: string
        nextTitle: string
      }
    >()

    for (const subj of ACTIVE_SUBJECTS) {
      const mods = getModulesBySubject(subj.slug)
      const topics = mods.flatMap((m) => m.topics)
      const importantCount = topics.filter((t) => isTopicImportant(t)).length
      const completedCount = topics.filter((t) => completed.has(t.slug)).length
      const nextTopic = topics.find((t) => !completed.has(t.slug)) ?? topics[0]
      const totalMinutes = topics.reduce((sum, t) => sum + t.estimatedMinutes, 0)
      map.set(subj.slug, {
        modulesCount: mods.length,
        topicsCount: topics.length,
        importantCount,
        totalMinutes,
        completedCount,
        percent: topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0,
        nextSlug: nextTopic?.slug ?? '',
        nextTitle: nextTopic ? formatTitle(nextTopic.title) : subj.title,
      })
    }
    return map
  }, [completed])

  const totalLiveTopics = useMemo(
    () => allModules.reduce((sum, m) => sum + m.topics.length, 0),
    [allModules]
  )
  const totalImportantTopics = useMemo(
    () => allModules.reduce((sum, m) => sum + m.topics.filter((t) => isTopicImportant(t)).length, 0),
    [allModules]
  )
  const totalLiveMinutes = useMemo(
    () => allModules.reduce((sum, m) => sum + m.topics.reduce((s, t) => s + t.estimatedMinutes, 0), 0),
    [allModules]
  )
  const totalCompleted = useMemo(
    () =>
      allModules.reduce(
        (sum, m) => sum + m.topics.filter((t) => completed.has(t.slug)).length,
        0
      ),
    [allModules, completed]
  )

  const filteredGroups = useMemo(() => {
    return ACTIVE_SUBJECTS.filter((s) => {
      if (priorityFilter !== 'all' && s.priority !== priorityFilter) return false
      if (importantOnly) {
        return (subjectStats.get(s.slug)?.importantCount ?? 0) > 0
      }
      return true
    })
  }, [priorityFilter, importantOnly, subjectStats])

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
      {/* Platform Hero */}
      <header className="relative overflow-hidden rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-6 sm:p-8 lg:p-10 mb-10 shadow-[var(--shadow-sm)]">
        <div
          className="absolute inset-0 tutorial-grid-bg opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--color-accent)] opacity-[0.08] blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent-light)] border border-[var(--color-accent-ring)] text-[var(--color-accent)] text-xs font-semibold mb-5">
            <Sparkles size={13} />
            <span>DroidHub · 19-Group Android &amp; Senior Interview Roadmap</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[var(--color-fg)] tracking-tight leading-[1.14] mb-4">
            Learn Topic by Topic. Master Every Most-Asked Interview Question.
          </h1>

          <p className="text-[var(--color-fg-muted)] text-base sm:text-[17px] leading-relaxed max-w-2xl mb-7">
            Organized 1-to-1 around all 19 Topic Groups and 126 sub-modules—with gold star (★)
            badges marking high-frequency interview topics and Simple, Mid, and Complex examples in
            plain English.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Link
              to="/subjects/kotlin"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-sm font-semibold rounded-xl hover:bg-[var(--color-accent-hover)] transition-colors shadow-sm"
            >
              <SubjectIcon slug="kotlin" size={16} variant="mono" />
              <span>Start Group 01: Kotlin</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/subjects/coroutines-internals"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-[var(--color-fg)] text-sm font-semibold rounded-xl transition-colors"
            >
              <SubjectIcon slug="coroutines-internals" size={16} />
              <span>Group 02: Coroutines &amp; Flow</span>
            </Link>
            <Link
              to="/subjects/jetpack-compose"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-[var(--color-fg)] text-sm font-semibold rounded-xl transition-colors"
            >
              <SubjectIcon slug="jetpack-compose" size={16} />
              <span>Group 09: Jetpack Compose</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-6 border-t border-[var(--color-border)] text-sm">
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <BookOpen size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {ACTIVE_SUBJECTS.length} Groups · {totalLiveTopics} lessons
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center flex-shrink-0">
                <Star size={15} fill="currentColor" />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {totalImportantTopics} ★ Most-Asked Topics
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <Clock size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {formatDurationHHMM(totalLiveMinutes)} hrs study &amp; audio
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {totalCompleted}/{totalLiveTopics} lessons completed
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Topic Groups Directory */}
      <section aria-labelledby="groups-heading">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2
              id="groups-heading"
              className="text-xl sm:text-2xl font-bold text-[var(--color-fg)] tracking-tight"
            >
              All 19 Topic Groups
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-fg-muted)] mt-0.5">
              Ordered 01 → 19 matching your complete interview guide. Starred topics cover Q1–Q127,
              Machine Coding &amp; DSA.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-xs gap-0.5">
              {PRIORITY_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setPriorityFilter(cat.id)}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                    priorityFilter === cat.id
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                      : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setImportantOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                importantOnly
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/40'
                  : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:text-[var(--color-fg)]'
              }`}
              aria-pressed={importantOnly}
            >
              <Star size={13} fill={importantOnly ? 'currentColor' : 'none'} />
              <span>Has ★ Q&amp;As</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGroups.map((subject) => {
            const stats = subjectStats.get(subject.slug)
            const hasStarted = (stats?.completedCount ?? 0) > 0

            return (
              <TopicGroupCard
                key={subject.slug}
                subject={subject}
                modulesCount={stats?.modulesCount ?? 0}
                topicsCount={stats?.topicsCount ?? 0}
                importantCount={stats?.importantCount ?? 0}
                totalMinutes={stats?.totalMinutes ?? 0}
                completedCount={stats?.completedCount ?? 0}
                percent={stats?.percent ?? 0}
                nextSlug={stats?.nextSlug ?? ''}
                nextTitle={stats?.nextTitle ?? ''}
                hasStarted={hasStarted}
              />
            )
          })}
        </div>
      </section>
    </div>
  )
}

function TopicGroupCard({
  subject,
  modulesCount,
  topicsCount,
  importantCount,
  totalMinutes,
  completedCount,
  percent,
  nextSlug,
  nextTitle,
  hasStarted,
}: {
  subject: SubjectInfo
  modulesCount: number
  topicsCount: number
  importantCount: number
  totalMinutes: number
  completedCount: number
  percent: number
  nextSlug: string
  nextTitle: string
  hasStarted: boolean
}) {
  const priorityColor =
    subject.priority === 'critical'
      ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/25'
      : subject.priority === 'modern'
        ? 'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25'
        : 'bg-[var(--color-accent-light)] text-[var(--color-accent)] border-[var(--color-accent-ring)]'

  return (
    <article className="flex flex-col justify-between rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-accent)] p-5 shadow-[var(--shadow-sm)] transition-all">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent-ring)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
              <SubjectIcon slug={subject.slug} size={20} />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--color-accent)]">
                  {subject.groupCode}
                </span>
                <span className="text-[11px] text-[var(--color-fg-subtle)] font-mono">
                  · {subject.guideRange}
                </span>
              </div>
              <h3 className="text-base xl:text-[17px] font-extrabold text-[var(--color-fg)] tracking-tight leading-snug">
                {subject.title}
              </h3>
            </div>
          </div>

          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border flex-shrink-0 ${priorityColor}`}
          >
            {subject.priorityLabel}
          </span>
        </div>

        <p className="text-xs font-semibold text-[var(--color-fg)] mb-1.5">{subject.subtitle}</p>
        <p className="text-xs sm:text-[13px] text-[var(--color-fg-muted)] leading-relaxed mb-4">
          {subject.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {subject.highlights.map((chip) => (
            <span
              key={chip}
              className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border border-[var(--color-border)]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3.5 pt-3.5 border-t border-[var(--color-border)]">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-[var(--color-fg-muted)]">
            <span className="font-medium tabular-nums">
              {topicsCount > 0
                ? `${modulesCount} topics · ${topicsCount} lessons · ${formatDurationHHMM(totalMinutes)} hrs`
                : 'Curriculum queued'}
            </span>
            {importantCount > 0 && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <Star size={10} fill="currentColor" aria-hidden="true" />
                <span>{importantCount} imp</span>
              </span>
            )}
          </div>
          {topicsCount > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-[var(--color-bg-subtle)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-[11px] font-mono text-[var(--color-accent)] font-medium">
                {completedCount}/{topicsCount}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={subject.route}
            className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--color-accent)] text-[var(--color-accent-fg)] hover:bg-[var(--color-accent-hover)] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <span>Open Group</span>
            <ArrowRight size={14} />
          </Link>

          {nextSlug && (
            <Link
              to={`/topics/${nextSlug}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-fg)] transition-colors whitespace-nowrap max-w-[165px] truncate"
              title={nextTitle}
            >
              <span className="truncate">
                {hasStarted ? `Resume: ${nextTitle}` : 'First Lesson'}
              </span>
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
