import type { Audiobook } from '../types/audiobook'

export function buildNarrationText(book: Audiobook): string {
  return [
    `Welcome to Sonora.`,
    `You are now listening to ${book.title}, written by ${book.author}.`,
    `Settle in as we begin this audiobook experience.`,
    `${book.title} invites you into a world crafted by ${book.author},`,
    `where every chapter unfolds with rich detail and immersive storytelling.`,
    `Enjoy your listening session on Sonora.`,
  ].join(' ')
}

export function isSpeechSynthesisAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'
}
