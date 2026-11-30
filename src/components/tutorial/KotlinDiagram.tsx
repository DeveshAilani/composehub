import { useState } from 'react'

export type KotlinDiagramType =
  | 'type-hierarchy'
  | 'null-safety-flow'
  | 'scope-functions'
  | 'init-order'
  | 'variance-pecs'
  | 'collections-vs-sequence'
  | 'inline-bytecode'
  | 'reified-erasure'
  | 'static-vs-dynamic-dispatch'
  | 'coroutines-job-tree'
  | 'flow-streams-matrix'
  | 'value-class-boxing'
  | 'anonymous-vs-lambda-return'
  | 'jvm-art-memory'
  | 'data-class-equals-internals'
  | 'kotlin-compiler-pipeline'

interface KotlinDiagramProps {
  type: KotlinDiagramType
  caption?: string
}

export function KotlinDiagram({ type, caption }: KotlinDiagramProps) {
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

function DiagramContent({ type }: { type: KotlinDiagramType }) {
  switch (type) {
    case 'type-hierarchy':
      return <TypeHierarchyDiagram />
    case 'null-safety-flow':
      return <NullSafetyDiagram />
    case 'scope-functions':
      return <ScopeFunctionsDiagram />
    case 'init-order':
      return <InitOrderDiagram />
    case 'variance-pecs':
      return <VariancePecsDiagram />
    case 'collections-vs-sequence':
      return <CollectionsVsSequenceDiagram />
    case 'inline-bytecode':
      return <InlineBytecodeDiagram />
    case 'reified-erasure':
      return <ReifiedErasureDiagram />
    case 'static-vs-dynamic-dispatch':
      return <StaticVsDynamicDispatchDiagram />
    case 'coroutines-job-tree':
      return <CoroutinesJobTreeDiagram />
    case 'flow-streams-matrix':
      return <FlowStreamsMatrixDiagram />
    case 'value-class-boxing':
      return <ValueClassBoxingDiagram />
    case 'anonymous-vs-lambda-return':
      return <AnonymousVsLambdaReturnDiagram />
    case 'jvm-art-memory':
      return <JvmArtMemoryDiagram />
    case 'data-class-equals-internals':
      return <DataClassEqualsInternalsDiagram />
    case 'kotlin-compiler-pipeline':
      return <KotlinCompilerPipelineDiagram />
  }
}

function TypeHierarchyDiagram() {
  const [selected, setSelected] = useState<'any' | 'unit' | 'nothing'>('nothing')

  const details = {
    any: {
      title: 'Any vs Any? (Root of All Types)',
      jvm: 'Maps to java.lang.Object in JVM bytecode.',
      rule: 'Every non-null class (including Int and Unit) inherits from Any. Any? is the true top type because Any is a subtype of Any?.',
      example: 'fun log(item: Any) { /* accepts Int, String, User — never null */ }',
    },
    unit: {
      title: 'Unit (Singleton "No Meaningful Value")',
      jvm: 'Compiles to JVM void for regular functions, or kotlin.Unit singleton in generics.',
      rule: 'Unlike Java void, Unit is a real object (with 1 instance), so Function1<String, Unit> works cleanly in generic lambdas.',
      example: 'val onClick: () -> Unit = { println("Tapped") }',
    },
    nothing: {
      title: 'Nothing (Bottom Type — Zero Instances)',
      jvm: 'Compiles to Void (never returns normally).',
      rule: 'Nothing is a subtype of EVERY type (including Int, User, and Nothing?). Throwing or infinite loops return Nothing, enabling `val x = name ?: return`.',
      example: 'fun fail(msg: String): Nothing = throw IllegalStateException(msg)',
    },
  }

  const active = details[selected]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Kotlin Type Hierarchy (Top to Bottom)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['any', 'unit', 'nothing'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${
                selected === key
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:text-[var(--color-fg)]'
              }`}
            >
              {key === 'any' ? 'Any / Any?' : key === 'unit' ? 'Unit' : 'Nothing'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="font-mono font-bold text-[var(--color-fg)]">Any? (Top)</div>
          <div className="text-[11px] text-[var(--color-fg-muted)] mt-1">
            Any ← Int, String, Unit
          </div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="font-mono font-bold text-[var(--color-fg)]">String ⊂ String?</div>
          <div className="text-[11px] text-[var(--color-fg-muted)] mt-1">
            Non-null is a subtype of Nullable
          </div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)]">
          <div className="font-mono font-bold text-[var(--color-accent)]">Nothing (Bottom)</div>
          <div className="text-[11px] text-[var(--color-fg)] mt-1">
            Subtype of every type (null is Nothing?)
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/60 space-y-1.5 text-xs">
        <div className="font-bold text-[var(--color-fg)]">{active.title}</div>
        <div className="text-[var(--color-fg-muted)]">{active.rule}</div>
        <div className="text-[11px] font-mono text-[var(--color-accent)]">JVM: {active.jvm}</div>
        <div className="font-mono text-[11px] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg px-2.5 py-1.5 text-[var(--color-fg)]">
          {active.example}
        </div>
      </div>
    </div>
  )
}

function NullSafetyDiagram() {
  const [scenario, setScenario] = useState<'default' | 'early' | 'invariant' | 'avoid'>('default')

  const cases = {
    default: {
      label: 'Fallback Value',
      op: '?. + ?:',
      code: 'val label = product.discountTag ?: "Standard"',
      why: 'Safe call skips null safely; Elvis (?:) supplies a non-null fallback in one expression.',
    },
    early: {
      label: 'Early Return',
      op: '?: return',
      code: 'val user = currentUser ?: return',
      why: 'Because `return` has type Nothing, `user` is smart-cast to non-null for the rest of the function!',
    },
    invariant: {
      label: 'Precondition Fail',
      op: 'requireNotNull()',
      code: 'val id = requireNotNull(args.productId) { "Missing productId" }',
      why: 'Fails fast with a contextual IllegalArgumentException instead of a bare NullPointerException.',
    },
    avoid: {
      label: 'Avoid !! Trap',
      op: '!! (Danger)',
      code: '// ❌ user!!.profile!!.name  -> crashes with NPE at runtime',
      why: 'Only ever use `!!` in tests or when an external invariant guarantees non-nullability immediately before.',
    },
  }

  const c = cases[scenario]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Null-Safety Decision Guide
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(cases) as Array<keyof typeof cases>).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setScenario(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                scenario === k
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
              }`}
            >
              {cases[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-2 text-xs">
        <div className="inline-block px-2 py-0.5 rounded bg-[var(--color-accent-light)] text-[var(--color-accent)] font-mono font-bold text-[11px]">
          Operator: {c.op}
        </div>
        <div className="font-mono text-[11.5px] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-[var(--color-fg)] overflow-x-auto">
          {c.code}
        </div>
        <p className="text-[var(--color-fg-muted)] !my-0">{c.why}</p>
      </div>
    </div>
  )
}

function ScopeFunctionsDiagram() {
  const [fn, setFn] = useState<'let' | 'run' | 'with' | 'apply' | 'also'>('apply')

  const data = {
    let: {
      receiver: 'it (argument)',
      returns: 'Lambda Result',
      extension: 'Yes (T.let)',
      bestFor: 'Null checks (`user?.let { ... }`) and transforming an object into another type.',
      code: 'val length = query?.trim()?.let { it.length } ?: 0',
    },
    run: {
      receiver: 'this (receiver)',
      returns: 'Lambda Result',
      extension: 'Yes (T.run) & non-ext',
      bestFor: 'Object configuration PLUS computing a derived result at the end.',
      code: 'val summary = order.run { calculateTax(); "$id: ₹$total" }',
    },
    with: {
      receiver: 'this (receiver)',
      returns: 'Lambda Result',
      extension: 'No (with(obj))',
      bestFor: 'Grouping multiple calls on an already non-null object (e.g., Canvas / ViewHolder).',
      code: 'with(binding) { title.text = frame.name; price.text = frame.price }',
    },
    apply: {
      receiver: 'this (receiver)',
      returns: 'Context Object (this)',
      extension: 'Yes (T.apply)',
      bestFor: 'Initializing/configuring builder objects (Intent, OkHttp Request, Dialog).',
      code: 'val intent = Intent(ctx, DetailActivity::class.java).apply { putExtra("id", 42) }',
    },
    also: {
      receiver: 'it (argument)',
      returns: 'Context Object (it)',
      extension: 'Yes (T.also)',
      bestFor: 'Side effects without changing the chain (logging, analytics, caching).',
      code: 'return repo.createOrder(cart).also { analytics.logOrder(it.id) }',
    },
  }

  const active = data[fn]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          5 Scope Functions Decision Matrix
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['let', 'run', 'with', 'apply', 'also'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFn(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${
                fn === k
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)] hover:text-[var(--color-fg)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="text-[10px] uppercase tracking-wide text-[var(--color-fg-subtle)]">
            Object Reference
          </div>
          <div className="font-mono font-bold text-[var(--color-fg)] mt-0.5">{active.receiver}</div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)]">
          <div className="text-[10px] uppercase tracking-wide text-[var(--color-accent)]">
            Return Value
          </div>
          <div className="font-mono font-bold text-[var(--color-fg)] mt-0.5">{active.returns}</div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="text-[10px] uppercase tracking-wide text-[var(--color-fg-subtle)]">
            Extension Function?
          </div>
          <div className="font-mono font-bold text-[var(--color-fg)] mt-0.5">{active.extension}</div>
        </div>
      </div>

      <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/60 space-y-2 text-xs">
        <p className="!my-0 text-[var(--color-fg-muted)]">
          <strong className="text-[var(--color-fg)]">Use for:</strong> {active.bestFor}
        </p>
        <div className="font-mono text-[11px] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg px-2.5 py-1.5 text-[var(--color-accent)] overflow-x-auto">
          {active.code}
        </div>
      </div>
    </div>
  )
}

function InitOrderDiagram() {
  const [step, setStep] = useState(0)
  const steps = [
    { label: '1. Primary Constructor Call', detail: 'Arguments evaluated and passed to primary constructor.' },
    { label: '2. Property Initializer #1', detail: 'Top-to-bottom: `val upper = name.uppercase()` executes.' },
    { label: '3. First init { } Block', detail: 'Executes before later properties/init blocks in file order.' },
    { label: '4. Property Initializer #2', detail: 'Properties declared below init #1 initialize next.' },
    { label: '5. Second init { } Block', detail: 'Remaining init blocks run top-to-bottom.' },
    { label: '6. Secondary Constructor Body', detail: 'Runs LAST after `: this(...)` finishes all init blocks!' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Class Initialization Execution Order
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setStep((s) => (s + 1) % steps.length)}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[var(--color-accent)] text-[var(--color-accent-fg)]"
          >
            Next Step ({step + 1}/{steps.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        {steps.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setStep(idx)}
            className={`text-left p-2.5 rounded-xl border transition-colors ${
              idx === step
                ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
                : 'border-[var(--color-border)] bg-[var(--color-bg-subtle)]/40 opacity-75 hover:opacity-100'
            }`}
          >
            <div className="font-semibold text-[var(--color-fg)]">{s.label}</div>
            <div className="text-[11px] text-[var(--color-fg-muted)] mt-0.5">{s.detail}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

function VariancePecsDiagram() {
  const [mode, setMode] = useState<'out' | 'in' | 'invariant'>('out')

  const modes = {
    out: {
      title: 'Covariance: Producer<out T> (Java: ? extends T)',
      memory: 'out = Output only (Producer) → Safe to read T, forbidden to write T.',
      assignment: 'val animals: Producer<Animal> = dogProducer  // ✅ COMPILES',
      rule: 'A Producer<Dog> only ever returns Dogs, which are valid Animals.',
    },
    in: {
      title: 'Contravariance: Consumer<in T> (Java: ? super T)',
      memory: 'in = Input only (Consumer) → Safe to pass T in, cannot return T.',
      assignment: 'val dogSink: Consumer<Dog> = animalConsumer  // ✅ COMPILES',
      rule: 'A Consumer<Animal> knows how to handle any Animal, so feeding it a Dog is safe.',
    },
    invariant: {
      title: 'Invariance: MutableBox<T>',
      memory: 'Neither in nor out → Both reads and writes allowed, exact type required.',
      assignment: 'val box: MutableList<Animal> = mutableListOf<Dog>()  // ❌ COMPILE ERROR',
      rule: 'If this compiled, you could write a Cat into a Dog list—causing heap pollution!',
    },
  }

  const m = modes[mode]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Generics Variance (PECS Mnemonic)
        </span>
        <div className="flex gap-1.5">
          {(['out', 'in', 'invariant'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                mode === k
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
              }`}
            >
              {k === 'out' ? 'out (Producer)' : k === 'in' ? 'in (Consumer)' : 'Invariant'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-2 text-xs">
        <div className="font-bold text-[var(--color-fg)]">{m.title}</div>
        <div className="text-[var(--color-accent)] font-medium">{m.memory}</div>
        <div className="font-mono text-[11px] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-[var(--color-fg)] overflow-x-auto">
          {m.assignment}
        </div>
        <p className="!my-0 text-[var(--color-fg-muted)]">{m.rule}</p>
      </div>
    </div>
  )
}

function CollectionsVsSequenceDiagram() {
  const [kind, setKind] = useState<'list' | 'sequence'>('sequence')

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Eager Iterable vs Lazy Sequence Execution
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setKind('list')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              kind === 'list'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            List (Eager / Vertical)
          </button>
          <button
            type="button"
            onClick={() => setKind('sequence')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              kind === 'sequence'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Sequence (Lazy / Horizontal)
          </button>
        </div>
      </div>

      {kind === 'list' ? (
        <div className="p-3.5 rounded-xl border border-amber-500/40 bg-amber-500/5 space-y-2 text-xs">
          <div className="font-bold text-[var(--color-fg)]">
            Eager Pipeline: `list.map &#123; ... &#125;.filter &#123; ... &#125;.first()` (4 items)
          </div>
          <div className="font-mono text-[11px] text-[var(--color-fg-muted)] space-y-1">
            <div>Step 1 (map ALL 4 items) → allocates temp List #1 [A, B, C, D]</div>
            <div>Step 2 (filter ALL 4 items) → allocates temp List #2 [B, C]</div>
            <div>Step 3 (first) → returns B (8 operations + 2 intermediate lists!)</div>
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] space-y-2 text-xs">
          <div className="font-bold text-[var(--color-fg)]">
            Lazy Pipeline: `list.asSequence().map &#123; ... &#125;.filter &#123; ... &#125;.first()`
          </div>
          <div className="font-mono text-[11px] text-[var(--color-fg)] space-y-1">
            <div>Item 1: map → filter (false, dropped)</div>
            <div>Item 2: map → filter (true) → first() STOPS IMMEDIATELY!</div>
            <div className="text-[var(--color-accent)] font-semibold">
              Only 4 operations total, ZERO intermediate lists allocated!
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function InlineBytecodeDiagram() {
  const [inlined, setInlined] = useState(true)

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Regular Higher-Order Function vs inline
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setInlined(false)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              !inlined
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Normal fun
          </button>
          <button
            type="button"
            onClick={() => setInlined(true)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              inlined
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            inline fun
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="font-bold text-[var(--color-fg)] mb-1">Generated Callsite</div>
          <pre className="!m-0 !p-2 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[11px] font-mono text-[var(--color-fg)] overflow-x-auto">
            {inlined
              ? '// Bytecode copied directly:\nval start = System.nanoTime()\nfetchCatalog()\nlog(System.nanoTime() - start)'
              : '// Allocates Function0 object:\nmeasure(new Function0() {\n  public Object invoke() { ... }\n});'}
          </pre>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-1.5">
          <div className="font-bold text-[var(--color-fg)]">Runtime Effect</div>
          <div className="text-[var(--color-fg-muted)]">
            {inlined
              ? 'Zero Function object allocation, zero virtual dispatch, enables `reified` types and non-local `return`.'
              : 'Creates anonymous Function instance on heap (extra GC pressure if called inside tight loops).'}
          </div>
        </div>
      </div>
    </div>
  )
}

function ReifiedErasureDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        How inline + reified Defeats JVM Type Erasure
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl border border-rose-500/35 bg-rose-500/5 space-y-1">
          <div className="font-bold text-rose-500">Normal Generic (Erased at Runtime)</div>
          <div className="font-mono text-[11px] text-[var(--color-fg)]">
            fun &lt;T&gt; parse(json: String) → JVM sees `Object`
          </div>
          <div className="text-[11px] text-[var(--color-fg-muted)]">
            `T::class.java` fails to compile because type `T` is erased.
          </div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] space-y-1">
          <div className="font-bold text-[var(--color-accent)]">inline + reified (Substituted)</div>
          <div className="font-mono text-[11px] text-[var(--color-fg)]">
            inline fun &lt;reified T&gt; parse(json: String)
          </div>
          <div className="text-[11px] text-[var(--color-fg)]">
            At callsite `parse&lt;User&gt;(j)`, compiler pastes `User::class.java` directly!
          </div>
        </div>
      </div>
    </div>
  )
}

function StaticVsDynamicDispatchDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Extension Functions Are Statically Dispatched
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-1.5">
          <div className="font-bold text-[var(--color-fg)]">Member Override (Dynamic)</div>
          <div className="font-mono text-[11px] text-[var(--color-accent)]">
            val s: Shape = Circle()
            <br />
            s.draw() → &quot;Circle&quot;
          </div>
          <p className="!my-0 text-[11px] text-[var(--color-fg-muted)]">
            Virtual table checks the <strong>runtime object</strong> (`Circle`).
          </p>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] space-y-1.5">
          <div className="font-bold text-[var(--color-fg)]">Extension Function (Static)</div>
          <div className="font-mono text-[11px] text-[var(--color-accent)]">
            val s: Shape = Circle()
            <br />
            s.label() → &quot;Shape&quot;
          </div>
          <p className="!my-0 text-[11px] text-[var(--color-fg)]">
            Compiles to `ShapeKt.label(s)`. Resolved by <strong>declared variable type</strong> (`Shape`)!
          </p>
        </div>
      </div>
    </div>
  )
}

function CoroutinesJobTreeDiagram() {
  const [supervisor, setSupervisor] = useState(false)

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Failure Propagation: Job vs SupervisorJob
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setSupervisor(false)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
              !supervisor
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Standard Job
          </button>
          <button
            type="button"
            onClick={() => setSupervisor(true)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
              supervisor
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            SupervisorJob
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center text-xs">
        <div
          className={`p-3 rounded-xl border ${
            supervisor
              ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
              : 'border-rose-500/50 bg-rose-500/10'
          }`}
        >
          <div className="font-bold text-[var(--color-fg)]">Parent Scope</div>
          <div className="text-[11px] mt-1 font-mono">
            {supervisor ? '✅ ALIVE (isolates failure)' : '❌ CANCELLED by Child A'}
          </div>
        </div>
        <div className="p-3 rounded-xl border border-rose-500 bg-rose-500/15">
          <div className="font-bold text-[var(--color-fg)]">Child A (API 1)</div>
          <div className="text-[11px] mt-1 font-mono text-rose-500">💥 Throws IOException</div>
        </div>
        <div
          className={`p-3 rounded-xl border ${
            supervisor
              ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
              : 'border-rose-500/50 bg-rose-500/10'
          }`}
        >
          <div className="font-bold text-[var(--color-fg)]">Child B (API 2)</div>
          <div className="text-[11px] mt-1 font-mono">
            {supervisor ? '✅ CONTINUES RUNNING' : '❌ CANCELLED as sibling'}
          </div>
        </div>
      </div>
    </div>
  )
}

function FlowStreamsMatrixDiagram() {
  return (
    <div className="space-y-2.5 overflow-x-auto">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Kotlin Streams Comparison Matrix
      </div>
      <table className="w-full text-xs !my-0">
        <thead>
          <tr>
            <th>Stream</th>
            <th>Hot / Cold</th>
            <th>Replay</th>
            <th>Use Case</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-mono font-semibold text-[var(--color-accent)]">Flow&lt;T&gt;</td>
            <td>Cold</td>
            <td>None (runs per collector)</td>
            <td>DB queries, network fetches, transformations</td>
          </tr>
          <tr>
            <td className="font-mono font-semibold text-[var(--color-accent)]">StateFlow&lt;T&gt;</td>
            <td>Hot</td>
            <td>1 (latest, distinctUntilChanged)</td>
            <td>Screen UiState with initial value</td>
          </tr>
          <tr>
            <td className="font-mono font-semibold text-[var(--color-accent)]">SharedFlow&lt;T&gt;</td>
            <td>Hot</td>
            <td>Configurable (default 0)</td>
            <td>Broadcast events, analytics streams</td>
          </tr>
          <tr>
            <td className="font-mono font-semibold text-[var(--color-accent)]">Channel&lt;T&gt;</td>
            <td>Hot</td>
            <td>1-to-1 delivery (queued)</td>
            <td>One-off UI effects consumed by single collector</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function ValueClassBoxingDiagram() {
  const [boxed, setBoxed] = useState(false)

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          @JvmInline value class UserId(val id: Long)
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setBoxed(false)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              !boxed
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Unboxed (Zero Cost)
          </button>
          <button
            type="button"
            onClick={() => setBoxed(true)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              boxed
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            When Boxing Happens
          </button>
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 text-xs space-y-1.5">
        {!boxed ? (
          <>
            <div className="font-mono text-[var(--color-accent)] font-bold">
              fun fetchUser(id: UserId) → Bytecode: fetchUser-hash(long id)
            </div>
            <p className="!my-0 text-[var(--color-fg-muted)]">
              Type-safe at compile time, raw primitive `long` at runtime — zero heap object allocation!
            </p>
          </>
        ) : (
          <>
            <div className="font-mono text-amber-500 font-bold">
              UserId? (nullable) · List&lt;UserId&gt; (generic) · as Identifiable (interface)
            </div>
            <p className="!my-0 text-[var(--color-fg-muted)]">
              Whenever used as nullable, generic parameter, or interface type, Kotlin allocates the `UserId` wrapper object just like `Integer` boxes `int`.
            </p>
          </>
        )}
      </div>
    </div>
  )
}

function AnonymousVsLambdaReturnDiagram() {
  const [mode, setMode] = useState<'inline-lambda' | 'labeled' | 'anonymous-fun'>('inline-lambda')

  const modes = {
    'inline-lambda': {
      label: 'inline Lambda (return)',
      code: 'listOf(1, 2, 3, 4).forEach { if (it == 3) return; print(it) }; print("Done")',
      output: '12',
      flow: 'Non-local return: because forEach is inline, bare return compiles as a return from the ENCLOSING outer function!',
      accent: 'text-amber-500',
    },
    labeled: {
      label: 'Labeled return@forEach',
      code: 'listOf(1, 2, 3, 4).forEach { if (it == 3) return@forEach; print(it) }; print("Done")',
      output: '124Done',
      flow: 'Local lambda exit: acts like "continue" in the loop — skips item 3, continues to 4, then reaches Done.',
      accent: 'text-sky-500',
    },
    'anonymous-fun': {
      label: 'Anonymous fun(it)',
      code: 'listOf(1, 2, 3, 4).forEach(fun(it) { if (it == 3) return; print(it) }); print("Done")',
      output: '124Done',
      flow: 'Local return ALWAYS: inside fun(...) { ... }, bare return ALWAYS exits ONLY the nearest fun — i.e. the anonymous function itself!',
      accent: 'text-emerald-500',
    },
  }

  const current = modes[mode]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(modes) as Array<keyof typeof modes>).map(key => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              mode === key
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            {modes[key].label}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-2 text-xs">
        <div className="font-mono text-[11px] px-2.5 py-2 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] overflow-x-auto">
          {current.code}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[var(--color-fg)]">Console Output:</span>
          <code className={`font-mono font-bold ${current.accent}`}>{current.output}</code>
        </div>
        <p className="!my-0 text-[var(--color-fg-muted)]">{current.flow}</p>
      </div>
    </div>
  )
}

function JvmArtMemoryDiagram() {
  const [view, setView] = useState<'runtime' | 'memory' | 'hotpath'>('runtime')

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setView('runtime')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            view === 'runtime'
              ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
              : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
          }`}
        >
          HotSpot JVM vs Android ART
        </button>
        <button
          type="button"
          onClick={() => setView('memory')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            view === 'memory'
              ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
              : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
          }`}
        >
          Stack vs Heap vs Native
        </button>
        <button
          type="button"
          onClick={() => setView('hotpath')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            view === 'hotpath'
              ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
              : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
          }`}
        >
          Kotlin Allocation Hotspots
        </button>
      </div>

      {view === 'runtime' && (
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/40 space-y-1.5">
            <div className="font-semibold text-[var(--color-accent)]">Desktop / Server HotSpot JVM</div>
            <p className="!my-0 text-[var(--color-fg-muted)]">
              Executes stack-based <code>.class</code> bytecode. Interprets cold code and uses C1/C2 tiered JIT compilation at runtime; stores class metadata in native Metaspace.
            </p>
          </div>
          <div className="p-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 space-y-1.5">
            <div className="font-semibold text-emerald-500">Android ART (.dex + dex2oat)</div>
            <p className="!my-0 text-[var(--color-fg-muted)]">
              D8/R8 compiles <code>.class</code> to register-based <code>.dex</code> bytecode. ART pairs fast JIT + <strong>Profile-Guided AOT (<code>dex2oat</code>)</strong> + <strong>Baseline Profiles</strong> and <strong>Zygote Copy-on-Write (COW)</strong> shared system pages.
            </p>
          </div>
        </div>
      )}

      {view === 'memory' && (
        <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/40 space-y-1">
            <div className="font-semibold text-sky-500">Thread Stack (~1 MB/thread)</div>
            <p className="!my-0 text-[var(--color-fg-muted)]">
              Stores call frames, local primitives (<code>Int</code>, <code>Boolean</code>), and object references. Zero GC needed; popped on return.
            </p>
          </div>
          <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/40 space-y-1">
            <div className="font-semibold text-amber-500">Managed Heap (Young / Old / LOS)</div>
            <p className="!my-0 text-[var(--color-fg-muted)]">
              Stores every object (<code>data class</code>, lambdas, arrays). Fast TLAB bump-pointer allocation, cleared by ART generational GC (CC/CMC).
            </p>
          </div>
          <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/40 space-y-1">
            <div className="font-semibold text-purple-500">Native / Metaspace / Code Cache</div>
            <p className="!my-0 text-[var(--color-fg-muted)]">
              Bitmaps (Android 8+ moved pixels here), NIO direct buffers, AOT <code>.oat</code> native code, and class metadata.
            </p>
          </div>
        </div>
      )}

      {view === 'hotpath' && (
        <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 text-xs space-y-1.5">
          <div className="font-semibold text-[var(--color-accent)]">Top 5 Hidden Allocations in Kotlin 60fps/120fps Paths</div>
          <ul className="!my-0 pl-4 space-y-1 text-[var(--color-fg-muted)]">
            <li><strong><code>Array&lt;Int&gt;</code> / <code>Int?</code> / <code>List&lt;Int&gt;</code></strong> boxes every number into <code>java.lang.Integer</code> — use <code>IntArray</code>.</li>
            <li><strong>Capturing non-inline lambdas</strong> allocate new <code>FunctionN</code> (and <code>Ref.*Ref</code> for <code>var</code>) per invocation.</li>
            <li><strong><code>Enum.values()</code></strong> clones a fresh array every call — use Kotlin 1.9+ <strong><code>Enum.entries</code></strong>.</li>
            <li><strong>Multi-step <code>List.filter().map()</code></strong> allocates intermediate <code>ArrayList</code> per operator — use <code>asSequence()</code> on big pipelines.</li>
            <li><strong><code>inner class</code></strong> captures implicit <code>this$0</code> outer <code>Activity</code> reference — omit <code>inner</code> unless outer state is required.</li>
          </ul>
        </div>
      )}
    </div>
  )
}

function DataClassEqualsInternalsDiagram() {
  const [tab, setTab] = useState<'generated' | 'array-trap' | 'hashmap-trap' | 'copy-leak'>('generated')

  const panels = {
    generated: {
      title: 'Compiler-Synthesized Methods (Primary Constructor Props ONLY)',
      highlight: 'equals() · hashCode() · toString() · componentN() · copy() + copy$default(..., int mask, Object marker)',
      detail: 'Properties declared inside the class body are EXCLUDED from equality, hashing, toString, and copy! copy$default uses bitmask flags to check which fields the caller passed vs preserved.',
    },
    'array-trap': {
      title: 'Trap #1: IntArray / Array<T> Reference Equality',
      highlight: 'DataWithArray(intArrayOf(1,2)) == DataWithArray(intArrayOf(1,2))  // FALSE!',
      detail: 'JVM arrays do NOT override Object.equals(). Generated data class equals() calls Intrinsics.areEqual(this.ids, other.ids) which falls back to reference equality! Always override equals/hashCode with contentEquals()/contentHashCode() or prefer ImmutableList/List.',
    },
    'hashmap-trap': {
      title: 'Trap #2: Mutating a var Key Inside HashMap / HashSet',
      highlight: 'val k = MutableKey(1); map[k] = "Lenskart"; k.id = 2; map[k]  // NULL!',
      detail: 'HashMap stores entry in bucket hash(1). Mutating k.id changes hashCode() to hash(2), so lookup searches the wrong bucket forever — entry becomes unreachable and leaks!',
    },
    'copy-leak': {
      title: 'Trap #3: private constructor + Exposed public copy()',
      highlight: 'data class Price private constructor(val amount: Int) -> price.copy(amount = -99) STILL COMPILES!',
      detail: 'Historically, generated copy() remained public even when primary constructor was private! Annotate @ConsistentCopyVisibility (or enable Kotlin 2.0/2.1 compiler flag -Xconsistent-data-class-copy-visibility) so copy() inherits constructor visibility.',
    },
  }

  const p = panels[tab]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(panels) as Array<keyof typeof panels>).map(key => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              tab === key
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            {key === 'generated'
              ? 'Bytecode Methods'
              : key === 'array-trap'
                ? 'Array == Trap'
                : key === 'hashmap-trap'
                  ? 'HashMap Key Trap'
                  : 'Copy Visibility'}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 text-xs space-y-2">
        <div className="font-semibold text-[var(--color-accent)]">{p.title}</div>
        <div className="font-mono text-[11px] px-2.5 py-1.5 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-amber-500 overflow-x-auto">
          {p.highlight}
        </div>
        <p className="!my-0 text-[var(--color-fg-muted)]">{p.detail}</p>
      </div>
    </div>
  )
}

function KotlinCompilerPipelineDiagram() {
  const [stage, setStage] = useState<'fir' | 'ir' | 'cps' | 'tailcall'>('cps')

  const stages = {
    fir: {
      title: '1. K2 Frontend (FIR — Frontend Intermediate Representation)',
      summary: 'Replaces K1 BindingContext maps. Runs RAW_FIR -> IMPORTS -> SUPER_TYPES -> TYPES -> BODY_RESOLVE in parallel passes for up to 2x faster builds and smarter dataflow smart casts.',
      output: 'Produces resolved FIR tree + @Metadata Protobuf annotation attached to every JVM .class file.',
    },
    ir: {
      title: '2. Unified Backend IR + Compose Compiler Plugin',
      summary: 'Converts FIR into unified Kotlin IR shared across JVM, Native, JS, Wasm, and Compose compiler plugins (lowering Composable functions + stability tracking directly in the Kotlin compiler release).',
      output: 'Emits JVM .class bytecode (or platform binaries) ready for D8/R8 dexing on Android.',
    },
    cps: {
      title: '3. suspend CPS State Machine Rewrite',
      summary: 'suspend fun fetchProfile(id: String): Profile becomes Object fetchProfile(String id, Continuation<? super Profile> $completion) with a generated ContinuationImpl holding int label and L$0/I$0 spill fields.',
      output: 'label=0 runs until first suspension -> returns COROUTINE_SUSPENDED to free the thread -> resumeWith invokes invokeSuspend at label=1 with spilled locals restored!',
    },
    tailcall: {
      title: '4. Tail-Call Optimization & Synchronous Fast Path',
      summary: 'If a suspend call is the VERY LAST operation (`return api.fetchProfile(id)`), the compiler skips generating a ContinuationImpl state machine wrapper and passes caller $completion directly.',
      output: 'Zero extra Continuation allocation; synchronous completion avoids heap churn completely.',
    },
  }

  const s = stages[stage]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(stages) as Array<keyof typeof stages>).map(key => (
          <button
            key={key}
            type="button"
            onClick={() => setStage(key)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              stage === key
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            {key === 'fir'
              ? 'K2 FIR'
              : key === 'ir'
                ? 'Unified IR'
                : key === 'cps'
                  ? 'suspend CPS'
                  : 'Tail-Call Path'}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 text-xs space-y-2">
        <div className="font-semibold text-[var(--color-accent)]">{s.title}</div>
        <p className="!my-0 text-[var(--color-fg)]">{s.summary}</p>
        <div className="font-mono text-[11px] px-2.5 py-1.5 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-emerald-500">
          {s.output}
        </div>
      </div>
    </div>
  )
}
