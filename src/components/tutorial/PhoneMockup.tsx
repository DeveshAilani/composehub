import { useState } from 'react'
import {
  Heart,
  ShoppingBag,
  Search,
  Home,
  User,
  Glasses,
  Star,
  Check,
  WifiOff,
  SlidersHorizontal,
} from 'lucide-react'

export type PhoneMockupVariant =
  | 'lenskart-card'
  | 'scaffold-layout'
  | 'prescription-form'
  | 'filter-chips'
  | 'material-theme'
  | 'cart-swipe'
  | 'error-retry'
  | 'bottom-nav'

interface PhoneMockupProps {
  variant: PhoneMockupVariant
  title?: string
  caption?: string
}

export function PhoneMockup({ variant, title, caption }: PhoneMockupProps) {
  const [liked, setLiked] = useState(false)
  const [selectedChip, setSelectedChip] = useState('Blue Light')
  const [darkPreview, setDarkPreview] = useState(true)
  const [qty, setQty] = useState(1)
  const [power, setPower] = useState('-1.25')
  const [antiGlare, setAntiGlare] = useState(true)
  const [tab, setTab] = useState<'home' | 'tryon' | 'cart'>('home')
  const [retrying, setRetrying] = useState(false)

  const stateSnapshot = (() => {
    switch (variant) {
      case 'lenskart-card':
        return {
          hint: 'Tap the heart button inside the device to flip state',
          tree: 'ElevatedCard → Column → [Box(Image, IconButton), Text, PriceBadge]',
          code: `var isWishlisted by remember { mutableStateOf(${liked}) }`,
        }
      case 'scaffold-layout':
        return {
          hint: 'Tap the + FloatingActionButton to increment cart state',
          tree: 'Scaffold(topBar, bottomBar, floatingActionButton) { innerPadding -> ... }',
          code: `var cartCount by remember { mutableIntStateOf(${qty}) }`,
        }
      case 'prescription-form':
        return {
          hint: 'Edit the SPH text input or toggle the coating row',
          tree: 'Column → [OutlinedTextField, Row.toggleable(Checkbox), Surface]',
          code: `PrescriptionState(leftSph = "${power}", blueCut = ${antiGlare})`,
        }
      case 'filter-chips':
        return {
          hint: 'Tap any chip to see FlowRow wrapping & selection state',
          tree: 'FlowRow(horizontalArrangement = spacedBy(6.dp)) → FilterChip(...)',
          code: `var selectedFilter by remember { mutableStateOf("${selectedChip}") }`,
        }
      case 'material-theme':
        return {
          hint: 'Toggle Dark/Light inside the frame to swap ColorScheme tokens',
          tree: 'LenskartTheme(darkTheme = ${darkPreview}) → MaterialTheme(colorScheme)',
          code: `val scheme = if (${darkPreview}) LenskartDarkColors else LenskartLightColors`,
        }
      case 'cart-swipe':
        return {
          hint: 'Tap + / - to observe animated Int state driving price',
          tree: 'Row → [Column(Name, AnimatedPrice), QuantityStepper]',
          code: `val price by animateIntAsState(targetValue = ${3499 * qty})`,
        }
      case 'error-retry':
        return {
          hint: 'Tap Retry to toggle between Offline and Loading UiState',
          tree: 'when (uiState) { is Loading -> ...; is Error -> ErrorView(onRetry) }',
          code: `uiState = ${retrying ? 'UiState.Loading' : 'UiState.Error(AppError.Offline)'}`,
        }
      case 'bottom-nav':
        return {
          hint: 'Tap bottom NavigationBar items to switch destinations',
          tree: 'Scaffold(bottomBar = NavigationBar) → NavHost(startDestination)',
          code: `currentRoute = "${
            tab === 'home' ? 'CatalogRoute' : tab === 'tryon' ? 'TryOnRoute' : 'CartRoute'
          }"`,
        }
    }
  })()

  return (
    <figure className="my-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 sm:p-5">
      <div className="flex flex-col md:flex-row items-center md:items-stretch gap-5">
        {/* Android Device Frame */}
        <div className="w-[248px] flex-shrink-0 rounded-[26px] border-[4px] border-slate-800 dark:border-slate-700 bg-[var(--color-bg)] shadow-md overflow-hidden flex flex-col">
          <div className="h-5 px-3.5 bg-[var(--color-bg-subtle)] flex items-center justify-between text-[10px] font-mono text-[var(--color-fg-muted)]">
            <span>9:41</span>
            <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-slate-600" />
            <span>5G</span>
          </div>

          <div className="flex-1 min-h-[268px] flex flex-col justify-between bg-[var(--color-bg)]">
            {variant === 'lenskart-card' && (
              <div className="p-3 space-y-2.5">
                <div className="text-[11px] font-semibold text-[var(--color-fg-muted)]">
                  Eyeglasses
                </div>
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-2.5 space-y-2">
                  <div className="relative h-24 rounded-lg bg-[var(--color-bg-subtle)] flex items-center justify-center">
                    <Glasses size={42} className="text-[var(--color-accent)]" />
                    <button
                      type="button"
                      onClick={() => setLiked((v) => !v)}
                      className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-accent)] transition-colors"
                      aria-label="Toggle wishlist"
                    >
                      <Heart
                        size={13}
                        className={
                          liked ? 'text-rose-500 fill-rose-500' : 'text-[var(--color-fg-muted)]'
                        }
                      />
                    </button>
                    <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-[9px] font-bold">
                      3D TRY-ON
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[var(--color-fg)]">Vincent Chase Air</div>
                    <div className="text-[10px] text-[var(--color-fg-muted)]">Matte Black · Full Rim</div>
                  </div>
                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-xs font-bold text-[var(--color-accent)]">₹1,999</span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-amber-500 font-semibold">
                      <Star size={10} className="fill-amber-500" /> 4.8
                    </span>
                  </div>
                </div>
              </div>
            )}

            {variant === 'scaffold-layout' && (
              <div className="flex flex-col h-[268px] justify-between">
                <div className="px-3 py-2 bg-[var(--color-bg-elevated)] border-b border-[var(--color-border)] flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--color-fg)]">Lenskart Store</span>
                  <Search size={13} className="text-[var(--color-fg-muted)]" />
                </div>
                <div className="flex-1 p-3 space-y-2 relative">
                  <div className="p-2.5 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
                    <div className="text-[11px] font-semibold text-[var(--color-fg)]">
                      Scaffold Body
                    </div>
                    <div className="text-[10px] text-[var(--color-fg-muted)]">
                      Applies innerPadding safely
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex items-center justify-between">
                    <span className="text-[11px] text-[var(--color-fg)]">Cart Items: {qty}</span>
                    <span className="text-[10px] font-mono text-[var(--color-accent)]">FAB</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-xl bg-[var(--color-accent)] text-[var(--color-accent-fg)] shadow flex items-center justify-center font-bold text-base"
                    aria-label="Add item"
                  >
                    +
                  </button>
                </div>
                <div className="px-4 py-1.5 bg-[var(--color-bg-elevated)] border-t border-[var(--color-border)] flex items-center justify-around text-[10px] text-[var(--color-fg-muted)]">
                  <span className="flex flex-col items-center text-[var(--color-accent)] font-semibold">
                    <Home size={12} /> Home
                  </span>
                  <span className="flex flex-col items-center">
                    <Glasses size={12} /> Try-On
                  </span>
                  <span className="flex flex-col items-center">
                    <User size={12} /> Profile
                  </span>
                </div>
              </div>
            )}

            {variant === 'prescription-form' && (
              <div className="p-3 space-y-2.5">
                <div className="text-xs font-bold text-[var(--color-fg)]">Eye Power Details</div>
                <div className="space-y-1">
                  <label className="text-[10px] font-medium text-[var(--color-fg-muted)]">
                    Left Eye SPH
                  </label>
                  <input
                    type="text"
                    value={power}
                    onChange={(e) => setPower(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[var(--color-border-strong)] focus:border-[var(--color-accent)] focus:outline-none bg-[var(--color-bg-elevated)] text-xs text-[var(--color-fg)] font-mono"
                  />
                  {!/^-?\d+(\.\d{1,2})?$/.test(power) && (
                    <div className="text-[10px] text-rose-500">Enter valid power (e.g. -1.25)</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setAntiGlare((v) => !v)}
                  className="w-full flex items-center justify-between p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-[11px]"
                >
                  <span className="text-[var(--color-fg)]">Blue-Cut Anti-Glare</span>
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center ${
                      antiGlare
                        ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)]'
                        : 'border border-[var(--color-border-strong)]'
                    }`}
                  >
                    {antiGlare && <Check size={11} />}
                  </span>
                </button>
                <div className="p-2 rounded-lg bg-[var(--color-accent-light)] text-[10px] text-[var(--color-accent)] font-medium">
                  SPH {power || '—'} · {antiGlare ? 'Blue-Cut' : 'Standard'}
                </div>
              </div>
            )}

            {variant === 'filter-chips' && (
              <div className="p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--color-fg)]">Filter Frames</span>
                  <SlidersHorizontal size={13} className="text-[var(--color-accent)]" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Blue Light', 'Aviator', 'Round', 'Under ₹2000', 'Titanium', 'Rimless'].map(
                    (chip) => {
                      const active = selectedChip === chip
                      return (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => setSelectedChip(chip)}
                          className={`px-2 py-1 rounded-full text-[10px] font-medium border transition-colors ${
                            active
                              ? 'bg-[var(--color-accent)] text-[var(--color-accent-fg)] border-[var(--color-accent)]'
                              : 'bg-[var(--color-bg-elevated)] text-[var(--color-fg-muted)] border-[var(--color-border)]'
                          }`}
                        >
                          {chip}
                        </button>
                      )
                    }
                  )}
                </div>
                <div className="p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-[10px] text-[var(--color-fg-muted)]">
                  Active filter: <strong className="text-[var(--color-fg)]">{selectedChip}</strong>
                </div>
              </div>
            )}

            {variant === 'material-theme' && (
              <div
                className={`p-3 h-[268px] flex flex-col justify-between transition-colors ${
                  darkPreview ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">LenskartTheme</span>
                  <button
                    type="button"
                    onClick={() => setDarkPreview((v) => !v)}
                    className="px-2 py-1 rounded-md text-[10px] font-semibold bg-emerald-500 text-slate-950"
                  >
                    {darkPreview ? 'Dark' : 'Light'}
                  </button>
                </div>
                <div
                  className={`p-2.5 rounded-xl border ${
                    darkPreview ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  } space-y-2`}
                >
                  <div className="text-[11px] font-bold">ColorScheme</div>
                  <div className="grid grid-cols-3 gap-1.5 text-[9px] text-center font-mono">
                    <div className="p-1.5 rounded bg-emerald-500 text-slate-950 font-bold">primary</div>
                    <div className="p-1.5 rounded bg-sky-500 text-slate-950 font-bold">secondary</div>
                    <div className="p-1.5 rounded bg-amber-400 text-slate-950 font-bold">tertiary</div>
                  </div>
                  <div className="text-[10px] opacity-80">
                    Shape: RoundedCornerShape(14.dp)
                  </div>
                </div>
                <div className="text-[10px] opacity-70 text-center">
                  Tap button above to swap scheme
                </div>
              </div>
            )}

            {variant === 'cart-swipe' && (
              <div className="p-3 space-y-2.5">
                <div className="text-xs font-bold text-[var(--color-fg)]">Shopping Cart</div>
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-2.5 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-[var(--color-fg)]">
                      John Jacobs Gold
                    </div>
                    <div className="text-[10px] text-[var(--color-accent)] font-mono">
                      ₹{3499 * qty}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="w-6 h-6 rounded-md bg-[var(--color-bg-subtle)] text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono w-4 text-center">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="w-6 h-6 rounded-md bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}

            {variant === 'error-retry' && (
              <div className="p-4 h-[268px] flex flex-col items-center justify-center text-center space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center">
                  <WifiOff size={18} />
                </div>
                <div className="text-xs font-bold text-[var(--color-fg)]">
                  {retrying ? 'Retrying catalog sync…' : 'Offline Mode'}
                </div>
                <p className="text-[10px] text-[var(--color-fg-muted)] leading-relaxed !my-0">
                  Showing cached frames. Tap Retry to sync.
                </p>
                <button
                  type="button"
                  onClick={() => setRetrying((r) => !r)}
                  className="px-3.5 py-1.5 rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-[11px] font-semibold"
                >
                  {retrying ? 'Cancel' : 'Retry'}
                </button>
              </div>
            )}

            {variant === 'bottom-nav' && (
              <div className="flex flex-col h-[268px] justify-between">
                <div className="p-3">
                  <div className="text-[10px] font-mono text-[var(--color-accent)] uppercase">
                    {tab === 'home' ? 'CatalogRoute' : tab === 'tryon' ? 'TryOnRoute' : 'CartRoute'}
                  </div>
                  <div className="mt-2 p-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-xs font-semibold text-[var(--color-fg)]">
                    {tab === 'home' && 'Eyeglasses & Sunglasses'}
                    {tab === 'tryon' && '3D Virtual Try-On'}
                    {tab === 'cart' && 'Cart & Checkout'}
                  </div>
                </div>
                <div className="px-3 py-1.5 border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)] flex justify-around text-[10px]">
                  {[
                    { id: 'home', label: 'Catalog', Icon: Home },
                    { id: 'tryon', label: 'Try-On', Icon: Glasses },
                    { id: 'cart', label: 'Cart', Icon: ShoppingBag },
                  ].map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id as 'home' | 'tryon' | 'cart')}
                      className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg ${
                        tab === id
                          ? 'text-[var(--color-accent)] font-bold'
                          : 'text-[var(--color-fg-muted)]'
                      }`}
                    >
                      <Icon size={12} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="h-3.5 flex items-center justify-center bg-[var(--color-bg)]">
            <span className="w-14 h-1 rounded-full bg-[var(--color-border-strong)]" />
          </div>
        </div>

        {/* Live Compose State Inspector */}
        <div className="flex-1 min-w-0 flex flex-col justify-center space-y-3">
          <div>
            <h4 className="text-sm font-bold text-[var(--color-fg)] !mt-0 !mb-1">
              {title || 'Interactive Compose Preview'}
            </h4>
            <p className="text-xs text-[var(--color-fg-muted)] !my-0">
              {caption || stateSnapshot.hint}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/60 p-3 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-fg-subtle)]">
              Live State Snapshot
            </div>
            <pre className="!m-0 !p-0 text-xs font-mono text-[var(--color-accent)] whitespace-pre-wrap break-all bg-transparent border-0">
              {stateSnapshot.code}
            </pre>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/40 p-3 space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-fg-subtle)]">
              Composable Tree
            </div>
            <div className="text-xs font-mono text-[var(--color-fg-muted)] break-words">
              {stateSnapshot.tree}
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}
