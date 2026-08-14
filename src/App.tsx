import { useCallback, useState } from 'react'
import { AuthModal } from './components/auth/AuthModal'
import { AppHeader } from './components/layout/AppHeader'
import { BottomNav, type NavTab } from './components/layout/BottomNav'
import { DiscoverView } from './components/discover/DiscoverView'
import { LibraryView } from './components/library/LibraryView'
import { ProfileView, type ProfileFocusSection } from './components/profile/ProfileView'
import { SearchView } from './components/search/SearchView'
import { AudioPlayer } from './components/player/AudioPlayer'
import { useAuth } from './context/AuthContext'
import { PlaybackProvider, usePlayback } from './context/PlaybackContext'
import { mockAudiobooks } from './data/mockAudiobooks'
import type { NotificationAction } from './types/notification'

function SignedOutView() {
  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-3xl bg-midnight-elevated ring-1 ring-midnight-border">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-10 text-amber-glow/70">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
        </svg>
      </div>
      <h2 className="font-serif text-3xl font-semibold text-text-primary">You&apos;ve been signed out</h2>
      <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-text-secondary">
        Your session has ended. Open the profile menu and sign in again to continue listening to your audiobooks.
      </p>
    </section>
  )
}

function AppContent() {
  const { isAuthenticated } = useAuth()
  const {
    currentBook,
    isPlaying,
    progress,
    playBook,
    togglePlay,
    skipBack,
    skipForward,
    seek,
    stopPlayback,
  } = usePlayback()

  const [activeTab, setActiveTab] = useState<NavTab>('library')
  const [profileFocus, setProfileFocus] = useState<ProfileFocusSection>('overview')
  const [openBilling, setOpenBilling] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const handleLogout = useCallback(() => {
    stopPlayback()
    setActiveTab('library')
    setProfileFocus('overview')
  }, [stopPlayback])

  const handleProfileNavigate = useCallback((destination: 'subscriptions' | 'settings') => {
    setActiveTab('profile')
    setProfileFocus(destination)
  }, [])

  const handleAuthSuccess = useCallback(() => {
    setActiveTab('library')
    setProfileFocus('overview')
  }, [])

  const handleNotificationAction = useCallback(
    (action: NotificationAction) => {
      switch (action.type) {
        case 'audiobook': {
          const book = mockAudiobooks.find((item) => item.id === action.bookId)
          if (book) {
            setActiveTab('discover')
            playBook(book)
          }
          break
        }
        case 'subscription':
          setActiveTab('profile')
          setProfileFocus('subscriptions')
          setOpenBilling(true)
          break
        case 'settings':
          setActiveTab('profile')
          setProfileFocus('settings')
          break
      }
    },
    [playBook],
  )

  return (
    <div className="relative min-h-dvh bg-midnight-deep">
      <div
        className="pointer-events-none fixed inset-0 opacity-30"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, color-mix(in srgb, #f59e0b 15%, transparent), transparent), radial-gradient(ellipse 60% 40% at 100% 100%, color-mix(in srgb, #1a1a1a 80%, transparent), transparent)',
        }}
      />

      <AppHeader
        onProfileNavigate={handleProfileNavigate}
        onLogout={handleLogout}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onNotificationAction={isAuthenticated ? handleNotificationAction : undefined}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <main className="relative mx-auto max-w-7xl px-4 pb-52 pt-6 sm:px-6">
        {!isAuthenticated ? (
          <SignedOutView />
        ) : (
          <>
            {activeTab === 'library' && (
              <LibraryView
                books={mockAudiobooks}
                activeBookId={currentBook?.id}
                onBookSelect={playBook}
              />
            )}
            {activeTab === 'discover' && (
              <DiscoverView
                activeBookId={currentBook?.id}
                isPlaying={isPlaying}
                onListenNow={playBook}
                onPlay={playBook}
              />
            )}
            {activeTab === 'search' && (
              <SearchView
                books={mockAudiobooks}
                activeBookId={currentBook?.id}
                isPlaying={isPlaying}
                onPlay={playBook}
              />
            )}
            {activeTab === 'profile' && (
              <ProfileView
                focusSection={profileFocus}
                openBilling={openBilling}
                onBillingOpened={() => setOpenBilling(false)}
                onLogout={handleLogout}
              />
            )}
          </>
        )}
      </main>

      {isAuthenticated && currentBook && (
        <AudioPlayer
          book={currentBook}
          isPlaying={isPlaying}
          progress={progress}
          onTogglePlay={togglePlay}
          onSkipBack={skipBack}
          onSkipForward={skipForward}
          onSeek={seek}
        />
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <PlaybackProvider enabled={isAuthenticated}>
      <AppContent />
    </PlaybackProvider>
  )
}

export default App
