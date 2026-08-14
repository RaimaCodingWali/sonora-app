import { useCallback, useEffect, useRef } from 'react'
import type { Audiobook } from '../types/audiobook'
import { buildNarrationText, isSpeechSynthesisAvailable } from '../utils/narrationText'

interface UseSpeechNarrationOptions {
  book: Audiobook | null
  isPlaying: boolean
  restartSignal: number
  playbackSpeed?: number
  enhancedNarrator?: boolean
}

function getSynth(): SpeechSynthesis | null {
  if (!isSpeechSynthesisAvailable()) return null
  try {
    return window.speechSynthesis
  } catch {
    return null
  }
}

function pickVoice(synth: SpeechSynthesis, enhanced: boolean): SpeechSynthesisVoice | null {
  const voices = synth.getVoices()
  if (voices.length === 0) return null

  if (enhanced) {
    return (
      voices.find((v) => v.lang.startsWith('en') && /samantha|victoria|zira|karen|moira|fiona|google uk english female/i.test(v.name)) ??
      voices.find((v) => v.lang.startsWith('en') && /female|natural|premium/i.test(v.name)) ??
      pickVoice(synth, false)
    )
  }

  return (
    voices.find((v) => v.lang.startsWith('en') && /female|samantha|victoria|zira|karen|moira|fiona/i.test(v.name)) ??
    voices.find((v) => v.lang.startsWith('en') && v.localService) ??
    voices.find((v) => v.lang.startsWith('en')) ??
    voices[0] ??
    null
  )
}

export function useSpeechNarration({
  book,
  isPlaying,
  restartSignal,
  playbackSpeed = 1,
  enhancedNarrator = true,
}: UseSpeechNarrationOptions) {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const activeBookIdRef = useRef<string | null>(null)
  const prevPlayingRef = useRef(isPlaying)
  const prevRestartRef = useRef(restartSignal)
  const prevBookIdRef = useRef(book?.id ?? null)

  const cancelSpeech = useCallback(() => {
    const synth = getSynth()
    if (!synth) return

    try {
      synth.cancel()
    } catch {
      // Ignore — progress timer and UI remain functional without narration.
    }

    utteranceRef.current = null
  }, [])

  const speakNarration = useCallback(
    (targetBook: Audiobook) => {
      const synth = getSynth()
      if (!synth) return

      try {
        synth.cancel()

        const utterance = new SpeechSynthesisUtterance(buildNarrationText(targetBook))
        utterance.rate = 0.92 * playbackSpeed
        utterance.pitch = enhancedNarrator ? 1.05 : 1
        utterance.volume = 1

        const voice = pickVoice(synth, enhancedNarrator)
        if (voice) utterance.voice = voice

        utterance.onend = () => {
          if (utteranceRef.current === utterance) utteranceRef.current = null
        }

        utterance.onerror = () => {
          if (utteranceRef.current === utterance) utteranceRef.current = null
        }

        utteranceRef.current = utterance
        activeBookIdRef.current = targetBook.id
        synth.speak(utterance)
      } catch {
        utteranceRef.current = null
      }
    },
    [playbackSpeed, enhancedNarrator],
  )

  const pauseSpeech = useCallback(() => {
    const synth = getSynth()
    if (!synth) return

    try {
      if (synth.speaking && !synth.paused) synth.pause()
    } catch {
      cancelSpeech()
    }
  }, [cancelSpeech])

  const resumeSpeech = useCallback(
    (targetBook: Audiobook) => {
      const synth = getSynth()
      if (!synth) return

      try {
        if (synth.paused) {
          synth.resume()
          return
        }

        if (!synth.speaking || activeBookIdRef.current !== targetBook.id) {
          speakNarration(targetBook)
        }
      } catch {
        speakNarration(targetBook)
      }
    },
    [speakNarration],
  )

  useEffect(() => {
    const synth = getSynth()
    if (!synth) return

    const primeVoices = () => {
      synth.getVoices()
    }

    primeVoices()
    synth.addEventListener('voiceschanged', primeVoices)
    return () => synth.removeEventListener('voiceschanged', primeVoices)
  }, [])

  useEffect(() => {
    const bookChanged = prevBookIdRef.current !== (book?.id ?? null)
    const restarted = prevRestartRef.current !== restartSignal
    const resumedPlayback = !prevPlayingRef.current && isPlaying

    prevBookIdRef.current = book?.id ?? null
    prevRestartRef.current = restartSignal
    prevPlayingRef.current = isPlaying

    if (!book) {
      cancelSpeech()
      activeBookIdRef.current = null
      return
    }

    if (!isPlaying) {
      pauseSpeech()
      return
    }

    if (bookChanged || restarted) {
      speakNarration(book)
      return
    }

    if (resumedPlayback) {
      resumeSpeech(book)
    }
  }, [book, isPlaying, restartSignal, playbackSpeed, enhancedNarrator, cancelSpeech, pauseSpeech, resumeSpeech, speakNarration])

  useEffect(() => () => cancelSpeech(), [cancelSpeech])
}
