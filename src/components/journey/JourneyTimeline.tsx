import { motion, useScroll, useSpring, useTransform, type Variants } from 'framer-motion'
import { useRef } from 'react'
import { timeline } from '../../data/journey'
import { getSection } from '../../data/sections'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE_OUT_EXPO, fadeUp, stagger } from '../../lib/motion'
import { cn } from '../../lib/utils'
import type { Milestone, MilestoneKind } from '../../types'
import { SectionWrapper } from '../layout/SectionWrapper'
import { GlowCard } from '../ui/GlowCard'
import { SectionHeading } from '../ui/SectionHeading'

const KIND_LABEL: Record<MilestoneKind, string> = {
  work: 'Work',
  education: 'Education',
  growth: 'Growth',
}

const markerVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 320, damping: 20 } },
}

function cardVariants(fromLeft: boolean): Variants {
  return {
    hidden: { opacity: 0, x: fromLeft ? -36 : 36, y: 12 },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
  }
}

function TimelineItem({ milestone, index }: { milestone: Milestone; index: number }) {
  const cardOnLeft = index % 2 === 0
  const highlighted = Boolean(milestone.badge)
  const Icon = milestone.icon

  return (
    <motion.li
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      variants={stagger(0.1)}
      className="relative grid grid-cols-[2rem_1fr] gap-x-5 md:grid-cols-[1fr_4rem_1fr] md:gap-x-0"
    >
      {/* Marker on the rail */}
      <div className="relative col-start-1 row-start-1 flex justify-center pt-7 md:col-start-2">
        {highlighted && <span aria-hidden="true" className="absolute top-7 size-8 rounded-full bg-lime/40 animate-ping-soft" />}
        <motion.span
          variants={markerVariants}
          aria-hidden="true"
          className={cn(
            'relative z-10 grid size-8 place-items-center rounded-full border bg-void',
            highlighted ? 'border-lime/70 shadow-[0_0_24px_rgb(196_255_92/0.5)]' : 'border-white/25',
          )}
        >
          <span className={cn('size-2.5 rounded-full', highlighted ? 'bg-lime' : 'bg-linear-to-br from-violet to-cyan')} />
        </motion.span>
      </div>

      {/* Big date on the opposite side (desktop) */}
      <div
        className={cn(
          'hidden pt-6 md:row-start-1 md:flex',
          cardOnLeft ? 'md:col-start-3 md:pl-12' : 'md:col-start-1 md:justify-end md:pr-12',
        )}
      >
        <motion.p
          variants={fadeUp}
          className={cn(
            'font-display text-[clamp(1.6rem,2.8vw,2.6rem)] font-semibold leading-none tracking-tight',
            highlighted ? 'text-gradient-lime' : 'text-white/85',
          )}
        >
          {milestone.period}
        </motion.p>
      </div>

      {/* Card */}
      <motion.div
        variants={cardVariants(cardOnLeft)}
        className={cn('col-start-2 row-start-1', cardOnLeft ? 'md:col-start-1 md:pr-12' : 'md:col-start-3 md:pl-12')}
      >
        <p className={cn('mb-3 pt-1 font-mono text-xs uppercase tracking-[0.18em] md:hidden', highlighted ? 'text-lime' : 'text-mist')}>
          {milestone.period}
        </p>
        <GlowCard
          accent={highlighted ? 'lime' : 'violet'}
          className={cn('rounded-3xl p-6 sm:p-7', highlighted && 'border-lime/25 bg-[linear-gradient(160deg,rgb(196_255_92/0.07),rgb(16_16_29/0.92)_45%)]')}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={cn(
                'grid size-10 place-items-center rounded-xl',
                highlighted ? 'bg-lime text-void' : 'bg-white/[0.06] text-white ring-1 ring-white/10',
              )}
            >
              <Icon aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.75} />
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mist">{KIND_LABEL[milestone.kind]}</span>
            {milestone.badge && (
              <span className="ml-auto rounded-full bg-lime px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-void">
                {milestone.badge}
              </span>
            )}
          </div>

          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{milestone.title}</h3>
          {milestone.organization && (
            <p className={cn('mt-1 text-sm font-medium', highlighted ? 'text-lime/90' : 'text-violet-soft')}>{milestone.organization}</p>
          )}
          <p className="mt-3 leading-relaxed text-mist">{milestone.description}</p>

          {milestone.tags && milestone.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
              {milestone.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/80">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </GlowCard>
      </motion.div>
    </motion.li>
  )
}

/** 03 · From learning to building */
export function JourneyTimeline() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  const tipTop = useTransform(progress, (v) => `${v * 100}%`)

  return (
    <SectionWrapper id="journey">
      <SectionHeading section={getSection('journey')} align="center" />

      <div className="relative mx-auto mt-20 max-w-5xl lg:mt-24">
        {/* Rail: faint track + gradient progress + glowing tip */}
        <div aria-hidden="true" className="absolute inset-y-0 left-[1rem] w-px -translate-x-1/2 bg-white/10 md:left-1/2">
          <motion.div
            style={{ scaleY: reduced ? 1 : progress }}
            className="absolute inset-0 origin-top bg-linear-to-b from-violet via-cyan to-lime shadow-[0_0_14px_rgb(168_85_247/0.7)]"
          />
          {!reduced && (
            <motion.div
              style={{ top: tipTop }}
              className="absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_4px_rgb(34_211_238/0.8)]"
            />
          )}
        </div>

        <ol ref={listRef} className="relative space-y-14 md:space-y-20">
          {timeline.map((milestone, index) => (
            <TimelineItem key={milestone.id} milestone={milestone} index={index} />
          ))}
        </ol>
      </div>
    </SectionWrapper>
  )
}
