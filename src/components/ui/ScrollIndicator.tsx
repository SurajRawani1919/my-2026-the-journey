import { ArrowDown } from 'lucide-react'
import { cn } from '../../lib/utils'

interface ScrollIndicatorProps {
  href: string
  label?: string
  className?: string
}

export function ScrollIndicator({ href, label = 'Scroll to explore', className }: ScrollIndicatorProps) {
  return (
    <a
      href={href}
      className={cn('group inline-flex items-center gap-3 text-eyebrow text-mist transition-colors hover:text-white', className)}
    >
      <span aria-hidden="true" className="relative flex h-10 w-6 justify-center overflow-hidden rounded-full border border-white/20 transition-colors group-hover:border-white/50">
        <span className="absolute top-2 h-2.5 w-1 rounded-full bg-lime animate-scroll-cue" />
      </span>
      <span>{label}</span>
      <ArrowDown aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
    </a>
  )
}
