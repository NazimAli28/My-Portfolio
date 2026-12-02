import { useEffect, useRef } from 'react'
import { usePointerFine, useReducedMotion } from '@/hooks/useMedia'

/** Soft light that follows the mouse across the page (fine pointers, motion allowed). */
export function PageGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const fine = usePointerFine()
  const reduced = useReducedMotion()
  const on = fine && !reduced

  useEffect(() => {
    if (!on) return
    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--gx', `${e.clientX}px`)
        ref.current?.style.setProperty('--gy', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
    }
  }, [on])

  if (!on) return null
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(640px circle at var(--gx, 30%) var(--gy, 20%), var(--c-accent-soft), transparent 75%)',
      }}
    />
  )
}
