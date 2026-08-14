import type { Audiobook } from '../../types/audiobook'
import { AudiobookCard } from './AudiobookCard'

interface LibraryViewProps {
  books: Audiobook[]
  activeBookId?: string
  onBookSelect?: (book: Audiobook) => void
}

export function LibraryView({ books, activeBookId, onBookSelect }: LibraryViewProps) {
  return (
    <section aria-label="Your library">
      <div className="mb-8">
        <h2 className="font-serif text-3xl font-semibold text-text-primary">Your Library</h2>
        <p className="mt-1 font-sans text-sm text-text-secondary">
          {books.length} audiobook{books.length !== 1 ? 's' : ''} in your collection
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {books.map((book) => (
          <AudiobookCard
            key={book.id}
            book={book}
            isActive={book.id === activeBookId}
            onSelect={onBookSelect}
          />
        ))}
      </div>
    </section>
  )
}
