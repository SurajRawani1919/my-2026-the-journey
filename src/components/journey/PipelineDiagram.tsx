import { motion, type Variants } from 'framer-motion'
import { physicalAI } from '../../data/journey'
import { EASE_OUT_EXPO, stagger, VIEWPORT } from '../../lib/motion'
import { cn } from '../../lib/utils'
import type { PipelineStep } from '../../types'
import { Reveal } from '../ui/Reveal'

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
}

/** Animated connector: a gradient hairline with a pulse of light travelling along it. */
function Connector({ index }: { index: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative my-2 ml-8 h-10 w-px shrink-0 lg:mx-3 lg:my-0 lg:ml-3 lg:mt-8 lg:h-px lg:w-auto lg:flex-1"
    >
      <div className="absolute inset-0 bg-linear-to-b from-violet/70 to-cyan/70 lg:bg-linear-to-r" />
      <span className="absolute inset-0 animate-flow-y lg:animate-flow-x" style={{ animationDelay: `${index * 0.45}s` }}>
        <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_10px_3px_rgb(34_211_238/0.75)] lg:left-0 lg:top-1/2" />
      </span>
      {/* arrow head */}
      <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 border-b border-r border-cyan/70 lg:-right-0.5 lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-x-0 lg:-translate-y-1/2 lg:-rotate-45" />
    </div>
  )
}

function Node({ step, index, final }: { step: PipelineStep; index: number; final: boolean }) {
  const Icon = step.icon
  return (
    <div className="flex items-center gap-5 lg:w-36 lg:shrink-0 lg:flex-col lg:gap-0 lg:text-center">
      <div className="relative shrink-0">
        {final && <span aria-hidden="true" className="absolute inset-0 rounded-2xl bg-lime/30 blur-xl animate-glow-pulse" />}
        <span
          className={cn(
            'relative grid size-16 place-items-center rounded-2xl border',
            final
              ? 'border-lime/50 bg-lime/10 text-lime shadow-[0_0_30px_-4px_rgb(196_255_92/0.55)]'
              : 'border-white/12 bg-card/90 text-white shadow-[0_0_30px_-12px_rgb(168_85_247/0.7)]',
          )}
        >
          <Icon aria-hidden="true" className="size-6" strokeWidth={1.6} />
        </span>
        <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full border border-white/10 bg-void font-mono text-[0.6rem] text-mist">
          {index + 1}
        </span>
      </div>
      <div className="lg:mt-4">
        <p className={cn('font-display text-lg font-semibold uppercase tracking-tight', final && 'text-lime')}>{step.label}</p>
        <p className="mt-0.5 font-mono text-[0.7rem] text-mist">{step.caption}</p>
      </div>
    </div>
  )
}

/** CAMERAS → SENSOR DATA → PROCESSING → DATASET → AI MODEL */
export function PipelineDiagram({ className }: { className?: string }) {
  const steps = physicalAI.pipeline

  return (
    <Reveal
      className={cn(
        'gradient-border relative overflow-hidden rounded-[2rem] bg-abyss/75 p-6 [--border-gradient:linear-gradient(135deg,rgb(34_211_238/0.55),rgb(168_85_247/0.25)_40%,rgb(255_255_255/0.05)_70%,rgb(196_255_92/0.35))] sm:p-10',
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dots opacity-60 mask-fade-radial" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-1/2 left-1/2 h-full w-3/4 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.12),transparent)]" />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-eyebrow text-cyan">Data flow</h3>
        <p className="font-mono text-[0.7rem] text-mist">{physicalAI.pipelineLabel}</p>
      </div>

      <motion.ol
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={stagger(0.16, 0.1)}
        className="relative mt-10 flex flex-col lg:flex-row lg:items-start"
      >
        {steps.map((step, i) => {
          const last = i === steps.length - 1
          return (
            <motion.li key={step.label} variants={stepVariants} className={cn('flex flex-col lg:flex-row', !last && 'lg:flex-1')}>
              <Node step={step} index={i} final={last} />
              {!last && <Connector index={i} />}
            </motion.li>
          )
        })}
      </motion.ol>
    </Reveal>
  )
}
