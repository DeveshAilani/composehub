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
  Sparkles,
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
  return (
    <figure className="my-7 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-sm)]">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Android Device Frame */}
        <div className="w-[260px] flex-shrink-0 rounded-[28px] border-[5px] border-slate-800 dark:border-slate-700 bg-[var(--color-bg)] shadow-lg overflow-hidden">
          {/* Status bar + punch hole */}
          <div className="h-6 px-4 bg-[var(--color-bg-subtle)] flex items-center justify-between text-[10px] font-mono text-[var(--color-fg-muted)]">
            <span>9:41</span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-slate-600" />
            <span>5G 100%</span>
          </div>

          <div className="min-h-[290px] flex flex-col justify-between bg-[var(--color-bg)]">
            <MockupBody variant={variant} />
          </div>

          {/* Gesture pill */}
          <div className="h-4 flex items-center justify-center bg-[var(--color-bg)]">
            <span className="w-16 h-1 rounded-full bg-[var(--color-border-strong)]" />
          </div>
        </div>

        {/* Description */}
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent)] text-[11px] font-semibold">
            <Sparkles size={12} />
            <span>Interactive UI Preview</span>
          </div>
          <h4 className="text-base font-bold text-[var(--color-fg)] !mt-1 !mb-1">
            {title || 'Lenskart Compose Output'}
          </h4>
          <p className="text-xs sm:text-sm text-[var(--color-fg-muted)] leading-relaxed !my-0">
            {caption ||
              'Visual representation of how the Compose hierarchy, modifiers, and state render on an Android device.'}
          </p>
        </div>
      </div>
    </figure>
  )
}

function MockupBody({ variant }: { variant: PhoneMockupVariant }) {
  const [liked, setLiked] = useState(false)
  const [selectedChip, setSelectedChip] = useState('Blue Light')
  const [darkPreview, setDarkPreview] = useState(true)
  const [qty, setQty] = useState(1)
  const [power, setPower] = useState('-1.25')
  const [antiGlare, setAntiGlare] = useState(true)
  const [tab, setTab] = useState<'home' | 'tryon' | 'cart'>('home')
  const [retrying, setRetrying] = useState(false)

  switch (variant) {
    case 'lenskart-card':
      return (
        <div className="p-3 space-y-2.5">
          <div className="text-[11px] font-semibold text-[var(--color-fg-muted)]">
            Eyeglasses Catalog
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-3 shadow-sm space-y-2.5">
            <div className="relative h-24 rounded-xl bg-gradient-to-br from-emerald-500/15 via-sky-500/10 to-teal-500/20 flex items-center justify-center">
              <Glasses size={44} className="text-[var(--color-accent)]" />
              <button
                type="button"
                onClick={() => setLiked((v) => !v)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex items-center justify-center"
                aria-label="Toggle wishlist"
              >
                <Heart
                  size={13}
                  className={liked ? 'text-rose-500 fill-rose-500' : 'text-[var(--color-fg-muted)]'}
                />
              </button>
              <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-bold">
                3D TRY-ON
              </span>
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--color-fg)]">Vincent Chase Air</div>
              <div className="text-[10px] text-[var(--color-fg-muted)]">Matte Black · Full Rim</div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-extrabold text-[var(--color-accent)]">₹1,999</span>
              <span className="inline-flex items-center gap-0.5 text-[10px] text-amber-500 font-semibold">
                <Star size={10} className="fill-amber-500" /> 4.8
              </span>
            </div>
          </div>
          <div className="text-[10px] text-center text-[var(--color-fg-subtle)]">
            Tap the heart icon to toggle `remember` state
          </div>
        </div>
      )

    case 'scaffold-layout':
      return (
        <div className="flex flex-col h-[290px] justify-between">
          {/* TopAppBar */}
          <div className="px-3 py-2.5 bg-[var(--color-bg-elevated)] border-b border-[var(--color-border)] flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--color-fg)]">Lenskart Store</span>
            <Search size={14} className="text-[var(--color-fg-muted)]" />
          </div>
          {/* Body */}
          <div className="flex-1 p-3 space-y-2 relative">
            <div className="p-2.5 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)]">
              <div className="text-[11px] font-semibold text-[var(--color-fg)]">Scaffold Body</div>
              <div className="text-[10px] text-[var(--color-fg-muted)]">
                Uses `innerPadding` so content never overlaps bars.
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex items-center justify-between">
              <span className="text-[11px] text-[var(--color-fg)]">Cart Items: {qty}</span>
              <span className="text-[10px] font-mono text-[var(--color-accent)]">FAB +1</span>
            </div>
            {/* FAB */}
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="absolute bottom-3 right-3 w-10 h-10 rounded-2xl bg-[var(--color-accent)] text-[var(--color-accent-fg)] shadow-md flex items-center justify-center font-bold text-base"
              aria-label="Add item"
            >
              +
            </button>
          </div>
          {/* Bottom NavigationBar */}
          <div className="px-4 py-2 bg-[var(--color-bg-elevated)] border-t border-[var(--color-border)] flex items-center justify-around text-[10px] text-[var(--color-fg-muted)]">
            <span className="flex flex-col items-center text-[var(--color-accent)] font-semibold">
              <Home size={13} /> Home
            </span>
            <span className="flex flex-col items-center">
              <Glasses size={13} /> Try-On
            </span>
            <span className="flex flex-col items-center">
              <User size={13} /> Profile
            </span>
          </div>
        </div>
      )

    case 'prescription-form':
      return (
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
              className="w-full px-2.5 py-1.5 rounded-lg border border-[var(--color-accent)] bg-[var(--color-bg-elevated)] text-xs text-[var(--color-fg)] font-mono"
            />
            {!/^-?\d+(\.\d{1,2})?$/.test(power) && (
              <div className="text-[10px] text-rose-500">Enter valid power (e.g. -1.25)</div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setAntiGlare((v) => !v)}
            className="w-full flex items-center justify-between p-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-[11px]"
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
          <div className="p-2 rounded-xl bg-[var(--color-accent-light)] text-[10px] text-[var(--color-accent)] font-medium">
            Summary: SPH {power || '—'} · {antiGlare ? 'Blue-Cut Included' : 'Standard Lens'}
          </div>
        </div>
      )

    case 'filter-chips':
      return (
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
                    className={`px-2.5 py-1 rounded-full text-[10px] font-medium border transition-colors ${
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
          <div className="p-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-[10px] text-[var(--color-fg-muted)]">
            FlowRow wraps chips automatically based on `constraints.maxWidth`. Active filter:{' '}
            <strong className="text-[var(--color-fg)]">{selectedChip}</strong>
          </div>
        </div>
      )

    case 'material-theme':
      return (
        <div
          className={`p-3 h-[290px] flex flex-col justify-between transition-colors ${
            darkPreview ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">LenskartTheme</span>
            <button
              type="button"
              onClick={() => setDarkPreview((v) => !v)}
              className="px-2 py-1 rounded-lg text-[10px] font-semibold bg-emerald-500 text-slate-950"
            >
              {darkPreview ? 'Dark' : 'Light'}
            </button>
          </div>
          <div
            className={`p-3 rounded-2xl border ${
              darkPreview ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            } space-y-2`}
          >
            <div className="text-[11px] font-bold">ColorScheme Tokens</div>
            <div className="grid grid-cols-3 gap-1.5 text-[9px] text-center font-mono">
              <div className="p-1.5 rounded bg-emerald-500 text-slate-950 font-bold">primary</div>
              <div className="p-1.5 rounded bg-sky-500 text-slate-950 font-bold">secondary</div>
              <div className="p-1.5 rounded bg-amber-400 text-slate-950 font-bold">tertiary</div>
            </div>
            <div className="text-[10px] opacity-80">
              Typography: `titleMedium` · Shapes: `RoundedCornerShape(16.dp)`
            </div>
          </div>
          <div className="text-[10px] opacity-70 text-center">
            Tap Dark/Light to preview MaterialTheme switch
          </div>
        </div>
      )

    case 'cart-swipe':
      return (
        <div className="p-3 space-y-2.5">
          <div className="text-xs font-bold text-[var(--color-fg)]">Shopping Cart</div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-2.5 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-semibold text-[var(--color-fg)]">John Jacobs Gold</div>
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
          <div className="p-2 rounded-xl bg-[var(--color-bg-subtle)] text-[10px] text-[var(--color-fg-muted)]">
            `animateIntAsState` smoothly animates ₹{3499 * qty} on quantity change.
          </div>
        </div>
      )

    case 'error-retry':
      return (
        <div className="p-4 h-[290px] flex flex-col items-center justify-center text-center space-y-2.5">
          <div className="w-11 h-11 rounded-2xl bg-rose-500/15 text-rose-500 flex items-center justify-center">
            <WifiOff size={20} />
          </div>
          <div className="text-xs font-bold text-[var(--color-fg)]">
            {retrying ? 'Retrying catalog sync…' : 'Offline Mode'}
          </div>
          <p className="text-[10px] text-[var(--color-fg-muted)] leading-relaxed !my-0">
            Showing cached frames from Room DB. Tap Retry to fetch latest offers.
          </p>
          <button
            type="button"
            onClick={() => setRetrying((r) => !r)}
            className="px-4 py-1.5 rounded-lg bg-[var(--color-accent)] text-[var(--color-accent-fg)] text-[11px] font-semibold"
          >
            {retrying ? 'Cancel' : 'Retry'}
          </button>
        </div>
      )

    case 'bottom-nav':
      return (
        <div className="flex flex-col h-[290px] justify-between">
          <div className="p-3">
            <div className="text-[10px] font-mono text-[var(--color-accent)] uppercase">
              Route: {tab === 'home' ? 'CatalogRoute' : tab === 'tryon' ? 'TryOnRoute' : 'CartRoute'}
            </div>
            <div className="mt-2 p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-xs font-semibold text-[var(--color-fg)]">
              {tab === 'home' && 'Eyeglasses & Sunglasses Feed'}
              {tab === 'tryon' && '3D Virtual Try-On Camera'}
              {tab === 'cart' && 'Cart & Prescription Checkout'}
            </div>
          </div>
          <div className="px-3 py-2 border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)] flex justify-around text-[10px]">
            {[
              { id: 'home', label: 'Catalog', Icon: Home },
              { id: 'tryon', label: 'Try-On', Icon: Glasses },
              { id: 'cart', label: 'Cart', Icon: ShoppingBag },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id as 'home' | 'tryon' | 'cart')}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg ${
                  tab === id ? 'text-[var(--color-accent)] font-bold' : 'text-[var(--color-fg-muted)]'
                }`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      )
  }
}
