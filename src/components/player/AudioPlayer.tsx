import { useCallback, useRef, useState } from 'react'
import type { Audiobook } from '../../types/audiobook'

interface AudioPlayerProps {
  book: Audiobook | null
  isPlaying: boolean
  progress: number
  onTogglePlay: () => void
  onSkipBack: () => void
  onSkipForward: () => void
  onSeek: (progress: number) => void
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function AudioPlayer({
  book,
  isPlaying,
  progress,
  onTogglePlay,
  onSkipBack,
  onSkipForward,
  onSeek,
}: AudioPlayerProps) {
  const progressRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleSeek = useCallback(
    (clientX: number) => {
      const bar = progressRef.current
      if (!bar || !book) return
      const rect = bar.getBoundingClientRect()
      const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1)
      onSeek(ratio * book.duration)
    },
    [book, onSeek],
  )

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    handleSeek(e.clientX)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) handleSeek(e.clientX)
  }

  const handlePointerUp = () => setIsDragging(false)

  if (!book) return null

  const currentTime = progress
  const progressPercent = (currentTime / book.duration) * 100

  return (
    <div className="fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 px-4">
      <div className="glass-panel mx-auto max-w-2xl overflow-hidden rounded-2xl">
        <div
          className="absolute inset-0 opacity-20 blur-3xl"
          style={{ background: `radial-gradient(circle at 30% 50%, ${book.accentColor}, transparent 70%)` }}
          aria-hidden="true"
        />

        <div className="relative p-4">
          <div className="flex items-center gap-4">
            <div className="size-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10">
              <img src={book.coverUrl} alt="" className="size-full object-cover" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-serif text-base font-semibold text-text-primary">{book.title}</p>
              <p className="truncate font-sans text-xs text-text-secondary">{book.author}</p>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onSkipBack}
                aria-label="Skip back 15 seconds"
                className="flex size-9 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-white/5 hover:text-amber-glow"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M12.75 8.25a.75.75 0 0 0-1.5 0v3.63L7.594 8.092a.75.75 0 0 0-1.06 1.06l3.897 3.897H8.25a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 .75-.75v-4.5Z" />
                  <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm0 8.25a.75.75 0 0 0-.75.75v3.75a.75.75 0 0 0 1.28.53l2.25-2.25a.75.75 0 0 0 0-1.06l-2.25-2.25a.75.75 0 0 0-1.03-.02Z" clipRule="evenodd" />
                </svg>
              </button>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="flex size-12 items-center justify-center rounded-full bg-amber-glow text-midnight-deep transition-transform hover:scale-105 active:scale-95 amber-glow"
              >
                {isPlaying ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 ml-0.5">
                    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={onSkipForward}
                aria-label="Skip forward 30 seconds"
                className="flex size-9 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-white/5 hover:text-amber-glow"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M11.25 8.25a.75.75 0 0 1 1.5 0v3.63l3.896-3.788a.75.75 0 1 1 1.06 1.06l-3.897 3.897h1.381a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75v-4.5Z" />
                  <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 10.28a.75.75 0 0 0-1.06-1.06l-2.25 2.25a.75.75 0 0 0 0 1.06l2.25 2.25a.75.75 0 0 0 1.06-1.06l-1.47-1.47 1.47-1.47Z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <span className="w-10 shrink-0 text-right font-sans text-[11px] tabular-nums text-text-muted">
              {formatTime(currentTime)}
            </span>

            <div
              ref={progressRef}
              role="slider"
              aria-label="Playback progress"
              aria-valuemin={0}
              aria-valuemax={book.duration}
              aria-valuenow={currentTime}
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') onSeek(Math.min(currentTime + 10, book.duration))
                if (e.key === 'ArrowLeft') onSeek(Math.max(currentTime - 10, 0))
              }}
              className="group relative h-1.5 flex-1 cursor-pointer rounded-full bg-white/10"
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-muted to-amber-glow transition-[width] duration-100"
                style={{ width: `${progressPercent}%` }}
              />
              <div
                className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-amber-glow opacity-0 shadow-[0_0_8px_#f59e0b] transition-opacity group-hover:opacity-100"
                style={{ left: `calc(${progressPercent}% - 6px)` }}
              />
            </div>

            <span className="w-10 shrink-0 font-sans text-[11px] tabular-nums text-text-muted">
              {formatTime(book.duration)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
