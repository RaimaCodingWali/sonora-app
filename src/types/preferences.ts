export interface UserPreferences {
  playbackSpeed: number
  enhancedNarrator: boolean
  deepMidnightTheme: boolean
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  playbackSpeed: 1,
  enhancedNarrator: true,
  deepMidnightTheme: false,
}

export const PLAYBACK_SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2] as const
