import type { ReactNode } from 'react'

/** A home-page section in the right column. The title sticks under the navbar on small screens. */
export function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mb-24 scroll-mt-20 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="bg-bg/85 sticky top-16 z-20 -mx-5 mb-6 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <h2
          id={`${id}-title`}
          className="flex items-center gap-4 font-sans text-sm font-semibold tracking-normal"
          style={{ fontStretch: '100%' }}
        >
          {title}
          <span className="bg-line hidden h-px flex-1 lg:block" aria-hidden="true" />
        </h2>
      </div>
      {children}
    </section>
  )
}
