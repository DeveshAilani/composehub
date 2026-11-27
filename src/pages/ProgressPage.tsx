import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Clock, CheckCircle2, ArrowRight, RotateCcw, Award } from 'lucide-react'
import { useProgress } from '../contexts/ProgressContext'
import {
  formatTitle,
  getModuleLabel,
  getDifficultyColor,
  getDifficultyLabel,
} from '../utils/content'
import { getOrderedModules, getTopicMetaMap } from '../utils/modules'

function CircularProgress({ percent, size = 64 }: { percent: number; size?: number }) {
  const strokeWidth = size >= 48 ? 5 : 3
  const radius = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percent / 100) * circumference

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={`${percent}% complete`}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="var(--color-border)"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="var(--color-accent)"
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        className="transition-all duration-500"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x={size / 2}
        y={size / 2 + (size >= 48 ? 5 : 3)}
        textAnchor="middle"
        fontSize={size >= 48 ? 14 : 9}
        fill="var(--color-fg)"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        {percent}%
      </text>
    </svg>
  )
}

export default function ProgressPage() {
  const { completed } = useProgress()
  const completedArray = Array.from(completed)

  const allModules = useMemo(() => getOrderedModules(), [])
  const topicMeta = useMemo(() => getTopicMetaMap(), [])

  const totalTopics = useMemo(
    () => allModules.reduce((sum, m) => sum + m.topics.length, 0),
    [allModules]
  )

  const totalMinutes = useMemo(
    () => allModules.reduce((sum, m) => sum + m.topics.reduce((s, t) => s + t.estimatedMinutes, 0), 0),
    [allModules]
  )

  const completedMinutes = useMemo(
    () =>
      completedArray.reduce((sum, slug) => {
        const topic = topicMeta[slug]
        return sum + (topic?.estimatedMinutes || 0)
      }, 0),
    [completedArray, topicMeta]
  )

  const progressPercent = totalTopics > 0 ? Math.round((completedArray.length / totalTopics) * 100) : 0

  const moduleProgress = useMemo(() => {
    return allModules.map((module, idx) => {
      const moduleCompleted = module.topics.filter((t) => completed.has(t.slug)).length
      const moduleTotal = module.topics.length
      const moduleMinutes = module.topics.reduce((s, t) => s + t.estimatedMinutes, 0)
      const moduleCompletedMinutes = module.topics
        .filter((t) => completed.has(t.slug))
        .reduce((s, t) => s + t.estimatedMinutes, 0)

      return {
        ...module,
        index: idx + 1,
        completed: moduleCompleted,
        total: moduleTotal,
        percent: moduleTotal > 0 ? Math.round((moduleCompleted / moduleTotal) * 100) : 0,
        completedMinutes: moduleCompletedMinutes,
        totalMinutes: moduleMinutes,
      }
    })
  }, [allModules, completed])

  const recentCompleted = useMemo(
    () =>
      completedArray
        .map((slug) => topicMeta[slug])
        .filter(Boolean)
        .slice(-5)
        .reverse(),
    [completedArray, topicMeta]
  )

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
      <header className="mb-8 pb-6 border-b border-[var(--color-border)] flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-fg)] tracking-tight">
            Learning Progress
          </h1>
          <p className="text-sm text-[var(--color-fg-muted)] mt-1">
            Track your journey through the Compose curriculum
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-accent-light)] border border-[var(--color-accent-ring)] text-xs font-semibold text-[var(--color-accent)]">
          <Award size={14} />
          <span>{progressPercent}% Curriculum Mastery</span>
        </div>
      </header>

      {/* Overall Stats Bento */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard
          icon={<BookOpen size={20} />}
          value={`${completedArray.length}/${totalTopics}`}
          label="Topics Completed"
          color="var(--color-accent)"
        />
        <StatCard
          icon={<Clock size={20} />}
          value={`${completedMinutes}/${totalMinutes}m`}
          label="Reading Time"
          color="#f59e0b"
        />
        <div className="flex flex-col items-center justify-center p-5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl shadow-[var(--shadow-sm)]">
          <CircularProgress percent={progressPercent} size={72} />
          <span className="text-xs text-[var(--color-fg-muted)] mt-2 font-medium">
            Overall Progress
          </span>
        </div>
        <StatCard
          icon={<RotateCcw size={20} />}
          value={recentCompleted.length > 0 ? formatTitle(recentCompleted[0].slug) : '—'}
          label="Last Studied"
          color="#8b5cf6"
          compactValue
        />
      </div>

      {/* Module Progress */}
      <section className="mb-10">
        <h2 className="text-lg font-bold text-[var(--color-fg)] mb-4">Module Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {moduleProgress.map((module) => (
            <div
              key={module.slug}
              className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-4 shadow-[var(--shadow-sm)]"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] text-xs font-mono font-bold flex items-center justify-center flex-shrink-0">
                    {String(module.index).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold text-[var(--color-fg)] truncate">
                    {getModuleLabel(module.slug)}
                  </span>
                </div>
                <span className="text-xs font-mono font-medium text-[var(--color-fg-muted)] flex-shrink-0">
                  {module.completed}/{module.total}
                </span>
              </div>

              <div className="h-1.5 bg-[var(--color-bg-subtle)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-500"
                  style={{ width: `${module.percent}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs text-[var(--color-fg-muted)]">
                <span className="font-mono">
                  {module.completedMinutes}/{module.totalMinutes} min
                </span>
                {module.percent === 100 ? (
                  <span className="flex items-center gap-1 text-[var(--color-accent)] font-medium">
                    <CheckCircle2 size={12} /> Complete
                  </span>
                ) : (
                  <span className="font-mono">{module.percent}%</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      {recentCompleted.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-bold text-[var(--color-fg)] mb-4">Recently Completed</h2>
          <div className="space-y-2.5">
            {recentCompleted.map((topic) => (
              <Link
                key={topic.slug}
                to={`/topics/${topic.slug}`}
                className="group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] transition-all shadow-[var(--shadow-sm)]"
              >
                <CheckCircle2 size={18} className="text-[var(--color-accent)] flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors truncate">
                    {formatTitle(topic.title)}
                  </h3>
                  <div className="flex items-center gap-2.5 text-xs text-[var(--color-fg-muted)] mt-0.5">
                    <span>{getModuleLabel(topic.module)}</span>
                    <span>•</span>
                    <span className="font-mono">{topic.estimatedMinutes} min</span>
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className="text-[var(--color-fg-subtle)] group-hover:text-[var(--color-accent)] transition-colors"
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* All Topics Checklist */}
      <section>
        <h2 className="text-lg font-bold text-[var(--color-fg)] mb-4">All Topics Checklist</h2>
        <div className="space-y-2.5">
          {allModules.map((module, idx) => {
            const doneCount = module.topics.filter((t) => completed.has(t.slug)).length

            return (
              <details
                key={module.slug}
                className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-[var(--shadow-sm)]"
              >
                <summary className="px-4 py-3.5 flex items-center justify-between cursor-pointer list-none hover:bg-[var(--color-bg-hover)]/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)] text-xs font-mono font-bold flex items-center justify-center flex-shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-fg)] truncate">
                      {getModuleLabel(module.slug)}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[var(--color-fg-muted)] flex-shrink-0">
                    {doneCount}/{module.topics.length}
                  </span>
                </summary>
                <div className="px-3 pb-3 pt-1 border-t border-[var(--color-border)] space-y-1">
                  {module.topics.map((topic) => {
                    const isDone = completed.has(topic.slug)
                    return (
                      <Link
                        key={topic.slug}
                        to={`/topics/${topic.slug}`}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-bg-hover)] transition-colors"
                      >
                        <CheckCircle2
                          size={16}
                          className={
                            isDone
                              ? 'text-[var(--color-accent)] flex-shrink-0'
                              : 'text-[var(--color-border-strong)] flex-shrink-0'
                          }
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium text-[var(--color-fg)] truncate block">
                            {formatTitle(topic.title)}
                          </span>
                        </div>
                        <span
                          className="px-2 py-0.5 text-[11px] font-medium rounded-full flex-shrink-0"
                          style={{
                            backgroundColor: `${getDifficultyColor(topic.difficulty)}1f`,
                            color: getDifficultyColor(topic.difficulty),
                          }}
                        >
                          {getDifficultyLabel(topic.difficulty)}
                        </span>
                        <span className="text-xs font-mono text-[var(--color-fg-subtle)] flex-shrink-0">
                          {topic.estimatedMinutes}m
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </details>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function StatCard({
  icon,
  value,
  label,
  color,
  compactValue = false,
}: {
  icon: React.ReactNode
  value: string
  label: string
  color: string
  compactValue?: boolean
}) {
  return (
    <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-2xl p-5 flex flex-col items-center justify-center text-center shadow-[var(--shadow-sm)]">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
        style={{ backgroundColor: `${color}1f`, color }}
      >
        {icon}
      </div>
      <div
        className={`font-bold text-[var(--color-fg)] max-w-full truncate ${
          compactValue ? 'text-base' : 'text-2xl font-mono'
        }`}
        title={value}
      >
        {value}
      </div>
      <div className="text-xs text-[var(--color-fg-muted)] mt-1 font-medium">{label}</div>
    </div>
  )
}
