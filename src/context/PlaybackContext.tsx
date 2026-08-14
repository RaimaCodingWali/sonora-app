import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useSpeechNarration } from '../hooks/useSpeechNarration'
import { usePreferences } from './PreferencesContext'
import type { Audiobook } from '../types/audiobook'
import { cancelSpeechSynthesis } from '../utils/speechSynthesis'

interface PlaybackContextValue {
  currentBook: Audiobook | null
  isPlaying: boolean
  progress: number
  playBook: (book: Audiobook) => void
  togglePlay: () => void
  skipBack: () => void
  skipForward: () => void
  seek: (progress: number) => void
  stopPlayback: () => void
}

const PlaybackContext = createContext<PlaybackContextValue | null>(null)

interface PlaybackProviderProps {
  children: ReactNode
  enabled: boolean
}

export function PlaybackProvider({ children, enabled }: PlaybackProviderProps) {
  const { preferences } = usePreferences()
  const [currentBook, setCurrentBook] = useState<Audiobook | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [narrationRestartSignal, setNarrationRestartSignal] = useState(0)

  useSpeechNarration({
    book: enabled ? currentBook : null,
    isPlaying: enabled && isPlaying,
    restartSignal: narrationRestartSignal,
    playbackSpeed: preferences.playbackSpeed,
    enhancedNarrator: preferences.enhancedNarrator,
  })

  useEffect(() => {
    if (!enabled || !isPlaying || !currentBook) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= currentBook.duration) {
          setIsPlaying(false)
          return currentBook.duration
        }
        return prev + 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [enabled, isPlaying, currentBook])

  const restartNarration = useCallback(() => {
    setNarrationRestartSignal((signal) => signal + 1)
  }, [])

  const playBook = useCallback(
    (book: Audiobook) => {
      if (!enabled) return

      setCurrentBook(book)
      setProgress(0)
      setIsPlaying(true)
      setNarrationRestartSignal((signal) => signal + 1)
    },
    [enabled],
  )

  const togglePlay = useCallback(() => {
    setIsPlaying((playing) => !playing)
  }, [])

  const skipBack = useCallback(() => {
    setProgress((prev) => Math.max(prev - 15, 0))
    restartNarration()
  }, [restartNarration])

  const skipForward = useCallback(() => {
    setProgress((prev) => {
      if (!currentBook) return prev
      return Math.min(prev + 30, currentBook.duration)
    })
    restartNarration()
  }, [currentBook, restartNarration])

  const seek = useCallback(
    (nextProgress: number) => {
      setProgress(nextProgress)
      restartNarration()
    },
    [restartNarration],
  )

  const stopPlayback = useCallback(() => {
    cancelSpeechSynthesis()
    setIsPlaying(false)
    setCurrentBook(null)
    setProgress(0)
  }, [])

  const value = useMemo(
    () => ({
      currentBook,
      isPlaying,
      progress,
      playBook,
      togglePlay,
      skipBack,
      skipForward,
      seek,
      stopPlayback,
    }),
    [currentBook, isPlaying, progress, playBook, togglePlay, skipBack, skipForward, seek, stopPlayback],
  )

  return <PlaybackContext.Provider value={value}>{children}</PlaybackContext.Provider>
}

export function usePlayback() {
  const context = useContext(PlaybackContext)
  if (!context) {
    throw new Error('usePlayback must be used within a PlaybackProvider')
  }
  return context
}
