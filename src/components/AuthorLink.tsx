import { ArrowUpRight } from 'lucide-react'

export const AUTHOR_NAME = 'Devesh Ailani'
export const AUTHOR_LINKEDIN_URL = 'https://www.linkedin.com/in/devesh.ailani'

interface AuthorLinkProps {
  variant?: 'footer' | 'compact'
}

/** Displays the author credit linking to Devesh Ailani's LinkedIn profile. */
export function AuthorLink({ variant = 'footer' }: AuthorLinkProps) {
  const linkedInIcon = (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={variant === 'compact' ? 'w-3.5 h-3.5 flex-shrink-0' : 'w-4 h-4 flex-shrink-0'}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )

  if (variant === 'compact') {
    return (
      <a
        href={AUTHOR_LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${AUTHOR_NAME} on LinkedIn`}
        className="group flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border)] hover:border-[var(--color-accent-ring)] hover:bg-[var(--color-accent-light)] text-xs transition-colors"
      >
        <span className="flex items-center gap-2 min-w-0">
          <span className="text-[#0A66C2] dark:text-[#38bdf8] flex items-center">
            {linkedInIcon}
          </span>
          <span className="text-[var(--color-fg-muted)] truncate">
            By{' '}
            <span className="font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors">
              {AUTHOR_NAME}
            </span>
          </span>
        </span>
        <ArrowUpRight
          size={13}
          className="flex-shrink-0 text-[var(--color-fg-subtle)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
        />
      </a>
    )
  }

  return (
    <a
      href={AUTHOR_LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${AUTHOR_NAME} on LinkedIn`}
      className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] hover:border-[var(--color-accent-ring)] hover:bg-[var(--color-accent-light)] shadow-[var(--shadow-sm)] transition-all"
    >
      <span className="text-[#0A66C2] dark:text-[#38bdf8] flex items-center">
        {linkedInIcon}
      </span>
      <span className="text-xs sm:text-sm font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors">
        {AUTHOR_NAME}
      </span>
      <ArrowUpRight
        size={14}
        className="text-[var(--color-fg-subtle)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
      />
    </a>
  )
}
