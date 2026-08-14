import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

interface ProfileDropdownProps {
  onNavigate?: (destination: 'subscriptions' | 'settings') => void
  onLogout?: () => void
  onOpenAuthModal?: () => void
}

function ProfileIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  )
}

function LogOutIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
    </svg>
  )
}

function SubscriptionsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
    </svg>
  )
}

function SettingsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  )
}

export function ProfileDropdown({ onNavigate, onLogout, onOpenAuthModal }: ProfileDropdownProps) {
  const { user, isAuthenticated, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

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

  const handleLogout = () => {
    logout()
    onLogout?.()
    setIsOpen(false)
  }

  const handleOpenSignIn = () => {
    setIsOpen(false)
    onOpenAuthModal?.()
  }

  const closeAndNavigate = (destination: 'subscriptions' | 'settings') => {
    onNavigate?.(destination)
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Profile menu"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((open) => !open)}
        className={`flex size-10 items-center justify-center rounded-full bg-midnight-elevated text-text-secondary ring-1 transition-all hover:text-amber-glow ${
          isOpen ? 'ring-amber-glow/50 text-amber-glow' : 'ring-midnight-border hover:ring-amber-glow/40'
        }`}
      >
        <ProfileIcon />
      </button>

      <div
        role="menu"
        aria-hidden={!isOpen}
        className={`absolute right-0 top-[calc(100%+0.5rem)] z-50 w-72 origin-top-right overflow-hidden rounded-2xl glass-panel shadow-2xl transition-all duration-200 ease-out ${
          isOpen
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
        }`}
      >
        {isAuthenticated && user ? (
          <>
            <div className="border-b border-white/8 px-4 py-4">
              <p className="font-serif text-lg font-semibold text-text-primary">{user.name}</p>
              <p className="mt-0.5 truncate font-sans text-sm text-text-secondary">{user.email}</p>
            </div>

            <div className="p-2">
              <button
                type="button"
                role="menuitem"
                onClick={() => closeAndNavigate('subscriptions')}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-sans text-sm text-text-primary transition-colors hover:bg-white/5 hover:text-amber-soft"
              >
                <SubscriptionsIcon />
                My Subscriptions
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => closeAndNavigate('settings')}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-sans text-sm text-text-primary transition-colors hover:bg-white/5 hover:text-amber-soft"
              >
                <SettingsIcon />
                Account Settings
              </button>
            </div>

            <div className="border-t border-white/8 p-2">
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-sans text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
              >
                <LogOutIcon />
                Log Out
              </button>
            </div>
          </>
        ) : (
          <div className="p-4">
            <p className="font-serif text-lg font-semibold text-text-primary">Welcome to Sonora</p>
            <p className="mt-1 font-sans text-sm text-text-secondary">Sign in to access your library and subscriptions.</p>
            <button
              type="button"
              role="menuitem"
              onClick={handleOpenSignIn}
              className="mt-4 w-full rounded-xl bg-amber-glow px-4 py-2.5 font-sans text-sm font-semibold text-midnight-deep transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Sign In
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
