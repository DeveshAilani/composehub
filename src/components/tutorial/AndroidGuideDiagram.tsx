import { useState } from 'react'

export type AndroidGuideDiagramType =
  | 'hilt-component-hierarchy'
  | 'zygote-app-startup'
  | 'looper-handler-anr'
  | 'clean-arch-dependency-rule'
  | 'offline-first-ssot'
  | 'okhttp-interceptor-chain'
  | 'image-loader-pipeline'
  | 'checkout-state-machine'
  | 'ai-bff-streaming'

interface AndroidGuideDiagramProps {
  type: AndroidGuideDiagramType
  caption?: string
}

export function AndroidGuideDiagram({ type, caption }: AndroidGuideDiagramProps) {
  return (
    <figure className="my-7 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 sm:p-5 overflow-hidden">
      <DiagramBody type={type} />
      {caption && (
        <figcaption className="mt-3 text-xs text-center text-[var(--color-fg-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

function DiagramBody({ type }: { type: AndroidGuideDiagramType }) {
  const [step, setStep] = useState(0)

  switch (type) {
    case 'hilt-component-hierarchy': {
      const tiers = [
        { comp: 'SingletonComponent', scope: '@Singleton', lifetime: 'Application process lifetime' },
        { comp: 'ActivityRetainedComponent', scope: '@ActivityRetainedScoped', lifetime: 'Survives configuration changes' },
        { comp: 'ViewModelComponent', scope: '@ViewModelScoped', lifetime: 'Active ViewModelStore lifetime' },
        { comp: 'ActivityComponent / FragmentComponent', scope: '@ActivityScoped / @FragmentScoped', lifetime: 'UI instance lifecycle (destroyed on rotation)' },
      ]
      return (
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            Hilt Standard Component Tree (Click a Scope to Inspect Lifetime)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {tiers.map((t, i) => (
              <button
                key={t.comp}
                type="button"
                onClick={() => setStep(i)}
                className={`text-left p-3 rounded-lg border transition-colors ${
                  step === i
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)]'
                    : 'border-[var(--color-border)] bg-[var(--color-bg-subtle)]'
                }`}
              >
                <div className="text-xs font-mono font-bold text-[var(--color-fg)]">{t.comp}</div>
                <div className="text-[11px] font-mono text-[var(--color-accent)] mt-0.5">{t.scope}</div>
              </button>
            ))}
          </div>
          <div className="text-xs px-3 py-2 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border)] text-[var(--color-fg)]">
            <span className="font-semibold">Selected Lifetime:</span> {tiers[step].lifetime}
          </div>
        </div>
      )
    }

    case 'zygote-app-startup': {
      const stages = [
        '1. Launcher tap → AMS checks if process exists',
        '2. Zygote forks new app process (COW preloaded ART classes)',
        '3. ActivityThread.main() initializes Main Looper & Context',
        '4. ContentProviders + Application.onCreate() run',
        '5. Activity.onCreate() → First Frame (Choreographer draw)',
      ]
      return <InteractiveFlow title="Android Cold Start Pipeline" steps={stages} active={step} onSelect={setStep} />
    }

    case 'looper-handler-anr': {
      const stages = [
        'Background Thread posts Message / Runnable via Handler',
        'MessageQueue orders entries by uptimeMillis execution time',
        'Main Thread Looper.loop() pops next Message (epoll_wait when idle)',
        'Handler.dispatchMessage() executes work on Main Thread',
        'ANR occurs if Main Thread blocks > 5s on Input or > 10s/20s on Broadcast/Service',
      ]
      return <InteractiveFlow title="Looper, Handler & ANR Flow" steps={stages} active={step} onSelect={setStep} />
    }

    case 'clean-arch-dependency-rule': {
      const layers = [
        'Presentation (Compose / ViewModel) → depends on Domain UseCases & Models',
        'Domain (Pure Kotlin UseCases + Repository Interfaces) → zero Android/Framework imports',
        'Data (RepositoryImpl, Room DAO, Retrofit API, DTO Mappers) → implements Domain interfaces',
      ]
      return <InteractiveFlow title="Clean Architecture Dependency Rule (Inward Arrows)" steps={layers} active={step} onSelect={setStep} />
    }

    case 'offline-first-ssot': {
      const stages = [
        'UI collects Flow<List<Item>> exclusively from Room (Single Source of Truth)',
        'Repository triggers Retrofit network fetch in background',
        'Remote DTOs are validated, mapped to Entities, and written inside Room @Transaction',
        'Room InvalidationTracker emits fresh data automatically to UI',
        'Offline mutations queue in Room + sync reliably via WorkManager + idempotency key',
      ]
      return <InteractiveFlow title="Offline-First SSOT Data Flow" steps={stages} active={step} onSelect={setStep} />
    }

    case 'okhttp-interceptor-chain': {
      const stages = [
        'Application Interceptors (Auth header, Logging, Custom headers)',
        'RetryAndFollowUpInterceptor (Redirects & safe retries)',
        'BridgeInterceptor (Content-Type, Gzip, Cookies)',
        'CacheInterceptor (HTTP Cache-Control / ETag lookup)',
        'ConnectInterceptor (ConnectionPool TCP/TLS socket reuse)',
        'Network Interceptors → CallServerInterceptor (Wire I/O)',
      ]
      return <InteractiveFlow title="OkHttp RealInterceptorChain Execution" steps={stages} active={step} onSelect={setStep} />
    }

    case 'image-loader-pipeline': {
      const stages = [
        'UI Request + View/Composable Lifecycle Target',
        'Request Manager (In-flight deduplication + lifecycle cancellation)',
        'Memory Cache (LruCache keyed by URL + size + transforms)',
        'Disk Cache (Bounded DiskLruCache for encoded/decoded bytes)',
        'Network Fetcher → Background Bitmap Decoder (inSampleSize) → Transformations → Target',
      ]
      return <InteractiveFlow title="Android Image Loading Pipeline" steps={stages} active={step} onSelect={setStep} />
    }

    case 'checkout-state-machine': {
      const stages = [
        'Cart → Price Validation & Order Creation (Backend assigns orderId + idempotencyKey)',
        'Idle → Processing (UI button locked; transaction persisted locally for process death)',
        'PaymentGateway Adapter invokes PayU / Juspay / Razorpay SDK',
        'Callback or Ambiguous Timeout → PendingVerification',
        'Authoritative Backend Verification API → Final Success / Failed State',
      ]
      return <InteractiveFlow title="Idempotent Checkout & Payment State Machine" steps={stages} active={step} onSelect={setStep} />
    }

    case 'ai-bff-streaming': {
      const stages = [
        'Android Compose UI collects StateFlow<AssistantUiState> lifecycle-aware',
        'Repository connects via SSE / WebSocket to Application Backend (no client API keys)',
        'Backend authenticates user, enforces rate limits & retrieves RAG context',
        'LLM streams tokens; Backend validates Tool Calls & schemas before execution',
        'Chunk Flow updates UI with bounded coalescing + automatic cancellation on exit',
      ]
      return <InteractiveFlow title="Secure Android LLM Streaming & RAG Architecture" steps={stages} active={step} onSelect={setStep} />
    }
  }
}

function InteractiveFlow({
  title,
  steps,
  active,
  onSelect,
}: {
  title: string
  steps: string[]
  active: number
  onSelect: (index: number) => void
}) {
  return (
    <div className="space-y-2.5">
      <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
        {title}
      </div>
      <div className="space-y-1.5">
        {steps.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => onSelect(i)}
            className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors flex items-center gap-2.5 ${
              active === i
                ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-fg)] font-semibold'
                : 'border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
            }`}
          >
            <span className="w-5 h-5 rounded-md bg-[var(--color-bg-elevated)] border border-[var(--color-border)] font-mono text-[11px] flex items-center justify-center flex-shrink-0 text-[var(--color-accent)]">
              {i + 1}
            </span>
            <span>{s}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
