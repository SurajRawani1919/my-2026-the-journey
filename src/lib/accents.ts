import type { Accent } from '../types'

interface AccentStyle {
  /** Readable text colour on dark backgrounds (WCAG AA). */
  text: string
  /** Tinted background for chips and icon tiles. */
  soft: string
  border: string
  /** Solid fill for dots and small markers. */
  dot: string
  /** Brand gradient used for icon tiles and blobs. */
  gradient: string
  /** Raw hex, for SVG strokes and fills. */
  hex: string
  /** Hover treatment for chips. */
  chipHover: string
}

/**
 * Tailwind only generates classes it can see in source files, so every
 * class is written out in full here instead of being built dynamically.
 */
export const accents: Record<Accent, AccentStyle> = {
  violet: {
    text: 'text-violet-soft',
    soft: 'bg-violet/10',
    border: 'border-violet/30',
    dot: 'bg-violet',
    gradient: 'bg-grad-violet-blue',
    hex: '#a855f7',
    chipHover: 'hover:border-violet/50 hover:bg-violet/10',
  },
  cyan: {
    text: 'text-cyan',
    soft: 'bg-cyan/10',
    border: 'border-cyan/30',
    dot: 'bg-cyan',
    gradient: 'bg-grad-cyan-violet',
    hex: '#22d3ee',
    chipHover: 'hover:border-cyan/50 hover:bg-cyan/10',
  },
  lime: {
    text: 'text-lime',
    soft: 'bg-lime/10',
    border: 'border-lime/30',
    dot: 'bg-lime',
    gradient: 'bg-grad-lime-cyan',
    hex: '#c4ff5c',
    chipHover: 'hover:border-lime/50 hover:bg-lime/10',
  },
  pink: {
    text: 'text-pink-soft',
    soft: 'bg-pink/10',
    border: 'border-pink/30',
    dot: 'bg-pink',
    gradient: 'bg-grad-violet-pink',
    hex: '#ec4899',
    chipHover: 'hover:border-pink/50 hover:bg-pink/10',
  },
}
