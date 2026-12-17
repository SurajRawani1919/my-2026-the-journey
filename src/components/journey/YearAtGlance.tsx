import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { glanceStats } from '../../data/stats'
import { accents } from '../../lib/accents'
import { fadeUp, stagger, VIEWPORT } from '../../lib/motion'
import { cn } from '../../lib/utils'
import { AnimatedCounter } from '../ui/AnimatedCounter'

/** Wrapped-style number strip. Every value is counted from site content (see data/stats.ts). */
export function YearAtGlance({ className }: { className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(0.1)}
      className={cn('gradient-border relative overflow-hidden rounded-[2rem] bg-abyss/70 p-7 sm:p-10', className)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dots opacity-40 mask-fade-radial" />

      <motion.div variants={fadeUp} className="relative flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-eyebrow text-white">
          <span className="text-lime">{profile.year}</span> · At a glance
        </h3>
        <p className="font-mono text-[0.7rem] text-mist">Counted from the story on this page</p>
      </motion.div>

      <dl className="relative mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-0">
        {glanceStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className={cn('flex flex-col-reverse gap-3', i > 0 && 'lg:border-l lg:border-white/[0.08] lg:pl-8')}
          >
            <dt className="text-sm leading-snug text-mist">{stat.label}</dt>
            <dd className="font-display text-[clamp(3rem,6.5vw,5.5rem)] font-bold leading-none tracking-tighter">
              <AnimatedCounter value={stat.value} className={accents[stat.accent].text} />
            </dd>
          </motion.div>
        ))}
      </dl>
    </motion.div>
  )
}
