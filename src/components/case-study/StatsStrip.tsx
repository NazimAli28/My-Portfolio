import type { Stat } from '@/types/content'

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section aria-label="Key numbers" className="container-page py-8">
      <dl className="border-line grid grid-cols-2 gap-x-8 gap-y-8 border-y py-8 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="font-display text-5xl tabular-nums">
                {s.value.toLocaleString('en-US')}
                {s.suffix}
              </span>
              <span className="text-muted mt-2 block text-sm">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
