import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import {
  CURRENT_PLAN_ID,
  defaultPaymentMethod,
  subscriptionPlans,
  type PaymentMethod,
} from '../../data/billingData'
import { BillingModal, type BillingModalMode } from './BillingModal'
import { ListeningPreferences } from './ListeningPreferences'
import { ListeningStats } from './ListeningStats'
import { ProfileHeader } from './ProfileHeader'
import { SubscriptionCard } from './SubscriptionCard'
import { Toast } from './Toast'

export type ProfileFocusSection = 'overview' | 'subscriptions' | 'settings'

interface ProfileViewProps {
  focusSection?: ProfileFocusSection
  openBilling?: boolean
  onBillingOpened?: () => void
  onLogout: () => void
}

export function ProfileView({
  focusSection = 'overview',
  openBilling = false,
  onBillingOpened,
  onLogout,
}: ProfileViewProps) {
  const { user, logout } = useAuth()
  const subscriptionRef = useRef<HTMLElement>(null)
  const settingsRef = useRef<HTMLElement>(null)

  const [isBillingModalOpen, setIsBillingModalOpen] = useState(false)
  const [billingModalMode, setBillingModalMode] = useState<BillingModalMode>('manage')
  const [autoRenew, setAutoRenew] = useState(true)
  const [currentPlanId, setCurrentPlanId] = useState(CURRENT_PLAN_ID)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(defaultPaymentMethod)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const currentPlan = subscriptionPlans.find((plan) => plan.id === currentPlanId) ?? subscriptionPlans[1]

  useEffect(() => {
    const target =
      focusSection === 'subscriptions'
        ? subscriptionRef.current
        : focusSection === 'settings'
          ? settingsRef.current
          : null

    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [focusSection])

  const openBillingModal = useCallback((mode: BillingModalMode) => {
    setBillingModalMode(mode)
    setIsBillingModalOpen(true)
  }, [])

  useEffect(() => {
    if (openBilling) {
      openBillingModal('manage')
      onBillingOpened?.()
    }
  }, [openBilling, openBillingModal, onBillingOpened])

  const dismissToast = useCallback(() => setToastMessage(null), [])

  if (!user) return null

  const handleLogout = () => {
    logout()
    onLogout()
  }

  return (
    <>
      <div className="mx-auto max-w-3xl space-y-8 pb-4">
        <header>
          <h1 className="font-serif text-3xl font-semibold text-text-primary">Profile</h1>
          <p className="mt-1 font-sans text-sm text-text-secondary">
            Account, subscription, and listening preferences
          </p>
        </header>

        <ProfileHeader user={user} />

        <SubscriptionCard
          sectionRef={subscriptionRef}
          planName={currentPlan.name}
          planPrice={currentPlan.price}
          autoRenew={autoRenew}
          onManageBilling={() => openBillingModal('manage')}
          onUpgradePlan={() => openBillingModal('upgrade')}
        />

        <div className="glass-panel rounded-2xl p-6">
          <ListeningStats />
        </div>

        <ListeningPreferences sectionRef={settingsRef} />

        <section aria-label="Account actions" className="pt-2">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3.5 font-sans text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/15 hover:text-red-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
            Log Out
          </button>
        </section>
      </div>

      <BillingModal
        isOpen={isBillingModalOpen}
        mode={billingModalMode}
        autoRenew={autoRenew}
        currentPlanId={currentPlanId}
        paymentMethod={paymentMethod}
        onClose={() => setIsBillingModalOpen(false)}
        onAutoRenewChange={setAutoRenew}
        onUpdatePayment={setPaymentMethod}
        onUpgradePlan={(plan) => setCurrentPlanId(plan.id)}
        onCancelPlan={() => setAutoRenew(false)}
        onNotify={setToastMessage}
      />

      {toastMessage && <Toast message={toastMessage} onDismiss={dismissToast} />}
    </>
  )
}
