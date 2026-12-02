import type { ReactNode } from 'react'

/** Two-column section: name on the left, content on the right (stacked on mobile). */
export function CaseSection({
  title,
  id,
  children,
}: {
  title: string
  id?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="container-page grid gap-6 py-14 md:grid-cols-12 md:gap-10 md:py-20">
      <div className="md:sticky md:top-24 md:col-span-4 md:self-start">
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
      </div>
      <div className="min-w-0 md:col-span-8">{children}</div>
    </section>
  )
}

export function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="measure space-y-5 text-lg">
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

export function MarkerList({ items }: { items: string[] }) {
  return (
    <ul className="measure marker:text-muted list-disc space-y-3 pl-5 text-lg">
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  )
}
