import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import type { SectionId } from '../../types'
import { PageContainer } from './PageContainer'

interface SectionWrapperProps {
  id: SectionId
  children: ReactNode
  className?: string
  containerClassName?: string
  /** Decorative layers rendered behind the content container. */
  backdrop?: ReactNode
}

/**
 * Landmark <section> labelled by its H2 (SectionHeading renders the matching
 * `${id}-title`). `isolate` keeps negative z-index backdrops inside the section.
 */
export function SectionWrapper({ id, children, className, containerClassName, backdrop }: SectionWrapperProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative isolate overflow-x-clip py-24 sm:py-28 lg:py-36', className)}>
      {backdrop && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {backdrop}
        </div>
      )}
      <PageContainer className={containerClassName}>{children}</PageContainer>
    </section>
  )
}
