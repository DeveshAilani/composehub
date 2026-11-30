import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Lock,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
  Workflow,
  Box,
} from 'lucide-react'
import {
  ACTIVE_SUBJECTS,
  COMING_SOON_SUBJECTS,
  type ActiveSubjectSlug,
  type RoadmapCategory,
  type SubjectInfo,
} from '../utils/subjects'
import { getAllSubjectModules, getModulesBySubject } from '../utils/modules'
import { formatTitle } from '../utils/content'
import { useProgress } from '../contexts/ProgressContext'

const CATEGORY_FILTERS: Array<{ id: 'all' | RoadmapCategory; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'language-concurrency', label: 'Concurrency' },
  { id: 'di-architecture', label: 'DI & Architecture' },
  { id: 'jetpack-data', label: 'Jetpack & Data' },
  { id: 'networking', label: 'Networking' },
]

function SubjectIcon({ slug }: { slug: string }) {
  switch (slug) {
    case 'kotlin':
      return <Code2 size={20} />
    case 'jetpack-compose':
      return <Layers size={20} />
    case 'coroutines-internals':
      return <Workflow size={18} />
    case 'flow-api':
      return <Radio size={18} />
    case 'threadpool':
      return <Cpu size={18} />
    case 'dagger':
    case 'hilt':
      return <GitBranch size={18} />
    case 'mvvm-architecture':
    case 'mvvm-clean-architecture':
      return <Compass size={18} />
    case 'android-jetpack-components':
      return <Box size={18} />
    case 'viewmodel-internals':
    case 'build-your-own-livedata':
      return <Sparkles size={18} />
    case 'room-database':
      return <Database size={18} />
    case 'networking-multipart-oauth':
      return <ShieldCheck size={18} />
    case 'retrofit-okhttp-internals':
      return <Network size={18} />
    default:
      return <BookOpen size={18} />
  }
}

export default function HomePage() {
  const { completed } = useProgress()
  const [categoryFilter, setCategoryFilter] = useState<'all' | RoadmapCategory>('all')

  const allModules = useMemo(() => getAllSubjectModules(), [])

  const subjectStats = useMemo(() => {
    const map = new Map<
      ActiveSubjectSlug,
      {
        modulesCount: number
        topicsCount: number
        totalMinutes: number
        completedCount: number
        percent: number
        nextSlug: string
        nextTitle: string
      }
    >()

    for (const subj of ACTIVE_SUBJECTS) {
      const slug = subj.slug as ActiveSubjectSlug
      const mods = getModulesBySubject(slug)
      const topics = mods.flatMap((m) => m.topics)
      const completedCount = topics.filter((t) => completed.has(t.slug)).length
      const nextTopic = topics.find((t) => !completed.has(t.slug)) ?? topics[0]
      const totalMinutes = topics.reduce((sum, t) => sum + t.estimatedMinutes, 0)
      map.set(slug, {
        modulesCount: mods.length,
        topicsCount: topics.length,
        totalMinutes,
        completedCount,
        percent: topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0,
        nextSlug: nextTopic?.slug ?? subj.startSlug ?? '',
        nextTitle: nextTopic ? formatTitle(nextTopic.title) : subj.title,
      })
    }
    return map
  }, [completed])

  const totalLiveTopics = useMemo(
    () => allModules.reduce((sum, m) => sum + m.topics.length, 0),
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

  const filteredUpcoming = useMemo(() => {
    if (categoryFilter === 'all') return COMING_SOON_SUBJECTS
    return COMING_SOON_SUBJECTS.filter((s) => s.category === categoryFilter)
  }, [categoryFilter])

  return (
    <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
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
            <span>DroidHub · In-Depth Android &amp; Kotlin Interview Mastery</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[var(--color-fg)] tracking-tight leading-[1.14] mb-4">
            Learn Android Internals. Explain Anything in Interviews.
          </h1>

          <p className="text-[var(--color-fg-muted)] text-base sm:text-[17px] leading-relaxed max-w-2xl mb-7">
            A structured multi-subject engineering hub built so every concept is easy to understand,
            easy to remember with mental hooks, and crisp enough to explain clearly under interview
            pressure.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Link
              to="/subjects/kotlin"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-sm font-semibold rounded-xl hover:bg-[var(--color-accent-hover)] transition-colors shadow-sm"
            >
              <Code2 size={16} />
              <span>Explore Kotlin Track</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/subjects/jetpack-compose"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-[var(--color-fg)] text-sm font-semibold rounded-xl transition-colors"
            >
              <Layers size={16} className="text-[var(--color-accent)]" />
              <span>Explore Jetpack Compose</span>
            </Link>
            <Link
              to="/subjects/coroutines-internals"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-[var(--color-fg)] text-sm font-semibold rounded-xl transition-colors"
            >
              <Workflow size={16} className="text-[var(--color-accent)]" />
              <span>Coroutines &amp; Internal</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[var(--color-border)] text-sm">
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <BookOpen size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {ACTIVE_SUBJECTS.length} active tracks · {totalLiveTopics} deep lessons
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <Clock size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {totalLiveMinutes} min curated reading &amp; audio
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[var(--color-fg-muted)]">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={15} />
              </span>
              <span className="text-xs sm:text-sm font-medium">
                {totalCompleted}/{totalLiveTopics} lessons completed · {COMING_SOON_SUBJECTS.length} upcoming
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Active Subjects */}
      <section className="mb-12" aria-labelledby="active-subjects-heading">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2
              id="active-subjects-heading"
              className="text-xl sm:text-2xl font-bold text-[var(--color-fg)] tracking-tight"
            >
              Active Learning Tracks
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-fg-muted)] mt-0.5">
              Complete structured curricula with interactive diagrams, real-world scenarios, and interview Q&amp;As
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACTIVE_SUBJECTS.map((subject) => {
            const stats = subjectStats.get(subject.slug as ActiveSubjectSlug)
            const hasStarted = (stats?.completedCount ?? 0) > 0

            return (
              <ActiveSubjectCard
                key={subject.slug}
                subject={subject}
                modulesCount={stats?.modulesCount ?? 0}
                topicsCount={stats?.topicsCount ?? 0}
                totalMinutes={stats?.totalMinutes ?? 0}
                completedCount={stats?.completedCount ?? 0}
                percent={stats?.percent ?? 0}
                nextSlug={stats?.nextSlug ?? subject.startSlug ?? ''}
                nextTitle={stats?.nextTitle ?? ''}
                hasStarted={hasStarted}
              />
            )
          })}
        </div>
      </section>

      {/* Upcoming Subjects Roadmap */}
      <section aria-labelledby="roadmap-heading">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2
              id="roadmap-heading"
              className="text-xl sm:text-2xl font-bold text-[var(--color-fg)] tracking-tight"
            >
              Upcoming Android &amp; Internals Tracks
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-fg-muted)] mt-0.5">
              {COMING_SOON_SUBJECTS.length} specialized tracks on the roadmap—each following the same step-by-step interview mastery format
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-xs gap-0.5">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  categoryFilter === cat.id
                    ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                    : 'text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUpcoming.map((subject) => (
            <article
              key={subject.slug}
              className="flex flex-col justify-between rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-sm)] opacity-90 hover:opacity-100 hover:border-[var(--color-border-strong)] transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="w-9 h-9 rounded-xl bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
                    <SubjectIcon slug={subject.slug} />
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border border-[var(--color-border)]">
                    <Lock size={10} />
                    <span>Coming Soon</span>
                  </span>
                </div>

                <h3 className="text-base font-bold text-[var(--color-fg)] mb-1">
                  {subject.title}
                </h3>
                <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
                  {subject.subtitle}
                </p>
                <p className="text-xs text-[var(--color-fg-muted)] leading-relaxed mb-4">
                  {subject.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-border)]">
                {subject.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border border-[var(--color-border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function ActiveSubjectCard({
  subject,
  modulesCount,
  topicsCount,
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
  totalMinutes: number
  completedCount: number
  percent: number
  nextSlug: string
  nextTitle: string
  hasStarted: boolean
}) {
  return (
    <article className="flex flex-col justify-between rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-accent)] p-6 shadow-[var(--shadow-sm)] transition-all">
      <div>
        <div className="flex items-start justify-between gap-2.5 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-11 h-11 rounded-xl bg-[var(--color-accent-light)] border border-[var(--color-accent-ring)] text-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
              <SubjectIcon slug={subject.slug} />
            </span>
            <div className="min-w-0">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                {subject.accentLabel}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[var(--color-fg)] tracking-tight leading-snug">
                {subject.title}
              </h3>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--color-accent-light)] text-[var(--color-accent)] border border-[var(--color-accent-ring)] flex-shrink-0">
            Ready
          </span>
        </div>

        <p className="text-xs font-semibold text-[var(--color-fg)] mb-1.5">{subject.subtitle}</p>
        <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed mb-4">
          {subject.description}
        </p>

        {/* Key Highlights */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {subject.highlights.map((chip) => (
            <span
              key={chip}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border border-[var(--color-border)]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-[var(--color-border)]">
        {/* Stats + Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[var(--color-fg-muted)]">
            <span className="font-mono">
              {modulesCount} modules · {topicsCount} lessons · {totalMinutes}m
            </span>
            <span className="font-mono font-semibold text-[var(--color-accent)]">
              {completedCount}/{topicsCount} ({percent}%)
            </span>
          </div>
          <div className="h-1.5 bg-[var(--color-bg-subtle)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={subject.route || `/subjects/${subject.slug}`}
            className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--color-accent)] text-[var(--color-accent-fg)] hover:bg-[var(--color-accent-hover)] text-sm font-semibold transition-colors"
          >
            <span>Open Curriculum</span>
            <ArrowRight size={15} />
          </Link>

          {nextSlug && (
            <Link
              to={`/topics/${nextSlug}`}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border)] text-xs font-semibold text-[var(--color-fg)] transition-colors max-w-full truncate"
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
