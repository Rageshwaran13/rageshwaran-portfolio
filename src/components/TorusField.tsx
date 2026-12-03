import { useEffect, useRef } from "react"
import { orbits } from "../data"
import { Icon } from "../icons"

export function TorusField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const parent = canvas.parentElement
    if (!parent) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    let angle = 0.6
    const pointer = { x: 0, y: 0 }

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = parent.clientWidth
      const height = parent.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const cx = width * 0.52
      const cy = height * 0.5
      const scale = Math.min(width, height) * 0.2

      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 2.4)
      glow.addColorStop(0, "rgba(139, 92, 246, 0.38)")
      glow.addColorStop(0.45, "rgba(88, 28, 196, 0.12)")
      glow.addColorStop(1, "rgba(88, 28, 196, 0)")
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, scale * 2.4, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(-0.35)
      ctx.strokeStyle = "rgba(167, 139, 250, 0.28)"
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.ellipse(0, 0, scale * 2.15, scale * 1.15, 0, 0.2, Math.PI * 1.35)
      ctx.stroke()
      ctx.restore()

      const tilt = 1.05
      const yaw = angle
      const cosT = Math.cos(tilt)
      const sinT = Math.sin(tilt)
      const cosY = Math.cos(yaw)
      const sinY = Math.sin(yaw)
      const major = 1.35
      const minor = 0.52
      const dots: { x: number; y: number; z: number; light: number }[] = []

      for (let i = 0; i < 110; i += 1) {
        const u = (i / 110) * Math.PI * 2
        for (let j = 0; j < 32; j += 1) {
          const v = (j / 32) * Math.PI * 2
          const tubeX = Math.cos(v)
          const tubeY = Math.sin(v)
          const x = (major + minor * tubeX) * Math.cos(u)
          const y = minor * tubeY
          const z = (major + minor * tubeX) * Math.sin(u)

          const y1 = y * cosT - z * sinT
          const z1 = y * sinT + z * cosT
          const x2 = x * cosY + z1 * sinY
          const z2 = -x * sinY + z1 * cosY

          const nx = tubeX * Math.cos(u)
          const ny = tubeY
          const nz = tubeX * Math.sin(u)
          const ny1 = ny * cosT - nz * sinT
          const nz1 = ny * sinT + nz * cosT
          const nx2 = nx * cosY + nz1 * sinY
          const nz2 = -nx * sinY + nz1 * cosY
          const light = Math.max(0.08, nx2 * 0.35 + ny1 * 0.75 + nz2 * 0.45)

          dots.push({ x: x2, y: y1, z: z2, light })
        }
      }

      dots.sort((a, b) => a.z - b.z)
      for (const dot of dots) {
        const depth = 3.4 / (3.4 + dot.z)
        const px = cx + dot.x * scale * depth + pointer.x * 8
        const py = cy + dot.y * scale * depth + pointer.y * 8
        const radius = (0.7 + dot.light * 1.7) * depth
        const alpha = 0.18 + dot.light * 0.82
        ctx.beginPath()
        ctx.fillStyle = `rgba(${190 + dot.light * 50}, ${150 + dot.light * 70}, 255, ${alpha})`
        ctx.arc(px, py, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const observer = new ResizeObserver(() => draw())
    observer.observe(parent)

    const onMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      pointer.x = (event.clientX - rect.left) / rect.width - 0.5
      pointer.y = (event.clientY - rect.top) / rect.height - 0.5
    }
    parent.addEventListener("pointermove", onMove)

    const tick = () => {
      angle += 0.004
      draw()
      frame = requestAnimationFrame(tick)
    }

    if (reduce) draw()
    else frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      parent.removeEventListener("pointermove", onMove)
    }
  }, [])

  return (
    <div className="torus">
      <canvas ref={canvasRef} className="torus-canvas" aria-hidden="true" />
      <ul className="chips" aria-label="Focus areas">
        {orbits.map((item) => (
          <li key={item.label} className={`chip chip-${item.place}`}>
            <span className="chip-icon">
              <Icon name={item.icon} />
            </span>
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
