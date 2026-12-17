import { useScroll, useSpring, type MotionValue } from 'framer-motion'

interface ScrollProgress {
  /** Raw page progress, 0 → 1. */
  progress: MotionValue<number>
  /** Spring-smoothed progress — nicer for progress bars and rings. */
  smoothProgress: MotionValue<number>
  scrollY: MotionValue<number>
}

/** Whole-page scroll progress as motion values (no React re-renders). */
export function useScrollProgress(): ScrollProgress {
  const { scrollYProgress, scrollY } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return { progress: scrollYProgress, smoothProgress, scrollY }
}
