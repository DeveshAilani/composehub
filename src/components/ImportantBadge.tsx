import { Star } from 'lucide-react'

interface ImportantBadgeProps {
  interviewQuestions?: string[]
  compact?: boolean
  showQuestions?: boolean
}

/**
 * Highlights topics covering the most-asked interview questions from the guide
 * with a clear Star icon and optional Q# pills.
 */
export function ImportantBadge({
  interviewQuestions = [],
  compact = false,
  showQuestions = false,
}: ImportantBadgeProps) {
  const qs = interviewQuestions.filter(Boolean)

  if (compact) {
    return (
      <span
        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex-shrink-0"
        title={qs.length > 0 ? `Most Asked Interview Topic (${qs.join(', ')})` : 'Most Asked Interview Topic'}
      >
        <Star size={10} fill="currentColor" aria-hidden="true" />
        <span>{qs.length > 0 ? qs.slice(0, 2).join(', ') + (qs.length > 2 ? '…' : '') : 'IMP'}</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex-shrink-0">
      <Star size={12} fill="currentColor" aria-hidden="true" />
      <span>Most Asked</span>
      {showQuestions && qs.length > 0 && (
        <span className="font-mono text-[11px] opacity-90">
          · {qs.length <= 4 ? qs.join(', ') : `${qs.slice(0, 3).join(', ')} +${qs.length - 3}`}
        </span>
      )}
    </span>
  )
}
