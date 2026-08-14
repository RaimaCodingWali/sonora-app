import { NotificationDropdown } from './NotificationDropdown'
import { ProfileDropdown } from './ProfileDropdown'
import type { NotificationAction } from '../../types/notification'

interface AppHeaderProps {
  onProfileNavigate?: (destination: 'subscriptions' | 'settings') => void
  onLogout?: () => void
  onOpenAuthModal?: () => void
  onNotificationAction?: (action: NotificationAction) => void
}

export function AppHeader({
  onProfileNavigate,
  onLogout,
  onOpenAuthModal,
  onNotificationAction,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-midnight-border/60 bg-midnight-deep/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-full bg-amber-glow/10 ring-1 ring-amber-glow/30">
            <svg viewBox="0 0 24 24" fill="none" className="size-5 text-amber-glow" aria-hidden="true">
              <path
                d="M12 3C8.5 3 6 6 6 9.5v2c0 4 2 7 6 9 4-2 6-5 6-9v-2C18 6 15.5 3 12 3Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M9 14c0 1.5 1.5 3 3 3s3-1.5 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="12" cy="9" r="1" fill="currentColor" />
            </svg>
          </div>
          <h1 className="font-serif text-2xl font-semibold tracking-wide text-text-primary text-glow-amber">
            Sonora
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {onNotificationAction && (
            <NotificationDropdown onNotificationAction={onNotificationAction} />
          )}
          <ProfileDropdown
            onNavigate={onProfileNavigate}
            onLogout={onLogout}
            onOpenAuthModal={onOpenAuthModal}
          />
        </div>
      </div>
    </header>
  )
}
