import {
  Activity,
  Bot,
  BrainCircuit,
  Briefcase,
  Boxes,
  Camera,
  Cpu,
  Database,
  GraduationCap,
  Orbit,
  Rocket,
  Sparkles,
  Telescope,
  Workflow,
} from 'lucide-react'
import type { Challenge, FutureGoal, Milestone, PhysicalAIContent, Project } from '../types'

/**
 * JOURNEY CONTENT
 * ---------------
 * Timeline, Physical AI, projects, challenges and 2027 goals.
 *
 * Content rule for this file: only verified facts. Do not add metrics,
 * results, clients or links that you cannot back up. Descriptions of
 * techniques (what calibration *is*, for example) are fine; claims about
 * outcomes are not.
 */

/* -------------------------------------------------------------------------- */
/*  03 · Professional timeline                                                */
/* -------------------------------------------------------------------------- */

export const timeline: Milestone[] = [
  {
    id: 'regex-trainee',
    period: 'Nov 2024 – May 2025',
    title: 'Data Scientist Trainee',
    organization: 'Regex Software Services',
    description: 'A first professional step into data science and the foundations of machine learning.',
    kind: 'work',
    icon: Briefcase,
    tags: ['Data Science', 'Machine Learning'],
  },
  {
    id: 'bca',
    period: '2025',
    title: 'Completed BCA',
    organization: 'Bachelor of Computer Applications',
    description: 'Closed the academic chapter and carried the computer-science fundamentals into full-time engineering.',
    kind: 'education',
    icon: GraduationCap,
  },
  {
    id: 'jupiter',
    period: 'Sep 2025 – Present',
    title: 'AI & ML Engineer',
    organization: 'Jupiter AI Labs',
    description: 'Joined Jupiter AI Labs as an AI & ML Engineer — the move from learning AI to building with it.',
    kind: 'work',
    icon: Rocket,
    tags: ['AI Engineering', 'Machine Learning'],
  },
  {
    id: 'year-2026',
    period: '2026',
    title: 'Going deeper into Physical AI',
    organization: 'AI & ML Engineer · Jupiter AI Labs',
    description:
      'Expanded practical experience in Physical AI, robotics data collection, computer vision, multimodal dataset engineering, and AI-ready data pipelines.',
    kind: 'growth',
    icon: Orbit,
    tags: ['Physical AI', 'Robotics Data', 'Computer Vision', 'Multimodal Datasets', 'Data Pipelines'],
    badge: 'This year',
  },
]

/* -------------------------------------------------------------------------- */
/*  04 · Physical AI                                                          */
/* -------------------------------------------------------------------------- */

export const physicalAI: PhysicalAIContent = {
  intro:
    'In 2026 my work moved off the screen and into the physical world. Working with robotics data workflows showed me how cameras, motion sensors, and processing pipelines come together to produce data that AI models can actually learn from — and how much care that data needs along the way.',

  pipelineLabel: 'From capture to model',
  pipeline: [
    { label: 'Cameras', caption: 'Head & wrist views', icon: Camera },
    { label: 'Sensor data', caption: 'IMU · streams · MCAP', icon: Activity },
    { label: 'Processing', caption: 'Calibrate · sync · clean', icon: Cpu },
    { label: 'Dataset', caption: 'Structured & multimodal', icon: Database },
    { label: 'AI model', caption: 'Ready to learn', icon: BrainCircuit },
  ],

  sensorsLabel: 'The capture setup',
  sensors: [
    {
      name: 'Head camera',
      tag: 'Egocentric view',
      description: 'A first-person view of the scene — what the person sees while performing a task.',
      visual: 'head',
      accent: 'violet',
    },
    {
      name: 'Left wrist camera',
      tag: 'Hand view · L',
      description: 'A close-up perspective of the left hand and the objects it interacts with.',
      visual: 'wrist-left',
      accent: 'cyan',
    },
    {
      name: 'Right wrist camera',
      tag: 'Hand view · R',
      description: 'A close-up perspective of the right hand and the objects it interacts with.',
      visual: 'wrist-right',
      accent: 'cyan',
    },
    {
      name: 'IMU sensors',
      tag: 'Motion',
      description: 'Accelerometer and gyroscope signals that describe how the body and cameras move.',
      visual: 'imu',
      accent: 'lime',
    },
    {
      name: 'RGB & stereo cameras',
      tag: 'Colour · depth',
      description: 'Colour imagery plus paired stereo views from which scene depth can be estimated.',
      visual: 'stereo',
      accent: 'pink',
    },
    {
      name: 'Robot & sensor data streams',
      tag: 'Time-series',
      description: 'Time-stamped streams that have to be recorded, aligned, and inspected together.',
      visual: 'streams',
      accent: 'violet',
    },
  ],

  areasLabel: 'Technical areas I explored',
  areas: [
    { title: 'Robotics Data Collection', description: 'Capturing real-world demonstrations with cameras and sensors.' },
    { title: 'Multimodal Dataset Engineering', description: 'Organising video, motion, and sensor streams into coherent datasets.' },
    { title: 'Camera Calibration', description: 'Estimating intrinsics and extrinsics so every camera shares the same geometry.' },
    { title: 'Camera Synchronization', description: 'Aligning timestamps across multiple cameras and sensors.' },
    { title: 'IMU Data Processing', description: 'Working with accelerometer and gyroscope signals to understand motion.' },
    { title: 'SLAM Pipelines', description: 'Simultaneous localisation and mapping to recover camera trajectories.' },
    { title: 'Hand Tracking', description: 'Detecting hand landmarks frame by frame in video.' },
    { title: 'Computer Vision', description: 'Extracting structure and meaning from images and video.' },
    { title: 'MCAP and Sensor Data', description: 'Recording and inspecting multi-stream sensor logs.' },
    { title: 'AI-Ready Dataset Preparation', description: 'Cleaning, validating, and packaging data so models can learn from it.' },
  ],
}

/* -------------------------------------------------------------------------- */
/*  05 · Projects & experiments                                               */
/*  Add `links: [{ label: 'GitHub', href: '…' }]` only for real, public URLs. */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    id: 'roadai',
    title: 'RoadAI Detection System',
    category: 'Computer Vision',
    summary:
      'A road-infrastructure project built around YOLO11: detecting road damage, classifying how severe it is, and turning detections into a picture of road condition over time.',
    highlights: [
      'YOLO11-based road damage detection',
      'Severity classification of detected damage',
      'Road condition analysis and forecasting',
      'Dashboard visualization of the results',
    ],
    technologies: ['YOLO11', 'Object Detection', 'Classification', 'Forecasting', 'Dashboard'],
    visual: 'road',
    accent: 'lime',
    featured: true,
  },
  {
    id: 'sysbench',
    title: 'NVIDIA SysBench',
    category: 'LLM Evaluation',
    summary: 'Work on an LLM instruction-following benchmark — engineering focused on evaluating how well models follow instructions.',
    highlights: ['LLM instruction-following benchmark', 'Evaluation-oriented engineering'],
    technologies: ['LLMs', 'Benchmarking', 'Instruction Following', 'Evaluation'],
    visual: 'benchmark',
    accent: 'violet',
  },
  {
    id: 'rag',
    title: 'RAG Applications',
    category: 'Generative AI',
    summary: 'Retrieval-Augmented Generation applications that ground model answers in retrieved documents instead of memory alone.',
    highlights: ['Retrieval-Augmented Generation', 'Document retrieval', 'Context-aware AI responses'],
    technologies: ['RAG', 'LLMs', 'Document Retrieval', 'Generative AI'],
    visual: 'rag',
    accent: 'cyan',
  },
  {
    id: 'hand-tracking',
    title: 'MediaPipe Hand Tracking',
    category: 'Computer Vision',
    summary: 'Detecting 21 hand landmarks across video frames and using them to automate annotation workflows.',
    highlights: ['21-point hand landmark detection', 'Video frame processing', 'Automated annotation workflows'],
    technologies: ['MediaPipe', 'Hand Tracking', 'Video Processing', 'Annotation'],
    visual: 'hand',
    accent: 'cyan',
  },
  {
    id: 'documind',
    title: 'DocuMind AI',
    category: 'Document AI',
    summary: 'A local-first OCR platform running GLM-OCR through Ollama, including experiments with extracting handwritten documents.',
    highlights: ['Local-first OCR platform', 'GLM-OCR integration through Ollama', 'Handwritten document extraction experiments'],
    technologies: ['GLM-OCR', 'Ollama', 'OCR', 'Local-first'],
    visual: 'ocr',
    accent: 'pink',
  },
  {
    id: 'slam',
    title: 'Robotics and SLAM',
    category: 'Robotics',
    summary: 'Hands-on work with SLAM and robotics data pipelines: ORB-SLAM3, the UMI pipeline, camera calibration, and motion and sensor data workflows.',
    highlights: ['ORB-SLAM3', 'UMI pipeline', 'Camera calibration', 'Motion and sensor data workflows'],
    technologies: ['ORB-SLAM3', 'UMI', 'Camera Calibration', 'Sensor Data'],
    visual: 'slam',
    accent: 'violet',
    featured: true,
  },
  {
    id: 'ridm',
    title: 'RIDM Research',
    category: 'Research',
    summary: 'Research into motion prediction from egocentric video, with movement labels compared against a gyroscope reference.',
    highlights: ['Motion prediction and movement labels', 'Ego-video analysis', 'Gyroscope reference comparison'],
    technologies: ['Motion Prediction', 'Ego-video', 'Gyroscope', 'Research'],
    visual: 'motion',
    accent: 'lime',
  },
]

/* -------------------------------------------------------------------------- */
/*  07 · Challenges & learnings                                               */
/*  Reflective text — rewrite it in your own words.                           */
/* -------------------------------------------------------------------------- */

export const challenges: Challenge[] = [
  {
    id: 'requirements',
    title: 'Understanding complex technical requirements',
    context: 'Some tasks arrived as a goal, not a specification — the hard part was working out what “done” actually meant.',
    learning:
      'Break ambiguous requirements into small, testable questions and ask them early. Clarity up front saves far more time than speed.',
  },
  {
    id: 'sensor-data',
    title: 'Working with real-world sensor data',
    context: 'Data from the physical world is never as clean as a tutorial dataset.',
    learning: 'Inspect and validate data before trusting it. Visualising the raw streams first is usually the fastest way forward.',
  },
  {
    id: 'sync',
    title: 'Solving camera synchronization problems',
    context: 'Multiple cameras and sensors have to agree on time before their data can be combined.',
    learning: 'Synchronization has to be verified, not assumed. It is still an area I keep learning about with every new setup.',
  },
  {
    id: 'dataset-quality',
    title: 'Improving dataset quality',
    context: 'A model can only be as good as the data it learns from.',
    learning: 'Consistency, clear conventions, and quality checks matter more than volume — and quality work is never really finished.',
  },
  {
    id: 'debugging',
    title: 'Debugging AI and computer vision pipelines',
    context: 'When a pipeline has many stages, a problem in one quietly shows up in another.',
    learning: 'Isolate stages, visualise intermediate outputs, and make runs reproducible. Debugging became a skill I practise deliberately.',
  },
  {
    id: 'new-tools',
    title: 'Exploring new AI models and tools',
    context: 'New models and tools appear constantly, and not all of them fit the problem at hand.',
    learning: 'Run small, honest experiments before committing. Knowing when not to adopt something is as useful as knowing how.',
  },
  {
    id: 'end-to-end',
    title: 'Learning to manage end-to-end workflows',
    context: 'Owning a workflow means caring about every step — from capture to the final dataset.',
    learning: 'Think in systems: how each step affects the next, where it can fail, and how to document it for whoever comes after me.',
  },
  {
    id: 'collaboration',
    title: 'Collaborating on technical projects',
    context: 'Technical work moves faster — and goes wrong less — when it is shared.',
    learning: 'Communicate progress early, write things down, and ask for feedback before polishing. I am still getting better at this.',
  },
]

/* -------------------------------------------------------------------------- */
/*  08 · Looking toward 2027                                                  */
/* -------------------------------------------------------------------------- */

export const futureGoals: FutureGoal[] = [
  { title: 'Develop advanced Generative AI applications', icon: Sparkles },
  { title: 'Improve expertise in AI agents and RAG systems', icon: Bot },
  { title: 'Explore Physical AI and robotics', icon: Orbit },
  { title: 'Build scalable AI products', icon: Boxes },
  { title: 'Improve software architecture and engineering', icon: Workflow },
  { title: 'Continue learning and experimenting', icon: Telescope },
]
