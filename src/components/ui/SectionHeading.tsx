import { motion, type Variants } from 'framer-motion'
import { Fragment } from 'react'
import { EASE_OUT_EXPO, fadeUp, stagger, VIEWPORT } from '../../lib/motion'
import { cn } from '../../lib/utils'
import type { SectionMeta } from '../../types'

interface Word {
  text: string
  highlighted: boolean
}

/** Splits a heading into lines → words, flagging words inside `highlight`. */
function tokenize(heading: string, highlight?: string): Word[][] {
  const hlStart = highlight ? heading.indexOf(highlight) : -1
  const hlEnd = hlStart === -1 ? -1 : hlStart + (highlight?.length ?? 0)
  let cursor = 0

  return heading.split('\n').map((line) => {
    const words = line.split(' ').map((text) => {
      const start = heading.indexOf(text, cursor)
      cursor = start + text.length
      return { text, highlighted: hlStart !== -1 && start >= hlStart && start < hlEnd }
    })
    return words
  })
}

const wordVariants: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease: EASE_OUT_EXPO } },
}

interface SectionHeadingProps {
  section: SectionMeta
  align?: 'left' | 'center'
  className?: string
}

/**
 * Eyebrow + big uppercase H2 whose words rise out of a mask + optional intro.
 * The H2 gets id `${section.id}-title`, which SectionWrapper uses for
 * aria-labelledby.
 */
export function SectionHeading({ section, align = 'left', className }: SectionHeadingProps) {
  const lines = tokenize(section.heading, section.highlight)
  const centered = align === 'center'

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(0.06)}
      className={cn('flex flex-col', centered && 'items-center text-center', className)}
    >
      <motion.p variants={fadeUp} className="flex items-center gap-3 text-eyebrow text-mist">
        <span className="text-lime">{section.index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-white/25" />
        <span>{section.eyebrow}</span>
      </motion.p>

      <h2 id={`${section.id}-title`} className="mt-6 font-display text-display font-bold uppercase">
        {lines.map((words, lineIndex) => (
          <span key={lineIndex} className="block">
            {words.map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <motion.span
                    variants={wordVariants}
                    className={cn('inline-block', word.highlighted && 'text-gradient animate-gradient-pan')}
                  >
                    {word.text}
                  </motion.span>
                </span>
                {wordIndex < words.length - 1 && ' '}
              </Fragment>
            ))}
          </span>
        ))}
      </h2>

      {section.intro && (
        <motion.p variants={fadeUp} className={cn('mt-7 max-w-2xl text-lead text-mist', centered && 'mx-auto')}>
          {section.intro}
        </motion.p>
      )}
    </motion.div>
  )
}
