import { useEffect, useMemo, useState } from 'react'
import { BookDetailModal } from '../discover/BookDetailModal'
import { DiscoverAudiobookCard } from '../discover/DiscoverAudiobookCard'
import type { Audiobook } from '../../types/audiobook'
import { searchAudiobooks } from '../../utils/searchAudiobooks'
import { SearchBar } from './SearchBar'

interface SearchViewProps {
  books: Audiobook[]
  activeBookId?: string
  isPlaying: boolean
  onPlay: (book: Audiobook) => void
}

export function SearchView({ books, activeBookId, isPlaying, onPlay }: SearchViewProps) {
  const [query, setQuery] = useState('')
  const [detailBook, setDetailBook] = useState<Audiobook | null>(null)

  const results = useMemo(() => searchAudiobooks(books, query), [books, query])

  useEffect(() => {
    if (!detailBook) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDetailBook(null)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [detailBook])

  const hasQuery = query.trim().length > 0

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-serif text-3xl font-semibold text-text-primary">Search</h1>
        <p className="mt-1 font-sans text-sm text-text-secondary">
          Find your next favorite audiobook
        </p>
      </header>

      <SearchBar
        value={query}
        onChange={setQuery}
        onClear={() => setQuery('')}
      />

      <section aria-label="Search results" aria-live="polite">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-xl font-semibold text-text-primary">
            {hasQuery ? 'Results' : 'Browse All'}
          </h2>
          <p className="font-sans text-sm text-text-secondary">
            {results.length} audiobook{results.length !== 1 ? 's' : ''}
            {hasQuery ? ` matching "${query.trim()}"` : ''}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {results.map((book) => (
              <DiscoverAudiobookCard
                key={book.id}
                book={book}
                className="w-full"
                isActive={book.id === activeBookId}
                onPlay={onPlay}
                onViewDetails={setDetailBook}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-2xl border border-dashed border-midnight-border bg-midnight-elevated/30 px-6 py-12 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-midnight-elevated ring-1 ring-midnight-border">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-7 text-text-muted">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl font-semibold text-text-primary">No matches found</h3>
            <p className="mt-2 max-w-sm font-sans text-sm text-text-secondary">
              Try searching by title, author, or narrator name.
            </p>
          </div>
        )}
      </section>

      <BookDetailModal
        book={detailBook}
        isPlaying={isPlaying}
        isActive={detailBook?.id === activeBookId}
        onClose={() => setDetailBook(null)}
        onPlay={onPlay}
      />
    </div>
  )
}
