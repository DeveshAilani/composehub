import { useState } from 'react'

export type CoroutinesDiagramType =
  | 'threads-vs-coroutines'
  | 'cps-state-machine'
  | 'coroutine-context-chain'
  | 'coroutine-start-modes'
  | 'dispatchers-scheduler'
  | 'job-state-machine'
  | 'structured-concurrency-tree'
  | 'cancellable-continuation'
  | 'channel-buffer-modes'
  | 'runtest-scheduler'

interface CoroutinesDiagramProps {
  type: CoroutinesDiagramType
  caption?: string
}

export function CoroutinesDiagram({ type, caption }: CoroutinesDiagramProps) {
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

function DiagramContent({ type }: { type: CoroutinesDiagramType }) {
  switch (type) {
    case 'threads-vs-coroutines':
      return <ThreadsVsCoroutinesDiagram />
    case 'cps-state-machine':
      return <CpsStateMachineDiagram />
    case 'coroutine-context-chain':
      return <CoroutineContextChainDiagram />
    case 'coroutine-start-modes':
      return <CoroutineStartModesDiagram />
    case 'dispatchers-scheduler':
      return <DispatchersSchedulerDiagram />
    case 'job-state-machine':
      return <JobStateMachineDiagram />
    case 'structured-concurrency-tree':
      return <StructuredConcurrencyTreeDiagram />
    case 'cancellable-continuation':
      return <CancellableContinuationDiagram />
    case 'channel-buffer-modes':
      return <ChannelBufferModesDiagram />
    case 'runtest-scheduler':
      return <RunTestSchedulerDiagram />
  }
}

function ThreadsVsCoroutinesDiagram() {
  const [mode, setMode] = useState<'threads' | 'coroutines'>('coroutines')

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          OS Threads vs Coroutines Architecture
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('threads')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
              mode === 'threads'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            1,000 OS Threads
          </button>
          <button
            type="button"
            onClick={() => setMode('coroutines')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
              mode === 'coroutines'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            100,000 Coroutines
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="text-[10px] uppercase tracking-wide text-[var(--color-fg-subtle)]">
            Memory Footprint
          </div>
          <div className="font-mono font-bold text-[var(--color-fg)] mt-1">
            {mode === 'threads' ? '~1 MB native stack / thread' : 'Few hundred bytes / Continuation'}
          </div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="text-[10px] uppercase tracking-wide text-[var(--color-fg-subtle)]">
            Wait Mechanism
          </div>
          <div className="font-mono font-bold text-[var(--color-fg)] mt-1">
            {mode === 'threads'
              ? 'OS Kernel Blocks Thread (sleep/wait)'
              : 'Returns COROUTINE_SUSPENDED (Thread freed!)'}
          </div>
        </div>
        <div
          className={`p-3 rounded-xl border ${
            mode === 'coroutines'
              ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
              : 'border-rose-500/40 bg-rose-500/5'
          }`}
        >
          <div className="text-[10px] uppercase tracking-wide text-[var(--color-fg-subtle)]">
            Scale Limit
          </div>
          <div className="font-mono font-bold text-[var(--color-fg)] mt-1">
            {mode === 'threads'
              ? 'OOM / Thread starvation past ~1k–2k'
              : '100k+ concurrent tasks on 4–64 threads'}
          </div>
        </div>
      </div>
    </div>
  )
}

function CpsStateMachineDiagram() {
  const [label, setLabel] = useState(0)

  const states = [
    {
      label: 0,
      title: 'label = 0: Initial Entry',
      spill: 'Stores `userId` into Continuation `L$0` field.',
      action: 'Calls `api.fetchUser(userId, cont)` → returns `COROUTINE_SUSPENDED` and frees the thread!',
    },
    {
      label: 1,
      title: 'label = 1: First Resume (`resumeWith(user)`)',
      spill: 'Reads `result` as `user`, spills `user` into `L$1`, sets `label = 2`.',
      action: 'Calls `api.fetchOrders(user.id, cont)` → suspends again if async.',
    },
    {
      label: 2,
      title: 'label = 2: Final Resume (`resumeWith(orders)`)',
      spill: 'Restores `user` from `L$1` and `orders` from `result`.',
      action: 'Builds `Dashboard(user, orders)` and resumes parent via `BaseContinuationImpl` trampoline loop!',
    },
  ]

  const current = states[label]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          CPS State Machine (`invokeSuspend`) Stepper
        </span>
        <div className="flex gap-1.5">
          {states.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setLabel(s.label)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${
                label === s.label
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
              }`}
            >
              label = {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-2 text-xs">
        <div className="font-bold text-[var(--color-fg)]">{current.title}</div>
        <div className="font-mono text-[11px] text-[var(--color-accent)]">{current.spill}</div>
        <p className="!my-0 text-[var(--color-fg-muted)]">{current.action}</p>
      </div>
    </div>
  )
}

function CoroutineContextChainDiagram() {
  const [overrideIo, setOverrideIo] = useState(true)

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          CombinedContext (`+` Operator &amp; Right-Hand Precedence)
        </span>
        <button
          type="button"
          onClick={() => setOverrideIo((v) => !v)}
          className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-[var(--color-accent)] text-[var(--color-accent-fg)]"
        >
          {overrideIo ? 'With + Dispatchers.IO' : 'Without + Dispatchers.IO'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
        <span className="px-2.5 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
          Job()
        </span>
        <span className="text-[var(--color-fg-subtle)]">←</span>
        <span
          className={`px-2.5 py-1.5 rounded-lg border ${
            overrideIo
              ? 'border-[var(--color-border)] bg-[var(--color-bg-subtle)] opacity-50 line-through'
              : 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-bold'
          }`}
        >
          Dispatchers.Main
        </span>
        <span className="text-[var(--color-fg-subtle)]">←</span>
        <span className="px-2.5 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
          CoroutineName(&quot;Fetch&quot;)
        </span>
        {overrideIo && (
          <>
            <span className="text-[var(--color-fg-subtle)]">←</span>
            <span className="px-2.5 py-1.5 rounded-lg border border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-bold">
              Dispatchers.IO (Winner!)
            </span>
          </>
        )}
      </div>

      <p className="!my-0 text-xs text-[var(--color-fg-muted)]">
        {overrideIo
          ? 'Both dispatchers share the `ContinuationInterceptor.Key`, so the right-hand `Dispatchers.IO` replaces `Dispatchers.Main` inside the CombinedContext tree.'
          : '`context[ContinuationInterceptor]` walks from the rightmost node leftwards and resolves `Dispatchers.Main`.'}
      </p>
    </div>
  )
}

function CoroutineStartModesDiagram() {
  const [startMode, setStartMode] = useState<'DEFAULT' | 'LAZY' | 'ATOMIC' | 'UNDISPATCHED'>('ATOMIC')

  const modes = {
    DEFAULT: {
      dispatch: 'Schedules immediately onto Dispatcher queue.',
      beforeRunCancel: 'If `job.cancel()` runs BEFORE thread picks it up → body NEVER runs!',
      threadAfterStart: 'Dispatcher thread.',
    },
    LAZY: {
      dispatch: 'Starts in `New` state; does NOT schedule until `start()`, `join()`, or `await()`.',
      beforeRunCancel: 'If cancelled while `New` → goes straight to `Cancelled` without ever running.',
      threadAfterStart: 'Dispatcher thread once triggered.',
    },
    ATOMIC: {
      dispatch: 'Schedules immediately onto Dispatcher queue.',
      beforeRunCancel: 'CANNOT be cancelled before entering body! Guarantees `try { ... } finally { ... }` starts.',
      threadAfterStart: 'Dispatcher thread (with cancellation active from line 1).',
    },
    UNDISPATCHED: {
      dispatch: 'Runs IMMEDIATELY in caller stack frame until the 1st suspension point!',
      beforeRunCancel: 'Runs synchronously before `launch()` even returns, ignoring dispatcher initially.',
      threadAfterStart: 'Resumes after 1st `suspend` on target Dispatcher.',
    },
  }

  const m = modes[startMode]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          CoroutineStart Modes Comparison
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['DEFAULT', 'LAZY', 'ATOMIC', 'UNDISPATCHED'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setStartMode(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                startMode === k
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-1.5 text-xs">
        <div>
          <strong className="text-[var(--color-fg)]">Scheduling:</strong>{' '}
          <span className="text-[var(--color-fg-muted)]">{m.dispatch}</span>
        </div>
        <div>
          <strong className="text-[var(--color-fg)]">Immediate `cancel()` Race:</strong>{' '}
          <span className="text-[var(--color-accent)]">{m.beforeRunCancel}</span>
        </div>
        <div>
          <strong className="text-[var(--color-fg)]">Execution Thread:</strong>{' '}
          <span className="text-[var(--color-fg-muted)]">{m.threadAfterStart}</span>
        </div>
      </div>
    </div>
  )
}

function DispatchersSchedulerDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        Shared DefaultScheduler Architecture (Zero Extra OS Threads on IO ↔ Default)
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-1">
          <div className="font-mono font-bold text-[var(--color-fg)]">Dispatchers.Default</div>
          <div className="text-[11px] text-[var(--color-fg-muted)]">
            Parallelism = `max(2, CPU cores)`. CPU-bound work (JSON, sorting).
          </div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)] space-y-1">
          <div className="font-mono font-bold text-[var(--color-accent)]">Dispatchers.IO</div>
          <div className="text-[11px] text-[var(--color-fg)]">
            Parallelism = `max(64, cores)`. Shares worker threads with `DefaultScheduler`!
          </div>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 space-y-1">
          <div className="font-mono font-bold text-[var(--color-fg)]">.limitedParallelism(n)</div>
          <div className="text-[11px] text-[var(--color-fg-muted)]">
            Independent view capped at `n` concurrent tasks—no new thread pool allocated!
          </div>
        </div>
      </div>
    </div>
  )
}

function JobStateMachineDiagram() {
  const [path, setPath] = useState<'normal' | 'cancelled'>('normal')

  const nodes =
    path === 'normal'
      ? [
          { name: 'New (LAZY only)', active: false },
          { name: 'Active (isActive=true)', active: true },
          { name: 'Completing (waiting children)', active: true },
          { name: 'Completed (isCompleted=true)', active: true },
        ]
      : [
          { name: 'New / Active', active: false },
          { name: 'Cancelling (isActive=false)', active: true },
          { name: 'Waiting children cleanup', active: true },
          { name: 'Cancelled (isCancelled=true)', active: true },
        ]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          JobSupport State Machine Transitions
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setPath('normal')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              path === 'normal'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Normal Completion
          </button>
          <button
            type="button"
            onClick={() => setPath('cancelled')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              path === 'cancelled'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            Cancellation / Failure
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs">
        {nodes.map((n) => (
          <div
            key={n.name}
            className={`p-2.5 rounded-xl border font-mono text-[11px] ${
              n.active
                ? path === 'normal'
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-fg)] font-semibold'
                  : 'border-rose-500/50 bg-rose-500/10 text-[var(--color-fg)] font-semibold'
                : 'border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)]'
            }`}
          >
            {n.name}
          </div>
        ))}
      </div>

      <p className="!my-0 text-xs text-[var(--color-fg-muted)]">
        {path === 'normal'
          ? 'Notice `Completing`: parent body finished, yet `job.join()` stays suspended until ALL registered child Jobs finish!'
          : 'The instant `cancel()` or an exception triggers `Cancelling`, `isActive` flips to `false` immediately while awaiting child `finally` blocks.'}
      </p>
    </div>
  )
}

function StructuredConcurrencyTreeDiagram() {
  const [supervisor, setSupervisor] = useState(false)

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          coroutineScope vs supervisorScope Failure Tree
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
            coroutineScope (Job)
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
            supervisorScope (SupervisorJob)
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
          <div className="font-bold text-[var(--color-fg)]">Scope Root</div>
          <div className="font-mono text-[11px] mt-1">
            {supervisor ? '✅ Stays Active' : '❌ Cancels & Rethrows'}
          </div>
        </div>
        <div className="p-3 rounded-xl border border-rose-500 bg-rose-500/15">
          <div className="font-bold text-[var(--color-fg)]">Child #1 (Reviews)</div>
          <div className="font-mono text-[11px] mt-1 text-rose-500">💥 Throws HttpException</div>
        </div>
        <div
          className={`p-3 rounded-xl border ${
            supervisor
              ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
              : 'border-rose-500/50 bg-rose-500/10'
          }`}
        >
          <div className="font-bold text-[var(--color-fg)]">Child #2 (Specs)</div>
          <div className="font-mono text-[11px] mt-1">
            {supervisor ? '✅ Completes Normally' : '❌ Cancelled by Parent'}
          </div>
        </div>
      </div>
    </div>
  )
}

function CancellableContinuationDiagram() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
        suspendCancellableCoroutine Single-Resume Race Guard
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="font-bold text-[var(--color-fg)]">1. Register Callback</div>
          <p className="!my-1 text-[11px] text-[var(--color-fg-muted)]">
            `CancellableContinuationImpl` registers `invokeOnCancellation &#123; call.cancel() &#125;` and suspends.
          </p>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent-light)]">
          <div className="font-bold text-[var(--color-accent)]">2. Atomic CAS Decision</div>
          <p className="!my-1 text-[11px] text-[var(--color-fg)]">
            If callback &amp; cancellation race simultaneously, atomic `decision` ensures **only ONE** winner resumes!
          </p>
        </div>
        <div className="p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50">
          <div className="font-bold text-[var(--color-fg)]">3. Cleanup Guarantee</div>
          <p className="!my-1 text-[11px] text-[var(--color-fg-muted)]">
            Using `resume(val) &#123; resource.close() &#125;` releases resources even if cancelled right after callback fired!
          </p>
        </div>
      </div>
    </div>
  )
}

function ChannelBufferModesDiagram() {
  const [capacity, setCapacity] = useState<'RENDEZVOUS' | 'BUFFERED' | 'CONFLATED' | 'UNLIMITED'>('RENDEZVOUS')

  const modes = {
    RENDEZVOUS: {
      size: '0 (Default)',
      sender: 'Suspends until a receiver calls `receive()`.',
      drop: 'No buffering — strict producer-consumer handoff inside `BufferedChannel`.',
    },
    BUFFERED: {
      size: 'N (e.g. Channel.BUFFERED = 64)',
      sender: 'Writes directly into lock-free ring segment without suspending until N items accumulate.',
      drop: 'No drops; suspends sender when full.',
    },
    CONFLATED: {
      size: '1 (Overwrite)',
      sender: 'NEVER suspends! Overwrites previous unread value immediately.',
      drop: 'Drops intermediate items; receiver always gets latest.',
    },
    UNLIMITED: {
      size: '∞ (Linked Segments)',
      sender: 'NEVER suspends; grows segment array dynamically.',
      drop: 'Watch out for OOM if fast producer outpaces slow consumer!',
    },
  }

  const m = modes[capacity]

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          Channel Buffer Strategies (`BufferedChannel`)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['RENDEZVOUS', 'BUFFERED', 'CONFLATED', 'UNLIMITED'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setCapacity(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                capacity === k
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 text-xs space-y-1.5">
        <div className="font-mono font-bold text-[var(--color-accent)]">Capacity: {m.size}</div>
        <div className="text-[var(--color-fg)]">
          <strong>send() behavior:</strong> {m.sender}
        </div>
        <div className="text-[var(--color-fg-muted)]">{m.drop}</div>
      </div>
    </div>
  )
}

function RunTestSchedulerDiagram() {
  const [dispatcher, setDispatcher] = useState<'standard' | 'unconfined'>('standard')

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
          TestCoroutineScheduler Execution Order
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setDispatcher('standard')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
              dispatcher === 'standard'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            StandardTestDispatcher
          </button>
          <button
            type="button"
            onClick={() => setDispatcher('unconfined')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
              dispatcher === 'unconfined'
                ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                : 'bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
            }`}
          >
            UnconfinedTestDispatcher
          </button>
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/50 text-xs space-y-1.5">
        <div className="font-mono font-bold text-[var(--color-fg)]">
          `launch &#123; list.add(&quot;A&quot;) &#125;; list.add(&quot;B&quot;)`
        </div>
        <div className="font-mono text-[var(--color-accent)] font-semibold">
          {dispatcher === 'standard'
            ? 'Before runCurrent(): list == ["B"]  →  After runCurrent(): ["B", "A"]'
            : 'Immediately: list == ["A", "B"] (runs eagerly until 1st suspend!)'}
        </div>
        <p className="!my-0 text-[var(--color-fg-muted)]">
          {dispatcher === 'standard'
            ? 'Queued deterministically on TestCoroutineScheduler—ideal when testing Loading → Success ordering.'
            : 'Runs eagerly up to first suspension, which can conflate intermediate StateFlow Loading emissions.'}
        </p>
      </div>
    </div>
  )
}
