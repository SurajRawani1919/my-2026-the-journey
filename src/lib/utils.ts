/** Joins class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

/** Zero-pads a number to two digits: 7 → "07". */
export function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

/**
 * Splits `text` around the first occurrence of `highlight`.
 * Returns [before, match, after]; match is '' if not found.
 */
export function splitHighlight(text: string, highlight?: string): [string, string, string] {
  if (!highlight) return [text, '', '']
  const start = text.indexOf(highlight)
  if (start === -1) return [text, '', '']
  return [text.slice(0, start), highlight, text.slice(start + highlight.length)]
}

/** Deterministic pseudo-random generator so SVG visuals render identically every time. */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}
