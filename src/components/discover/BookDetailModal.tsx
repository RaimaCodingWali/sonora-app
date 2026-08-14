import type { Audiobook } from '../../types/audiobook'
import { formatDuration } from '../../utils/formatDuration'

interface BookDetailModalProps {
  book: Audiobook | null
  isPlaying: boolean
  isActive: boolean
  onClose: () => void
  onPlay: (book: Audiobook) => void
}

export function BookDetailModal({ book, isPlaying, isActive, onClose, onPlay }: BookDetailModalProps) {
  if (!book) return null

  const handlePlay = () => {
    onPlay(book)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label="Close book details"
        onClick={onClose}
        className="absolute inset-0 bg-midnight-deep/75 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-detail-title"
        className="glass-panel relative w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
      >
        <div
          className="absolute inset-0 opacity-25 blur-3xl"
          style={{ background: `radial-gradient(circle at 20% 20%, ${book.accentColor}, transparent 65%)` }}
          aria-hidden="true"
        />

        <div className="relative p-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-white/5 hover:text-text-primary"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex gap-5">
            <div className="w-28 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 sm:w-32">
              <img src={book.coverUrl} alt="" className="aspect-[2/3] w-full object-cover" />
            </div>

            <div className="min-w-0 flex-1 pt-1">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-amber-glow">Audiobook</p>
              <h2 id="book-detail-title" className="mt-1 font-serif text-2xl font-semibold leading-tight text-text-primary">
                {book.title}
              </h2>
              <p className="mt-1 font-sans text-sm text-text-secondary">{book.author}</p>
              <p className="mt-3 font-sans text-xs text-text-muted">{formatDuration(book.duration)}</p>
            </div>
          </div>

          <p className="mt-5 font-sans text-sm leading-relaxed text-text-secondary">
            {book.description ?? 'An immersive audiobook experience curated for Sonora listeners.'}
          </p>

          <button
            type="button"
            onClick={handlePlay}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-glow px-4 py-3 font-sans text-sm font-semibold text-midnight-deep transition-transform hover:scale-[1.01] active:scale-[0.99] amber-glow"
          >
            {isActive && isPlaying ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
                </svg>
                Now Playing
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                </svg>
                Listen Now
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
