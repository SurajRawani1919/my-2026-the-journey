import { motion } from 'framer-motion'
import { physicalAI } from '../../data/journey'
import { getSection } from '../../data/sections'
import { accents } from '../../lib/accents'
import { fadeUp, stagger, VIEWPORT } from '../../lib/motion'
import { cn, pad2 } from '../../lib/utils'
import { SectionWrapper } from '../layout/SectionWrapper'
import { GlowCard } from '../ui/GlowCard'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { PipelineDiagram } from './PipelineDiagram'
import { SensorVisual } from './SensorVisual'

function SensorGrid() {
  return (
    <div>
      <Reveal className="flex flex-wrap items-end justify-between gap-3">
        <h3 className="text-eyebrow text-mist">{physicalAI.sensorsLabel}</h3>
        <p className="font-mono text-[0.7rem] text-mist/80">Illustrative diagrams</p>
      </Reveal>
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={stagger(0.08)}
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {physicalAI.sensors.map((sensor) => {
          const accent = accents[sensor.accent]
          return (
            <motion.li key={sensor.name} variants={fadeUp} className="h-full">
              <GlowCard accent={sensor.accent} className="group h-full rounded-3xl p-5 sm:p-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.06] bg-void/70">
                  <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50 mask-fade-radial" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: `radial-gradient(60% 70% at 50% 50%, ${accent.hex}1f, transparent 70%)` }}
                  />
                  <SensorVisual kind={sensor.visual} accent={sensor.accent} />
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <h4 className="font-display text-xl font-semibold tracking-tight">{sensor.name}</h4>
                  <span
                    className={cn(
                      'rounded-full border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em]',
                      accent.border,
                      accent.text,
                    )}
                  >
                    {sensor.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mist">{sensor.description}</p>
              </GlowCard>
            </motion.li>
          )
        })}
      </motion.ul>
    </div>
  )
}

function FocusAreas() {
  return (
    <div>
      <Reveal>
        <h3 className="text-eyebrow text-mist">{physicalAI.areasLabel}</h3>
      </Reveal>
      <motion.ol
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger(0.05)}
        className="mt-8 grid border-t border-white/[0.08] md:grid-cols-2"
      >
        {physicalAI.areas.map((area, i) => (
          <motion.li
            key={area.title}
            variants={fadeUp}
            className="group relative flex gap-5 border-b border-white/[0.08] py-6 md:odd:pr-10 md:even:border-l md:even:pl-10"
          >
            <span className="pt-1 font-mono text-sm text-cyan/80 transition-colors group-hover:text-cyan">{pad2(i + 1)}</span>
            <div>
              <h4 className="font-display text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-cyan">
                {area.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{area.description}</p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  )
}

/** 04 · Beyond the screen. Into the physical world. */
export function PhysicalAISection() {
  return (
    <SectionWrapper
      id="physical-ai"
      backdrop={
        <>
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan/40 to-transparent" />
          <div className="absolute left-1/2 top-[8%] h-[640px] w-[1000px] max-w-[160vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.11),transparent)]" />
          <div className="absolute inset-0 bg-grid opacity-50 mask-fade-radial" />
        </>
      }
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
        <div className="lg:col-span-7">
          <SectionHeading section={getSection('physical-ai')} />
        </div>
        <Reveal className="lg:col-span-5" delay={0.15}>
          <p className="text-lead text-mist">{physicalAI.intro}</p>
        </Reveal>
      </div>

      <PipelineDiagram className="mt-16 lg:mt-20" />
      <div className="mt-20 lg:mt-28">
        <SensorGrid />
      </div>
      <div className="mt-20 lg:mt-28">
        <FocusAreas />
      </div>
    </SectionWrapper>
  )
}
