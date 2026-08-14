import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DEFAULT_PREFERENCES, type UserPreferences } from '../types/preferences'

const STORAGE_KEY = 'sonora-preferences'

interface PreferencesContextValue {
  preferences: UserPreferences
  setPlaybackSpeed: (speed: number) => void
  setEnhancedNarrator: (enabled: boolean) => void
  setDeepMidnightTheme: (enabled: boolean) => void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

function loadPreferences(): UserPreferences {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return DEFAULT_PREFERENCES
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(stored) }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(loadPreferences)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    document.documentElement.classList.toggle('deep-midnight', preferences.deepMidnightTheme)
  }, [preferences])

  const update = useCallback((patch: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...patch }))
  }, [])

  const value = useMemo(
    () => ({
      preferences,
      setPlaybackSpeed: (playbackSpeed: number) => update({ playbackSpeed }),
      setEnhancedNarrator: (enhancedNarrator: boolean) => update({ enhancedNarrator }),
      setDeepMidnightTheme: (deepMidnightTheme: boolean) => update({ deepMidnightTheme }),
    }),
    [preferences, update],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const context = useContext(PreferencesContext)
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider')
  }
  return context
}
