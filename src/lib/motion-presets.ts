import type { Variants } from 'motion/react'

/** Single source for motion timing. Motion is kept to the hero load and user-triggered changes. */
export const ease = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
}

export const page: Variants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 0.35, ease: ease.outExpo } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: ease.inOut } },
}
