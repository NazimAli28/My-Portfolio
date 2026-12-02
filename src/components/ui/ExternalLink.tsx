import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import clsx from 'clsx'

/** Text link that opens in a new tab, marked with an arrow icon and a screen-reader hint. */
export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx('link inline-flex items-center gap-1', className)}
    >
      {children}
      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
