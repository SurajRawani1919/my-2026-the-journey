import type { CSSProperties } from 'react'
import { accents } from '../../lib/accents'
import type { Accent, SensorVisualKind } from '../../types'

/**
 * Original, illustrative SVG diagrams for each capture source.
 * All are decorative (aria-hidden) — the card text carries the meaning.
 * viewBox: 160 × 100.
 */

const LINE = 'rgb(255 255 255 / 0.28)'
const FAINT = 'rgb(255 255 255 / 0.12)'

type Mount = 'head' | 'left' | 'right'
const MOUNTS: Record<Mount, { x: number; y: number }> = {
  head: { x: 80, y: 12 },
  left: { x: 41, y: 78 },
  right: { x: 119, y: 78 },
}

/** Viewfinder corner brackets around a point. */
function Brackets({ x, y, color, size = 11 }: { x: number; y: number; color: string; size?: number }) {
  const s = size
  const k = 4
  return (
    <g stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round">
      <path d={`M${x - s} ${y - s + k} V${y - s} H${x - s + k}`} />
      <path d={`M${x + s - k} ${y - s} H${x + s} V${y - s + k}`} />
      <path d={`M${x + s} ${y + s - k} V${y + s} H${x + s - k}`} />
      <path d={`M${x - s + k} ${y + s} H${x - s} V${y + s - k}`} />
    </g>
  )
}

/** Simple figure seen from behind (so its left is on the left), with camera mounts. */
function BodyRig({ focus, color }: { focus: Mount; color: string }) {
  const p = MOUNTS[focus]
  return (
    <>
      <g stroke={LINE} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="80" cy="21" r="9" />
        <path d="M80 30 V68" />
        <path d="M58 39 H102" />
        <path d="M58 39 L49 58 L41 78" />
        <path d="M102 39 L111 58 L119 78" />
        <path d="M70 68 H90 M70 68 L66 97 M90 68 L94 97" />
      </g>
      {(Object.keys(MOUNTS) as Mount[])
        .filter((m) => m !== focus)
        .map((m) => (
          <rect key={m} x={MOUNTS[m].x - 2.5} y={MOUNTS[m].y - 2.5} width="5" height="5" rx="1.2" fill={FAINT} />
        ))}
      <text x="16" y="81" fontSize="7" fill="rgb(255 255 255 / 0.35)">L</text>
      <text x="139" y="81" fontSize="7" fill="rgb(255 255 255 / 0.35)">R</text>
      <Brackets x={p.x} y={p.y} color={color} />
      <circle cx={p.x} cy={p.y} r="3.4" fill={color} className="svg-origin-center animate-ping-soft" opacity="0.6" />
      <circle cx={p.x} cy={p.y} r="3.4" fill={color} />
      <text x={focus === 'right' ? p.x - 16 : p.x + 16} y={p.y + 2.5} fontSize="6.5" fill={color} textAnchor={focus === 'right' ? 'end' : 'start'}>
        CAM
      </text>
    </>
  )
}

function Imu({ color }: { color: string }) {
  return (
    <>
      <g transform="translate(80 54)">
        {/* rotation about the vertical axis */}
        <ellipse cx="0" cy="-22" rx="20" ry="6" fill="none" stroke={color} strokeOpacity="0.55" strokeDasharray="3 4" className="animate-dash-slow" />
        {/* axes */}
        <g strokeWidth="1.5" strokeLinecap="round">
          <line x1="0" y1="0" x2="44" y2="14" stroke="#ec4899" />
          <line x1="0" y1="0" x2="0" y2="-40" stroke={color} />
          <line x1="0" y1="0" x2="-38" y2="18" stroke="#22d3ee" />
        </g>
        <path d="M44 14 l-7 -6 l-1 7 z" fill="#ec4899" />
        <path d="M0 -40 l-4 7 h8 z" fill={color} />
        <path d="M-38 18 l8 -1 l-4 -6 z" fill="#22d3ee" />
        <text x="49" y="19" fontSize="7" fill="#f472b6">x</text>
        <text x="5" y="-38" fontSize="7" fill={color}>y</text>
        <text x="-47" y="24" fontSize="7" fill="#22d3ee">z</text>
        {/* the IMU chip */}
        <path d="M0 -7 L9 -2.5 L0 2 L-9 -2.5 Z" fill="rgb(255 255 255 / 0.14)" stroke={LINE} />
        <path d="M-9 -2.5 V2.5 L0 7 V2 Z" fill="rgb(255 255 255 / 0.06)" stroke={LINE} />
        <path d="M9 -2.5 V2.5 L0 7 V2 Z" fill="rgb(255 255 255 / 0.1)" stroke={LINE} />
      </g>
      {/* signal trace */}
      <path
        d="M8 92 q6 -8 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0"
        fill="none"
        stroke={color}
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeDasharray="4 3"
        className="animate-dash"
      />
    </>
  )
}

function Stereo({ color }: { color: string }) {
  return (
    <>
      {/* triangulation rays to a point in the scene */}
      <g stroke={color} strokeOpacity="0.55" strokeDasharray="2 3" className="animate-dash-slow">
        <line x1="56" y1="44" x2="80" y2="12" />
        <line x1="104" y1="44" x2="80" y2="12" />
      </g>
      <circle cx="80" cy="12" r="2.6" fill={color} />
      <circle cx="80" cy="12" r="2.6" fill={color} opacity="0.6" className="svg-origin-center animate-ping-soft" />
      <text x="86" y="14" fontSize="6.5" fill={color}>depth</text>
      {[56, 104].map((cx) => (
        <g key={cx}>
          <rect x={cx - 19} y="40" width="38" height="28" rx="6" fill="rgb(255 255 255 / 0.04)" stroke={LINE} />
          <circle cx={cx} cy="54" r="9.5" fill="#080810" stroke={LINE} />
          <circle cx={cx} cy="54" r="5.5" fill="none" stroke={color} strokeOpacity="0.7" />
          <circle cx={cx - 1.5} cy="52.5" r="1.4" fill="rgb(255 255 255 / 0.7)" />
        </g>
      ))}
      {/* RGB triad */}
      <g opacity="0.85">
        <circle cx="22" cy="20" r="5" fill="#ff4d6d" fillOpacity="0.6" />
        <circle cx="28" cy="20" r="5" fill="#c4ff5c" fillOpacity="0.55" />
        <circle cx="25" cy="25" r="5" fill="#22d3ee" fillOpacity="0.55" />
      </g>
      {/* baseline dimension */}
      <g stroke={FAINT}>
        <line x1="56" y1="80" x2="104" y2="80" />
        <line x1="56" y1="76" x2="56" y2="84" />
        <line x1="104" y1="76" x2="104" y2="84" />
      </g>
      <text x="80" y="93" fontSize="6.5" fill="rgb(255 255 255 / 0.4)" textAnchor="middle">
        baseline
      </text>
    </>
  )
}

const STREAMS: { label: string; step: number; width: number; offset: number }[] = [
  { label: 'cam/head', step: 10, width: 6, offset: 0 },
  { label: 'cam/left', step: 10, width: 6, offset: 2 },
  { label: 'cam/right', step: 10, width: 6, offset: 4 },
  { label: 'imu', step: 3, width: 1.5, offset: 0 },
  { label: 'robot', step: 17, width: 11, offset: 5 },
]

function Streams({ color }: { color: string }) {
  const x0 = 50
  const x1 = 152
  return (
    <>
      {STREAMS.map((s, row) => {
        const y = 16 + row * 17
        const blocks = []
        for (let x = x0 + s.offset; x + s.width <= x1; x += s.step) blocks.push(x)
        return (
          <g key={s.label}>
            <text x="8" y={y + 3} fontSize="6.5" fill="rgb(255 255 255 / 0.45)">
              {s.label}
            </text>
            <line x1={x0} y1={y} x2={x1} y2={y} stroke={FAINT} />
            {blocks.map((bx) => (
              <rect key={bx} x={bx} y={y - 3} width={s.width} height="6" rx="1" fill={row === 3 ? '#c4ff5c' : color} fillOpacity={row === 3 ? 0.55 : 0.5} />
            ))}
          </g>
        )
      })}
      {/* playhead */}
      <g className="animate-sweep" style={{ '--sweep-distance': `${x1 - x0}px` } as CSSProperties}>
        <line x1={x0} y1="6" x2={x0} y2="94" stroke="#fff" strokeOpacity="0.85" />
        <path d={`M${x0 - 3} 4 h6 l-3 4 z`} fill="#fff" />
      </g>
    </>
  )
}

export function SensorVisual({ kind, accent }: { kind: SensorVisualKind; accent: Accent }) {
  const color = accents[accent].hex
  return (
    <svg viewBox="0 0 160 100" className="absolute inset-0 size-full font-mono" aria-hidden="true">
      {kind === 'head' && <BodyRig focus="head" color={color} />}
      {kind === 'wrist-left' && <BodyRig focus="left" color={color} />}
      {kind === 'wrist-right' && <BodyRig focus="right" color={color} />}
      {kind === 'imu' && <Imu color={color} />}
      {kind === 'stereo' && <Stereo color={color} />}
      {kind === 'streams' && <Streams color={color} />}
    </svg>
  )
}
