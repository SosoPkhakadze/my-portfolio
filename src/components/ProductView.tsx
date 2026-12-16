import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, ChevronsLeftRight, Play, Volume2, X } from 'lucide-react'
import mirror from '../assets/looking-glass.webp'
import letter from '../assets/archive-desk.webp'
import { projects } from '../work'

const image = (file: string) => import.meta.env.BASE_URL + 'work/' + file
const screens = [
  ['today', 'Daily plan'],
  ['food', 'Food log'],
  ['workout', 'Workout'],
  ['progress', 'Progress'],
]

function Epoch() {
  const [slide, setSlide] = useState(0)
  const start = useRef<number | null>(null)
  const swiped = useRef(false)
  const step = (n: number) => setSlide((v) => (v + n + screens.length) % screens.length)
  return (
    <div className="art epoch" role="group" aria-label="EPOCH screenshots">
      <div
        className="screens"
        aria-live="polite"
        onPointerDown={(e) => {
          swiped.current = false
          start.current = e.clientX
        }}
        onPointerCancel={() => {
          start.current = null
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - (start.current ?? e.clientX)
          start.current = null
          if (Math.abs(dx) > 36) {
            swiped.current = true
            step(dx > 0 ? -1 : 1)
          }
        }}
        onClickCapture={(e) => {
          if (e.detail && swiped.current) {
            e.stopPropagation()
            swiped.current = false
          }
        }}
      >
        <button
          className="handset-step prev-slide"
          aria-label="Show screen on the left"
          tabIndex={-1}
          onClick={() => step(-1)}
        />
        <button
          className="handset-step next-slide"
          aria-label="Show screen on the right"
          tabIndex={-1}
          onClick={() => step(1)}
        />
        <svg
          className="track-orbit"
          viewBox="-250 -200 500 400"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle r="230" strokeWidth="1.2" />
          <circle r="224" strokeWidth="7" strokeDasharray="1 4.864" />
          <circle r="216" />
          <circle r="192" />
          {['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].map((hour, i) => (
            <text
              key={hour}
              textAnchor="middle"
              fontSize="15"
              fontFamily="Georgia"
              fill="currentColor"
              stroke="none"
              y="-199"
              transform={'rotate(' + i * 30 + ')'}
            >
              {hour}
            </text>
          ))}
          <ellipse rx="242" ry="119" transform="rotate(-26)" />
          <ellipse rx="242" ry="119" transform="rotate(26)" />
          <circle r="5" cx="-183" cy="-72" fill="currentColor" />
          <circle r="3" cx="124" cy="-142" fill="currentColor" />
        </svg>
        {screens.map(([file, label], i) => {
          const pos = (i - slide + screens.length) % screens.length
          return (
            <img
              key={file}
              className="handset"
              data-slide={pos}
              src={image(file + '.webp')}
              alt={pos === 0 ? label : ''}
              draggable="false"
              width="440"
              height="900"
            />
          )
        })}
      </div>
      <div className="screen-picker">
        <button className="previous circle" aria-label="Previous EPOCH screen" onClick={() => step(-1)}>
          <ChevronLeft />
        </button>
        <div className="view-names">
          {screens.map(([file, label], i) => (
            <button key={file} onClick={() => setSlide(i)} aria-pressed={i === slide}>
              {label}
            </button>
          ))}
        </div>
        <button className="next circle" aria-label="Next EPOCH screen" onClick={() => step(1)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}

function Glimser() {
  const [amount, setAmount] = useState(49)
  return (
    <div className="mirror">
      <img className="frame" src={mirror} alt="" loading="lazy" />
      <div className="art glimser" role="group" aria-label="Glimser virtual try-on comparison">
        <img
          src={image('before.jpg')}
          width="600"
          height="803"
          alt="Original outfit with white shirt and blue jeans"
        />
        <img
          src={image('after.jpg')}
          width="600"
          height="803"
          alt="The same person trying on a green dress"
          style={{ clipPath: 'inset(0 0 0 ' + amount + '%)' }}
        />
        <div aria-hidden="true" className="fit-labels">
          <span style={{ opacity: amount > 24 ? 1 : 0 }}>Original</span>
          <span style={{ opacity: amount < 72 ? 1 : 0 }}>Try-on</span>
        </div>
        <div className="seam" style={{ left: amount + '%' }}>
          <span className="circle">
            <ChevronsLeftRight />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={amount}
          aria-label="Compare original photo and virtual try-on"
          aria-valuetext={amount + '% original outfit'}
          onChange={(e) => setAmount(Number(e.currentTarget.value))}
        />
      </div>
    </div>
  )
}

const films = [
  { id: 'citrus', name: 'Citrus 03', kind: 'Drink launch' },
  { id: 'mile', name: 'Mile Zero', kind: 'Running club' },
  { id: 'still', name: 'Still', kind: 'Skincare' },
  { id: 'ember', name: 'Ember Pizza', kind: 'Recruitment' },
  { id: 'tilt', name: 'Tilt', kind: 'Home lighting' },
] as const

function Studio() {
  const sequence = useRef(false)
  const [current, setCurrent] = useState(0)
  const [error, setError] = useState(false)
  const player = useRef<HTMLDialogElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const captions = useRef<HTMLTrackElement>(null)
  const active = films[current]
  const strip = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  useEffect(() => {
    const row = strip.current
    if (!row) return
    function update() {
      if (!row) return
      const start = row.scrollLeft < 2
      const end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2
      setEdges((previous) => (previous.start === start && previous.end === end ? previous : { start, end }))
    }
    const resize = new ResizeObserver(update)
    resize.observe(row)
    row.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      row.removeEventListener('scroll', update)
      resize.disconnect()
    }
  }, [])
  function shift(direction: number) {
    const row = strip.current
    if (!row) return
    const cards = row.querySelectorAll('button')
    if (cards.length < 2) return
    row.scrollBy({ left: direction * (cards[1].offsetLeft - cards[0].offsetLeft) })
  }

  function watch(index: number) {
    const clip = films[index]
    const el = film.current
    const panel = player.current
    if (!el || !panel || !captions.current) return
    setError(false)
    setCurrent(index)
    const keepCaptions = captions.current.track.mode === 'showing'
    if (!panel.open) panel.showModal()
    el.pause()
    el.poster = image(clip.id + '.jpg')
    el.src = image(clip.id + '.mp4')
    captions.current.src = image(clip.id + '.vtt')
    captions.current.track.mode = keepCaptions ? 'showing' : 'hidden'
    // Keep play inside the real click or key press for browsers with autoplay restrictions.
    el.play().catch((e: DOMException) => {
      if (e.name !== 'AbortError' && e.name !== 'NotAllowedError' && panel.open) setError(true)
    })
  }
  function stop() {
    sequence.current = false
    const el = film.current
    if (!el) return
    el.pause()
    el.removeAttribute('src')
    captions.current?.removeAttribute('src')
    el.load()
  }
  return (
    <>
      <div className="browse-films">
        <button
          aria-label="Previous ad posters"
          aria-controls="posters"
          type="button"
          disabled={edges.start}
          onClick={() => shift(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          aria-label="Next ad posters"
          aria-controls="posters"
          type="button"
          disabled={edges.end}
          onClick={() => shift(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div
        ref={strip}
        className="film-gallery"
        id="posters"
        role="group"
        aria-label="Chargegrove concept ads"
      >
        {films.map((clip, i) => (
          <button
            type="button"
            key={clip.id}
            className="poster"
            aria-haspopup="dialog"
            aria-label={'Play ' + clip.name + ' with sound, 15 seconds'}
            onClick={() => watch(i)}
          >
            <span className="print">
              <img loading="lazy" width="648" height="1152" src={image(clip.id + '.jpg')} alt="" />
              <span className="transport">
                <span className="start">
                  <Play fill="currentColor" size={15} strokeWidth={1.3} />
                </span>
                <span className="runtime">
                  <Volume2 size={15} strokeWidth={1.65} />
                  0:15
                </span>
              </span>
            </span>
            <span className="film-title">{clip.name}</span>
            <span className="film-kind">{clip.kind}</span>
          </button>
        ))}
      </div>
      <button
        className="ticket"
        aria-haspopup="dialog"
        onClick={() => {
          sequence.current = true
          watch(0)
        }}
      >
        <Play size={16} fill="currentColor" /> Play all five <span>1:15</span>
      </button>
      <dialog
        className="player"
        ref={player}
        aria-labelledby="clip-title"
        onClose={stop}
        onClick={(e) => {
          if (e.target === player.current) player.current.close()
        }}
        onKeyDown={(e) => {
          if (e.target === film.current) return
          if (e.key === 'ArrowLeft') watch((current + films.length - 1) % films.length)
          if (e.key === 'ArrowRight') watch((current + 1) % films.length)
        }}
      >
        <div className="player-body">
          <div className="player-title">
            <strong id="clip-title" aria-live="polite">
              {active.name}
            </strong>
            <button
              className="plain"
              type="button"
              aria-label="Close film"
              onClick={() => player.current?.close()}
            >
              <X />
            </button>
          </div>
          <video
            ref={film}
            aria-label={active.name + ' concept ad'}
            controls
            playsInline
            preload="none"
            onEnded={() => {
              if (sequence.current && current < films.length - 1) watch(current + 1)
            }}
            onError={() => {
              if (film.current?.hasAttribute('src')) setError(true)
            }}
          >
            <track ref={captions} kind="captions" srcLang="en" label="English" />
          </video>
          {error && (
            <p role="alert">
              Couldn’t play this film.{' '}
              <a href={image(active.id + '.mp4')} target="_blank" rel="noopener">
                Open the video
              </a>
            </p>
          )}
          <div className="player-controls">
            <button onClick={() => watch((current + films.length - 1) % films.length)} type="button">
              <ChevronLeft /> Previous
            </button>
            <span>
              {current + 1} of {films.length}
            </span>
            <button onClick={() => watch((current + 1) % films.length)} type="button">
              Next <ChevronRight />
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

function Reestri() {
  const [open, setOpen] = useState(false)
  return (
    <button className="letter" aria-expanded={open} onClick={() => setOpen(!open)}>
      <img src={letter} alt="Sealed file on a desk" loading="lazy" />
      {open && (
        <span className="request">
          <img alt="Sample records file with an English summary" src={image('records.webp')} />
          <span>
            <b>Request file</b>Company name
            <br />
            Country
            <br />
            Documents needed
            <br />
            Deadline
          </span>
        </span>
      )}
      <span className="exhibit-label">{open ? 'Close the file' : 'Break the seal'}</span>
    </button>
  )
}

const moons = [
  ['Crescent', 'What’s the first detail you remember?'],
  ['First quarter', 'Who else was there?'],
  ['Full moon', 'Which part felt real when you woke up?'],
  ['Last quarter', 'What would you change about the ending?'],
]
function Pillowtea() {
  const [phase, setPhase] = useState(0)
  return (
    <button
      className="art pillowtea"
      data-phase={phase}
      onClick={() => setPhase((n) => (n + 1) % moons.length)}
      aria-label="Change moon phase and journal prompt"
    >
      <img src={image('night.webp')} alt="" loading="lazy" />
      <svg className="wish" aria-hidden="true" viewBox="0 0 200 86" fill="currentColor">
        <path
          pathLength="1"
          stroke="currentColor"
          strokeWidth=".7"
          fill="none"
          d="M10 69L41 29L78 46L118 13L139 44L173 57L187 82"
        />
        {[
          [10, 69],
          [41, 29],
          [78, 46],
          [118, 13],
          [139, 44],
          [173, 57],
          [187, 82],
        ].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={i % 2 ? 2 : 1.35} style={{ animationDelay: -i * 0.77 + 's' }} />
        ))}
      </svg>

      <span className="moonrise" aria-hidden="true" />
      <span className="journal" aria-live="polite" key={phase}>
        <small>{moons[phase][0]}</small>
        {moons[phase][1]}
      </span>
      <span className="exhibit-label">
        Turn the moon <ChevronRight />
      </span>
    </button>
  )
}
export default function ProductView({ id }: { id: (typeof projects)[number]['id'] }) {
  if (id === 'epoch') return <Epoch />
  if (id === 'glimser') return <Glimser />
  if (id === 'chargegrove') return <Studio />
  if (id === 'reestri') return <Reestri />
  return <Pillowtea />
}
