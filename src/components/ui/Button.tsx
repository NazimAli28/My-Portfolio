import { useRef, type ComponentProps, type ReactNode } from 'react'
import { Link } from 'react-router'
import clsx from 'clsx'
import { m, useMotionValue, useSpring } from 'motion/react'
import { usePointerFine, useReducedMotion } from '@/hooks/useMedia'

type Variant = 'primary' | 'secondary'

const styles: Record<Variant, string> = {
  primary: 'bg-accent-fill text-white hover:shadow-[var(--glow)]',
  secondary:
    'border border-line bg-surface/60 text-text backdrop-blur-sm hover:border-accent hover:text-accent',
}

type Common = { variant?: Variant; children: ReactNode; className?: string }
type AsLink = Common & { to: string } & Omit<
    ComponentProps<typeof Link>,
    'to' | 'className' | 'children'
  >
type AsAnchor = Common & { href: string } & Omit<
    ComponentProps<'a'>,
    'href' | 'className' | 'children'
  >
type AsButton = Common & { onClick: () => void } & Omit<
    ComponentProps<'button'>,
    'className' | 'children' | 'onClick'
  >

/** Pill button with a magnetic pull on fine pointers. Router link (`to`), anchor (`href`) or button (`onClick`). */
export function Button(props: AsLink | AsAnchor | AsButton) {
  const { variant = 'primary', children, className } = props
  const fine = usePointerFine()
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })

  const onMove = (e: React.PointerEvent) => {
    if (!fine || reduced || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const cls = clsx(
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.9375rem] font-semibold whitespace-nowrap transition-[color,border-color,box-shadow] duration-300',
    styles[variant],
    className,
  )

  let inner: ReactNode
  if ('to' in props) {
    const { to, variant: _v, children: _c, className: _cn, ...rest } = props
    inner = (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  } else if ('href' in props) {
    const { href, variant: _v, children: _c, className: _cn, ...rest } = props
    inner = (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  } else {
    const { onClick, variant: _v, children: _c, className: _cn, ...rest } = props
    inner = (
      <button type="button" onClick={onClick} className={cls} {...rest}>
        {children}
      </button>
    )
  }

  return (
    <m.span
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {inner}
    </m.span>
  )
}
