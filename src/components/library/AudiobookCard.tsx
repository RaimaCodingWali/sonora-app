import type { Audiobook } from '../../types/audiobook'

interface AudiobookCardProps {
  book: Audiobook
  onSelect?: (book: Audiobook) => void
  isActive?: boolean
}

export function AudiobookCard({ book, onSelect, isActive }: AudiobookCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(book)}
      className={`group w-full text-left transition-all duration-300 ${
        isActive ? 'scale-[0.98]' : 'hover:-translate-y-1'
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl ring-1 transition-all duration-300 ${
          isActive
            ? 'ring-amber-glow/60 amber-glow'
            : 'ring-midnight-border group-hover:ring-amber-glow/30'
        }`}
      >
        <div className="aspect-[2/3] overflow-hidden bg-midnight-elevated">
          <img
            src={book.coverUrl}
            alt={`${book.title} cover`}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-midnight-deep/90 to-transparent"
          aria-hidden="true"
        />
        {isActive && (
          <div className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-amber-glow/90 text-midnight-deep">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="font-serif text-base font-semibold leading-snug text-text-primary line-clamp-2 group-hover:text-amber-soft transition-colors">
          {book.title}
        </h3>
        <p className="font-sans text-sm text-text-secondary line-clamp-1">{book.author}</p>
      </div>
    </button>
  )
}
