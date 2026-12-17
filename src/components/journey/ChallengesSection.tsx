import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { challenges } from '../../data/journey'
import { getSection } from '../../data/sections'
import { fadeIn, fadeUp, stagger } from '../../lib/motion'
import { pad2 } from '../../lib/utils'
import type { Challenge } from '../../types'
import { SectionWrapper } from '../layout/SectionWrapper'
import { SectionHeading } from '../ui/SectionHeading'

function ChallengeRow({ challenge, index }: { challenge: Challenge; index: number }) {
  return (
    <motion.li
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      variants={stagger(0.14)}
      className="group relative grid gap-5 border-b border-white/[0.08] py-9 md:grid-cols-[1fr_auto_1fr] md:gap-10 md:py-11"
    >
      {/* hover wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-3 inset-y-0 -z-10 rounded-2xl bg-linear-to-r from-violet/[0.07] via-transparent to-lime/[0.06] opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:-inset-x-5"
      />

      {/* LEFT — the challenge */}
      <motion.div variants={fadeUp} className="flex gap-5">
        <span className="pt-1.5 font-mono text-sm text-violet-soft">{pad2(index + 1)}</span>
        <div>
          <p className="mb-2 text-eyebrow text-mist md:hidden">The challenge</p>
          <h3 className="font-display text-title font-semibold">{challenge.title}</h3>
          <p className="mt-2.5 leading-relaxed text-mist">{challenge.context}</p>
        </div>
      </motion.div>

      {/* connector */}
      <motion.div variants={fadeIn} aria-hidden="true" className="hidden pt-1 md:block">
        <span className="grid size-11 place-items-center rounded-full border border-white/10 text-mist transition-all duration-500 group-hover:border-lime/50 group-hover:text-lime group-hover:shadow-[0_0_24px_-4px_rgb(196_255_92/0.6)]">
          <ArrowRight className="size-4" />
        </span>
      </motion.div>

      {/* RIGHT — what I learned */}
      <motion.div variants={fadeUp} className="pl-11 md:pl-0">
        <p className="mb-2 text-eyebrow text-lime md:hidden">What I learned</p>
        <p className="text-lead text-white/90">{challenge.learning}</p>
      </motion.div>
    </motion.li>
  )
}

/** 07 · Every challenge built something */
export function ChallengesSection() {
  return (
    <SectionWrapper id="challenges">
      <SectionHeading section={getSection('challenges')} />

      <div className="mt-16 lg:mt-20">
        <div aria-hidden="true" className="hidden grid-cols-[1fr_auto_1fr] gap-10 border-b border-white/15 pb-4 md:grid">
          <p className="text-eyebrow text-mist">The challenge</p>
          <span className="w-11" />
          <p className="text-eyebrow text-lime">What I learned</p>
        </div>
        <ol>
          {challenges.map((challenge, index) => (
            <ChallengeRow key={challenge.id} challenge={challenge} index={index} />
          ))}
        </ol>
      </div>
    </SectionWrapper>
  )
}
