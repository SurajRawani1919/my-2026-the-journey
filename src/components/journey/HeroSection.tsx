import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { profile } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE_OUT_EXPO } from '../../lib/motion'
import { PageContainer } from '../layout/PageContainer'
import { ParticleField } from '../ui/ParticleField'
import { ScrollIndicator } from '../ui/ScrollIndicator'

/**
 * Entrance choreography (seconds):
 *   0.2  the year materialises out of a blur
 *   0.75 "MY" and "THE JOURNEY" rise out of their masks
 *   1.35 subtitle → 1.55 tagline → 1.8 identity → 2.1 scroll cue
 *   background glow fades up slowly underneath the whole sequence
 */
const T = { year: 0.2, title: 0.75, roles: 1.35, tagline: 1.55, identity: 1.8, cue: 2.1 }

function MaskReveal({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: '105%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.2, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function fadeIn(delay: number, y = 16) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE_OUT_EXPO },
  }
}

/** Giant outlined year behind the title, drawn as SVG so it scales crisply. */
function GiantYear({ year }: { year: number }) {
  return (
    <svg viewBox="0 0 1600 560" className="w-[175vw] max-w-none sm:w-[135vw] lg:w-[112vw]" aria-hidden="true">
      <defs>
        <linearGradient id="hero-year-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a855f7" />
          <stop offset="0.5" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#a855f7" stopOpacity="0.15" />
        </linearGradient>
        <filter id="hero-year-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      {/* soft glow pass */}
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        className="font-display"
        fontSize="520"
        fontWeight="700"
        letterSpacing="-24"
        fill="none"
        stroke="url(#hero-year-stroke)"
        strokeWidth="10"
        opacity="0.35"
        filter="url(#hero-year-glow)"
      >
        {year}
      </text>
      {/* crisp hairline pass */}
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        className="font-display"
        fontSize="520"
        fontWeight="700"
        letterSpacing="-24"
        fill="rgb(255 255 255 / 0.012)"
        stroke="url(#hero-year-stroke)"
        strokeWidth="1.4"
        opacity="0.55"
      >
        {year}
      </text>
    </svg>
  )
}

function IdentityBadge() {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 glass px-4 py-3 text-left">
      {profile.avatarUrl ? (
        <img
          src={profile.avatarUrl}
          alt=""
          width={44}
          height={44}
          className="size-11 rounded-full object-cover ring-1 ring-white/20"
        />
      ) : (
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-grad-violet-blue font-display text-sm font-bold">
          {profile.initials}
        </span>
      )}
      <div className="min-w-0">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">{profile.name}</p>
        <p className="mt-0.5 text-xs text-mist">
          {profile.title} · <span className="text-white/85">{profile.company}</span>
        </p>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-mist">
          <MapPin aria-hidden="true" className="size-3" />
          {profile.location}
        </p>
      </div>
    </div>
  )
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Scroll-linked depth: the title drifts down and recedes, the year lags behind.
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 160])
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.92])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const yearY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 260])

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden">
      {/* ---------- Backdrop ---------- */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.8, delay: 0.1, ease: 'easeOut' }}
      >
        <div className="absolute left-1/2 top-[42%] h-[75vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(168_85_247/0.32),transparent)]" />
        <div className="absolute left-[62%] top-[62%] h-[55vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.18),transparent)]" />
        <div className="absolute left-[30%] top-[25%] h-[35vmin] w-[45vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(236_72_153/0.12),transparent)]" />
      </motion.div>

      <ParticleField className="absolute inset-0 -z-10 size-full" />

      <motion.div
        aria-hidden="true"
        style={{ y: yearY }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 3, delay: 0.35, ease: EASE_OUT_EXPO }}
        >
          <GiantYear year={profile.year} />
        </motion.div>
      </motion.div>

      {/* Fade into the next section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-b from-transparent to-void" />

      {/* ---------- Content ---------- */}
      <PageContainer className="flex flex-1 flex-col pb-8 pt-24 sm:pt-28">
        <motion.p {...fadeIn(0.1, -10)} className="flex items-center justify-center gap-3 text-center text-eyebrow text-mist">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-lime animate-ping-soft" />
            <span className="relative inline-flex size-2 rounded-full bg-lime" />
          </span>
          <span>
            {profile.heroLabel} <span className="text-white/30">/</span> <span className="text-white">{profile.year}</span>
          </span>
        </motion.p>

        <motion.div
          style={{ y: titleY, scale: titleScale, opacity: contentOpacity }}
          className="flex flex-1 flex-col items-center justify-center py-12 text-center"
        >
          <h1 id="hero-title" tabIndex={-1} className="font-display text-hero font-bold uppercase outline-none">
            <span className="block">
              <MaskReveal delay={T.title}>My</MaskReveal>{' '}
              <motion.span
                className="inline-block text-gradient animate-gradient-pan"
                initial={{ opacity: 0, scale: 1.12, filter: 'blur(18px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.4, delay: T.year, ease: EASE_OUT_EXPO }}
              >
                {profile.year}
              </motion.span>
            </span>
            <span className="block">
              <MaskReveal delay={T.title + 0.12}>The Journey</MaskReveal>
            </span>
          </h1>

          <motion.ul
            {...fadeIn(T.roles)}
            aria-label="Focus"
            className="mt-8 flex flex-col items-center gap-1.5 font-display text-[clamp(1rem,1.7vw,1.3rem)] font-medium text-white/90 sm:flex-row sm:gap-0"
          >
            {profile.roles.map((role, i) => (
              <li key={role} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="mx-4 hidden h-4 w-px bg-linear-to-b from-violet to-cyan sm:block" />}
                {role}
              </li>
            ))}
          </motion.ul>

          <motion.p {...fadeIn(T.tagline)} className="mt-6 max-w-2xl text-lead text-mist">
            {profile.tagline}
          </motion.p>
        </motion.div>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div {...fadeIn(T.identity)}>
            <IdentityBadge />
          </motion.div>
          <motion.div {...fadeIn(T.cue, 0)}>
            <ScrollIndicator href="#about" />
          </motion.div>
        </div>
      </PageContainer>
    </section>
  )
}
