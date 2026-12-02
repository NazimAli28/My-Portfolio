import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { ease } from '@/lib/motion-presets'

/** Number that counts up once when scrolled into view. Renders the final value for no-JS and reduced motion. */
export function CountUp({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || reduce) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: ease.outExpo,
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString('en-US')
      },
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <span className="tabular-nums">
      <span ref={ref}>{value.toLocaleString('en-US')}</span>
      {suffix}
    </span>
  )
}
