import { useState, type ReactNode } from 'react'
import { RotateCcw } from 'lucide-react'

export type CalloutType = 'lenskart' | 'takeaway' | 'mistake' | 'tip' | 'exercise' | 'memory' | 'interview'

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: ReactNode
}

const config: Record<
  CalloutType,
  {
    label: string
    accentBorder: string
    labelColor: string
    surface: string
  }
> = {
  lenskart: {
    label: 'Lenskart Example',
    accentBorder: 'border-l-[var(--color-accent)]',
    labelColor: 'text-[var(--color-accent)]',
    surface: 'bg-[var(--color-bg-elevated)]',
  },
  takeaway: {
    label: 'Key Takeaways',
    accentBorder: 'border-l-[var(--color-accent)]',
    labelColor: 'text-[var(--color-accent)]',
    surface: 'bg-[var(--color-bg-elevated)]',
  },
  mistake: {
    label: 'Watch Out',
    accentBorder: 'border-l-amber-500',
    labelColor: 'text-amber-600 dark:text-amber-400',
    surface: 'bg-[var(--color-bg-elevated)]',
  },
  tip: {
    label: 'Pro Tip',
    accentBorder: 'border-l-sky-500',
    labelColor: 'text-sky-600 dark:text-sky-400',
    surface: 'bg-[var(--color-bg-elevated)]',
  },
  exercise: {
    label: 'Try It Yourself',
    accentBorder: 'border-l-violet-500',
    labelColor: 'text-violet-600 dark:text-violet-400',
    surface: 'bg-[var(--color-bg-elevated)]',
  },
  memory: {
    label: 'Memory Hook',
    accentBorder: 'border-l-emerald-500',
    labelColor: 'text-emerald-600 dark:text-emerald-400',
    surface: 'bg-[var(--color-bg-elevated)]',
  },
  interview: {
    label: '30-Second Interview Answer',
    accentBorder: 'border-l-[var(--color-accent)]',
    labelColor: 'text-[var(--color-accent)]',
    surface: 'bg-[var(--color-bg-elevated)]',
  },
}

export function Callout({ type = 'tip', title, children }: CalloutProps) {
  const c = config[type] || config.tip

  return (
    <aside
      className={`my-6 rounded-r-xl border border-[var(--color-border)] border-l-[3px] ${c.accentBorder} ${c.surface} px-4 py-3.5 sm:px-5 sm:py-4`}
    >
      <div className={`text-xs font-semibold uppercase tracking-wide mb-1.5 ${c.labelColor}`}>
        {title || c.label}
      </div>
      <div className="text-[14.5px] leading-relaxed text-[var(--color-fg-muted)] [&>p]:my-1.5 [&>p]:text-[var(--color-fg)] [&>ul]:my-1.5 [&>ol]:my-1.5">
        {children}
      </div>
    </aside>
  )
}

interface QuickCheckProps {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export function QuickCheck({ question, options, correctIndex, explanation }: QuickCheckProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const answered = selected !== null
  const isCorrect = selected === correctIndex

  return (
    <div className="my-7 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Quick Check
        </span>
        {answered && (
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1 text-xs text-[var(--color-fg-subtle)] hover:text-[var(--color-fg)] transition-colors"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        )}
      </div>

      <p className="text-[15px] font-semibold text-[var(--color-fg)] !mt-0 !mb-3">{question}</p>

      <div className="space-y-2">
        {options.map((opt, idx) => {
          const isThisSelected = selected === idx
          const isThisCorrect = idx === correctIndex
          let btnClass =
            'border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)]'
          if (answered) {
            if (isThisCorrect) {
              btnClass =
                'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-fg)] font-medium'
            } else if (isThisSelected) {
              btnClass =
                'border-rose-500/60 bg-rose-500/10 text-[var(--color-fg)]'
            } else {
              btnClass =
                'border-[var(--color-border)] bg-transparent text-[var(--color-fg-muted)] opacity-60'
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${btnClass}`}
            >
              <span>{opt}</span>
              {answered && isThisCorrect && (
                <span className="text-xs font-mono font-semibold text-[var(--color-accent)] flex-shrink-0">
                  Correct
                </span>
              )}
              {answered && isThisSelected && !isThisCorrect && (
                <span className="text-xs font-mono font-semibold text-rose-500 flex-shrink-0">
                  Wrong
                </span>
              )}
            </button>
          )
        })}
      </div>

      {answered && (
        <p
          className={`mt-3 !mb-0 px-3.5 py-2.5 rounded-lg text-[13px] leading-relaxed border ${
            isCorrect
              ? 'bg-[var(--color-accent-light)] border-[var(--color-accent-ring)] text-[var(--color-fg)]'
              : 'bg-[var(--color-bg-subtle)] border-[var(--color-border)] text-[var(--color-fg)]'
          }`}
        >
          {explanation}
        </p>
      )}
    </div>
  )
}
