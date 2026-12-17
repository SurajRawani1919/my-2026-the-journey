import { AnimatePresence, motion, useMotionValueEvent } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollProgress } from '../../hooks/useScrollProgress'

/** Round "back to top" control with a scroll-progress ring. Appears after the hero. */
export function BackToTop() {
  const { scrollY, smoothProgress } = useScrollProgress()
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > window.innerHeight * 0.9))

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    // Move keyboard focus to the start of the story as well.
    document.getElementById('hero-title')?.focus({ preventScroll: true })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.35 }}
          className="group fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-white/10 glass text-white shadow-[0_10px_40px_-10px_rgb(0_0_0/0.8)] transition-colors hover:border-white/25 sm:bottom-8 sm:right-8"
        >
          <span className="sr-only">Back to top</span>
          <svg viewBox="0 0 48 48" aria-hidden="true" className="pointer-events-none absolute inset-0 -rotate-90">
            <defs>
              <linearGradient id="back-to-top-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#a855f7" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <motion.circle
              cx="24"
              cy="24"
              r="22.5"
              fill="none"
              stroke="url(#back-to-top-ring)"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp aria-hidden="true" className="size-[1.1rem] transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
