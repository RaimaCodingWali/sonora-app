import type { User } from '../../types/user'

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

interface ProfileHeaderProps {
  user: User
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <section className="glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 100% 0%, color-mix(in srgb, #f59e0b 25%, transparent), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-center">
        <div className="relative">
          <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-glow/30 to-midnight-elevated ring-2 ring-amber-glow/40 sm:size-24">
            <span className="font-serif text-2xl font-semibold text-amber-soft sm:text-3xl">
              {getInitials(user.name)}
            </span>
          </div>
          <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-amber-glow text-midnight-deep ring-2 ring-midnight-deep">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
            </svg>
          </span>
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <span className="inline-flex items-center rounded-full bg-amber-glow/15 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-wide text-amber-glow ring-1 ring-amber-glow/30">
            Sonora Premium Member
          </span>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-text-primary sm:text-3xl">{user.name}</h2>
          <p className="mt-1 truncate font-sans text-sm text-text-secondary">{user.email}</p>
        </div>
      </div>
    </section>
  )
}
