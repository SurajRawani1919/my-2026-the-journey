import { Fragment } from 'react'
import { cn } from '../../lib/utils'

interface MarqueeProps {
  items: string[]
  className?: string
}

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 text-lime sm:size-6">
      <path fill="currentColor" d="M12 0c.6 6.1 5.9 11.4 12 12-6.1.6-11.4 5.9-12 12-.6-6.1-5.9-11.4-12-12C6.1 11.4 11.4 6.1 12 0Z" />
    </svg>
  )
}

/**
 * Endless horizontal ticker. Decorative (aria-hidden) — the same words appear
 * elsewhere as real content. Pauses on hover; static with reduced motion.
 */
export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div aria-hidden="true" className={cn('group relative overflow-hidden mask-fade-x', className)}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <Fragment key={`${copy}-${item}`}>
                <span
                  className={cn(
                    'whitespace-nowrap px-6 font-display text-[clamp(1.75rem,4vw,3.25rem)] font-bold uppercase leading-none tracking-tight sm:px-10',
                    i % 2 === 0 ? 'text-white/90' : 'text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.45)]',
                  )}
                >
                  {item}
                </span>
                <Sparkle />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
