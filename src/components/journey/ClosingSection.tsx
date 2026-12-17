import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { futureGoals } from '../../data/journey'
import { profile } from '../../data/profile'
import { getSection } from '../../data/sections'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE_OUT_EXPO, fadeUp, stagger, VIEWPORT } from '../../lib/motion'
import { pad2 } from '../../lib/utils'
import { PageContainer } from '../layout/PageContainer'
import { buttonClasses } from '../ui/Button'
import { LinkedInButton } from '../ui/LinkedInButton'
import { ParticleField } from '../ui/ParticleField'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/** The year rolls over, odometer-style, from this year to next. */
function YearRoll() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()
  const from = String(profile.year)
  const to = String(profile.nextYear)
  const rolled = inView || reduced

  return (
    <div ref={ref} role="img" aria-label={`${profile.year} becomes ${profile.nextYear}`} className="relative my-14 flex justify-center sm:my-16">
      {/* glow */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-1/2 w-3/4 rounded-full bg-[radial-gradient(closest-side,rgb(168_85_247/0.45),transparent)] blur-2xl animate-glow-pulse" />
      </div>
      <div
        aria-hidden="true"
        className="flex font-display text-[clamp(6rem,27vw,20rem)] font-bold leading-none tracking-[-0.06em]"
      >
        {to.split('').map((digit, i) =>
          from[i] === digit ? (
            <span key={i} className="bg-linear-to-b from-white via-white to-violet-soft/60 bg-clip-text text-transparent">
              {digit}
            </span>
          ) : (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden">
              <motion.span
                className="flex flex-col"
                initial={{ y: '0%' }}
                animate={{ y: rolled ? '-50%' : '0%' }}
                transition={{ duration: 1.6, delay: 0.35, ease: EASE_OUT_EXPO }}
              >
                <span className="block h-[1em] bg-linear-to-b from-white via-white to-violet-soft/60 bg-clip-text text-transparent">{from[i]}</span>
                <span className="block h-[1em] bg-linear-to-b from-lime via-cyan to-violet bg-clip-text text-transparent">{digit}</span>
              </motion.span>
            </span>
          ),
        )}
      </div>
    </div>
  )
}

/** 08 · The next chapter starts now */
export function ClosingSection() {
  const section = getSection('next')

  return (
    <section id="next" aria-labelledby="next-title" className="relative isolate overflow-hidden pb-24 pt-28 lg:pb-32 lg:pt-40">
      {/* cinematic backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet/50 to-transparent" />
        <div className="absolute left-1/2 top-[34%] h-[90vmin] w-[140vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(168_85_247/0.22),transparent)]" />
        <div className="absolute left-1/2 top-[48%] h-[55vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.13),transparent)]" />
        <ParticleField drift="rise" density={17000} maxParticles={60} linkDistance={110} interactive={false} className="absolute inset-0 size-full opacity-80" />
        {/* perspective floor */}
        <div className="absolute inset-x-0 bottom-0 h-[45%] overflow-hidden [perspective:600px]">
          <div className="absolute inset-x-[-50%] bottom-0 top-0 origin-bottom bg-grid [mask-image:linear-gradient(to_top,#000_10%,transparent_85%)] [transform:rotateX(62deg)] opacity-70" />
        </div>
      </div>

      <PageContainer>
        <SectionHeading section={section} align="center" />

        <YearRoll />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={stagger(0.07)}
          aria-label={`Goals for ${profile.nextYear}`}
          className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {futureGoals.map((goal, i) => {
            const Icon = goal.icon
            return (
              <motion.li
                key={goal.title}
                variants={fadeUp}
                className="group flex h-full items-center gap-4 rounded-2xl border border-white/[0.08] bg-void/55 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05] sm:p-5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-lime ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </span>
                <p className="text-[0.95rem] font-medium leading-snug text-white/90">{goal.title}</p>
                <span className="ml-auto pl-2 font-mono text-[0.7rem] text-mist/70">{pad2(i + 1)}</span>
              </motion.li>
            )
          })}
        </motion.ul>

        <Reveal className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#journey" className={buttonClasses('primary', 'group w-full sm:w-auto')}>
            Explore My Journey
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <LinkedInButton variant="secondary" className="w-full sm:w-auto" />
        </Reveal>
      </PageContainer>
    </section>
  )
}
