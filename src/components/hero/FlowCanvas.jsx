import { useEffect, useRef } from 'react'
import { bgOf, fxOf, heatOf, lerp, rgb } from '../../lib/climate.js'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js'

/**
 * Full-bleed canvas of drifting air currents.
 * Hot rooms: slow, turbulent, rising orange streaks.
 * Cool rooms: fast, smooth, icy blue streaks. Pointer movement parts the flow.
 */
export default function FlowCanvas({ temp }) {
  const canvasRef = useRef(null)
  const tempRef = useRef(temp)
  const reduced = usePrefersReducedMotion()

  // Keep the latest temperature available to the animation loop without restarting it.
  tempRef.current = temp

  useEffect(() => {
    const cv = canvasRef.current
    const ctx = cv.getContext('2d')
    const host = cv.parentElement
    const mouse = { x: -999, y: -999 }
    let W = 0
    let H = 0
    let parts = []
    let time = 0
    let running = true
    let raf

    const spawn = () => {
      const x = Math.random() * W
      const y = Math.random() * H
      return { x, y, px: x, py: y }
    }

    const resize = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width
      H = r.height
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      parts = Array.from({ length: Math.round(Math.min(280, (W * H) / 6000)) }, spawn)
      ctx.fillStyle = rgb(bgOf(tempRef.current))
      ctx.fillRect(0, 0, W, H)
    }

    const tick = () => {
      const t = tempRef.current
      const heat = heatOf(t)
      const fx = fxOf(t)
      time += 0.004

      ctx.fillStyle = rgb(bgOf(t), 0.09)
      ctx.fillRect(0, 0, W, H)
      ctx.lineWidth = 1.4
      ctx.lineCap = 'round'
      ctx.strokeStyle = rgb(fx, 0.6)

      const turb = 0.35 + heat * 1.9
      const base = 0.2 - heat * 1.45
      const speed = lerp(2.5, 1.1, heat)

      ctx.beginPath()
      for (const p of parts) {
        const f = Math.sin(p.x * 0.0035 + time * 1.3) * turb + Math.cos(p.y * 0.0048 - time) * turb * 0.8
        const ang = base + f * 0.7
        let vx = Math.cos(ang) * speed
        let vy = Math.sin(ang) * speed

        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 14000) {
          const k = (1 - d2 / 14000) * 3
          const d = Math.sqrt(d2) || 1
          vx += (dx / d) * k
          vy += (dy / d) * k
        }

        p.px = p.x
        p.py = p.y
        p.x += vx
        p.y += vy

        if (p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) {
          const s = spawn()
          if (heat > 0.5) s.y = H + 5
          else s.x = -5
          p.x = p.px = s.x
          p.y = p.py = s.y
          continue
        }
        ctx.moveTo(p.px, p.py)
        ctx.lineTo(p.x, p.y)
      }
      ctx.stroke()
    }

    const loop = () => {
      if (running) tick()
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const r = cv.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = mouse.y = -999
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => (running = e.isIntersecting))
    io.observe(cv)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)

    if (reduced) {
      for (let i = 0; i < 220; i++) tick() // paint one still frame, no loop
    } else {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
}
