import { ArrowUp, ListTree, X } from 'lucide-react'
import { useLayout } from '../contexts/LayoutContext'
import { DrawerOverlay } from './DrawerOverlay'

export interface Heading {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  headings: Heading[]
  activeId?: string
  onScrollToTop?: () => void
  readingProgress?: number
}

export function TableOfContents({
  headings,
  activeId,
  onScrollToTop,
  readingProgress = 0,
}: TableOfContentsProps) {
  const { tocOpen, closeToc } = useLayout()

  if (headings.length === 0) return null

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    closeToc()
  }

  const tocList = (
    <nav className="space-y-0.5 border-l border-[var(--color-border)]" aria-label="Page sections">
      {headings.map((heading) => {
        const isActive = activeId === heading.id
        const indentClass =
          heading.level === 2
            ? 'pl-3 font-medium'
            : heading.level === 3
              ? 'pl-6 font-normal'
              : 'pl-8 font-normal text-[12px]'

        return (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            onClick={(e) => handleJump(e, heading.id)}
            className={`-ml-px block border-l-2 py-1.5 pr-2 text-[13px] leading-snug transition-colors ${indentClass} ${
              isActive
                ? 'border-[var(--color-accent)] text-[var(--color-accent)] font-medium'
                : 'border-transparent text-[var(--color-fg-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-fg)]'
            }`}
            aria-current={isActive ? 'location' : undefined}
          >
            {heading.text}
          </a>
        )
      })}
    </nav>
  )

  return (
    <>
      {/* Desktop Sticky Right Rail */}
      <aside
        className="hidden xl:block w-[var(--toc-width)] flex-shrink-0"
        role="complementary"
        aria-label="Table of contents"
      >
        <div className="sticky top-[calc(var(--header-height)+1.75rem)] max-h-[calc(100vh-var(--header-height)-3rem)] flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-fg-subtle)]">
              <ListTree size={13} className="text-[var(--color-accent)]" />
              On this page
            </h3>
            <span className="text-[11px] font-mono text-[var(--color-fg-subtle)]">
              {Math.round(readingProgress)}%
            </span>
          </div>

          <div className="overflow-y-auto pr-1 flex-1">{tocList}</div>

          {onScrollToTop && (
            <button
              type="button"
              onClick={onScrollToTop}
              className="mt-4 pt-3 border-t border-[var(--color-border)] flex items-center gap-1.5 text-xs font-medium text-[var(--color-fg-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              <ArrowUp size={13} />
              Back to top
            </button>
          )}
        </div>
      </aside>

      {/* Mobile / Tablet Slide-over ToC Drawer */}
      <DrawerOverlay open={tocOpen} onClose={closeToc} aria-label="Close table of contents" />
      <aside
        className={`xl:hidden fixed top-0 bottom-0 right-0 z-50 w-[var(--toc-width)] bg-[var(--color-sidebar-bg)] border-l border-[var(--color-border)] flex flex-col transition-transform duration-200 ease-out ${
          tocOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="complementary"
        aria-label="Mobile table of contents"
      >
        <div className="flex items-center justify-between h-[var(--header-height)] px-4 border-b border-[var(--color-border)]">
          <span className="flex items-center gap-2 text-sm font-semibold text-[var(--color-fg)]">
            <ListTree size={16} className="text-[var(--color-accent)]" />
            On this page
          </span>
          <button
            type="button"
            onClick={closeToc}
            className="p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-fg-muted)]"
            aria-label="Close table of contents"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">{tocList}</div>

        {onScrollToTop && (
          <div className="p-4 border-t border-[var(--color-border)]">
            <button
              type="button"
              onClick={() => {
                onScrollToTop()
                closeToc()
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-[var(--color-bg-subtle)] hover:bg-[var(--color-bg-hover)] text-[var(--color-fg)] transition-colors"
            >
              <ArrowUp size={14} />
              Back to top
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
