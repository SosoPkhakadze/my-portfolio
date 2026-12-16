import { useEffect, useRef } from 'react'

// Each shell rises from the valley. Its fragments follow separate drag and gravity curves.
const score = [
  [0, 0.18, 0.23, 1, 0],
  [0.44, 0.82, 0.21, 0.95, 1],
  [1.32, 0.23, 0.29, 0.68, 2],
  [1.54, 0.77, 0.25, 0.69, 2],
  [1.85, 0.12, 0.17, 0.68, 1],
  [2.47, 0.85, 0.32, 0.94, 0],
  [3.2, 0.24, 0.18, 1.08, 3],
  [3.93, 0.81, 0.15, 0.76, 2],
  [4.1, 0.14, 0.34, 0.65, 2],
  [4.75, 0.74, 0.34, 0.59, 1],
  [5, 0.26, 0.35, 0.61, 1],
  [5.46, 0.16, 0.22, 1.1, 3],
  [5.69, 0.84, 0.23, 1.12, 3],
  [5.88, 0.49, 0.43, 0.76, 0],
]
const colours = [
  ['#fff4c1', '#ffa23e', '#ffdf89'],
  ['#8deaff', '#62b9ff', '#f6ffff'],
  ['#ff91a3', '#ff386a', '#ffdc76'],
  ['#fff9c5', '#ffcb6c', '#fff0ae'],
]
const balloons = [
  ['#922e23', '#ffcc75'],
  ['#12505c', '#f5c272'],
  ['#482857', '#daa365'],
  ['#1b426b', '#f6dfaa'],
]

// Paint curved fabric panels, rim lighting, ropes, pennants and basket in local coordinates.
function aerostat(g: CanvasRenderingContext2D, size: number, phase: number, palette: number) {
  g.save()
  g.scale(size / 100, size / 100)
  g.rotate(Math.sin(phase) * 0.067)
  const [fabric, trim] = balloons[palette]
  const shape = new Path2D('M-14 58 C-21 36 -51 24 -51 -11 C-51 -69 51 -69 51 -11 C51 24 21 36 14 58Z')
  const line = (d: string, c: string, w: number) => {
    g.strokeStyle = c
    g.lineWidth = w
    g.stroke(new Path2D(d))
  }
  g.save()
  g.clip(shape)
  g.fillStyle = fabric
  g.fill(shape)
  for (let i = -5; i < 5; i++) {
    const a = Math.sin(i * 0.314),
      b = Math.sin((i + 1) * 0.314)
    g.beginPath()
    g.moveTo(a * 6, -55)
    g.bezierCurveTo(a * 95, -40, a * 39, 27, a * 14, 58)
    g.lineTo(b * 14, 58)
    g.bezierCurveTo(b * 39, 27, b * 95, -40, b * 6, -55)
    g.closePath()
    g.fillStyle = i % 2 ? fabric : trim
    g.fill()
    g.strokeStyle = '#41220c66'
    g.lineWidth = 0.8
    g.stroke()
  }
  for (const offset of [-25, 9]) {
    g.save()
    g.translate(0, offset)
    line('M-54 -6Q0 18 54 -6', fabric, 10)
    line('M-54 -8Q0 16 54 -8M-54 -3Q0 21 54 -3', '#ffd98b', 1.8)
    for (let i = -2; i <= 2; i++)
      line('M' + (i * 20 - 10) + ' ' + (7 - i * i * 1.7) + 'q10 12 20 0', trim, 1.35)
    g.restore()
  }
  const sheen = g.createRadialGradient(-23, -26, 2, -20, -23, 74)
  sheen.addColorStop(0, '#fff2cb91')
  sheen.addColorStop(0.47, '#ffcc630d')
  sheen.addColorStop(1, '#280c08be')
  g.fillStyle = sheen
  g.fill(shape)
  g.restore()
  g.strokeStyle = '#472f1b'
  g.lineWidth = 0.72
  g.stroke(shape)
  line('M-14 57L-9 72M14 57L9 72M-6 57L-4 72M6 57L4 72', '#453820', 1.3)
  line('M-14 56H14', trim, 3.4)
  g.fillStyle = '#622e16'
  g.fillRect(-9, 71, 18, 12)
  line('M-10 72H10 M-8 79H8', '#cb8433', 2)
  for (const side of [-1, 1]) {
    g.fillStyle = fabric
    g.beginPath()
    g.moveTo(side * 13, 56)
    g.lineTo(side * 15 + 9 * Math.cos(phase), 69)
    g.lineTo(side * 9, 61)
    g.fill()
  }
  g.restore()
}

export function SkyShow({
  day,
  run,
  enabled,
  still,
}: {
  day: boolean
  run: number
  enabled: boolean
  still: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const last = useRef(0)
  useEffect(() => {
    const el = ref.current
    const g = el?.getContext('2d')
    if (!el || !g || (enabled ? !run || run === last.current : !still)) return
    last.current = run
    const w = el.clientWidth,
      h = el.clientHeight
    const compact = w < 910
    const dpr = Math.min(devicePixelRatio, 1.65)
    el.width = w * dpr
    el.height = h * dpr
    g.scale(dpr, dpr)
    const start = performance.now()
    const rand = (n: number) => {
      const noise = Math.sin(n * 137.739 + 0.75) * 40542.651
      return noise - Math.floor(noise)
    }
    let id = 0
    const unit = Math.min(h * 0.235, w * 0.17)
    const halo = (x: number, y: number, r: number, c: string) => {
      const glow = g.createRadialGradient(x, y, 0, x, y, r)
      glow.addColorStop(0, c)
      glow.addColorStop(1, c + '00')
      g.fillStyle = glow
      g.fillRect(x - r, y - r, r * 2, r * 2)
    }
    function fireworks(t: number) {
      g.globalCompositeOperation = 'lighter'
      g.lineCap = 'round'
      for (const [delay, u, v, amp, type] of score) {
        const age = t - delay - 0.74
        if (age < -0.74 || age > 2.65) continue
        const x = w * u,
          y = h * (compact ? 0.4 + v * 0.53 : v + 0.03)
        const tx = x + (w * 0.5 - x) * 0.24,
          ty = h * (compact ? 0.77 : 0.57)
        const colour = colours[type]
        if (age < 0.18) {
          for (let i = 0; i < 38; i++) {
            const f = 1 + (age - i * 0.006) / 0.74
            if (f < 0 || f > 1) continue
            const px = tx + (x - tx) * f
            const py = y + (ty - y) * (1 - f) ** 1.38
            g.globalAlpha = 1 - i / 38
            g.fillStyle = i % 2 ? '#ffffde' : '#ffac46'
            g.fillRect(px + rand(i) * i * 0.11, py, 2.1, 3.7)
            if (i === 0) halo(px, py, 13, '#ffc568')
          }
        }
        if (age < 0) continue
        g.globalAlpha = 0.7 * Math.max(0, 1 - age * 2)
        halo(x, y, unit * 0.96, colour[1])
        const count = type === 2 ? 105 : 162
        const drag = type === 3 ? 1.55 : 2.05
        for (let i = 0; i < count; i++) {
          const seed = i + 99 * u
          const theta = (6.283 * i) / count + rand(seed) * 0.035
          const radius =
            unit *
            amp *
            (type === 2 && i % 3 ? 0.92 + rand(seed * 9) * 0.07 : 0.12 + 0.93 * Math.sqrt(rand(seed * 8)))
          const life = (type === 3 ? 2.48 : 1.8) * (0.52 + 0.48 * rand(seed * 4))
          if (age > life) continue
          const fade = 1 - age / life
          const a = radius * Math.cos(theta),
            b = radius * Math.sin(theta)
          const pos = (s: number) => 1 - Math.exp(-s * drag)
          const gravity = unit * (type === 3 ? 0.22 : 0.14)
          const tail = Math.max(0, age - (type === 3 ? 0.46 : 0.155) * (0.5 + rand(seed + 0.37)))
          const endX = x + a * pos(age),
            endY = y + b * pos(age) + gravity * age * age
          g.globalAlpha = Math.min(1, fade * 2.3) * (0.54 + 0.45 * Math.cos(age * 14 + seed) ** 2)
          g.strokeStyle = colour[i % 3]
          const brightness = g.globalAlpha
          const parts = type === 3 ? 5 : 3
          // A hot, short core and a cooler fading tail follow the ballistic trajectory.
          for (let j = 0; j < parts; j++) {
            const t0 = tail + ((age - tail) * j) / parts
            const t1 = tail + ((age - tail) * (j + 1)) / parts
            const fraction = (j + 1) / parts
            g.globalAlpha = brightness * fraction
            g.lineWidth = (compact ? 1.5 : 2.2) * fraction
            g.beginPath()
            g.moveTo(x + a * pos(t0), y + b * pos(t0) + gravity * t0 * t0)
            g.lineTo(x + a * pos(t1), y + b * pos(t1) + gravity * t1 * t1)
            g.stroke()
          }
          if (i % 3 === 0) halo(endX, endY, compact ? 2.6 : 6.3, colour[0])
          if (i % 4 === 0) {
            g.fillStyle = '#fff7c8'
            g.fillRect(endX - 0.8, endY - 0.8, 1.6, 1.6)
          }
          if (i % 6 === 0 && age > 0.5) {
            g.fillStyle = '#ffe9b0'
            g.fillRect(endX + 3 * Math.sin(seed), endY + 12 * rand(seed), 1.8, 1.8)
          }
        }
      }
    }
    function festival(t: number) {
      g.globalCompositeOperation = 'source-over'
      const scale = Math.min(w * 0.12, h * 0.125)
      for (let i = 0; i < 13; i++) {
        const f = (t - i * 0.38) / 7.35
        if (f < 0 || f > 1) continue
        const depth = 0.38 + (0.68 * i) / 12
        const x = (i % 2 ? 0.79 : 0.18) + 0.089 * Math.sin(phase(i) + f * 3) + Math.sin(f * 7 + i) * 0.026
        const y = (compact ? 0.8 : 0.61) - f * (compact ? 1.1 : 0.89)
        g.save()
        g.translate(w * x, h * y)
        g.globalAlpha =
          Math.min(1, f * 10) *
          (0.75 + depth * 0.23) *
          (compact ? Math.min(1, Math.max(0, (y - 0.31) * 9)) : 1)
        aerostat(g, scale * depth, i + t * 1.8, i % 4)
        g.restore()
      }
      for (let i = 0; i < 160; i++) {
        const f = (t - (i % 24) * 0.21) / 6
        if (f < 0 || f > 1) continue
        const x =
          w * (i % 2 ? 0.19 : 0.8) + scale * (Math.sin(i) * 1.72 + Math.sin(i + f * 12) * 0.29 + f * 0.68)
        const y = h * ((compact ? 0.75 : 0.6) - f * (0.55 + rand(i) * 0.45))
        g.globalAlpha = Math.sin(Math.PI * f)
        g.fillStyle = i % 5 === 0 ? '#ffbd27' : balloons[i % 4][0]
        g.fillRect(x, y, 2.6, 5 * Math.sin(f * 12 + i))
      }
    }
    function phase(i: number) {
      return i * 2.2
    }
    function step(now: number) {
      const t = (now - start) / 1000
      g.clearRect(0, 0, w, h)
      if (t > (day ? 12 : 9.4)) return
      if (day) festival(t)
      else fireworks(t)
      id = requestAnimationFrame(step)
    }
    if (enabled) id = requestAnimationFrame(step)
    else if (day) festival(3.75)
    else fireworks(6.98)
    return () => {
      cancelAnimationFrame(id)
      g.clearRect(0, 0, w, h)
    }
  }, [day, run, enabled, still])
  return <canvas className="sky-show" ref={ref} aria-hidden="true" />
}
