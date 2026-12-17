import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface ParticleFieldProps {
  className?: string
  /** Canvas area (px²) per particle. Lower = denser. */
  density?: number
  maxParticles?: number
  /** Max distance (px) at which two particles get linked. */
  linkDistance?: number
  /** Base drift speed in px per frame. */
  speed?: number
  /** 'float' drifts in every direction; 'rise' drifts gently upward. */
  drift?: 'float' | 'rise'
  /** Link nearby particles to the pointer (hover-capable devices only). */
  interactive?: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  rgb: string
  phase: number
  bright: boolean
}

const VIOLET = '168, 85, 247'
const CYAN = '34, 211, 238'
const LIME = '196, 255, 92'

/**
 * A lightweight neural-network-style particle canvas.
 * - Only animates while on screen and while the tab is visible.
 * - Device pixel ratio is capped at 2.
 * - With reduced motion it draws a single static frame.
 */
export function ParticleField({
  className,
  density = 13000,
  maxParticles = 90,
  linkDistance = 130,
  speed = 0.22,
  drift = 'float',
  interactive = true,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let frame = 0
    let running = false
    let onScreen = false
    let particles: Particle[] = []
    const pointer = { x: 0, y: 0, active: false }

    const createParticle = (): Particle => {
      const roll = Math.random()
      const bright = roll < 0.07
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: drift === 'rise' ? -(0.25 + Math.random() * 0.75) * speed : (Math.random() - 0.5) * speed,
        r: bright ? 1.5 + Math.random() * 0.9 : 0.6 + Math.random() * 1.1,
        rgb: bright ? LIME : roll < 0.55 ? VIOLET : CYAN,
        phase: Math.random() * Math.PI * 2,
        bright,
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Keep existing particles on resize (mobile address-bar changes would
      // otherwise reshuffle the whole field) and only add / trim the difference.
      const target = Math.min(maxParticles, Math.max(14, Math.round((width * height) / density)))
      if (particles.length < target) {
        particles = particles.concat(Array.from({ length: target - particles.length }, createParticle))
      } else {
        particles.length = target
      }
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      const maxDistSq = linkDistance * linkDistance
      ctx.lineWidth = 0.6

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq > maxDistSq) continue
          const alpha = (1 - Math.sqrt(distSq) / linkDistance) * 0.2
          ctx.strokeStyle = `rgba(${a.rgb}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }

        if (pointer.active) {
          const dx = a.x - pointer.x
          const dy = a.y - pointer.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const reach = linkDistance * 1.5
          if (dist < reach) {
            ctx.strokeStyle = `rgba(${CYAN}, ${((1 - dist / reach) * 0.35).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }
      }

      for (const p of particles) {
        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0012 + p.phase)
        if (p.bright) {
          ctx.fillStyle = `rgba(${p.rgb}, ${(0.12 * twinkle).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(${p.rgb}, ${(p.bright ? 0.35 + 0.65 * twinkle : 0.2 + 0.5 * twinkle).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const update = () => {
      const pad = 12
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -pad) p.x = width + pad
        else if (p.x > width + pad) p.x = -pad
        if (p.y < -pad) p.y = height + pad
        else if (p.y > height + pad) p.y = -pad
      }
    }

    const loop = (time: number) => {
      update()
      draw(time)
      frame = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || reduced) return
      running = true
      frame = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    resize()
    draw(0)

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (!running) draw(0)
    })
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen && !document.hidden) start()
      else stop()
    })
    intersectionObserver.observe(canvas)

    const onVisibilityChange = () => {
      if (document.hidden) stop()
      else if (onScreen) start()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height
    }
    const onPointerLeave = () => {
      pointer.active = false
    }
    const trackPointer = interactive && !reduced && window.matchMedia('(hover: hover)').matches
    if (trackPointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (trackPointer) {
        window.removeEventListener('pointermove', onPointerMove)
        document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      }
    }
  }, [density, maxParticles, linkDistance, speed, drift, interactive, reduced])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
