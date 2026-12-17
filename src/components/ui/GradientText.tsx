import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'brand' | 'cool' | 'lime'

const variants: Record<Variant, string> = {
  brand: 'text-gradient',
  cool: 'text-gradient-cool',
  lime: 'text-gradient-lime',
}

interface GradientTextProps {
  children: ReactNode
  variant?: Variant
  /** Slowly pans the gradient. Disabled automatically for reduced motion. */
  animated?: boolean
  className?: string
}

export function GradientText({ children, variant = 'brand', animated = false, className }: GradientTextProps) {
  return <span className={cn(variants[variant], animated && 'animate-gradient-pan', className)}>{children}</span>
}
