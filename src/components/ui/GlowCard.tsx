import { motion, type HTMLMotionProps } from 'framer-motion'
import type { PointerEvent } from 'react'
import { cn } from '../../lib/utils'
import type { Accent } from '../../types'

interface GlowCardProps extends HTMLMotionProps<'div'> {
  accent?: Accent
}

/**
 * Dark card with a gradient border and spotlight that follow the pointer.
 * The visual effect lives in globals.css (.glow-card); this component only
 * feeds it the pointer position through CSS variables — no re-renders.
 */
export function GlowCard({ accent = 'violet', className, children, onPointerMove, ...rest }: GlowCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
    onPointerMove?.(event)
  }

  return (
    <motion.div data-accent={accent} className={cn('glow-card', className)} onPointerMove={handlePointerMove} {...rest}>
      {children}
    </motion.div>
  )
}
