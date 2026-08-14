import { useEffect, useState } from 'react'
import { discoverFeaturedBook, discoverShelves, resolveShelfBooks } from '../../data/discoverContent'
import type { Audiobook } from '../../types/audiobook'
import { BookDetailModal } from './BookDetailModal'
import { CategoryShelf } from './CategoryShelf'
import { FeaturedBanner } from './FeaturedBanner'

interface DiscoverViewProps {
  activeBookId?: string
  isPlaying: boolean
  onListenNow: (book: Audiobook) => void
  onPlay: (book: Audiobook) => void
}

export function DiscoverView({ activeBookId, isPlaying, onListenNow, onPlay }: DiscoverViewProps) {
  const [detailBook, setDetailBook] = useState<Audiobook | null>(null)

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

  const handleSpotlightListen = () => {
    onListenNow(discoverFeaturedBook)
  }

  return (
    <div className="space-y-10 pb-4">
      <header>
        <h1 className="font-serif text-3xl font-semibold text-text-primary">Discover</h1>
        <p className="mt-1 font-sans text-sm text-text-secondary">
          Curated collections, spotlight picks, and new narrations
        </p>
      </header>

      <FeaturedBanner
        book={discoverFeaturedBook}
        isActive={activeBookId === discoverFeaturedBook.id}
        isPlaying={isPlaying && activeBookId === discoverFeaturedBook.id}
        onListenNow={handleSpotlightListen}
      />

      {discoverShelves.map((shelf) => (
        <CategoryShelf
          key={shelf.id}
          title={shelf.title}
          subtitle={shelf.subtitle}
          books={resolveShelfBooks(shelf)}
          activeBookId={activeBookId}
          onPlay={onPlay}
          onViewDetails={setDetailBook}
        />
      ))}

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
