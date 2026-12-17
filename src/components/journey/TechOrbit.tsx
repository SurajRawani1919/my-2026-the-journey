import { techCategories, totalTechnologies } from '../../data/technologies'
import { accents } from '../../lib/accents'
import { cn, pad2 } from '../../lib/utils'

export const ALL_FILTER = 'all'

interface TechOrbitProps {
  active: string
  onSelect: (id: string) => void
  className?: string
}

const ORBIT_ITEMS = techCategories.flatMap((category) =>
  category.items.map((item) => ({ name: item.name, categoryId: category.id, hex: accents[category.accent].hex })),
)

/**
 * Decorative orbit: category nodes on the inner ring, every technology as a
 * dot on the outer ring. The selected category lights up. Pauses on hover.
 *
 * aria-hidden + tabIndex -1: the filter buttons beside it are the accessible
 * control; this is a pointer-only shortcut to the same state.
 */
export function TechOrbit({ active, onSelect, className }: TechOrbitProps) {
  const activeCount =
    active === ALL_FILTER ? totalTechnologies : (techCategories.find((c) => c.id === active)?.items.length ?? totalTechnologies)

  return (
    <div aria-hidden="true" className={cn('group/orbit relative mx-auto aspect-square w-full max-w-[440px] select-none', className)}>
      {/* rings */}
      <div className="absolute inset-[3%] rounded-full border border-white/[0.06]" />
      <div className="absolute inset-[19%] rounded-full border border-dashed border-white/[0.09]" />
      <div className="absolute inset-[33%] rounded-full bg-[radial-gradient(circle,rgb(168_85_247/0.28),transparent_70%)]" />

      {/* core */}
      <div className="absolute inset-[36%] grid place-items-center rounded-full border border-white/10 bg-void/85 text-center shadow-[0_0_70px_-10px_rgb(168_85_247/0.6)]">
        <div>
          <p className="font-display text-4xl font-bold leading-none tracking-tight text-gradient">{pad2(activeCount)}</p>
          <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-mist">tools</p>
        </div>
      </div>

      {/* outer ring — one dot per technology */}
      <div className="absolute inset-[3%] animate-orbit-reverse group-hover/orbit:[animation-play-state:paused]">
        {ORBIT_ITEMS.map((item, i) => {
          const angle = (i / ORBIT_ITEMS.length) * Math.PI * 2
          const lit = active === ALL_FILTER || active === item.categoryId
          return (
            <span
              key={item.name}
              className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500"
              style={{
                left: `${50 + 50 * Math.cos(angle)}%`,
                top: `${50 + 50 * Math.sin(angle)}%`,
                backgroundColor: lit ? item.hex : 'rgb(255 255 255 / 0.14)',
                boxShadow: lit && active !== ALL_FILTER ? `0 0 12px 2px ${item.hex}` : 'none',
                scale: lit && active !== ALL_FILTER ? '1.35' : '1',
              }}
            />
          )
        })}
      </div>

      {/* inner ring — category nodes (counter-rotated to stay upright) */}
      <div className="absolute inset-[19%] animate-orbit-fast group-hover/orbit:[animation-play-state:paused]">
        {techCategories.map((category, i) => {
          const angle = (i / techCategories.length) * Math.PI * 2 - Math.PI / 2
          const isActive = active === category.id
          const Icon = category.icon
          return (
            <button
              key={category.id}
              type="button"
              tabIndex={-1}
              onClick={() => onSelect(isActive ? ALL_FILTER : category.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
            >
              <span className="flex animate-orbit-fast-reverse flex-col items-center group-hover/orbit:[animation-play-state:paused]">
                <span
                  className={cn(
                    'grid size-12 place-items-center rounded-2xl border transition-all duration-500',
                    isActive
                      ? cn(accents[category.accent].gradient, 'scale-110 border-transparent text-white shadow-[0_0_30px_-4px_rgb(168_85_247/0.9)]')
                      : 'border-white/12 bg-card text-white/80 hover:border-white/30 hover:text-white',
                  )}
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className={cn('mt-2 whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.18em]', isActive ? 'text-white' : 'text-mist')}>
                  {category.shortName}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
