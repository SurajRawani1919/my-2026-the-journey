import { sections } from '../../data/sections'
import { cn } from '../../lib/utils'
import type { SectionId } from '../../types'

interface SectionIndicatorProps {
  active: SectionId
}

/**
 * Floating vertical progress rail (wide screens only). The active section's
 * dot stretches into a glowing bar; labels appear on hover / focus.
 */
export function SectionIndicator({ active }: SectionIndicatorProps) {
  return (
    <nav
      aria-label="Section progress"
      className={cn(
        'fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block',
        active === 'top' && 'pointer-events-none opacity-0',
      )}
    >
      <ol className="flex flex-col items-end gap-2.5">
        {sections.map((section) => {
          const isActive = section.id === active
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                tabIndex={active === 'top' ? -1 : undefined}
                className="group flex items-center gap-3 py-1"
              >
                <span
                  className={cn(
                    'rounded-full bg-void/80 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] opacity-0 ring-1 ring-white/10 backdrop-blur-md transition-all duration-300',
                    'translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100',
                    isActive ? 'text-white' : 'text-mist',
                  )}
                >
                  {section.index} {section.navLabel}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'block w-1.5 rounded-full transition-all duration-500',
                    isActive
                      ? 'h-7 bg-linear-to-b from-violet to-cyan shadow-[0_0_14px_rgb(168_85_247/0.85)]'
                      : 'h-1.5 bg-white/25 group-hover:bg-white/60',
                  )}
                />
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
