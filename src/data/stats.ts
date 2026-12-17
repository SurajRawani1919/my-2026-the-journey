import type { GlanceStat } from '../types'
import { physicalAI, projects } from './journey'
import { profile } from './profile'
import { totalTechnologies } from './technologies'

const isLeapYear = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0

/**
 * "AT A GLANCE" NUMBERS
 * ---------------------
 * Every value is COUNTED from the content on this site — nothing is typed in
 * by hand — so the numbers can never drift from what the page shows.
 */
export const glanceStats: GlanceStat[] = [
  { value: isLeapYear(profile.year) ? 366 : 365, label: 'Days in the journey', accent: 'violet' },
  { value: projects.length, label: 'Projects & experiments featured', accent: 'cyan' },
  { value: physicalAI.areas.length, label: 'Physical AI areas explored', accent: 'lime' },
  { value: totalTechnologies, label: 'Tools in my stack', accent: 'pink' },
]
