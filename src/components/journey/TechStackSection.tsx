import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { getSection } from '../../data/sections'
import { techCategories, totalTechnologies } from '../../data/technologies'
import { accents } from '../../lib/accents'
import { EASE_OUT_EXPO } from '../../lib/motion'
import { cn, pad2 } from '../../lib/utils'
import type { TechCategory } from '../../types'
import { SectionWrapper } from '../layout/SectionWrapper'
import { GlowCard } from '../ui/GlowCard'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ALL_FILTER, TechOrbit } from './TechOrbit'

const FILTERS = [
  { id: ALL_FILTER, label: 'All', count: totalTechnologies },
  ...techCategories.map((c) => ({ id: c.id, label: c.shortName, count: c.items.length })),
]

function CategoryCard({ category }: { category: TechCategory }) {
  const accent = accents[category.accent]
  const Icon = category.icon
  return (
    <GlowCard accent={category.accent} className="group h-full rounded-3xl p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className={cn('grid size-12 place-items-center rounded-2xl text-white', accent.gradient)}>
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        <span className="font-mono text-xs text-mist">{pad2(category.items.length)} tools</span>
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{category.name}</h3>
      <p className="mt-1.5 text-sm text-mist">{category.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {category.items.map((item) => (
          <li key={item.name}>
            <span
              title={item.description}
              className={cn(
                'inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:text-white',
                accent.chipHover,
              )}
            >
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </GlowCard>
  )
}

/** 06 · Tools that power my ideas */
export function TechStackSection() {
  const [filter, setFilter] = useState<string>(ALL_FILTER)
  const visible = filter === ALL_FILTER ? techCategories : techCategories.filter((c) => c.id === filter)

  return (
    <SectionWrapper id="stack">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading section={getSection('stack')} />
            <Reveal delay={0.2} className="mt-14 hidden lg:block">
              <TechOrbit active={filter} onSelect={setFilter} />
            </Reveal>
          </div>
        </div>

        <Reveal className="min-w-0 lg:col-span-7 lg:pt-2">
          {/* Filters */}
          <div className="-mx-5 overflow-x-auto px-5 no-scrollbar sm:mx-0 sm:overflow-visible sm:px-0">
            <div role="group" aria-label="Filter technologies by category" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {FILTERS.map((f) => {
                const isActive = filter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      'relative isolate inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive ? 'border-transparent text-void' : 'border-white/12 text-mist hover:border-white/30 hover:text-white',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="tech-filter-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    {f.label}
                    <span className={cn('font-mono text-[0.68rem]', isActive ? 'text-void/60' : 'text-mist/70')}>{pad2(f.count)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {filter === ALL_FILTER ? 'all categories' : visible[0]?.name}
          </p>

          {/* Cards */}
          <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((category, i) => (
                <motion.li
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className={cn(visible.length % 2 === 1 && i === visible.length - 1 && 'sm:col-span-2')}
                >
                  <CategoryCard category={category} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </Reveal>
      </div>
    </SectionWrapper>
  )
}
