import type { Audiobook } from '../../types/audiobook'

interface DiscoverAudiobookCardProps {
  book: Audiobook
  isActive?: boolean
  className?: string
  onPlay: (book: Audiobook) => void
  onViewDetails: (book: Audiobook) => void
}

export function DiscoverAudiobookCard({
  book,
  isActive,
  className = 'w-[9.5rem] sm:w-[10.5rem]',
  onPlay,
  onViewDetails,
}: DiscoverAudiobookCardProps) {
  return (
    <article className={`group shrink-0 ${className}`}>
      <div
        className={`relative overflow-hidden rounded-xl ring-1 transition-all duration-300 ${
          isActive ? 'ring-amber-glow/60 amber-glow' : 'ring-midnight-border group-hover:ring-amber-glow/30'
        }`}
      >
        <button
          type="button"
          onClick={() => onViewDetails(book)}
          className="block w-full text-left"
          aria-label={`View details for ${book.title}`}
        >
          <div className="aspect-[2/3] overflow-hidden bg-midnight-elevated">
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </button>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-deep/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onPlay(book)
          }}
          aria-label={`Play ${book.title}`}
          className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-full bg-amber-glow text-midnight-deep shadow-lg transition-transform hover:scale-110 active:scale-95 sm:bottom-auto sm:right-auto sm:hidden"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4 ml-0.5">
            <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
          </svg>
        </button>

        <div className="absolute inset-x-0 bottom-0 hidden items-center justify-center gap-2 p-3 opacity-0 transition-all duration-300 group-hover:opacity-100 sm:flex">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onPlay(book)
            }}
            aria-label={`Play ${book.title}`}
            className="flex size-10 items-center justify-center rounded-full bg-amber-glow text-midnight-deep shadow-lg transition-transform hover:scale-110 active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 ml-0.5">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onViewDetails(book)
            }}
            aria-label={`Details for ${book.title}`}
            className="flex size-10 items-center justify-center rounded-full bg-midnight-deep/80 text-text-primary ring-1 ring-white/15 backdrop-blur-sm transition-transform hover:scale-110 active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
            </svg>
          </button>
        </div>

        {isActive && (
          <div className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-amber-glow/90 text-midnight-deep">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onViewDetails(book)}
        className="mt-3 w-full text-left"
      >
        <h3 className="font-serif text-sm font-semibold leading-snug text-text-primary line-clamp-2 transition-colors group-hover:text-amber-soft">
          {book.title}
        </h3>
        <p className="mt-0.5 font-sans text-xs text-text-secondary line-clamp-1">{book.author}</p>
      </button>
    </article>
  )
}
