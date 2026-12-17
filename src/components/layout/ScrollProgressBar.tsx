import { motion } from 'framer-motion'
import { useScrollProgress } from '../../hooks/useScrollProgress'

/** Thin gradient bar along the top edge showing how far through the story you are. */
export function ScrollProgressBar() {
  const { smoothProgress } = useScrollProgress()
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-linear-to-r from-violet via-cyan to-lime"
    />
  )
}
