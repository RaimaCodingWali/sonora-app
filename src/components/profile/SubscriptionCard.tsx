import type { RefObject } from 'react'

interface SubscriptionCardProps {
  sectionRef?: RefObject<HTMLElement | null>
  planName: string
  planPrice: string
  autoRenew: boolean
  onManageBilling: () => void
  onUpgradePlan: () => void
}

export function SubscriptionCard({
  sectionRef,
  planName,
  planPrice,
  autoRenew,
  onManageBilling,
  onUpgradePlan,
}: SubscriptionCardProps) {
  return (
    <section ref={sectionRef} aria-label="Subscription and billing" className="glass-panel rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl font-semibold text-text-primary">Subscription & Billing</h3>
          <p className="mt-1 font-sans text-sm text-text-secondary">Manage your Sonora membership</p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-sans text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/30">
          Active
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-midnight-deep/60 p-4 ring-1 ring-midnight-border">
          <p className="font-sans text-xs uppercase tracking-wide text-text-muted">Current Plan</p>
          <p className="mt-1 font-serif text-lg font-semibold text-text-primary">{planName}</p>
          <p className="mt-1 font-sans text-sm text-text-secondary">Unlimited audiobooks · HD narration</p>
        </div>
        <div className="rounded-xl bg-midnight-deep/60 p-4 ring-1 ring-midnight-border">
          <p className="font-sans text-xs uppercase tracking-wide text-text-muted">Renewal Date</p>
          <p className="mt-1 font-serif text-lg font-semibold text-text-primary">September 14, 2026</p>
          <p className="mt-1 font-sans text-sm text-text-secondary">
            {planPrice} · Auto-renew {autoRenew ? 'on' : 'off'}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onUpgradePlan}
          className="rounded-xl bg-amber-glow px-5 py-2.5 font-sans text-sm font-semibold text-midnight-deep transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Upgrade Plan
        </button>
        <button
          type="button"
          onClick={onManageBilling}
          className="rounded-xl bg-midnight-elevated px-5 py-2.5 font-sans text-sm font-medium text-text-primary ring-1 ring-midnight-border transition-colors hover:ring-amber-glow/30 hover:text-amber-soft"
        >
          Manage Billing
        </button>
      </div>
    </section>
  )
}
