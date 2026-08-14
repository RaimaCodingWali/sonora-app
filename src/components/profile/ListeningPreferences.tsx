import type { RefObject } from 'react'
import { PLAYBACK_SPEED_OPTIONS } from '../../types/preferences'
import { usePreferences } from '../../context/PreferencesContext'
import { ToggleSwitch } from './ToggleSwitch'

interface ListeningPreferencesProps {
  sectionRef?: RefObject<HTMLElement | null>
}

export function ListeningPreferences({ sectionRef }: ListeningPreferencesProps) {
  const { preferences, setPlaybackSpeed, setEnhancedNarrator, setDeepMidnightTheme } = usePreferences()

  return (
    <section ref={sectionRef} aria-label="Listening preferences" className="glass-panel space-y-6 rounded-2xl p-6">
      <div>
        <h3 className="font-serif text-xl font-semibold text-text-primary">Listening Preferences</h3>
        <p className="mt-1 font-sans text-sm text-text-secondary">Customize your narration experience</p>
      </div>

      <div>
        <p className="mb-3 font-sans text-sm font-medium text-text-primary">Playback Speed</p>
        <div className="flex flex-wrap gap-2">
          {PLAYBACK_SPEED_OPTIONS.map((speed) => (
            <button
              key={speed}
              type="button"
              onClick={() => setPlaybackSpeed(speed)}
              className={`rounded-lg px-4 py-2 font-sans text-sm font-medium transition-all ${
                preferences.playbackSpeed === speed
                  ? 'bg-amber-glow text-midnight-deep'
                  : 'bg-midnight-elevated text-text-secondary ring-1 ring-midnight-border hover:text-text-primary'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5 border-t border-white/8 pt-5">
        <ToggleSwitch
          id="enhanced-narrator"
          label="Enhanced narrator voice"
          description="Richer, more expressive speech synthesis"
          checked={preferences.enhancedNarrator}
          onChange={setEnhancedNarrator}
        />
        <ToggleSwitch
          id="deep-midnight-theme"
          label="Deep midnight theme"
          description="Richer blacks and deeper contrast across Sonora"
          checked={preferences.deepMidnightTheme}
          onChange={setDeepMidnightTheme}
        />
      </div>
    </section>
  )
}
