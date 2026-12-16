import { useEffect, useRef } from 'react'

// Coordinates are measured on the illustrated bridge, not on the browser viewport.
function drawTrain(ctx: CanvasRenderingContext2D, time: number, day: boolean) {
  const track = day ? { left: 713, right: 1596, y: 501 } : { left: 702, right: 1594, y: 501 }
  const steel = day ? '#172131' : '#08121e'
  const length = 414
  const route = track.right - track.left + length
  const engine = track.left + ((time * 58 + 532) % route)
  const rail = track.y
  const box = (x: number, y: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c
    ctx.fillRect(x, y, w, h)
  }
  function disk(x: number, y: number, r: number, col: string) {
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  function wheel(x: number, r: number) {
    disk(x, -r, r, steel)
    disk(x, -r, r - 0.6, '#a49279')
    disk(x, -r, r - 1.4, steel)
    disk(x, -r, 1, '#bd9a60')
    disk(
      x + Math.cos((time * 58) / r) * (r * 0.53),
      -r + Math.sin((time * 58) / r) * (r * 0.53),
      0.78,
      '#ddd2b4',
    )
  }
  ctx.clearRect(track.left - 1, rail - 131, track.right - track.left + 2, 133)
  ctx.save()
  ctx.translate(0, rail)
  // Track terminates behind the turret and inside the far tunnel.
  ctx.beginPath()
  ctx.rect(track.left, -130, track.right - track.left, 131)
  ctx.clip()
  ctx.translate(engine, 0)
  ctx.fillStyle = steel
  box(-407, -8, 406, 3, steel)
  for (let car = 0; car < 3; car++) {
    ctx.save()
    ctx.translate(-405 + car * 95, 0)
    box(0, -24, 91, 18, '#591e19')
    box(0, -12, 91, 4, '#7c2522')
    box(0, -22, 91, 1, '#ba8758')
    box(0, -10, 91, 0.8, '#be8652')
    box(0, -27, 91, 4, '#131b26')
    box(3, -28, 85, 1.4, '#748891')
    for (let i = 0; i < 11; i++) {
      const x = 4 + i * 7.65
      ctx.shadowBlur = day ? 0 : 6
      ctx.shadowColor = '#ff9816'
      box(x, -20, 5.4, 6.4, day ? '#89a6b3' : (i + car) % 5 ? '#ffc57a' : '#d97634')
      ctx.shadowBlur = 0
      box(x, -20, 5.4, 1, day ? '#f6f5ec' : '#ffdea3')
      if ((car + i) % 3 === 2) box(x + 1, -16, 2.4, 2.4, steel)
    }
    for (const ax of [7, 16, 76, 84]) wheel(ax, 4)
    ctx.restore()
  }
  // Coal tender, cab, cylindrical boiler, pistons and headlamp.
  box(-119, -21, 38, 15, '#3d1618')
  box(-116, -24, 29, 4, steel)
  box(-115, -17, 30, 1, '#c8934d')
  for (const ax of [-113, -104, -88]) wheel(ax, 4)
  box(-77, -30, 22, 21, '#831b14')
  box(-79, -32, 26, 3, steel)
  box(-78, -33, 22, 1, '#9c9488')
  box(-73, -26, 6, 8, '#ffac4d')
  box(-65, -26, 6, 8, '#ffd996')
  box(-56, -25, 49, 16, steel)
  box(-55, -24, 45, 2, day ? '#738996' : '#324562')
  box(-77, -11, 76, 3, '#891c14')
  for (const ax of [-52, -39, -26]) box(ax, -25, 1, 14, '#b68753')
  for (const ax of [-70, -54, -38, -22]) wheel(ax, 7)
  for (const ax of [-11, -4]) wheel(ax, 3.6)
  box(-73 + Math.cos((time * 58) / 7) * 3, -7 + Math.sin((time * 58) / 7) * 3, 54, 1.4, '#d9c2a1')
  box(-42, -29, 9, 5, steel)
  box(-41, -30, 7, 1, '#e8b361')
  box(-19, -35, 7, 11, steel)
  box(-21, -36, 11, 3, '#392c28')
  box(-21, -34, 11, 1, '#c4945b')
  const glow = ctx.createRadialGradient(-4, -17, 1, 0, -17, day ? 9 : 23)
  glow.addColorStop(0, '#fff3c5')
  glow.addColorStop(0.15, '#ffbb4599')
  glow.addColorStop(1, '#f8b06100')
  ctx.fillStyle = glow
  ctx.fillRect(-24, -40, 50, 46)
  disk(-5, -17, 2.4, '#fff6d9')
  // Each exhaust pulse originates at the stack, then drifts independently in the wind.
  for (let i = 0; i < 38; i++) {
    const age = ((time * 8 + i) % 38) / 8
    const x = -15 - age * 71 + Math.sin(i * 8) * age * 3
    const y = -36 - 18 * Math.sqrt(age) - age * 4 + Math.sin(i * 7 + age) * age * 2.3
    if (engine - 15 - age * 58 < track.left) continue
    const size = 6 + age * 6 + 2 * Math.sin(i * 3)
    const cloud = ctx.createRadialGradient(x, y, 0, x, y, size)
    const density = (1 - age / 4.75) * 0.57
    cloud.addColorStop(0, day ? 'rgba(75,69,70,' + density + ')' : 'rgba(203,218,227,' + density + ')')
    cloud.addColorStop(1, day ? 'rgba(111,112,119,0)' : 'rgba(162,183,220,0)')
    ctx.fillStyle = cloud
    ctx.fillRect(x - size, y - size, size * 2, size * 2)
  }
  ctx.restore()
}

export function Railway({ day, moving }: { day: boolean; moving: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = ref.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    let frame = 0,
      time = 0,
      last = 0
    drawTrain(ctx, 0, day)
    if (!moving) return
    const step = (t: number) => {
      frame = requestAnimationFrame(step)
      if (t - last < 30) return
      time += Math.min(0.07, (t - last) / 1000)
      last = t
      drawTrain(ctx, time, day)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(step)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [day, moving])
  return <canvas className="train" ref={ref} width="1672" height="941" aria-hidden="true" />
}
