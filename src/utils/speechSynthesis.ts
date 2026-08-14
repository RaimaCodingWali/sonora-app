import { isSpeechSynthesisAvailable } from './narrationText'

export function cancelSpeechSynthesis(): void {
  if (!isSpeechSynthesisAvailable()) return

  try {
    window.speechSynthesis.cancel()
  } catch {
    // Narration cleanup is best-effort; UI state handles the rest.
  }
}
