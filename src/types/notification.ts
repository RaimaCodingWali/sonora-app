export type NotificationAction =
  | { type: 'audiobook'; bookId: string }
  | { type: 'subscription' }
  | { type: 'settings' }

export interface AppNotification {
  id: string
  title: string
  message: string
  timeAgo: string
  read: boolean
  action: NotificationAction
}
