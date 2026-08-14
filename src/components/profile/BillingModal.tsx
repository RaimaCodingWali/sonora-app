import { useEffect, useState } from 'react'
import {
  billingHistory,
  subscriptionPlans,
  type PaymentMethod,
  type SubscriptionPlan,
} from '../../data/billingData'
import { ToggleSwitch } from './ToggleSwitch'

export type BillingModalMode = 'manage' | 'upgrade'

interface BillingModalProps {
  isOpen: boolean
  mode: BillingModalMode
  autoRenew: boolean
  currentPlanId: string
  paymentMethod: PaymentMethod
  onClose: () => void
  onAutoRenewChange: (enabled: boolean) => void
  onUpdatePayment: (method: PaymentMethod) => void
  onUpgradePlan: (plan: SubscriptionPlan) => void
  onCancelPlan: () => void
  onNotify: (message: string) => void
}

export function BillingModal({
  isOpen,
  mode,
  autoRenew,
  currentPlanId,
  paymentMethod,
  onClose,
  onAutoRenewChange,
  onUpdatePayment,
  onUpgradePlan,
  onCancelPlan,
  onNotify,
}: BillingModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'upgrade' | 'history'>(
    mode === 'upgrade' ? 'upgrade' : 'overview',
  )
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    setActiveTab(mode === 'upgrade' ? 'upgrade' : 'overview')
    setCardNumber('')
    setExpiry('')
    setShowCancelConfirm(false)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, mode, onClose])

  if (!isOpen) return null

  const currentPlan = subscriptionPlans.find((plan) => plan.id === currentPlanId) ?? subscriptionPlans[1]

  const handleAutoRenewToggle = (enabled: boolean) => {
    onAutoRenewChange(enabled)
    onNotify(enabled ? 'Auto-renew has been enabled.' : 'Auto-renew has been turned off.')
  }

  const handleUpdatePayment = () => {
    const digits = cardNumber.replace(/\D/g, '')
    if (digits.length < 4) {
      onNotify('Enter at least the last 4 digits of your card.')
      return
    }

    onUpdatePayment({
      brand: digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : 'Card',
      last4: digits.slice(-4),
      expiry: expiry.trim() || paymentMethod.expiry,
    })
    setCardNumber('')
    setExpiry('')
    onNotify('Payment method updated successfully.')
  }

  const handleSelectPlan = (plan: SubscriptionPlan) => {
    if (plan.id === currentPlanId) return
    onUpgradePlan(plan)
    onNotify(`Your plan has been updated to ${plan.name}.`)
    setActiveTab('overview')
  }

  const handleCancelPlan = () => {
    onCancelPlan()
    onNotify('Your subscription will end at the close of the billing period.')
    setShowCancelConfirm(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close billing dialog"
        onClick={onClose}
        className="absolute inset-0 bg-midnight-deep/75 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="billing-modal-title"
        className="glass-panel relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-glow/5 via-transparent to-transparent pointer-events-none" aria-hidden="true" />

        <div className="relative border-b border-white/8 px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-amber-glow">Billing</p>
              <h2 id="billing-modal-title" className="mt-1 font-serif text-2xl font-semibold text-text-primary">
                Subscription Management
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex size-8 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-white/5 hover:text-text-primary"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-4 flex gap-1 rounded-xl bg-midnight-elevated/80 p-1 ring-1 ring-midnight-border">
            {(['overview', 'upgrade', 'history'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex-1 rounded-lg px-3 py-2 font-sans text-xs font-medium capitalize transition-all sm:text-sm ${
                  activeTab === tab
                    ? 'bg-amber-glow text-midnight-deep'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab === 'overview' ? 'Overview' : tab === 'upgrade' ? 'Plans' : 'Invoices'}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-y-auto px-6 py-5">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="rounded-xl bg-midnight-deep/60 p-4 ring-1 ring-midnight-border">
                <p className="font-sans text-xs uppercase tracking-wide text-text-muted">Current Subscription</p>
                <p className="mt-1 font-serif text-xl font-semibold text-text-primary">{currentPlan.name}</p>
                <p className="mt-1 font-sans text-sm text-text-secondary">{currentPlan.price}</p>
                <ul className="mt-3 space-y-1">
                  {currentPlan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 font-sans text-xs text-text-secondary">
                      <span className="size-1.5 rounded-full bg-amber-glow" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-midnight-deep/60 p-4 ring-1 ring-midnight-border">
                <ToggleSwitch
                  id="billing-auto-renew"
                  label="Auto-renew subscription"
                  description="Automatically renew on September 14, 2026"
                  checked={autoRenew}
                  onChange={handleAutoRenewToggle}
                />
              </div>

              <div className="rounded-xl bg-midnight-deep/60 p-4 ring-1 ring-midnight-border">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-sans text-xs uppercase tracking-wide text-text-muted">Payment Method</p>
                    <p className="mt-1 font-sans text-sm font-medium text-text-primary">
                      {paymentMethod.brand} ending in {paymentMethod.last4}
                    </p>
                    <p className="font-sans text-xs text-text-secondary">Expires {paymentMethod.expiry}</p>
                  </div>
                  <span className="rounded-lg bg-midnight-elevated px-2 py-1 font-sans text-[10px] uppercase tracking-wide text-amber-glow ring-1 ring-amber-glow/20">
                    Default
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(event) => setCardNumber(event.target.value)}
                    placeholder="New card number"
                    className="rounded-xl border border-midnight-border bg-midnight-deep/60 px-4 py-2.5 font-sans text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-amber-glow/50 focus:ring-2 focus:ring-amber-glow/20"
                  />
                  <input
                    type="text"
                    value={expiry}
                    onChange={(event) => setExpiry(event.target.value)}
                    placeholder="MM/YY"
                    className="rounded-xl border border-midnight-border bg-midnight-deep/60 px-4 py-2.5 font-sans text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-amber-glow/50 focus:ring-2 focus:ring-amber-glow/20"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleUpdatePayment}
                  className="mt-3 rounded-xl bg-midnight-elevated px-4 py-2.5 font-sans text-sm font-medium text-text-primary ring-1 ring-midnight-border transition-colors hover:ring-amber-glow/30 hover:text-amber-soft"
                >
                  Update Payment Details
                </button>
              </div>

              {!showCancelConfirm ? (
                <button
                  type="button"
                  onClick={() => setShowCancelConfirm(true)}
                  className="font-sans text-sm text-red-400 transition-colors hover:text-red-300"
                >
                  Cancel subscription
                </button>
              ) : (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                  <p className="font-sans text-sm text-text-primary">
                    Cancel your plan? You&apos;ll retain access until September 14, 2026.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={handleCancelPlan}
                      className="rounded-lg bg-red-500/20 px-4 py-2 font-sans text-sm font-medium text-red-300 hover:bg-red-500/30"
                    >
                      Confirm Cancellation
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCancelConfirm(false)}
                      className="rounded-lg px-4 py-2 font-sans text-sm text-text-secondary hover:text-text-primary"
                    >
                      Keep Plan
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'upgrade' && (
            <div className="space-y-4">
              {subscriptionPlans.map((plan) => {
                const isCurrent = plan.id === currentPlanId
                return (
                  <div
                    key={plan.id}
                    className={`rounded-xl p-4 ring-1 transition-all ${
                      isCurrent
                        ? 'bg-amber-glow/10 ring-amber-glow/40'
                        : 'bg-midnight-deep/60 ring-midnight-border hover:ring-amber-glow/20'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-serif text-lg font-semibold text-text-primary">{plan.name}</p>
                        <p className="font-sans text-sm text-amber-soft">{plan.price}</p>
                      </div>
                      {isCurrent ? (
                        <span className="rounded-full bg-amber-glow/20 px-3 py-1 font-sans text-xs font-semibold text-amber-glow">
                          Current Plan
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSelectPlan(plan)}
                          className="rounded-lg bg-amber-glow px-4 py-2 font-sans text-xs font-semibold text-midnight-deep transition-transform hover:scale-[1.02]"
                        >
                          Select Plan
                        </button>
                      )}
                    </div>
                    <ul className="mt-3 space-y-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="font-sans text-xs text-text-secondary">
                          · {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3">
              {billingHistory.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-midnight-deep/60 px-4 py-3 ring-1 ring-midnight-border"
                >
                  <div>
                    <p className="font-sans text-sm font-medium text-text-primary">{invoice.id}</p>
                    <p className="font-sans text-xs text-text-secondary">{invoice.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-sans text-sm font-medium text-text-primary">{invoice.amount}</p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide ${
                        invoice.status === 'Paid'
                          ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30'
                          : 'bg-amber-glow/15 text-amber-glow ring-1 ring-amber-glow/30'
                      }`}
                    >
                      {invoice.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNotify(`Invoice ${invoice.id} downloaded.`)}
                      className="font-sans text-xs text-amber-glow hover:text-amber-soft"
                    >
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
