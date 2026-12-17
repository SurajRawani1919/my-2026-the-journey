import type { Transition, Variants } from 'framer-motion'

/** Signature easing for the whole site: fast start, long graceful settle. */
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const revealTransition: Transition = { duration: 0.9, ease: EASE_OUT_EXPO }

/** Reveal once, when ~20% of the element is on screen. */
export const VIEWPORT = { once: true, amount: 0.2 } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: revealTransition },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: 'easeOut' } },
}

export function stagger(staggerChildren = 0.08, delayChildren = 0): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren, delayChildren } },
  }
}
