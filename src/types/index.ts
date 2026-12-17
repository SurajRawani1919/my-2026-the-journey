import type { LucideIcon } from 'lucide-react'

/** Accent colours available to cards, chips and visuals. */
export type Accent = 'violet' | 'cyan' | 'lime' | 'pink'

/* -------------------------------------------------------------------------- */
/*  Profile                                                                   */
/* -------------------------------------------------------------------------- */

export interface Profile {
  name: string
  /** Two-letter monogram shown when no avatar image is set. */
  initials: string
  title: string
  company: string
  location: string
  /** The year this site reviews, and the one it looks toward. */
  year: number
  nextYear: number
  /** Rendered as "AI/ML Engineer | Building with AI | Exploring Physical AI". */
  roles: string[]
  heroLabel: string
  tagline: string
  /** Words in the scrolling ticker under the hero. */
  marqueeWords: string[]
  introduction: string
  /** Optional phrase inside `introduction` to render with a gradient. */
  introductionHighlight?: string
  focusLabel: string
  focusAreas: string[]
  /** Full profile URL. Leave empty to hide every LinkedIn button in production. */
  linkedinUrl: string
  /** Optional path to a small avatar in /public, e.g. "/images/avatar.webp". */
  avatarUrl?: string
}

/* -------------------------------------------------------------------------- */
/*  Sections / navigation                                                     */
/* -------------------------------------------------------------------------- */

export type SectionId = 'top' | 'about' | 'journey' | 'physical-ai' | 'projects' | 'stack' | 'challenges' | 'next'

export interface SectionMeta {
  id: SectionId
  /** "01" … "08" — shown in eyebrows and the navigation. */
  index: string
  navLabel: string
  eyebrow: string
  /** Use "\n" to force a line break. Rendered uppercase. */
  heading: string
  /** Part of the heading rendered with the animated gradient. */
  highlight?: string
  intro?: string
}

/* -------------------------------------------------------------------------- */
/*  Who I am                                                                  */
/* -------------------------------------------------------------------------- */

export interface IdentityTrait {
  index: string
  title: string
  description: string
  icon: LucideIcon
  accent: Accent
}

/* -------------------------------------------------------------------------- */
/*  Journey timeline                                                          */
/* -------------------------------------------------------------------------- */

export type MilestoneKind = 'work' | 'education' | 'growth'

export interface Milestone {
  id: string
  period: string
  title: string
  organization?: string
  description: string
  kind: MilestoneKind
  icon: LucideIcon
  tags?: string[]
  /** Highlights the card and adds a badge, e.g. "This year". */
  badge?: string
}

/* -------------------------------------------------------------------------- */
/*  Physical AI                                                               */
/* -------------------------------------------------------------------------- */

export interface PipelineStep {
  label: string
  caption: string
  icon: LucideIcon
}

export type SensorVisualKind = 'head' | 'wrist-left' | 'wrist-right' | 'imu' | 'stereo' | 'streams'

export interface SensorSource {
  name: string
  tag: string
  description: string
  visual: SensorVisualKind
  accent: Accent
}

export interface FocusArea {
  title: string
  description: string
}

export interface PhysicalAIContent {
  intro: string
  pipelineLabel: string
  pipeline: PipelineStep[]
  sensorsLabel: string
  sensors: SensorSource[]
  areasLabel: string
  areas: FocusArea[]
}

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

export type ProjectVisualKind = 'road' | 'benchmark' | 'rag' | 'hand' | 'ocr' | 'slam' | 'motion'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  category: string
  summary: string
  highlights: string[]
  technologies: string[]
  visual: ProjectVisualKind
  accent: Accent
  /** Wide cards span two columns on large screens. */
  featured?: boolean
  /** Optional, verified links only (repo, demo, write-up). */
  links?: ProjectLink[]
}

/* -------------------------------------------------------------------------- */
/*  Challenges & goals                                                        */
/* -------------------------------------------------------------------------- */

export interface Challenge {
  id: string
  title: string
  context: string
  learning: string
}

export interface FutureGoal {
  title: string
  icon: LucideIcon
}

/* -------------------------------------------------------------------------- */
/*  Technologies                                                              */
/* -------------------------------------------------------------------------- */

export interface TechItem {
  name: string
  description?: string
}

export interface TechCategory {
  id: string
  name: string
  /** Compact label for filter buttons and the orbit. */
  shortName: string
  description: string
  icon: LucideIcon
  accent: Accent
  items: TechItem[]
}

/* -------------------------------------------------------------------------- */
/*  Year at a glance                                                          */
/* -------------------------------------------------------------------------- */

export interface GlanceStat {
  value: number
  label: string
  accent: Accent
}
