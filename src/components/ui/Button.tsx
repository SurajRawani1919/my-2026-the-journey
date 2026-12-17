import { cn } from '../../lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'icon'

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-offset-4'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-lime px-7 py-3.5 text-[0.95rem] font-semibold text-void shadow-[0_0_40px_-8px_rgb(196_255_92/0.55)] hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_0_50px_-6px_rgb(255_255_255/0.5)]',
  secondary:
    'border border-white/15 bg-white/[0.04] px-7 py-3.5 text-[0.95rem] text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.09]',
  icon: 'size-10 border border-white/12 bg-white/[0.04] text-white/85 hover:border-white/30 hover:bg-white/[0.08] hover:text-white',
}

/** Shared class names so links and buttons look identical. */
export function buttonClasses(variant: ButtonVariant = 'primary', className?: string): string {
  return cn(base, variants[variant], className)
}
