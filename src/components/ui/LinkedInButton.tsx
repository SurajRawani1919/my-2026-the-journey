import { profile } from '../../data/profile'
import { cn } from '../../lib/utils'
import { buttonClasses, type ButtonVariant } from './Button'

/** LinkedIn "in" mark (Lucide 1.x no longer ships brand icons). */
export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

interface LinkedInButtonProps {
  variant?: ButtonVariant
  label?: string
  className?: string
}

/**
 * Renders a LinkedIn link from `profile.linkedinUrl`.
 *
 * No URL configured?
 *  - in development: a dashed placeholder reminding you to add it;
 *  - in production: nothing at all, so visitors never meet a dead link.
 */
export function LinkedInButton({ variant = 'secondary', label = 'Connect on LinkedIn', className }: LinkedInButtonProps) {
  const url = profile.linkedinUrl.trim()
  const isIcon = variant === 'icon'

  if (!url) {
    if (!import.meta.env.DEV) return null
    return (
      <span
        title="Set profile.linkedinUrl in src/data/profile.ts — this placeholder is hidden in production builds."
        className={cn(
          buttonClasses(variant, className),
          'cursor-help border border-dashed border-lime/50 bg-transparent text-lime/80 shadow-none hover:translate-y-0 hover:bg-transparent',
        )}
      >
        <LinkedInIcon className="size-4" />
        {!isIcon && <span>{label} — add URL in profile.ts</span>}
      </span>
    )
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={buttonClasses(variant, className)}>
      <LinkedInIcon className="size-4" />
      {isIcon ? <span className="sr-only">LinkedIn (opens in a new tab)</span> : <span>{label}</span>}
      {!isIcon && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
