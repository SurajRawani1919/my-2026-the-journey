import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface PageContainerProps {
  children: ReactNode
  className?: string
}

/** Centred content column with responsive side padding. */
export function PageContainer({ children, className }: PageContainerProps) {
  return <div className={cn('mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10', className)}>{children}</div>
}
