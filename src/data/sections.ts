import type { SectionId, SectionMeta } from '../types'

/**
 * SECTION HEADINGS & NAVIGATION
 * -----------------------------
 * Order here = order in the navigation. Headings render in uppercase.
 * `highlight` must be an exact substring of `heading`.
 */
export const sections: SectionMeta[] = [
  {
    id: 'top',
    index: '01',
    navLabel: 'Intro',
    eyebrow: 'My 2026',
    heading: 'My 2026 – The Journey',
  },
  {
    id: 'about',
    index: '02',
    navLabel: 'Who I Am',
    eyebrow: 'Who I am',
    heading: 'The person behind the code',
    highlight: 'the code',
  },
  {
    id: 'journey',
    index: '03',
    navLabel: 'Journey',
    eyebrow: 'My professional journey',
    heading: 'From learning to building',
    highlight: 'building',
    intro: 'Each chapter built on the one before it — from first steps in data science to engineering AI systems every day.',
  },
  {
    id: 'physical-ai',
    index: '04',
    navLabel: 'Physical AI',
    eyebrow: 'Exploring Physical AI',
    heading: 'Beyond the screen.\nInto the physical world.',
    highlight: 'Into the physical world.',
  },
  {
    id: 'projects',
    index: '05',
    navLabel: 'Projects',
    eyebrow: 'Projects & experiments',
    heading: 'Ideas I turned into experiments',
    highlight: 'experiments',
    intro:
      'A selection of projects and technical explorations. Some are applications, some are research threads, and every one of them taught me something.',
  },
  {
    id: 'stack',
    index: '06',
    navLabel: 'Stack',
    eyebrow: 'My technology stack',
    heading: 'Tools that power my ideas',
    highlight: 'my ideas',
    intro: 'The languages, libraries, and platforms I reach for — from data and models to sensors and deployment.',
  },
  {
    id: 'challenges',
    index: '07',
    navLabel: 'Learnings',
    eyebrow: 'Challenges & learnings',
    heading: 'Every challenge built something',
    highlight: 'built something',
    intro: 'Not every problem was solved perfectly, and some are still in progress. Each one changed how I work.',
  },
  {
    id: 'next',
    index: '08',
    navLabel: '2027',
    eyebrow: 'Looking toward 2027',
    heading: 'The next chapter starts now',
    highlight: 'starts now',
    intro:
      '2026 helped me explore what is possible. 2027 is about building further, learning deeper, and creating AI systems that make a real difference.',
  },
]

export function getSection(id: SectionId): SectionMeta {
  const section = sections.find((s) => s.id === id)
  if (!section) throw new Error(`Unknown section: ${id}`)
  return section
}
