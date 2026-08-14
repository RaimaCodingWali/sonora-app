interface StatCardProps {
  label: string
  value: string
  detail?: string
}

function StatCard({ label, value, detail }: StatCardProps) {
  return (
    <div className="rounded-xl bg-midnight-deep/60 p-4 ring-1 ring-midnight-border">
      <p className="font-sans text-xs uppercase tracking-wide text-text-muted">{label}</p>
      <p className="mt-1 font-serif text-2xl font-semibold text-text-primary">{value}</p>
      {detail && <p className="mt-1 font-sans text-xs text-text-secondary">{detail}</p>}
    </div>
  )
}

export function ListeningStats() {
  const genres = ['Sci-Fi & Fantasy', 'Literary Fiction', 'Mythology']

  return (
    <section aria-label="Listening statistics" className="space-y-4">
      <div>
        <h3 className="font-serif text-xl font-semibold text-text-primary">Listening Stats</h3>
        <p className="mt-1 font-sans text-sm text-text-secondary">Your Sonora journey at a glance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Total Listening Time" value="47h 32m" detail="+6h this month" />
        <div className="rounded-xl bg-midnight-deep/60 p-4 ring-1 ring-midnight-border">
          <p className="font-sans text-xs uppercase tracking-wide text-text-muted">Favorite Genres</p>
          <ul className="mt-2 space-y-1.5">
            {genres.map((genre) => (
              <li key={genre} className="flex items-center gap-2 font-sans text-sm text-text-primary">
                <span className="size-1.5 rounded-full bg-amber-glow" aria-hidden="true" />
                {genre}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
