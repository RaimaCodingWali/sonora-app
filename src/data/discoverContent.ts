import type { Audiobook } from '../types/audiobook'
import { mockAudiobooks } from './mockAudiobooks'

export interface DiscoverShelf {
  id: string
  title: string
  subtitle: string
  bookIds: string[]
}

export const discoverFeaturedBook: Audiobook =
  mockAudiobooks.find((book) => book.id === '8') ?? mockAudiobooks[0]

export const discoverShelves: DiscoverShelf[] = [
  {
    id: 'trending',
    title: 'Trending Narrations',
    subtitle: 'What listeners are enjoying right now',
    bookIds: ['1', '7', '4', '2', '6'],
  },
  {
    id: 'scifi-fantasy',
    title: 'Bestselling Sci-Fi & Fantasy',
    subtitle: 'Epic worlds and unforgettable journeys',
    bookIds: ['8', '3', '2', '5', '4'],
  },
  {
    id: 'staff-picks',
    title: 'Staff Picks',
    subtitle: 'Hand-selected by the Sonora curators',
    bookIds: ['4', '1', '8', '5', '7'],
  },
]

export function getAudiobookById(id: string): Audiobook | undefined {
  return mockAudiobooks.find((book) => book.id === id)
}

export function resolveShelfBooks(shelf: DiscoverShelf): Audiobook[] {
  return shelf.bookIds
    .map((id) => getAudiobookById(id))
    .filter((book): book is Audiobook => book !== undefined)
}
