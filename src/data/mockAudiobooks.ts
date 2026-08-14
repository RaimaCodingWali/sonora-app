import type { Audiobook } from '../types/audiobook'

import midnightLibraryCover from '../assets/midnight-library.png'
import circeCover from '../assets/circe.png'
import songOfAchillesCover from '../assets/song-of-achilles.png'
import klaraAndTheSunCover from '../assets/klara-and-the-sun.png'
import atomicHabitsCover from '../assets/atomic-habits.png'
import duneCover from '../assets/dune.png'

export const mockAudiobooks: Audiobook[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    narrator: 'Carey Mulligan',
    coverUrl: midnightLibraryCover,
    duration: 28800,
    accentColor: '#6366f1',
    description:
      'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you might have lived.',
  },
  {
    id: '2',
    title: 'Circe',
    author: 'Madeline Miller',
    narrator: 'Perdita Weeks',
    coverUrl: circeCover,
    duration: 43200,
    accentColor: '#d97706',
    description:
      'In the house of Helios, god of the sun and mightiest of the Titans, a daughter is born. Circe is strange—but she is a goddess, and with that power comes the ability to threaten the gods themselves.',
  },
  {
    id: '3',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    narrator: 'Ray Porter',
    coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop',
    duration: 57600,
    accentColor: '#0ea5e9',
    description:
      'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and Earth itself will perish. Except that right now, he does not even know that.',
  },
  {
    id: '4',
    title: 'The Song of Achilles',
    author: 'Madeline Miller',
    narrator: 'Frazer Douglas',
    coverUrl: songOfAchillesCover,
    duration: 39600,
    accentColor: '#f59e0b',
    description:
      'A tale of gods, kings, immortal fame, and the human heart, The Song of Achilles is a dazzling literary feat that brilliantly reimagines Homer\'s enduring masterwork.',
  },
  {
    id: '5',
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    narrator: 'Sura Siu',
    coverUrl: klaraAndTheSunCover,
    duration: 36000,
    accentColor: '#a855f7',
    description:
      'From her place in the store, Klara, an Artificial Friend with outstanding observational qualities, watches carefully the behavior of those who come in to browse.',
  },
  {
    id: '6',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    narrator: 'Julia Whelan',
    coverUrl: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop',
    duration: 43200,
    accentColor: '#ec4899',
    description:
      'Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life—but only to Monique Grant, an unknown journalist.',
  },
  {
    id: '7',
    title: 'Atomic Habits',
    author: 'James Clear',
    narrator: 'James Clear',
    coverUrl: atomicHabitsCover,
    duration: 18000,
    accentColor: '#22c55e',
    description:
      'No matter your goals, Atomic Habits offers a proven framework for improving every day. Learn how tiny changes in behavior can lead to remarkable results.',
  },
  {
    id: '8',
    title: 'Dune',
    author: 'Frank Herbert',
    narrator: 'Scott Brick',
    coverUrl: duneCover,
    duration: 75600,
    accentColor: '#eab308',
    description:
      'Set on the desert planet Arrakis, Dune is the story of Paul Atreides—who would become known as Muad\'Dib—and of a great family\'s ambition to bring mankind to its fullest potential.',
  },
]
