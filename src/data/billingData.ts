export interface PaymentMethod {
  brand: string
  last4: string
  expiry: string
}

export interface BillingInvoice {
  id: string
  date: string
  amount: string
  status: 'Paid' | 'Pending'
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: string
  features: string[]
  isCurrent?: boolean
}

export const CURRENT_PLAN_ID = 'premium'

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'essential',
    name: 'Sonora Essential',
    price: '$9.99 / month',
    features: ['Standard narration', '1 device', 'Offline downloads (5)'],
  },
  {
    id: 'premium',
    name: 'Sonora Premium',
    price: '$14.99 / month',
    features: ['HD narration', '3 devices', 'Unlimited offline', 'Early releases'],
    isCurrent: true,
  },
  {
    id: 'family',
    name: 'Sonora Family',
    price: '$19.99 / month',
    features: ['Everything in Premium', '6 profiles', 'Kids mode', 'Shared library'],
  },
]

export const defaultPaymentMethod: PaymentMethod = {
  brand: 'Visa',
  last4: '4242',
  expiry: '08/28',
}

export const billingHistory: BillingInvoice[] = [
  { id: 'INV-2026-08', date: 'Aug 14, 2026', amount: '$14.99', status: 'Paid' },
  { id: 'INV-2026-07', date: 'Jul 14, 2026', amount: '$14.99', status: 'Paid' },
  { id: 'INV-2026-06', date: 'Jun 14, 2026', amount: '$14.99', status: 'Paid' },
  { id: 'INV-2026-05', date: 'May 14, 2026', amount: '$14.99', status: 'Paid' },
]
