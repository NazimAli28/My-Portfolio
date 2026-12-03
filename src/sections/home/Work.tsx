import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { ScrollPreview } from '@/components/ui/ScrollPreview'
import { featuredProjects, projects } from '@/content/projects'
import { sideProjects } from '@/content/side-projects'
import { wordpressSites } from '@/content/wordpress'
import { startMorph } from '@/lib/morph'
import type { Image, Project } from '@/types/content'
import { Block } from './Block'

/** Featured projects (large, hover to scroll through the real screens), then the rest as compact rows. */
export function Work() {
  const more = moreItems()
  if (!featuredProjects.length && !more.length) return null
  return (
    <Block id="work" title="Selected work">
      <ol className="group/list space-y-5 lg:space-y-6">
        {featuredProjects.map((p) => (
          <li key={p.slug}>
            <Featured project={p} />
          </li>
        ))}
      </ol>

      {more.length > 0 && (
        <>
          <h3
            className="text-muted mt-20 mb-6 font-sans text-sm font-semibold tracking-normal"
            style={{ fontStretch: '100%' }}
          >
            More projects
          </h3>
          <ul className="group/list space-y-5 lg:space-y-2">
            {more.map((it) => (
              <li key={it.key}>
                <Compact item={it} />
              </li>
            ))}
          </ul>
        </>
      )}
    </Block>
  )
}

const row =
  'group border-line bg-surface/60 relative rounded-2xl border p-4 transition-[background-color,opacity,box-shadow] duration-300 sm:p-5 lg:-mx-5 lg:border-transparent lg:bg-transparent lg:p-5 lg:hover:bg-surface/70 lg:hover:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.05)] lg:group-hover/list:opacity-50 lg:hover:!opacity-100 motion-reduce:transition-none'

function Featured({ project: p }: { project: Project }) {
  const img = useRef<HTMLImageElement>(null)
  return (
    <article className={row}>
      <div className="frame">
        <ScrollPreview slug={p.slug} cover={p.cover} imgRef={img} className="aspect-[16/9]" />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h4 className="text-2xl">
          <Link
            to={`/projects/${p.slug}`}
            className="group-hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || !img.current) return
              startMorph({
                slug: p.slug,
                src: img.current.currentSrc || p.cover.thumb,
                rect: img.current.getBoundingClientRect(),
                radius: 14,
              })
            }}
          >
            {p.title}
            <ArrowUpRight
              className="ml-1.5 inline-block size-5 align-[-0.05em] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </h4>
        <p className="text-muted shrink-0 text-sm tabular-nums">{p.year}</p>
      </div>
      <p className="text-muted mt-1 text-sm">{p.type}</p>
      <p className="mt-3">{p.tagline}</p>
      <Chips items={p.stack.slice(0, 6)} />
      {p.links.live && (
        <a
          href={p.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="link relative z-10 mt-4 inline-block text-sm"
        >
          {p.links.liveLabel ?? 'Open the live demo'}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </article>
  )
}

type Item = {
  key: string
  title: string
  type: string
  summary: string
  cover: Image
  strip?: string
  caseStudy?: string
  live?: string
  note: string
  stack: string[]
}

function moreItems(): Item[] {
  return [
    ...sideProjects.map((s) => ({
      key: s.slug,
      title: s.title,
      type: s.type,
      summary: s.summary,
      cover: s.cover,
      live: s.live,
      note: `${s.note ?? ''} Code available on request.`.trim(),
      stack: s.stack,
    })),
    ...projects
      .filter((p) => !p.featured)
      .map((p) => ({
        key: p.slug,
        title: p.title,
        type: p.type,
        summary: p.outcome,
        cover: p.cover,
        caseStudy: `/projects/${p.slug}`,
        live: p.links.live,
        note: p.links.live
          ? 'Internal tool in daily use. Public demo with sample data.'
          : 'Internal tool in daily use.',
        stack: p.stack.slice(0, 4),
      })),
    ...wordpressSites.map((w) => ({
      key: w.slug,
      title: w.name,
      type: `WordPress store, ${w.industry.toLowerCase()}`,
      summary: w.summary,
      cover: {
        src: w.thumb ?? '',
        thumb: w.thumb ?? '',
        alt: `${w.name} home page`,
        w: 1200,
        h: 800,
      },
      strip: w.fullShot,
      note: 'Shown from my local build. One of 20 WordPress sites I have delivered.',
      stack: w.stack,
    })),
  ]
}

function Compact({ item: it }: { item: Item }) {
  const href = it.caseStudy ?? it.live
  return (
    <article className={`${row} grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-6`}>
      <div className="frame self-start">
        <ScrollPreview
          slug={it.key}
          cover={it.cover}
          strip={it.strip}
          badge={false}
          className="aspect-[16/10]"
        />
      </div>
      <div>
        <h4
          className="font-sans text-lg font-semibold tracking-normal"
          style={{ fontStretch: '100%' }}
        >
          {href ? (
            it.caseStudy ? (
              <Link
                to={it.caseStudy}
                className="group-hover:text-accent inline-flex items-baseline gap-1 transition-colors after:absolute after:inset-0 after:content-['']"
              >
                {it.title}
                <ArrowUpRight className="size-4 self-center" aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={it.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group-hover:text-accent inline-flex items-baseline gap-1 transition-colors after:absolute after:inset-0 after:content-['']"
              >
                {it.title}
                <ArrowUpRight className="size-4 self-center" aria-hidden="true" />
                <span className="sr-only"> (opens the live demo in a new tab)</span>
              </a>
            )
          ) : (
            it.title
          )}
        </h4>
        <p className="text-muted text-sm">{it.type}</p>
        <p className="mt-2 text-sm leading-relaxed">{it.summary}</p>
        <p className="text-muted mt-2 text-xs">
          {it.caseStudy ? 'Read the case study. ' : it.live ? 'Opens the live demo. ' : ''}
          {it.note}
        </p>
        {it.caseStudy && it.live && (
          <a
            href={it.live}
            target="_blank"
            rel="noopener noreferrer"
            className="link relative z-10 mt-2 inline-block text-sm"
          >
            Open the live demo
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <Chips items={it.stack} />
      </div>
    </article>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
      {items.map((s) => (
        <li
          key={s}
          className="bg-accent-soft text-accent-ink rounded-full px-3 py-1 text-xs font-medium"
        >
          {s}
        </li>
      ))}
    </ul>
  )
}
