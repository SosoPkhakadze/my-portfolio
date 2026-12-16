import { useEffect, useRef } from 'react'
import castle from '../assets/castle.webp'
import sky from '../assets/winter-sky.webp'
import forest from '../assets/forest.webp'
import library from '../assets/stacks.webp'
import village from '../assets/railnight.webp'
import morning from '../assets/morning.webp'
import sunrise from '../assets/sunrise.webp'
import grove from '../assets/grove.webp'
import reading from '../assets/reading.webp'
import cloister from '../assets/cloister.webp'
import court from '../assets/court.webp'
import dayVillage from '../assets/railday.webp'
import { Railway } from './Railway'
import { useTheme } from '../hooks/use-theme'

import observatory from '../assets/astral.webp'
import terrace from '../assets/solar.webp'

const scenes = {
  observatory: [observatory, terrace],
  castle: [castle, morning],
  forest: [forest, grove],
  library: [library, reading],
  village: [village, dayVillage],
  cloister: [cloister, court],
}

function Candles() {
  const lights = [
    [3, 22, 11],
    [7, 40, 7],
    [13, 14, 10],
    [19, 51, 6],
    [26, 23, 7],
    [32, 72, 9],
    [37, 45, 5],
    [83, 61, 5],
    [94, 33, 9],
    [96, 70, 10],
    [88, 16, 7],
    [5, 76, 6],
    [98, 49, 5],
    [28, 87, 5],
  ]
  return (
    <div className="wax">
      {lights.map(([x, y, w], i) => (
        <i
          key={i}
          style={{
            left: x + '%',
            top: y + '%',
            width: w,
            animationDelay: -i * 2.38 + 's',
            animationDuration: 5 + (i % 4) + 's',
          }}
        >
          <b />
        </i>
      ))}
    </div>
  )
}

export function Scene({ place, moving = false }: { place: keyof typeof scenes; moving?: boolean }) {
  const { theme } = useTheme()
  return (
    <div className={'scene ' + place} aria-hidden="true">
      <div className="landscape">
        <div className="tableau">
          {scenes[place].map((src, i) => (
            <picture key={src}>
              {place === 'castle' && <source media="(max-width: 767px)" srcSet={i === 0 ? sky : sunrise} />}
              <img
                className={i === 0 ? 'night-image' : 'day-image'}
                src={src}
                alt=""
                fetchPriority={
                  place === 'castle' ? (i === Number(theme === 'light') ? 'high' : 'auto') : 'low'
                }
                loading={place === 'castle' ? 'eager' : 'lazy'}
              />
            </picture>
          ))}
          {place === 'village' && <Railway day={theme === 'light'} moving={moving} />}
          {place === 'castle' && (
            <>
              <span className="lantern" />
              <span className="comet" />
            </>
          )}
        </div>
        {place === 'library' && <Candles />}
        {place === 'forest' && (
          <div className="wisps">
            {Array.from({ length: 24 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 7 + ((i * 59) % 86) + '%',
                  top: 43 + Math.sin(i * 1.64) * 31 + '%',
                  animationDelay: -i * 1.15 + 's',
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function Passage() {
  return (
    <div className="passage" aria-hidden="true">
      <div className="fog-bank" />
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" fill="none">
        <path pathLength="1" d="M-60 85 Q120 5 430 106 T1020 71 T1520 110" />
      </svg>
      <i />
    </div>
  )
}

// One transparent, frame-limited layer. In the library, drifting candle sparks replace the snow.
export function Weather({ enabled }: { enabled: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!ctx || !canvas) return
    const hall = document.querySelector('.history')!
    let width = 0,
      height = 0,
      frame = 0,
      last = 0
    const particles = Array.from({ length: 190 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() ** 2,
      phase: Math.random() * 6.28,
    }))
    function resize() {
      if (!canvas || !ctx) return
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio, 1.5)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }
    function animate(time: number) {
      if (!ctx) return
      frame = requestAnimationFrame(animate)
      if (time - last < 30) return
      const dt = Math.min(0.06, (time - last) / 1000)
      last = time
      ctx.clearRect(0, 0, width, height)
      const room = hall.getBoundingClientRect()
      const day = document.documentElement.classList.contains('light')
      const count = Math.min(particles.length, Math.round(width / 9))
      for (let i = 0; i < count; i++) {
        const p = particles[i]
        const y = height * p.y
        const inside = y > room.top && y < room.bottom
        const speed = 14 + p.z * 48
        p.y = (p.y + (dt * speed) / height + 1) % 1
        p.phase += dt * (0.35 + p.z)
        p.x = (p.x + ((6 + 13 * Math.sin(p.phase)) * dt) / width + 1) % 1
        if (inside && i % 2) continue
        ctx.globalAlpha = (0.23 + 0.36 * p.z + 0.15 * Math.cos(p.phase * 2)) * (inside ? 0.8 : 1)
        ctx.fillStyle = inside ? (day ? '#be792a' : '#ffbd56') : '#f3faff'
        ctx.beginPath()
        ctx.arc(width * p.x, y, 0.55 + 1.52 * p.z, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    function resume() {
      cancelAnimationFrame(frame)
      if (!document.hidden && !document.querySelector('.player[open]')) frame = requestAnimationFrame(animate)
    }
    if (!enabled) return
    resize()
    resume()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', resume)
    const observer = new MutationObserver(resume)
    const dialog = document.querySelector('.player')
    if (dialog) observer.observe(dialog, { attributes: true, attributeFilter: ['open'] })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', resume)
      ctx.clearRect(0, 0, width, height)
    }
  }, [enabled])
  return <canvas className="weather" aria-hidden="true" ref={ref} />
}
