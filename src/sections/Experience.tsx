import { ExternalLink } from '@/components/ui/ExternalLink'
import { courses, education, experience } from '@/content/experience'
import { skills } from '@/content/skills'
import { Block } from './home/Block'

const fmt = (ym: string) =>
  new Date(`${ym}-01T00:00:00`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })

const subhead = 'text-muted mt-16 mb-5 font-sans text-sm font-semibold tracking-normal'

/** Work history, then education, courses and skills. */
export function Experience() {
  return (
    <Block id="experience" title="Experience">
      <ol className="space-y-10">
        {experience.map((e) => (
          <li key={e.company} className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
            <p className="text-muted pt-1 text-sm tabular-nums">
              {fmt(e.start)} to {e.end ? fmt(e.end) : 'now'}
            </p>
            <div>
              <h3
                className="font-sans text-lg font-semibold tracking-normal"
                style={{ fontStretch: '100%' }}
              >
                {e.role}, {e.company}
              </h3>
              <p className="text-muted mt-1">{e.summary}</p>
              <ul className="marker:text-accent mt-4 list-disc space-y-2 pl-5">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className={subhead} style={{ fontStretch: '100%' }}>
        Education and courses
      </h3>
      <ul className="space-y-5">
        {education.map((e) => (
          <li key={e.school} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
            <span className="text-muted text-sm tabular-nums">
              {fmt(e.start).split(' ')[1]} to {fmt(e.end).split(' ')[1]}
            </span>
            <span>
              {e.degree}
              <span className="text-muted block text-sm">{e.school}</span>
            </span>
          </li>
        ))}
        {courses.map((c) => (
          <li key={c.title} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
            <span className="text-muted text-sm">{c.date}</span>
            <span>
              {c.url ? <ExternalLink href={c.url}>{c.title}</ExternalLink> : c.title}
              <span className="text-muted block text-sm">{c.provider}</span>
            </span>
          </li>
        ))}
      </ul>

      <h3 className={subhead} style={{ fontStretch: '100%' }}>
        Skills
      </h3>
      <dl className="space-y-4">
        {skills.map((g) => (
          <div key={g.name} className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
            <dt className="text-muted pt-1 text-sm">{g.name}</dt>
            <dd className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="border-line rounded-full border px-3 py-1 text-sm">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}
