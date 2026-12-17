import { useReducedMotion as useFramerReducedMotion } from 'framer-motion'

/**
 * `true` when the visitor has asked their OS for reduced motion.
 *
 * Framer Motion transitions are already handled globally by
 * <MotionConfig reducedMotion="user"> in App.tsx. Use this hook for the things
 * MotionConfig cannot see: canvas loops, scroll-linked transforms and
 * programmatic scrolling.
 */
export function useReducedMotion(): boolean {
  return useFramerReducedMotion() ?? false
}
