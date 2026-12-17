import { BrainCircuit, CodeXml, Orbit, ScanEye, Server } from 'lucide-react'
import type { TechCategory } from '../types'

/**
 * TECHNOLOGY STACK
 * ----------------
 * Categories drive the filter buttons, the orbit visual and the cards.
 * No proficiency percentages, by design.
 */
export const techCategories: TechCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    shortName: 'Code',
    description: 'The languages I think and build in.',
    icon: CodeXml,
    accent: 'violet',
    items: [{ name: 'Python' }, { name: 'Java' }, { name: 'SQL' }, { name: 'JavaScript' }, { name: 'TypeScript' }],
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    shortName: 'AI & ML',
    description: 'Modelling, data work, and generative AI.',
    icon: BrainCircuit,
    accent: 'pink',
    items: [
      { name: 'Scikit-learn' },
      { name: 'NumPy' },
      { name: 'Pandas' },
      { name: 'Deep Learning' },
      { name: 'NLP' },
      { name: 'Generative AI' },
      { name: 'RAG' },
    ],
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision',
    shortName: 'Vision',
    description: 'Teaching machines to see and understand video.',
    icon: ScanEye,
    accent: 'cyan',
    items: [
      { name: 'OpenCV' },
      { name: 'MediaPipe' },
      { name: 'YOLO' },
      { name: 'Object Detection' },
      { name: 'Pose Estimation' },
      { name: 'Hand Tracking' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & Engineering',
    shortName: 'Backend',
    description: 'Serving, shipping, and maintaining AI systems.',
    icon: Server,
    accent: 'lime',
    items: [
      { name: 'FastAPI' },
      { name: 'Flask' },
      { name: 'REST APIs' },
      { name: 'Docker' },
      { name: 'Git' },
      { name: 'Linux' },
      { name: 'CI/CD' },
    ],
  },
  {
    id: 'robotics-data',
    name: 'Robotics & Data',
    shortName: 'Robotics',
    description: 'Where AI meets sensors and the physical world.',
    icon: Orbit,
    accent: 'violet',
    items: [
      { name: 'MCAP' },
      { name: 'Foxglove' },
      { name: 'IMU' },
      { name: 'SLAM' },
      { name: 'Camera Calibration' },
      { name: 'Multimodal Data' },
    ],
  },
]

export const totalTechnologies = techCategories.reduce((sum, c) => sum + c.items.length, 0)
