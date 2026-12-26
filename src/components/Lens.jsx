import { useEffect, useRef } from 'react'

// The hero "microscope": a blood film on top, the data view under the lens.
export default function Lens() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Seeded random so the slide looks the same on every visit
    let seed = 7
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647

    let size = 0
    let cells = []
    let frame = 0
    let raf = 0
    const lens = { x: 0, y: 0 }
    let pointer = null

    const build = () => {
      seed = 7
      cells = []
      const gap = size / 6.4
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const white = (row === 2 && col === 2) || (row === 5 && col === 4)
          cells.push({
            x: col * gap + (row % 2) * gap * 0.5 + (rand() - 0.5) * gap * 0.45 - gap * 0.3,
            y: row * gap * 0.92 + (rand() - 0.5) * gap * 0.45 - gap * 0.2,
            r: gap * (white ? 0.6 : 0.4 + rand() * 0.07),
            p: rand() * Math.PI * 2,
            white,
          })
        }
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = canvas.clientWidth
      canvas.width = canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
      lens.x = size * 0.62
      lens.y = size * 0.55
      if (still) draw()
    }

    const circle = (x, y, r) => {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
    }

    const draw = () => {
      const t = frame * 0.008
      const pos = cells.map((c) => ({
        ...c,
        x: c.x + Math.sin(t + c.p) * 4,
        y: c.y + Math.cos(t * 0.8 + c.p) * 4,
      }))

      // Layer 1: stained blood film
      ctx.fillStyle = '#f6edf3'
      ctx.fillRect(0, 0, size, size)
      for (const c of pos) {
        if (c.white) {
          circle(c.x, c.y, c.r)
          ctx.fillStyle = '#e3d4ee'
          ctx.fill()
          ctx.fillStyle = '#5b3fa8'
          for (let i = 0; i < 3; i++) {
            const a = c.p + i * 2.1
            circle(c.x + Math.cos(a) * c.r * 0.34, c.y + Math.sin(a) * c.r * 0.34, c.r * 0.34)
            ctx.fill()
          }
        } else {
          const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r)
          g.addColorStop(0, '#f8dde6')
          g.addColorStop(0.55, '#e98aa6')
          g.addColorStop(1, '#d9668a')
          circle(c.x, c.y, c.r)
          ctx.fillStyle = g
          ctx.fill()
        }
      }

      // Move the lens: follow the pointer, or wander on its own
      const goal = pointer ?? {
        x: size / 2 + Math.sin(t * 0.55) * size * 0.2,
        y: size / 2 + Math.sin(t * 0.83) * size * 0.17,
      }
      if (!still) {
        lens.x += (goal.x - lens.x) * 0.08
        lens.y += (goal.y - lens.y) * 0.08
      }
      const R = size * 0.23

      // Layer 2: the same cells seen as connected data points
      ctx.save()
      circle(lens.x, lens.y, R)
      ctx.clip()
      ctx.fillStyle = '#1c1b3a'
      ctx.fillRect(0, 0, size, size)
      ctx.lineWidth = 1
      const near = pos.filter((c) => Math.hypot(c.x - lens.x, c.y - lens.y) < R * 1.5)
      ctx.strokeStyle = 'rgba(122,196,235,0.45)'
      for (let i = 0; i < near.length; i++) {
        for (let j = i + 1; j < near.length; j++) {
          if (Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y) < size / 5) {
            ctx.beginPath()
            ctx.moveTo(near[i].x, near[i].y)
            ctx.lineTo(near[j].x, near[j].y)
            ctx.stroke()
          }
        }
      }
      for (const c of near) {
        circle(c.x, c.y, c.r)
        ctx.strokeStyle = c.white ? '#ff8fab' : 'rgba(184,170,240,0.55)'
        ctx.stroke()
        circle(c.x, c.y, c.white ? 5 : 3)
        ctx.fillStyle = c.white ? '#ff8fab' : '#8fd3ff'
        ctx.fill()
        if (c.white) ctx.strokeRect(c.x - c.r - 5, c.y - c.r - 5, c.r * 2 + 10, c.r * 2 + 10)
      }
      ctx.restore()

      circle(lens.x, lens.y, R)
      ctx.lineWidth = 6
      ctx.strokeStyle = '#ffffff'
      ctx.stroke()
    }

    const loop = () => {
      frame++
      draw()
      raf = requestAnimationFrame(loop)
    }

    const move = (e) => {
      const box = canvas.getBoundingClientRect()
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top }
      if (still) {
        lens.x = pointer.x
        lens.y = pointer.y
        draw()
      }
    }
    const leave = () => (pointer = null)

    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerdown', move)
    canvas.addEventListener('pointerleave', leave)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    if (!still) loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerdown', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <figure className="mx-auto w-full max-w-[520px]">
      <div className="eyepiece">
        <canvas
          ref={ref}
          className="block aspect-square w-full cursor-crosshair touch-pan-y rounded-full"
          role="img"
          aria-label="A moving blood film. A lens passes over it and shows the cells as connected data points."
        />
      </div>
      <figcaption className="mt-4 text-center text-sm text-ink/60">
        Move across the slide to see the data underneath.
      </figcaption>
    </figure>
  )
}
