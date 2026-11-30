import { useState, useEffect, useCallback, isValidElement, type ReactNode } from 'react'
import { Copy, Check, Terminal, Hash } from 'lucide-react'
import { Highlight, themes } from 'prism-react-renderer'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { useTheme } from '../contexts/ThemeContext'

interface CodeBlockProps {
  children: string
  language?: string
  title?: string
  showLineNumbers?: boolean
  highlightLines?: number[]
  filename?: string
}

export function CodeBlock({
  children,
  language = 'kotlin',
  title,
  showLineNumbers = true,
  highlightLines = [],
  filename,
}: CodeBlockProps) {
  const { theme } = useTheme()
  const [copied, setCopied] = useState(false)
  const [showLineNos, setShowLineNos] = useState(showLineNumbers)
  const { copyToClipboard, copied: copySuccess } = useCopyToClipboard()

  useEffect(() => {
    setCopied(copySuccess)
    if (copySuccess) {
      const timer = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [copySuccess])

  const cleanCode = children.replace(/\n$/, '')

  const handleCopy = useCallback(async () => {
    await copyToClipboard(cleanCode)
  }, [cleanCode, copyToClipboard])

  const prismTheme = theme === 'dark' || theme === 'syntax' ? themes.oneDark : themes.github
  const normalizedLang = language.toLowerCase()

  return (
    <div className="code-block" data-language={normalizedLang}>
      <div className="code-block-header">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal size={13} className="text-[var(--color-accent)] flex-shrink-0" />
          <span className="code-block-language">{normalizedLang}</span>
          {(title || filename) && (
            <span className="text-[var(--color-fg-subtle)] truncate">
              · {filename || title}
            </span>
          )}
        </div>

        <div className="code-block-actions flex-shrink-0">
          <button
            type="button"
            onClick={() => setShowLineNos((v) => !v)}
            className={`hidden md:inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono transition-colors ${
              showLineNos
                ? 'text-[var(--color-accent)] bg-[var(--color-accent-light)]'
                : 'text-[var(--color-fg-subtle)] hover:text-[var(--color-fg)]'
            }`}
            aria-pressed={showLineNos}
            title="Toggle line numbers"
          >
            <Hash size={11} />
            <span className="hidden sm:inline">Lines</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={`code-block-copy ${copied ? 'copied' : ''}`}
            aria-label={copied ? 'Copied code' : 'Copy code'}
          >
            {copied ? (
              <>
                <Check size={12} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <Highlight theme={prismTheme} code={cleanCode} language={normalizedLang}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={className}
            style={{
              ...style,
              backgroundColor: 'transparent',
            }}
          >
            <code>
              {tokens.map((line, i) => {
                const lineNumber = i + 1
                const isHighlighted = highlightLines.includes(lineNumber)
                const lineProps = getLineProps({ line })
                return (
                  <div
                    key={i}
                    {...lineProps}
                    className={`code-line ${isHighlighted ? 'code-line-highlighted' : ''} ${
                      lineProps.className || ''
                    }`}
                  >
                    {showLineNos && (
                      <span className="code-line-no" aria-hidden="true">
                        {lineNumber}
                      </span>
                    )}
                    <span className="flex-1">
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                )
              })}
            </code>
          </pre>
        )}
      </Highlight>
    </div>
  )
}

export function MdxPre({ children }: { children?: ReactNode }) {
  if (isValidElement<{ className?: string; children?: ReactNode }>(children)) {
    const className = children.props.className || ''
    const match = className.match(/language-(\S+)/)
    const language = match ? match[1] : 'text'
    const codeContent =
      typeof children.props.children === 'string'
        ? children.props.children
        : Array.isArray(children.props.children)
          ? children.props.children.join('')
          : ''

    return <CodeBlock language={language}>{codeContent}</CodeBlock>
  }

  return <pre>{children}</pre>
}

export function InlineCode({ children }: { children: string }) {
  return (
    <code className="font-mono text-sm px-1.5 py-0.5 rounded bg-[var(--color-accent-light)] text-[var(--color-accent)]">
      {children}
    </code>
  )
}
