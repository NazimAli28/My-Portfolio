import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { ExternalLink } from '@/components/ui/ExternalLink'
import type { Project } from '@/types/content'

/** Case-study header: title, brief, live link, facts, then the cover full width. */
export function CaseHero({ project }: { project: Project }) {
  const { slug, title, tagline, cover, links } = project
  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Type', value: project.type },
    { label: 'Year', value: project.year },
    { label: 'Stack', value: project.stack.join(', ') },
  ]

  return (
    <header className="pt-28 pb-12 sm:pt-32">
      <div className="container-page">
        <Link
          to="/#work"
          className="text-muted hover:text-text inline-flex items-center gap-2 text-[0.9375rem] transition-colors"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 tabIndex={-1} className="text-5xl outline-none sm:text-7xl">
              {title}
            </h1>
            <p className="measure mt-6 text-xl">{tagline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              {links.live ? (
                <ExternalLink href={links.live}>
                  {links.liveLabel ?? 'Open the live demo'}
                </ExternalLink>
              ) : (
                <span className="text-muted">Internal tool. Screenshots below.</span>
              )}
              <span className="text-muted text-sm">Code available on request.</span>
            </div>
            {links.liveNote && <p className="text-muted mt-2 text-sm">{links.liveNote}</p>}
          </div>
          <dl className="border-line grid content-start gap-5 border-t pt-6 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-muted text-sm">{item.label}</dt>
                <dd className="mt-1">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="frame mt-14 shadow-[var(--glow)]">
          <img
            data-morph-target={slug}
            src={cover.src}
            alt={cover.alt}
            width={cover.w}
            height={cover.h}
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full"
          />
        </div>
      </div>
    </header>
  )
}
