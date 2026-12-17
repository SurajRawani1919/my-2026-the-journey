import { animate, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE_OUT_EXPO } from '../../lib/motion'

interface AnimatedCounterProps {
  value: number
  /** Minimum number of digits, e.g. 2 renders 7 as "07". */
  minDigits?: number
  duration?: number
  className?: string
}

/**
 * Counts from zero to `value` the first time it scrolls into view.
 * Updates the DOM directly (no React re-render per frame). Screen readers get
 * the final value straight away.
 */
export function AnimatedCounter({ value, minDigits = 2, duration = 1.8, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()
  const digits = Math.max(minDigits, String(value).length)

  useEffect(() => {
    const el = ref.current
    if (!el || !inView) return
    const format = (n: number) => String(Math.round(n)).padStart(digits, '0')
    if (reduced) {
      el.textContent = format(value)
      return
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        el.textContent = format(latest)
      },
    })
    return () => controls.stop()
  }, [inView, value, digits, duration, reduced])

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {'0'.repeat(digits)}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
