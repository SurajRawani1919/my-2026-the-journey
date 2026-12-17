import { motion } from 'framer-motion'
import { identityTraits } from '../../data/profile'
import { accents } from '../../lib/accents'
import { fadeUp, stagger, VIEWPORT } from '../../lib/motion'
import { cn } from '../../lib/utils'
import { GlowCard } from '../ui/GlowCard'

export function IdentityCards({ className }: { className?: string }) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(0.12)}
      className={cn('grid gap-5 md:grid-cols-3', className)}
    >
      {identityTraits.map((trait) => {
        const accent = accents[trait.accent]
        const Icon = trait.icon
        return (
          <motion.li key={trait.title} variants={fadeUp} className="h-full">
            <GlowCard
              accent={trait.accent}
              className="group relative h-full overflow-hidden rounded-[1.75rem] p-7 sm:p-8 md:hover:-translate-y-1.5"
            >
              {/* colour bloom */}
              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute -right-20 -top-20 size-56 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-55',
                  accent.gradient,
                )}
              />
              {/* watermark index */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-3 font-display text-[9.5rem] font-bold leading-none tracking-tighter text-white/[0.035] transition-colors duration-700 group-hover:text-white/[0.06]"
              >
                {trait.index}
              </span>

              <div className="relative flex items-start justify-between">
                <span
                  className={cn(
                    'grid size-14 place-items-center rounded-2xl text-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-105',
                    accent.gradient,
                  )}
                >
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-xs tracking-[0.2em] text-mist">{trait.index}</span>
              </div>

              <h3 className="relative mt-16 font-display text-[1.7rem] font-bold uppercase leading-none tracking-tight">
                {trait.title}
              </h3>
              <p className="relative mt-3 max-w-[30ch] leading-relaxed text-mist">{trait.description}</p>
            </GlowCard>
          </motion.li>
        )
      })}
    </motion.ul>
  )
}
