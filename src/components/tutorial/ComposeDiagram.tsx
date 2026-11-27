import { useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'

export type DiagramType =
  | 'phases'
  | 'constraints'
  | 'modifier-order'
  | 'udf'
  | 'recomposition-tree'
  | 'side-effects-lifecycle'
  | 'lazy-viewport'
  | 'navigation-stack'
  | 'animation-curves'
  | 'offline-first'
  | 'slot-table'
  | 'testing-semantics'
  | 'mvvm-vs-mvi'

interface ComposeDiagramProps {
  type: DiagramType
  caption?: string
}

export function ComposeDiagram({ type, caption }: ComposeDiagramProps) {
  return (
    <figure className="my-7 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 sm:p-5 overflow-hidden">
      <DiagramContent type={type} />
      {caption && (
        <figcaption className="mt-3 text-xs text-center text-[var(--color-fg-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

function DiagramContent({ type }: { type: DiagramType }) {
  switch (type) {
    case 'phases':
      return <PhasesDiagram />
    case 'constraints':
      return <ConstraintsDiagram />
    case 'modifier-order':
      return <ModifierOrderDiagram />
    case 'udf':
      return <UdfDiagram />
    case 'recomposition-tree':
      return <RecompositionTreeDiagram />
    case 'side-effects-lifecycle':
      return <SideEffectsDiagram />
    case 'lazy-viewport':
      return <LazyViewportDiagram />
    case 'navigation-stack':
      return <NavigationStackDiagram />
    case 'animation-curves':
      return <AnimationCurvesDiagram />
    case 'offline-first':
      return <OfflineFirstDiagram />
    case 'slot-table':
      return <SlotTableDiagram />
    case 'testing-semantics':
      return <TestingSemanticsDiagram />
    case 'mvvm-vs-mvi':
      return <MvvmVsMviDiagram />
  }
}

function PhasesDiagram() {
  const [mode, setMode] = useState<'state' | 'offset' | 'graphics'>('state')

  const phases = [
    {
      name: '1. Composition',
      desc: 'Executes @Composable functions and updates the slot table',
      runs: mode === 'state',
    },
    {
      name: '2. Layout',
      desc: 'Measures children once and places them in coordinates',
      runs: mode === 'state' || mode === 'offset',
    },
    {
      name: '3. Drawing',
      desc: 'Records Canvas draw commands and GPU layers',
      runs: true,
    },
  ]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          3-Phase Frame Pipeline
        </span>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'state', label: 'Text State Change' },
            { id: 'offset', label: 'Modifier.offset { }' },
            { id: 'graphics', label: 'graphicsLayer { }' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id as 'state' | 'offset' | 'graphics')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                mode === btn.id
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:text-[var(--color-fg)]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {phases.map((p) => (
          <div
            key={p.name}
            className={`p-3 rounded-xl border transition-all ${
              p.runs
                ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
                : 'border-[var(--color-border)] bg-[var(--color-bg-subtle)]/40 opacity-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-bold text-[var(--color-fg)]">{p.name}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${
                  p.runs
                    ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                    : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-subtle)]'
                }`}
              >
                {p.runs ? 'RUNS' : 'SKIPPED'}
              </span>
            </div>
            <p className="text-[11.5px] text-[var(--color-fg-muted)] !my-0">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-xs text-[var(--color-fg-muted)] bg-[var(--color-bg-subtle)] px-3 py-2 rounded-lg">
        {mode === 'state' && 'Reading state during Composition re-runs Composition → Layout → Drawing.'}
        {mode === 'offset' && 'Reading state inside Modifier.offset { IntOffset(...) } skips Composition and jumps straight to Layout.'}
        {mode === 'graphics' && 'Reading state inside graphicsLayer { alpha = ... } skips both Composition and Layout — updating directly on GPU Draw.'}
      </div>
    </div>
  )
}

function ConstraintsDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Single-Pass Layout: Constraints Down, Sizes Up
      </div>
      <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Compose layout constraints diagram">
        <defs>
          <marker id="compose-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-accent)" />
          </marker>
        </defs>

        <rect x="16" y="16" width="186" height="58" rx="10" fill="var(--color-bg-subtle)" stroke="var(--color-border-strong)" strokeWidth="1.5" />
        <text x="109" y="40" textAnchor="middle" fill="var(--color-fg)" fontSize="12.5" fontWeight="700">Parent (Row / Box)</text>
        <text x="109" y="59" textAnchor="middle" fill="var(--color-fg-muted)" fontSize="11">maxWidth = 360.dp</text>

        <rect x="247" y="16" width="186" height="58" rx="10" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="1.5" />
        <text x="340" y="40" textAnchor="middle" fill="var(--color-fg)" fontSize="12.5" fontWeight="700">Child (ProductCard)</text>
        <text x="340" y="59" textAnchor="middle" fill="var(--color-accent)" fontSize="11">Measures once → 328×120</text>

        <rect x="478" y="16" width="186" height="58" rx="10" fill="var(--color-bg-subtle)" stroke="var(--color-border-strong)" strokeWidth="1.5" />
        <text x="571" y="40" textAnchor="middle" fill="var(--color-fg)" fontSize="12.5" fontWeight="700">Placement</text>
        <text x="571" y="59" textAnchor="middle" fill="var(--color-fg-muted)" fontSize="11">placeable.place(x, y)</text>

        <line x1="202" y1="45" x2="241" y2="45" stroke="var(--color-accent)" strokeWidth="2" markerEnd="url(#compose-arrow)" />
        <line x1="433" y1="45" x2="472" y2="45" stroke="var(--color-accent)" strokeWidth="2" markerEnd="url(#compose-arrow)" />

        <rect x="16" y="94" width="648" height="68" rx="10" fill="var(--color-bg-subtle)" stroke="var(--color-border)" strokeWidth="1" />
        <text x="32" y="116" fill="var(--color-fg)" fontSize="11.5" fontWeight="600">
          1. Parent passes Constraints(minW, maxW, minH, maxH) down
        </text>
        <text x="32" y="134" fill="var(--color-fg-muted)" fontSize="11.5">
          2. Child measures once and returns Placeable(width, height) up
        </text>
        <text x="32" y="152" fill="var(--color-fg-muted)" fontSize="11.5">
          3. Parent calls placeable.place(x, y) inside layout(width, height) &#123; &#125;
        </text>
      </svg>
    </div>
  )
}

function ModifierOrderDiagram() {
  const [order, setOrder] = useState<'padding-first' | 'bg-first'>('padding-first')
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Modifier Chain Order
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setOrder('padding-first')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
              order === 'padding-first'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            .padding().background()
          </button>
          <button
            type="button"
            onClick={() => setOrder('bg-first')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
              order === 'bg-first'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            .background().padding()
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="p-4 rounded-xl bg-[var(--color-bg-subtle)] flex items-center justify-center min-h-[112px]">
          {order === 'padding-first' ? (
            <div className="border-2 border-dashed border-amber-500/70 p-4 rounded-xl">
              <div className="px-4 py-2 rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-xs font-bold">
                Buy Glasses
              </div>
            </div>
          ) : (
            <div className="bg-[var(--color-accent)] p-4 rounded-xl">
              <div className="px-3 py-1.5 rounded bg-black/15 text-[var(--color-accent-fg)] text-xs font-bold border border-white/25">
                Buy Glasses
              </div>
            </div>
          )}
        </div>

        <div className="text-xs space-y-1.5 text-[var(--color-fg-muted)]">
          <p className="!my-0 font-semibold text-[var(--color-fg)]">
            {order === 'padding-first'
              ? 'Outer spacing: padding wraps background'
              : 'Inner spacing: background wraps padding'}
          </p>
          <p className="!my-0">
            {order === 'padding-first'
              ? 'padding(16.dp) shrinks bounds first; background() paints only the inner box. A trailing clickable() hits only the inner pill.'
              : 'background() fills the outer box first; padding(16.dp) insets the Text inside it. Putting clickable() before padding covers the whole pill.'}
          </p>
        </div>
      </div>
    </div>
  )
}

function UdfDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Unidirectional Data Flow (State Down, Events Up)
      </div>
      <svg viewBox="0 0 680 165" className="w-full h-auto" role="img" aria-label="Unidirectional Data Flow diagram">
        <defs>
          <marker id="udf-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-accent)" />
          </marker>
          <marker id="udf-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
        </defs>

        <rect x="20" y="34" width="176" height="68" rx="12" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="1.5" />
        <text x="108" y="63" textAnchor="middle" fill="var(--color-fg)" fontSize="12.5" fontWeight="700">ViewModel / Reducer</text>
        <text x="108" y="83" textAnchor="middle" fill="var(--color-accent)" fontSize="11">StateFlow&lt;UiState&gt;</text>

        <rect x="252" y="34" width="176" height="68" rx="12" fill="var(--color-bg-subtle)" stroke="var(--color-border-strong)" strokeWidth="1.5" />
        <text x="340" y="63" textAnchor="middle" fill="var(--color-fg)" fontSize="12.5" fontWeight="700">@Composable UI</text>
        <text x="340" y="83" textAnchor="middle" fill="var(--color-fg-muted)" fontSize="11">Renders immutable State</text>

        <rect x="484" y="34" width="176" height="68" rx="12" fill="var(--color-bg-subtle)" stroke="var(--color-border-strong)" strokeWidth="1.5" />
        <text x="572" y="63" textAnchor="middle" fill="var(--color-fg)" fontSize="12.5" fontWeight="700">User Interaction</text>
        <text x="572" y="83" textAnchor="middle" fill="var(--color-fg-muted)" fontSize="11">Tap Filter / Add to Cart</text>

        <line x1="196" y1="68" x2="246" y2="68" stroke="var(--color-accent)" strokeWidth="2.2" markerEnd="url(#udf-green)" />
        <text x="221" y="58" textAnchor="middle" fill="var(--color-accent)" fontSize="10" fontWeight="700">State</text>

        <line x1="428" y1="68" x2="478" y2="68" stroke="var(--color-fg-muted)" strokeWidth="2" markerEnd="url(#udf-green)" />

        <path d="M 572 102 Q 340 152 114 106" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#udf-amber)" />
        <text x="340" y="148" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">
          Events / Intents ↑ (onIntent / onFilterChange)
        </text>
      </svg>
    </div>
  )
}

function RecompositionTreeDiagram() {
  const [target, setTarget] = useState<'cart' | 'item2'>('cart')
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Scoped Recomposition Tree
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTarget('cart')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              target === 'cart'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Update cartCount
          </button>
          <button
            type="button"
            onClick={() => setTarget('item2')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              target === 'item2'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Wishlist Frame #2
          </button>
        </div>
      </div>

      {/* Connected Parent -> Child Tree */}
      <div className="flex flex-col items-center space-y-2 text-center">
        <div className="px-4 py-2 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-subtle)] text-xs">
          <span className="font-bold text-[var(--color-fg)]">CatalogScreen</span>{' '}
          <span className="text-[var(--color-fg-subtle)] font-mono">(does not read leaf state → SKIPPED)</span>
        </div>

        <div className="h-3 w-px bg-[var(--color-border-strong)]" />

        <div className="w-full grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          {[
            { name: 'TopToolbar', reads: 'reads cartCount', active: target === 'cart' },
            { name: 'Frame #1', reads: 'product1 (stable)', active: false },
            { name: 'Frame #2', reads: 'product2 (stable)', active: target === 'item2' },
            { name: 'Frame #3', reads: 'product3 (stable)', active: false },
          ].map((node) => (
            <div
              key={node.name}
              className={`p-3 rounded-xl border transition-colors ${
                node.active
                  ? 'border-amber-500 bg-amber-500/12'
                  : 'border-[var(--color-accent-ring)] bg-[var(--color-accent-light)]'
              }`}
            >
              <div className="text-xs font-bold text-[var(--color-fg)]">{node.name}</div>
              <div className="text-[10px] text-[var(--color-fg-muted)] mt-0.5">{node.reads}</div>
              <div
                className={`mt-2 inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  node.active
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'
                }`}
              >
                {node.active ? 'RECOMPOSED' : 'SKIPPED'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SideEffectsDiagram() {
  const rows = [
    {
      api: 'LaunchedEffect(key)',
      enter: 'Launches coroutine',
      recompose: 'Skipped (unless key changes)',
      keyChange: 'Cancels old → Launches new',
      leave: 'Cancels coroutine',
    },
    {
      api: 'DisposableEffect(key)',
      enter: 'Runs setup block',
      recompose: 'Skipped (unless key changes)',
      keyChange: 'Runs onDispose → New setup',
      leave: 'Runs onDispose',
    },
    {
      api: 'SideEffect { }',
      enter: 'Runs after commit',
      recompose: 'Runs after EVERY commit',
      keyChange: 'Runs after commit',
      leave: 'Does not run',
    },
  ]

  return (
    <div className="space-y-2.5 overflow-x-auto">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Side-Effect Lifecycle Timeline
      </div>
      <table className="w-full text-xs !my-0">
        <thead>
          <tr>
            <th>Effect API</th>
            <th>Enter Composition</th>
            <th>Recomposition</th>
            <th>Key Changes</th>
            <th>Leave Composition</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.api}>
              <td className="font-mono font-semibold text-[var(--color-accent)]">{r.api}</td>
              <td>{r.enter}</td>
              <td>{r.recompose}</td>
              <td>{r.keyChange}</td>
              <td>{r.leave}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function LazyViewportDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        LazyColumn Viewport + Subcomposition + Node Pool
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="font-bold text-[var(--color-fg)] mb-1">1. Prefetch Buffer</div>
          <p className="text-[11px] text-[var(--color-fg-muted)] !my-0">
            Items just off-screen are pre-composed between frames to prevent scroll hitches.
          </p>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)]">
          <div className="font-bold text-[var(--color-accent)] mb-1">2. Visible Viewport</div>
          <p className="text-[11px] text-[var(--color-fg)] !my-0">
            Only visible rows (5–8 cards) are measured and drawn on screen at 60/120fps.
          </p>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="font-bold text-[var(--color-fg)] mb-1">3. Reusable Node Pool</div>
          <p className="text-[11px] text-[var(--color-fg-muted)] !my-0">
            Off-screen LayoutNodes (matched by contentType &amp; key) are recycled cleanly.
          </p>
        </div>
      </div>
    </div>
  )
}

function NavigationStackDiagram() {
  const [stack, setStack] = useState<string[]>(['HomeRoute', 'CatalogRoute', 'DetailRoute(42)'])

  const pushCheckout = () => {
    setStack((s) => (s.includes('CheckoutDialog') ? s : [...s, 'CheckoutDialog']))
  }
  const popToHome = () => {
    setStack(['HomeRoute'])
  }
  const reset = () => {
    setStack(['HomeRoute', 'CatalogRoute', 'DetailRoute(42)'])
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          NavController Back Stack Simulator
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={pushCheckout}
            className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--color-accent)] text-[var(--color-accent-fg)]"
          >
            navigate(Checkout)
          </button>
          <button
            type="button"
            onClick={popToHome}
            className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-[var(--color-fg)]"
          >
            popBackStack&lt;Home&gt;()
          </button>
          <button
            type="button"
            onClick={reset}
            className="px-2 py-1 rounded-lg text-[11px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {stack.map((route, idx) => (
          <div key={route} className="flex items-center gap-2">
            <span
              className={`px-3 py-1.5 rounded-lg font-mono text-xs border ${
                idx === stack.length - 1
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-bold'
                  : 'border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)]'
              }`}
            >
              {route}
            </span>
            {idx < stack.length - 1 && (
              <span className="text-[var(--color-fg-subtle)] text-xs">→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function AnimationCurvesDiagram() {
  const [playing, setPlaying] = useState(false)

  const trigger = () => {
    setPlaying(false)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setPlaying(true))
    })
  }

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          AnimationSpec Timing Curves
        </span>
        <button
          type="button"
          onClick={trigger}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[var(--color-accent)] text-[var(--color-accent-fg)]"
        >
          {playing ? <RotateCcw size={12} /> : <Play size={12} />}
          <span>{playing ? 'Replay' : 'Animate'}</span>
        </button>
      </div>

      <div className="space-y-2.5 text-xs">
        {[
          {
            label: 'spring (bouncy)',
            timing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            duration: '650ms',
          },
          {
            label: 'tween (FastOutSlowIn)',
            timing: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
            duration: '500ms',
          },
          {
            label: 'tween (Linear)',
            timing: 'linear',
            duration: '500ms',
          },
        ].map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-[var(--color-fg-muted)]">
              <span>{item.label}</span>
              <span>{item.duration}</span>
            </div>
            <div className="relative h-7 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border)] overflow-hidden">
              <div
                className="absolute top-1 w-5 h-5 rounded-md bg-[var(--color-accent)]"
                style={{
                  left: playing ? 'calc(100% - 26px)' : '6px',
                  transitionProperty: 'left',
                  transitionDuration: playing ? item.duration : '0ms',
                  transitionTimingFunction: item.timing,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function OfflineFirstDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Offline-First Data Pipeline: Room as Single Source of Truth
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-center text-center text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
          <div className="font-bold text-[var(--color-fg)]">Retrofit API</div>
          <div className="text-[10px] text-[var(--color-fg-muted)] mt-1">Remote Lenskart JSON</div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent-ring)] bg-[var(--color-accent-light)]">
          <div className="font-bold text-[var(--color-accent)]">Room DB</div>
          <div className="text-[10px] text-[var(--color-fg-muted)] mt-1">Source of Truth Flow&lt;List&gt;</div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
          <div className="font-bold text-[var(--color-fg)]">ViewModel</div>
          <div className="text-[10px] text-[var(--color-fg-muted)] mt-1">stateIn(WhileSubscribed)</div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)]">
          <div className="font-bold text-[var(--color-accent)]">Compose UI</div>
          <div className="text-[10px] text-[var(--color-fg)] mt-1">collectAsStateWithLifecycle()</div>
        </div>
      </div>
    </div>
  )
}

function SlotTableDiagram() {
  return (
    <div className="space-y-2.5">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Slot Table Gap Buffer
      </div>
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
        {['Group: Column', 'Slot: remember(query)', 'Group: Text', '← GAP →', 'Group: LazyColumn', 'Slot: LazyListState'].map(
          (cell) => {
            const isGap = cell.includes('GAP')
            return (
              <div
                key={cell}
                className={`px-2.5 py-1.5 rounded-lg border ${
                  isGap
                    ? 'border-dashed border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-bold'
                    : 'border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[var(--color-fg)]'
                }`}
              >
                {cell}
              </div>
            )
          }
        )}
      </div>
      <p className="text-xs text-[var(--color-fg-muted)] !my-0">
        Moving the gap to an edit point takes O(1) amortized time, avoiding full array shifts during conditional UI updates.
      </p>
    </div>
  )
}

function TestingSemanticsDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Parallel Trees: UI Layout Tree vs Semantics Tree
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-1">
          <div className="font-bold text-[var(--color-fg)]">UI Layout Tree (Drawing)</div>
          <div className="font-mono text-[11px] text-[var(--color-fg-muted)]">
            Card → Row → [AsyncImage, Column(Text, Text)]
          </div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] space-y-1">
          <div className="font-bold text-[var(--color-accent)]">Semantics Tree (Tests + TalkBack)</div>
          <div className="font-mono text-[11px] text-[var(--color-fg)]">
            Merged Node: role=Button, label="Ray-Ban Aviator, ₹12,999, In stock"
          </div>
        </div>
      </div>
    </div>
  )
}

function MvvmVsMviDiagram() {
  return (
    <div className="space-y-2.5 overflow-x-auto">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        MVVM vs MVI Architecture Comparison
      </div>
      <table className="w-full text-xs !my-0">
        <thead>
          <tr>
            <th>Dimension</th>
            <th>MVVM (ViewModel + StateFlow)</th>
            <th>MVI (Intent + Reducer + Single State)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">State Shape</td>
            <td>One or more StateFlow properties</td>
            <td>Single immutable UiState data class</td>
          </tr>
          <tr>
            <td className="font-semibold">Actions</td>
            <td>Direct ViewModel methods (loadProducts())</td>
            <td>Sealed Intent / Action hierarchy (onIntent(...))</td>
          </tr>
          <tr>
            <td className="font-semibold">Best For</td>
            <td>Simple to medium screens, rapid iteration</td>
            <td>Complex stateful screens (filters, checkout, cart)</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
