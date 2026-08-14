import type { Audiobook } from '../../types/audiobook'
import { DiscoverAudiobookCard } from './DiscoverAudiobookCard'

interface CategoryShelfProps {
  title: string
  subtitle: string
  books: Audiobook[]
  activeBookId?: string
  onPlay: (book: Audiobook) => void
  onViewDetails: (book: Audiobook) => void
}

export function CategoryShelf({
  title,
  subtitle,
  books,
  activeBookId,
  onPlay,
  onViewDetails,
}: CategoryShelfProps) {
  return (
    <section aria-label={title} className="space-y-4">
      <div>
        <h2 className="font-serif text-xl font-semibold text-text-primary sm:text-2xl">{title}</h2>
        <p className="mt-0.5 font-sans text-sm text-text-secondary">{subtitle}</p>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
        <div className="flex gap-4">
          {books.map((book) => (
            <DiscoverAudiobookCard
              key={book.id}
              book={book}
              isActive={book.id === activeBookId}
              onPlay={onPlay}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
