import { useEffect, useRef, useState } from 'react'
import { initialNotifications } from '../../data/mockNotifications'
import type { NotificationAction } from '../../types/notification'

interface NotificationDropdownProps {
  onNotificationAction: (action: NotificationAction) => void
}

function BellIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
    </svg>
  )
}

function notificationIcon(action: NotificationAction) {
  switch (action.type) {
    case 'audiobook':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 text-amber-glow">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
      )
    case 'subscription':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 text-emerald-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
        </svg>
      )
    case 'settings':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 text-purple-400">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
        </svg>
      )
  }
}

export function NotificationDropdown({ onNotificationAction }: NotificationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const containerRef = useRef<HTMLDivElement>(null)

  const unreadCount = notifications.filter((n) => !n.read).length

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const markAllAsRead = () => {
    setNotifications((items) => items.map((item) => ({ ...item, read: true })))
  }

  const handleNotificationClick = (id: string, action: NotificationAction) => {
    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, read: true } : item)),
    )
    setIsOpen(false)
    onNotificationAction(action)
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Notifications"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((open) => !open)}
        className={`relative flex size-10 items-center justify-center rounded-full transition-colors hover:bg-midnight-elevated hover:text-amber-glow ${
          isOpen ? 'bg-midnight-elevated text-amber-glow' : 'text-text-secondary'
        }`}
      >
        <BellIcon />
        {unreadCount > 0 && (
          <span className="absolute right-2 top-2 flex size-2 items-center justify-center">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-glow opacity-40" />
            <span className="relative size-2 rounded-full bg-amber-glow shadow-[0_0_8px_#f59e0b]" />
          </span>
        )}
      </button>

      <div
        role="menu"
        aria-hidden={!isOpen}
        className={`absolute right-0 top-[calc(100%+0.5rem)] z-50 w-80 origin-top-right overflow-hidden rounded-2xl glass-panel shadow-2xl transition-all duration-200 ease-out sm:w-96 ${
          isOpen
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-text-primary">Notifications</h2>
            {unreadCount > 0 && (
              <p className="font-sans text-xs text-text-secondary">{unreadCount} unread</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="font-sans text-xs font-medium text-amber-glow transition-colors hover:text-amber-soft"
            >
              Mark all as read
            </button>
          )}
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
          {notifications.map((notification) => (
            <li key={notification.id}>
              <button
                type="button"
                role="menuitem"
                onClick={() => handleNotificationClick(notification.id, notification.action)}
                className={`flex w-full gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-white/5 ${
                  !notification.read ? 'bg-amber-glow/5' : ''
                }`}
              >
                <div
                  className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full ring-1 ${
                    notification.read
                      ? 'bg-midnight-elevated ring-midnight-border'
                      : 'bg-midnight-elevated ring-amber-glow/30'
                  }`}
                >
                  {notificationIcon(notification.action)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={`font-sans text-sm leading-snug ${
                        notification.read ? 'text-text-secondary' : 'font-medium text-text-primary'
                      }`}
                    >
                      {notification.title}
                    </p>
                    {!notification.read && (
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-glow" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-0.5 font-sans text-xs leading-relaxed text-text-muted line-clamp-2">
                    {notification.message}
                  </p>
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-wide text-text-muted">
                    {notification.timeAgo}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {notifications.every((n) => n.read) && (
          <div className="border-t border-white/8 px-4 py-3 text-center">
            <p className="font-sans text-xs text-text-muted">You&apos;re all caught up</p>
          </div>
        )}
      </div>
    </div>
  )
}
