import type { ReactNode } from 'react'

/** Section opener: serif heading with an optional short intro under it. */
export function SectionHeading({
  title,
  intro,
  id,
}: {
  title: string
  intro?: ReactNode
  id?: string
}) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-3xl sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="measure text-muted mt-4 text-lg">{intro}</p>}
    </div>
  )
}
