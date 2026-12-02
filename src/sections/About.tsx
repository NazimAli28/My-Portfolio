import { CountUp } from '@/components/motion/CountUp'
import { profile, statement, stats } from '@/content/profile'
import { Block } from './home/Block'

/** Short bio, the one-line statement and four counters. */
export function About() {
  return (
    <Block id="about" title="About">
      <p
        className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.2] font-semibold tracking-[-0.02em]"
        style={{ fontStretch: '108%' }}
      >
        {statement}
      </p>
      <p className="text-muted mt-6">{profile.intro}</p>
      <p className="text-muted mt-4">
        I hold a Bachelor's in Software Engineering and keep studying machine learning. I work
        directly with owners and teams, and I stay on after launch to fix what real use uncovers.
      </p>

      <dl className="border-line bg-line mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border">
        {stats.map((s) => (
          <div key={s.label} className="bg-surface p-5 sm:p-6">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span
                className="font-display text-warm text-4xl font-bold sm:text-5xl"
                style={{ fontStretch: '115%' }}
              >
                <CountUp value={s.value} suffix={s.suffix} />
              </span>
              <span className="text-muted mt-2 block text-sm">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}
