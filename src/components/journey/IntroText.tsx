import { motion } from 'framer-motion'
import { profile } from '../../data/profile'
import { fadeUp, stagger, VIEWPORT } from '../../lib/motion'
import { pad2, splitHighlight } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'

/** Editorial introduction + numbered focus areas. */
export function IntroText() {
  const [before, highlight, after] = splitHighlight(profile.introduction, profile.introductionHighlight)

  return (
    <div>
      <Reveal>
        <p className="font-display text-[clamp(1.45rem,2.5vw,2.2rem)] font-medium leading-[1.28] tracking-tight text-white">
          {before}
          {highlight && <span className="text-gradient">{highlight}</span>}
          {after}
        </p>
      </Reveal>

      <div className="mt-12">
        <Reveal delay={0.1}>
          <p className="text-eyebrow text-mist">{profile.focusLabel}</p>
        </Reveal>
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={stagger(0.05)}
          className="mt-5 grid border-t border-white/[0.08] sm:grid-cols-2"
        >
          {profile.focusAreas.map((area, i) => (
            <motion.li
              key={area}
              variants={fadeUp}
              className="group flex items-center gap-4 border-b border-white/[0.08] py-4 sm:odd:pr-6 sm:even:border-l sm:even:pl-6"
            >
              <span className="font-mono text-xs text-mist/70">{pad2(i + 1)}</span>
              <span className="text-[1.02rem] text-white/90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                {area}
              </span>
              <span
                aria-hidden="true"
                className="ml-auto size-1.5 rounded-full bg-white/15 transition-all duration-300 group-hover:bg-lime group-hover:shadow-[0_0_10px_rgb(196_255_92/0.9)]"
              />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}
