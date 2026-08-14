import type { AppNotification } from '../types/notification'

export const initialNotifications: AppNotification[] = [
  {
    id: '1',
    title: 'New audiobook released',
    message: 'Dune Part 2 is now available in the Sonora library.',
    timeAgo: '2h ago',
    read: false,
    action: { type: 'audiobook', bookId: '8' },
  },
  {
    id: '2',
    title: 'Subscription renewal',
    message: 'Your monthly subscription renewal is coming up on September 14.',
    timeAgo: '1d ago',
    read: false,
    action: { type: 'subscription' },
  },
  {
    id: '3',
    title: 'Narrator voice unlocked',
    message: 'A new premium narrator voice is available in your listening preferences.',
    timeAgo: '3d ago',
    read: false,
    action: { type: 'settings' },
  },
]
