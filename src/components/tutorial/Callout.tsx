import { useState, type ReactNode } from 'react'
import {
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  Glasses,
  Code2,
  HelpCircle,
} from 'lucide-react'

export type CalloutType = 'lenskart' | 'takeaway' | 'mistake' | 'tip' | 'exercise'

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: ReactNode
}

const config: Record<
  CalloutType,
  {
    label: string
    icon: typeof Lightbulb
    border: string
    bg: string
    badgeBg: string
    badgeText: string
  }
> = {
  lenskart: {
    label: 'Lenskart Real-World Use Case',
    icon: Glasses,
    border: 'border-emerald-500/35',
    bg: 'bg-emerald-500/[0.06]',
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-600 dark:text-emerald-400',
  },
  takeaway: {
    label: 'Key Takeaways',
    icon: CheckCircle2,
    border: 'border-[var(--color-accent-ring)]',
    bg: 'bg-[var(--color-accent-light)]',
    badgeBg: 'bg-[var(--color-accent)]/15',
    badgeText: 'text-[var(--color-accent)]',
  },
  mistake: {
    label: 'Common Pitfall',
    icon: AlertTriangle,
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/[0.07]',
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-600 dark:text-amber-400',
  },
  tip: {
    label: 'Interview & Pro Tip',
    icon: Lightbulb,
    border: 'border-sky-500/35',
    bg: 'bg-sky-500/[0.06]',
    badgeBg: 'bg-sky-500/15',
    badgeText: 'text-sky-600 dark:text-sky-400',
  },
  exercise: {
    label: 'Hands-On Exercise',
    icon: Code2,
    border: 'border-violet-500/35',
    bg: 'bg-violet-500/[0.06]',
    badgeBg: 'bg-violet-500/15',
    badgeText: 'text-violet-600 dark:text-violet-400',
  },
}

export function Callout({ type = 'tip', title, children }: CalloutProps) {
  const c = config[type] || config.tip
  const Icon = c.icon

  return (
    <div
      className={`my-6 rounded-2xl border ${c.border} ${c.bg} p-4 sm:p-5 shadow-[var(--shadow-sm)]`}
    >
      <div className="flex items-center gap-2.5 mb-2.5">
        <span
          className={`w-7 h-7 rounded-lg ${c.badgeBg} ${c.badgeText} flex items-center justify-center flex-shrink-0`}
        >
          <Icon size={15} />
        </span>
        <span className={`text-xs font-bold uppercase tracking-wider ${c.badgeText}`}>
          {title || c.label}
        </span>
      </div>
      <div className="text-[14.5px] leading-relaxed text-[var(--color-fg)] [&>p]:my-1.5 [&>ul]:my-1.5 [&>ol]:my-1.5">
        {children}
      </div>
    </div>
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
    <div className="my-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-sm)]">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] mb-2">
        <HelpCircle size={14} />
        <span>Quick Concept Check</span>
      </div>
      <p className="text-[15px] font-semibold text-[var(--color-fg)] mb-3.5">{question}</p>
      <div className="space-y-2">
        {options.map((opt, idx) => {
          const isThisSelected = selected === idx
          const isThisCorrect = idx === correctIndex
          let btnClass =
            'border-[var(--color-border)] bg-[var(--color-bg-subtle)]/60 hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)]'
          if (answered) {
            if (isThisCorrect) {
              btnClass =
                'border-emerald-500/60 bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 font-medium'
            } else if (isThisSelected) {
              btnClass =
                'border-rose-500/60 bg-rose-500/12 text-rose-600 dark:text-rose-300'
            } else {
              btnClass =
                'border-[var(--color-border)] bg-[var(--color-bg-subtle)]/30 text-[var(--color-fg-muted)] opacity-70'
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-3 ${btnClass}`}
            >
              <span>{opt}</span>
              {answered && isThisCorrect && (
                <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
              )}
            </button>
          )
        })}
      </div>

      {answered && (
        <div
          className={`mt-3.5 p-3.5 rounded-xl text-xs sm:text-[13px] leading-relaxed border ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/30 text-[var(--color-fg)]'
              : 'bg-amber-500/10 border-amber-500/30 text-[var(--color-fg)]'
          }`}
        >
          <span className="font-semibold">
            {isCorrect ? 'Correct! ' : 'Not quite — '}
          </span>
          {explanation}
        </div>
      )}
    </div>
  )
}
