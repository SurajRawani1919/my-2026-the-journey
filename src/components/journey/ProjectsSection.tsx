import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { projects } from '../../data/journey'
import { getSection } from '../../data/sections'
import { accents } from '../../lib/accents'
import { EASE_OUT_EXPO, revealTransition, VIEWPORT } from '../../lib/motion'
import { cn } from '../../lib/utils'
import type { Project } from '../../types'
import { SectionWrapper } from '../layout/SectionWrapper'
import { GlowCard } from '../ui/GlowCard'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectVisual } from './ProjectVisual'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const accent = accents[project.accent]
  const detailsId = `project-${project.id}-details`
  const wide = Boolean(project.featured)

  return (
    <motion.li
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ ...revealTransition, delay: (index % 3) * 0.08 }}
      className={cn('h-full', wide && 'lg:col-span-2', index === 0 && 'md:col-span-2')}
    >
      <GlowCard
        accent={project.accent}
        className={cn('group flex h-full flex-col overflow-hidden rounded-[1.75rem]', wide && 'lg:flex-row')}
      >
        <div
          className={cn(
            'relative aspect-[16/10] shrink-0 overflow-hidden border-b border-white/[0.06] bg-void/70',
            wide && 'lg:aspect-auto lg:w-[54%] lg:border-b-0 lg:border-r',
            index === 0 && 'md:aspect-[2/1] lg:aspect-auto',
          )}
        >
          <ProjectVisual kind={project.visual} accent={project.accent} />
          <span
            className={cn(
              'absolute left-4 top-4 rounded-full border bg-void/80 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] backdrop-blur-md',
              accent.border,
              accent.text,
            )}
          >
            {project.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-[1.6rem] font-semibold leading-tight tracking-tight">{project.title}</h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/80">
                {tech}
              </li>
            ))}
          </ul>

          <div id={detailsId}>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="details"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="text-eyebrow text-mist">What it involved</p>
                    <ul className="mt-4 space-y-2.5">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/85">
                          <span aria-hidden="true" className={cn('mt-[0.45rem] size-1.5 shrink-0 rounded-full', accent.dot)} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={detailsId}
              className="group/btn inline-flex items-center gap-2.5 text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              <span className="grid size-8 place-items-center rounded-full border border-white/15 transition-colors group-hover/btn:border-white/40">
                <Plus aria-hidden="true" className={cn('size-3.5 transition-transform duration-300', open && 'rotate-45')} />
              </span>
              {open ? 'Hide details' : 'View details'}
              <span className="sr-only"> for {project.title}</span>
            </button>
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </GlowCard>
    </motion.li>
  )
}

/** 05 · Ideas I turned into experiments */
export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading section={getSection('projects')} />
      <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </ul>
    </SectionWrapper>
  )
}
