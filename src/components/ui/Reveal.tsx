import { motion, type HTMLMotionProps } from 'framer-motion'
import { revealTransition, VIEWPORT } from '../../lib/motion'

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
  /** Starting vertical offset in px. */
  y?: number
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ ...revealTransition, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
