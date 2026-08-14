import type { Audiobook } from '../../types/audiobook'
import { formatDuration } from '../../utils/formatDuration'

interface FeaturedBannerProps {
  book: Audiobook
  isActive?: boolean
  isPlaying?: boolean
  onListenNow: () => void
}

export function FeaturedBanner({ book, isActive, isPlaying, onListenNow }: FeaturedBannerProps) {
  const isNowPlaying = isActive && isPlaying

  return (
    <section
      aria-label="Featured audiobook"
      className="relative overflow-hidden rounded-3xl ring-1 ring-midnight-border"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(ellipse 70% 120% at 85% 50%, ${book.accentColor}, transparent 60%), radial-gradient(ellipse 50% 80% at 10% 80%, color-mix(in srgb, #f59e0b 20%, transparent), transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight-deep via-midnight-deep/95 to-midnight-deep/40" aria-hidden="true" />

      <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8 lg:p-10">
        <div className="min-w-0 flex-1">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-amber-glow">
            Spotlight Selection
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-text-primary text-glow-amber sm:text-4xl lg:text-5xl">
            {book.title}
          </h2>
          <p className="mt-2 font-sans text-base text-text-secondary">{book.author}</p>
          <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-text-secondary/90 line-clamp-3 sm:text-base">
            {book.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onListenNow}
              aria-label={isNowPlaying ? `Now playing ${book.title}` : `Listen to ${book.title} now`}
              className="inline-flex items-center gap-2 rounded-full bg-amber-glow px-6 py-3 font-sans text-sm font-semibold text-midnight-deep transition-transform hover:scale-[1.02] active:scale-[0.98] amber-glow"
            >
              {isNowPlaying ? (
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
            <span className="font-sans text-xs text-text-muted">{formatDuration(book.duration)}</span>
          </div>
        </div>

        <div className="relative mx-auto w-40 shrink-0 sm:mx-0 sm:w-44 lg:w-52">
          <div
            className="absolute -inset-4 rounded-2xl opacity-60 blur-2xl"
            style={{ background: book.accentColor }}
            aria-hidden="true"
          />
          <div
            className={`relative overflow-hidden rounded-2xl ring-1 shadow-2xl transition-all ${
              isActive ? 'ring-amber-glow/50 amber-glow' : 'ring-white/15'
            }`}
          >
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              className="aspect-[2/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
