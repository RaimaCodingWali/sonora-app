import type { Audiobook } from '../types/audiobook'

export function searchAudiobooks(books: Audiobook[], query: string): Audiobook[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return books

  return books.filter((book) => {
    const haystack = [book.title, book.author, book.narrator, book.description]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return normalized.split(/\s+/).every((term) => haystack.includes(term))
  })
}
