import { Compass, Hammer, Puzzle } from 'lucide-react'
import type { IdentityTrait, Profile } from '../types'

/**
 * PERSONAL PROFILE
 * ----------------
 * Everything about *who you are* lives here. Edit the values and the whole
 * site updates — no component changes needed.
 */
export const profile: Profile = {
  name: 'Suraj Kumar Rawani',
  initials: 'SR',
  title: 'AI & Machine Learning Engineer',
  company: 'Jupiter AI Labs',
  location: 'India',

  year: 2026,
  nextYear: 2027,

  roles: ['AI/ML Engineer', 'Building with AI', 'Exploring Physical AI'],
  heroLabel: 'My personal year in review',
  tagline:
    "2026 wasn't just another year. It was a journey of building, experimenting, solving problems, learning new technologies, and turning ideas into real-world AI experiences.",
  marqueeWords: ['Building', 'Experimenting', 'Solving problems', 'Learning', 'Physical AI', 'Turning ideas into AI'],

  introduction:
    'I am an AI and Machine Learning Engineer interested in building intelligent systems that connect artificial intelligence with real-world applications.',
  introductionHighlight: 'real-world applications',

  focusLabel: 'My work and learning journey involve',
  focusAreas: [
    'Machine Learning',
    'Deep Learning',
    'Generative AI',
    'Retrieval-Augmented Generation',
    'Computer Vision',
    'Physical AI',
    'Robotics data engineering',
    'Multimodal AI datasets',
  ],

  // TODO: paste your public LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-handle/'.
  // While this is empty, LinkedIn buttons only appear (as dashed placeholders) in `npm run dev`.
  linkedinUrl: '',

  // Optional: drop a small square photo into /public/images and set e.g. '/images/avatar.webp'.
  avatarUrl: undefined,
}

/** The three identity cards in "The person behind the code". */
export const identityTraits: IdentityTrait[] = [
  {
    index: '01',
    title: 'The Builder',
    description: 'Turning ideas into functional AI applications.',
    icon: Hammer,
    accent: 'violet',
  },
  {
    index: '02',
    title: 'The Explorer',
    description: 'Experimenting with new models, tools, technologies, and approaches.',
    icon: Compass,
    accent: 'cyan',
  },
  {
    index: '03',
    title: 'The Problem Solver',
    description: 'Working through real engineering challenges and improving systems.',
    icon: Puzzle,
    accent: 'pink',
  },
]
