import type { CSSProperties, ReactElement } from 'react'
import { accents } from '../../lib/accents'
import { cn, seededRandom } from '../../lib/utils'
import type { Accent, ProjectVisualKind } from '../../types'

/**
 * Original SVG illustrations for each project. They are illustrative only:
 * no screenshots, no scores, no results — just the shape of each idea.
 * viewBox: 400 × 250. The top-left corner is kept clear for the category chip.
 */

const WHITE = (a: number) => `rgb(255 255 255 / ${a})`
const PINK = '#ec4899'
const CYAN = '#22d3ee'
const VIOLET = '#a855f7'
const LIME = '#c4ff5c'

/* ----------------------------- RoadAI ---------------------------------- */

function Detection({ x, y, w, h, label, color }: { x: number; y: number; w: number; h: number; label: string; color: string }) {
  const k = 7
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity="0.08" stroke={color} strokeOpacity="0.35" />
      <g stroke={color} strokeWidth="2" fill="none">
        <path d={`M${x} ${y + k} V${y} H${x + k}`} />
        <path d={`M${x + w - k} ${y} H${x + w} V${y + k}`} />
        <path d={`M${x + w} ${y + h - k} V${y + h} H${x + w - k}`} />
        <path d={`M${x + k} ${y + h} H${x} V${y + h - k}`} />
      </g>
      <rect x={x} y={y - 15} width={label.length * 5.6 + 10} height="13" rx="2" fill={color} />
      <text x={x + 5} y={y - 5.5} fontSize="8.5" fill="#080810" fontWeight="600">
        {label}
      </text>
    </g>
  )
}

function RoadVisual() {
  return (
    <>
      <defs>
        <linearGradient id="pv-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.07" />
        </linearGradient>
      </defs>
      <line x1="10" y1="78" x2="390" y2="78" stroke={WHITE(0.08)} />
      <path d="M182 78 L218 78 L362 250 L38 250 Z" fill="url(#pv-road)" />
      <path d="M182 78 L38 250 M218 78 L362 250" stroke={WHITE(0.25)} strokeWidth="1.2" />
      <path d="M200 80 V250" stroke={WHITE(0.35)} strokeWidth="2" strokeDasharray="10 14" className="animate-dash" />

      <Detection x={96} y={178} w={88} h={48} label="pothole · high" color={PINK} />
      <Detection x={214} y={116} w={50} h={28} label="crack · low" color={CYAN} />
      <Detection x={232} y={176} w={70} h={40} label="crack · med" color={LIME} />

      {/* condition trend + forecast */}
      <g transform="translate(282 14)">
        <rect width="104" height="50" rx="8" fill="#080810" fillOpacity="0.7" stroke={WHITE(0.12)} />
        <text x="10" y="14" fontSize="7.5" fill={WHITE(0.55)}>
          condition
        </text>
        <polyline points="10,40 24,36 38,38 52,31" fill="none" stroke={LIME} strokeWidth="1.6" />
        <polyline points="52,31 66,27 80,22 94,18" fill="none" stroke={LIME} strokeWidth="1.6" strokeDasharray="3 3" strokeOpacity="0.7" />
        <circle cx="52" cy="31" r="2.2" fill={LIME} />
        <text x="94" y="14" fontSize="7" fill={WHITE(0.4)} textAnchor="end">
          forecast
        </text>
      </g>
    </>
  )
}

/* --------------------------- SysBench ---------------------------------- */

const CONSTRAINTS: { text: string; pass: boolean }[] = [
  { text: 'format: json', pass: true },
  { text: 'max 3 bullets', pass: true },
  { text: 'tone: formal', pass: false },
  { text: 'cite sources', pass: true },
]

function BenchmarkVisual() {
  return (
    <>
      {/* prompt card */}
      <rect x="24" y="56" width="168" height="152" rx="12" fill={WHITE(0.03)} stroke={WHITE(0.12)} />
      <text x="40" y="80" fontSize="8.5" fill="#c084fc" letterSpacing="1.5">
        INSTRUCTION
      </text>
      {[120, 136, 96, 128, 84].map((w, i) => (
        <rect key={i} x="40" y={94 + i * 16} width={w} height="6" rx="3" fill={WHITE(0.13)} />
      ))}
      {/* constraint spans inside the prompt */}
      <rect x="40" y="94" width="44" height="6" rx="3" fill={VIOLET} fillOpacity="0.7" />
      <rect x="96" y="110" width="52" height="6" rx="3" fill={VIOLET} fillOpacity="0.7" />
      <rect x="40" y="126" width="38" height="6" rx="3" fill={VIOLET} fillOpacity="0.7" />
      <rect x="70" y="142" width="46" height="6" rx="3" fill={VIOLET} fillOpacity="0.7" />
      <rect x="126" y="158" width="2" height="10" fill="#fff" className="animate-blink" />

      <text x="214" y="48" fontSize="8" fill={WHITE(0.45)} letterSpacing="1">
        CHECKS
      </text>
      {CONSTRAINTS.map((c, i) => {
        const y = 58 + i * 38
        const color = c.pass ? LIME : PINK
        return (
          <g key={c.text}>
            <path d={`M192 ${100 + i * 16} C 204 ${100 + i * 16}, 202 ${y + 14}, 214 ${y + 14}`} fill="none" stroke={VIOLET} strokeOpacity="0.35" strokeDasharray="3 3" className="animate-dash-slow" />
            <rect x="214" y={y} width="164" height="28" rx="8" fill={WHITE(0.03)} stroke={WHITE(0.1)} />
            <circle cx="230" cy={y + 14} r="7.5" fill={color} fillOpacity="0.15" stroke={color} strokeOpacity="0.6" />
            {c.pass ? (
              <path d={`M226.5 ${y + 14} l2.5 2.5 l4.5 -5`} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d={`M227 ${y + 11} l6 6 M233 ${y + 11} l-6 6`} stroke={color} strokeWidth="1.6" strokeLinecap="round" />
            )}
            <text x="246" y={y + 17.5} fontSize="9" fill={WHITE(0.8)}>
              {c.text}
            </text>
          </g>
        )
      })}
    </>
  )
}

/* ------------------------------ RAG ------------------------------------ */

const ragRandom = seededRandom(11)
const RAG_DOTS = Array.from({ length: 24 }, () => {
  const angle = ragRandom() * Math.PI * 2
  const radius = 52 * Math.sqrt(ragRandom())
  return { x: 200 + Math.cos(angle) * radius, y: 118 + Math.sin(angle) * radius }
})
const RAG_HITS = [
  { x: 224, y: 98 },
  { x: 232, y: 126 },
  { x: 212, y: 146 },
]

function RagVisual() {
  return (
    <>
      {/* documents */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${30 + i * 8} ${78 - i * 8})`}>
          <path d="M0 0 H48 L62 14 V92 H0 Z" fill="#10101d" stroke={WHITE(0.18 + i * 0.06)} />
          <path d="M48 0 V14 H62" fill="none" stroke={WHITE(0.18 + i * 0.06)} />
          {i === 2 && [24, 36, 48, 60, 72].map((y, k) => <rect key={y} x="9" y={y} width={[40, 32, 44, 28, 36][k]} height="4" rx="2" fill={WHITE(0.18)} />)}
        </g>
      ))}
      <path d="M116 116 H138" stroke={CYAN} strokeOpacity="0.6" strokeDasharray="3 3" className="animate-dash" />
      <path d="M136 112 l5 4 l-5 4" fill="none" stroke={CYAN} strokeOpacity="0.8" />

      {/* vector space */}
      <circle cx="200" cy="118" r="60" fill={CYAN} fillOpacity="0.03" stroke={WHITE(0.12)} strokeDasharray="2 4" />
      {RAG_DOTS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="1.8" fill={WHITE(0.4)} />
      ))}
      {RAG_HITS.map((d) => (
        <g key={`${d.x}-${d.y}`}>
          <path d={`M${d.x} ${d.y} C ${d.x + 30} ${d.y}, 256 ${d.y}, 284 ${d.y - 6}`} fill="none" stroke={CYAN} strokeOpacity="0.55" strokeDasharray="3 3" className="animate-dash" />
          <circle cx={d.x} cy={d.y} r="7" fill="none" stroke={CYAN} strokeOpacity="0.5" className="svg-origin-center animate-ping-soft" />
          <circle cx={d.x} cy={d.y} r="3.6" fill={CYAN} />
        </g>
      ))}

      {/* query */}
      <path d="M200 196 V182" stroke={VIOLET} strokeOpacity="0.8" />
      <rect x="164" y="196" width="72" height="22" rx="11" fill={VIOLET} fillOpacity="0.18" stroke={VIOLET} strokeOpacity="0.6" />
      <text x="200" y="210.5" fontSize="8.5" fill="#d8b4fe" textAnchor="middle">
        query
      </text>

      {/* grounded answer */}
      <rect x="284" y="62" width="96" height="116" rx="10" fill="#10101d" stroke={CYAN} strokeOpacity="0.4" />
      <text x="296" y="81" fontSize="8.5" fill={CYAN} letterSpacing="1">
        ANSWER
      </text>
      {[70, 62, 72, 48].map((w, i) => (
        <rect key={i} x="296" y={92 + i * 12} width={w} height="4.5" rx="2" fill={WHITE(0.3)} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={296 + i * 24} y="152" width="19" height="14" rx="4" fill={CYAN} fillOpacity="0.12" stroke={CYAN} strokeOpacity="0.5" />
          <text x={305.5 + i * 24} y="162" fontSize="7.5" fill={CYAN} textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
    </>
  )
}

/* --------------------------- Hand tracking ----------------------------- */

// MediaPipe's 21 hand landmarks (0 = wrist, 4/8/12/16/20 = fingertips).
const HAND: [number, number][] = [
  [200, 232],
  [172, 218], [150, 196], [134, 174], [122, 152],
  [178, 150], [172, 114], [168, 90], [165, 68],
  [201, 146], [201, 106], [201, 80], [201, 56],
  [222, 150], [228, 116], [232, 92], [235, 72],
  [242, 160], [253, 136], [261, 118], [267, 100],
]
const HAND_LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
]
const FINGERTIPS = new Set([4, 8, 12, 16, 20])

function HandVisual() {
  return (
    <>
      {/* video frames */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="22" y={62 + i * 38} width="44" height="30" rx="4" fill={i === 1 ? CYAN : WHITE(1)} fillOpacity={i === 1 ? 0.1 : 0.03} stroke={i === 1 ? CYAN : WHITE(0.14)} strokeOpacity={i === 1 ? 0.8 : 1} />
          <text x="44" y={80 + i * 38} fontSize="7" fill={i === 1 ? CYAN : WHITE(0.35)} textAnchor="middle">
            f{String(140 + i).padStart(4, '0')}
          </text>
        </g>
      ))}
      <path d="M70 115 H96" stroke={CYAN} strokeOpacity="0.5" strokeDasharray="3 3" className="animate-dash" />

      {/* bounding box */}
      <rect x="104" y="42" width="180" height="200" rx="6" fill="none" stroke={CYAN} strokeOpacity="0.45" strokeDasharray="5 4" />
      <text x="284" y="36" fontSize="8" fill={CYAN} textAnchor="end">
        hand · 21 landmarks
      </text>

      {/* skeleton */}
      <g stroke={WHITE(0.5)} strokeWidth="1.6" strokeLinecap="round">
        {HAND_LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={HAND[a][0]} y1={HAND[a][1]} x2={HAND[b][0]} y2={HAND[b][1]} />
        ))}
      </g>
      {HAND.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={FINGERTIPS.has(i) ? 4.2 : 3.4}
          fill={FINGERTIPS.has(i) ? LIME : CYAN}
          stroke="#080810"
          strokeWidth="1.2"
          className="svg-origin-center animate-landmark"
          style={{ animationDelay: `${i * 0.08}s` }}
        />
      ))}

      {/* landmark index */}
      <g transform="translate(300 74)">
        <rect width="84" height="102" rx="8" fill="#080810" fillOpacity="0.75" stroke={WHITE(0.12)} />
        {[
          ['00', 'wrist'],
          ['04', 'thumb'],
          ['08', 'index'],
          ['12', 'middle'],
          ['16', 'ring'],
          ['20', 'pinky'],
        ].map(([id, name], i) => (
          <text key={id} x="10" y={20 + i * 14} fontSize="8">
            <tspan fill={i === 0 ? CYAN : LIME}>{id}</tspan>
            <tspan fill={WHITE(0.6)} dx="6">
              {name}
            </tspan>
          </text>
        ))}
      </g>
    </>
  )
}

/* ---------------------------- DocuMind --------------------------------- */

const SCRIBBLE_SEGMENTS = [9, 7, 8, 5, 9, 6, 8]

function OcrVisual() {
  return (
    <>
      {/* handwritten page */}
      <path d="M36 44 H158 L174 60 V216 H36 Z" fill={WHITE(0.035)} stroke={WHITE(0.16)} />
      <path d="M158 44 V60 H174" fill="none" stroke={WHITE(0.16)} />
      {SCRIBBLE_SEGMENTS.map((n, i) => (
        <path
          key={i}
          d={`M50 ${72 + i * 20} q6 ${i % 2 ? -5 : -6} 12 0${' t12 0'.repeat(n - 1)}`}
          fill="none"
          stroke={WHITE(0.5)}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      ))}
      {/* scan beam */}
      <g className="animate-scan" style={{ '--scan-distance': '150px' } as CSSProperties}>
        <rect x="36" y="48" width="138" height="22" fill="url(#pv-scan)" />
        <rect x="36" y="69" width="138" height="1.5" fill={PINK} />
      </g>
      <defs>
        <linearGradient id="pv-scan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={PINK} stopOpacity="0" />
          <stop offset="1" stopColor={PINK} stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* local model */}
      <path d="M178 126 H190" stroke={PINK} strokeOpacity="0.6" />
      <rect x="190" y="112" width="60" height="28" rx="8" fill={PINK} fillOpacity="0.12" stroke={PINK} strokeOpacity="0.6" />
      <text x="220" y="129.5" fontSize="8.5" fill="#f9a8d4" textAnchor="middle">
        GLM-OCR
      </text>
      <text x="220" y="156" fontSize="7.5" fill={WHITE(0.45)} textAnchor="middle">
        via ollama · local
      </text>
      <path d="M250 126 H262" stroke={PINK} strokeOpacity="0.6" />
      <path d="M258 122 l5 4 l-5 4" fill="none" stroke={PINK} strokeOpacity="0.8" />

      {/* extracted text */}
      <rect x="266" y="56" width="116" height="140" rx="10" fill="#10101d" stroke={WHITE(0.12)} />
      <text x="278" y="75" fontSize="8" fill="#f9a8d4" letterSpacing="1">
        TEXT
      </text>
      {[88, 72, 92, 60, 84, 50, 70].map((w, i) => (
        <rect key={i} x="278" y={86 + i * 14} width={w} height="5" rx="1.5" fill={WHITE(i % 2 ? 0.3 : 0.5)} />
      ))}
      <rect x="350" y="183" width="2" height="9" fill="#fff" className="animate-blink" />
    </>
  )
}

/* ------------------------------ SLAM ----------------------------------- */

const slamRandom = seededRandom(23)
const WALLS: [number, number][] = [
  [40, 58],
  [360, 48],
  [372, 214],
  [28, 206],
]
const SLAM_POINTS = (() => {
  const pts: { x: number; y: number; a: number }[] = []
  for (let e = 0; e < WALLS.length; e++) {
    const [x1, y1] = WALLS[e]
    const [x2, y2] = WALLS[(e + 1) % WALLS.length]
    for (let i = 0; i < 34; i++) {
      const t = slamRandom()
      pts.push({ x: x1 + (x2 - x1) * t + (slamRandom() - 0.5) * 9, y: y1 + (y2 - y1) * t + (slamRandom() - 0.5) * 9, a: 0.2 + slamRandom() * 0.45 })
    }
  }
  // a couple of clusters (objects in the room)
  for (const [cx, cy] of [
    [120, 110],
    [300, 170],
  ]) {
    for (let i = 0; i < 14; i++) pts.push({ x: cx + (slamRandom() - 0.5) * 30, y: cy + (slamRandom() - 0.5) * 22, a: 0.25 + slamRandom() * 0.4 })
  }
  return pts
})()
const TRAJECTORY = 'M70 182 C 110 186, 118 132, 168 124 S 248 158, 286 132 S 322 80, 296 74'
const POSES: { x: number; y: number; r: number }[] = [
  { x: 70, y: 182, r: -5 },
  { x: 168, y: 124, r: -20 },
  { x: 246, y: 150, r: 10 },
  { x: 296, y: 74, r: 200 },
]

function SlamVisual() {
  return (
    <>
      {SLAM_POINTS.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="1.2" fill={i % 9 === 0 ? CYAN : WHITE(1)} fillOpacity={p.a} />
      ))}
      <path d={TRAJECTORY} fill="none" stroke={VIOLET} strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round" />
      <path
        d={TRAJECTORY}
        fill="none"
        stroke="url(#pv-traj)"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1 1"
        className="animate-draw"
      />
      <defs>
        <linearGradient id="pv-traj" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={VIOLET} />
          <stop offset="1" stopColor={CYAN} />
        </linearGradient>
      </defs>
      {POSES.map((p, i) => (
        <path
          key={i}
          d="M0 0 L12 -7 L12 7 Z"
          transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}
          fill={CYAN}
          fillOpacity="0.12"
          stroke={CYAN}
          strokeOpacity="0.8"
          strokeLinejoin="round"
        />
      ))}
      <circle cx="296" cy="74" r="4" fill={LIME} />
      <circle cx="296" cy="74" r="4" fill={LIME} opacity="0.6" className="svg-origin-center animate-ping-soft" />
      <text x="382" y="238" fontSize="8" fill={WHITE(0.5)} textAnchor="end">
        ORB-SLAM3 · camera trajectory
      </text>
    </>
  )
}

/* ------------------------------ RIDM ----------------------------------- */

const bump = (x: number, from: number, to: number) => (x < from || x > to ? 0 : Math.sin((Math.PI * (x - from)) / (to - from)))
const gyro = (x: number) => 38 * bump(x, 40, 130) - 36 * bump(x, 248, 360) + 3 * Math.sin(x * 0.9) + 2 * Math.sin(x * 1.7)
const predicted = (x: number) => 0.9 * gyro(x - 5) + 2.5 * Math.sin(x * 0.5)
const wavePath = (fn: (x: number) => number) => {
  let d = ''
  for (let x = 40; x <= 360; x += 2) d += `${x === 40 ? 'M' : 'L'}${x} ${(140 - fn(x)).toFixed(1)} `
  return d.trim()
}
const GYRO_PATH = wavePath(gyro)
const PRED_PATH = wavePath(predicted)
const LABELS = [
  { x: 40, w: 90, text: 'turn left', color: VIOLET },
  { x: 134, w: 110, text: 'forward', color: LIME },
  { x: 248, w: 112, text: 'turn right', color: CYAN },
]

function MotionVisual() {
  return (
    <>
      <text x="360" y="36" fontSize="8" fill={WHITE(0.45)} textAnchor="end">
        ego-video · motion labels
      </text>
      {LABELS.map((l) => (
        <g key={l.text}>
          <rect x={l.x} y="54" width={l.w} height="18" rx="4" fill={l.color} fillOpacity="0.16" stroke={l.color} strokeOpacity="0.5" />
          <text x={l.x + 8} y="66.5" fontSize="8.5" fill={l.color}>
            {l.text}
          </text>
        </g>
      ))}
      <line x1="40" y1="140" x2="360" y2="140" stroke={WHITE(0.12)} />
      {[80, 200].map((y) => (
        <line key={y} x1="40" y1={y} x2="360" y2={y} stroke={WHITE(0.05)} />
      ))}
      <path d={GYRO_PATH} fill="none" stroke={LIME} strokeWidth="1.7" strokeLinejoin="round" />
      <path d={PRED_PATH} fill="none" stroke={VIOLET} strokeWidth="1.7" strokeDasharray="4 3" strokeLinejoin="round" />

      <g className="animate-sweep" style={{ '--sweep-distance': '320px' } as CSSProperties}>
        <line x1="40" y1="50" x2="40" y2="206" stroke="#fff" strokeOpacity="0.7" />
        <path d="M36 48 h8 l-4 5 z" fill="#fff" />
      </g>

      <g transform="translate(40 226)" fontSize="8">
        <line x1="0" y1="0" x2="16" y2="0" stroke={LIME} strokeWidth="1.7" />
        <text x="22" y="3" fill={WHITE(0.6)}>
          gyroscope reference
        </text>
        <line x1="150" y1="0" x2="166" y2="0" stroke={VIOLET} strokeWidth="1.7" strokeDasharray="4 3" />
        <text x="172" y="3" fill={WHITE(0.6)}>
          predicted motion
        </text>
      </g>
    </>
  )
}

/* ----------------------------------------------------------------------- */

const VISUALS: Record<ProjectVisualKind, () => ReactElement> = {
  road: RoadVisual,
  benchmark: BenchmarkVisual,
  rag: RagVisual,
  hand: HandVisual,
  ocr: OcrVisual,
  slam: SlamVisual,
  motion: MotionVisual,
}

export function ProjectVisual({ kind, accent, className }: { kind: ProjectVisualKind; accent: Accent; className?: string }) {
  const Visual = VISUALS[kind]
  const hex = accents[accent].hex
  return (
    <div aria-hidden="true" className={cn('absolute inset-0', className)}>
      <div className="absolute inset-0 bg-grid opacity-60 mask-fade-radial" />
      <div className="absolute inset-0" style={{ background: `radial-gradient(60% 60% at 50% 55%, ${hex}24, transparent 70%)` }} />
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 size-full font-mono transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
      >
        <Visual />
      </svg>
    </div>
  )
}
