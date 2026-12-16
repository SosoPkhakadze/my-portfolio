import { useRef, useState, useEffect } from 'react'
import { ArrowUp, ArrowDown, X, Feather, Hourglass, Telescope, Aperture } from 'lucide-react'
import { projects } from '../work'

import hat from '../assets/oldhat.webp'

const questions = [
  {
    ask: 'The castle library is closing. What do you slip into your coat?',
    options: [
      'A watch that saves a minute',
      'A mirror that remembers faces',
      'A lantern that projects stories',
      'A map of the hidden rooms',
    ],
  },
  {
    ask: 'At midnight a staircase vanishes. What’s your first move?',
    options: [
      'Look for marks on the wall',
      'Wait for the next chime',
      'Draw a doorway in chalk',
      'Check the reflection in the lake',
    ],
  },
  {
    ask: 'There’s one empty room in the tower. What should it become?',
    options: [
      'A theatre for midnight shows',
      'A workshop for enchanted clothes',
      'An observatory with secret charts',
      'A practice hall where time slows',
    ],
  },
]
const houses = [
  {
    name: 'Hourspire',
    icon: Hourglass,
    colour: '#93462c',
    project: 0,
    line: 'You’d keep a spare minute in your pocket. Put it to work with a coach that gives you time to think before logging a meal.',
  },
  {
    name: 'Silvermere',
    icon: Feather,
    colour: '#136156',
    project: 1,
    line: 'You see possibilities in a reflection. Move the slider in the mirror to try a second outfit on the same photo.',
  },
  {
    name: 'Emberwick',
    icon: Aperture,
    colour: '#832343',
    project: 2,
    line: 'Give you a lantern and you’ll put on a show. Your seat is waiting for five short films in the theatre.',
  },
  {
    name: 'Northwatch',
    icon: Telescope,
    colour: '#244c7c',
    project: 3,
    line: 'You notice the detail that gives away a secret door. Break the seal to see what goes into a records request.',
  },
]
const affinities = [
  [0, 1, 2, 3],
  [3, 0, 2, 1],
  [2, 1, 3, 0],
]

export function ProjectHat() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [votes, setVotes] = useState<number[]>([])
  const question = questions[votes.length]
  // Two matching answers decide the house. Three different answers let the final choice decide.
  const winner = votes.find((id, i) => votes.indexOf(id) !== i) ?? votes[2]
  const house = houses[winner]
  const project = house && projects[house.project]
  useEffect(() => {
    if (dialog.current?.open)
      dialog.current.querySelector<HTMLElement>('#ask')?.focus({ preventScroll: true })
  }, [votes])
  return (
    <>
      <button
        className="hat"
        aria-haspopup="dialog"
        onClick={() => {
          setVotes([])
          dialog.current?.showModal()
        }}
      >
        <img className="cap" src={hat} alt="" loading="lazy" />
        <span>Discover your house</span>
      </button>
      <dialog
        className="sorting"
        ref={dialog}
        aria-labelledby="ask"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="questions">
          <button className="plain" aria-label="Close sorting" onClick={() => dialog.current?.close()}>
            <X />
          </button>
          {question ? (
            <>
              <img className="cap" src={hat} alt="" loading="lazy" />
              <small>
                Question {votes.length + 1} of {questions.length}
              </small>
              <h3 id="ask" tabIndex={-1}>
                {question.ask}
              </h3>
              <div className="answers">
                {question.options.map((label, i) => (
                  <button key={label} onClick={() => setVotes([...votes, affinities[votes.length][i]])}>
                    {label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="crest" style={{ backgroundColor: house.colour }}>
                <house.icon size={42} strokeWidth={1.35} />
              </div>
              <h3 id="ask" tabIndex={-1}>
                House {house.name}
              </h3>
              <p>{house.line}</p>
              <a className="action" href={'#' + project.id} onClick={() => dialog.current?.close()}>
                Explore {project.name}
                <ArrowUp />
              </a>
              <button className="again" onClick={() => setVotes([])}>
                Try again
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}

export function Firefly() {
  const [dest, setDest] = useState(() => Math.floor(Math.random() * projects.length))
  return (
    <button
      className="firefly"
      aria-label="Surprise me with a project"
      title="Take me to a surprise project"
      onClick={() => {
        location.hash = projects[dest].id
        setDest((v) => (v + 1 + Math.floor(Math.random() * (projects.length - 1))) % projects.length)
      }}
    >
      <svg viewBox="-70 -50 140 100" aria-hidden="true">
        <defs>
          <radialGradient id="brass" cx=".32" cy=".26" r=".69">
            <stop stopColor="#fffbcc" />
            <stop offset=".28" stopColor="#ffda73" />
            <stop offset=".7" stopColor="#ae5e12" />
            <stop offset=".93" stopColor="#673512" />
            <stop offset="1" stopColor="#ffcc65" />
          </radialGradient>
          <linearGradient id="wing" x2=".5" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".6" stopColor="#ffe5a0" stopOpacity=".74" />
            <stop offset="1" stopColor="#e39028" stopOpacity=".32" />
          </linearGradient>
        </defs>
        {[-1, 1].map((dir) => (
          <g key={dir} transform={'scale(' + dir + ' 1)'}>
            <g className="wings" stroke="#ffe9a6" fill="url(#wing)">
              <path d="M9 5C24 -30 48 -20 65 -43C64 -15 27 3 9 5Z" />
              <path d="M12 7Q27 4 55 -13Q47 6 12 7Z" />
              <path d="M14 2Q36 -12 59 -32M22 -4L25 -11M31 -10L36 -17M36 -14L44 -21" fill="none" />
            </g>
          </g>
        ))}
        <circle r="16" fill="url(#brass)" stroke="#ffe9bb" />
        <g stroke="#fff2af" fill="none">
          <circle r="12.8" strokeDasharray="1 2" />
          <path d="M-14 8Q-2 -16 12 -9M-12 10Q11 7 13 -6" />
        </g>
        <path d="M0 -10L2 -2L9 0L2 2L0 10L-2 2L-9 0L-2 -2Z" fill="#fff8e0" />
      </svg>
      <span>Surprise me</span>
    </button>
  )
}

export function Broom() {
  const [up, setUp] = useState(false)
  return (
    <a
      className={'broom' + (up ? ' taking-off' : '')}
      href="#top"
      aria-label="Back to top"
      onClick={() => setUp(true)}
      onAnimationEnd={() => setUp(false)}
    >
      <svg viewBox="0 0 84 58" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
        <path d="M25 36Q41 27 48 18Q51 15 75 5" fill="none" stroke="#7e3f1b" strokeWidth="6" />
        <path d="M25 35Q41 26 48 17Q51 14 75 4" fill="none" stroke="#eab159" strokeWidth="2" />
        <path
          d="M32 28Q21 25 7 36L15 34L2 44L13 43L4 51L20 47L12 54Q37 51 39 37Z"
          fill="#ab5625"
          stroke="#ffc66d"
          strokeWidth="1.5"
        />
        <path
          d="M32 30L14 38M35 32Q24 41 12 45M37 34Q32 45 21 49M30 27L39 39M33 25L42 37"
          fill="none"
          stroke="#ffd580"
          strokeWidth="1.7"
        />
        <path
          fill="#fff4c2"
          d="M16 5L18 13L26 15L18 17L16 25L14 17L6 15L14 13ZM59 29l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"
        />
      </svg>
      Fly to the top
    </a>
  )
}

export function WorkIndex({ companies }: { companies: { company: string; focus: string }[] }) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const jobs = Array.from(document.querySelectorAll('.positions article'))
    let frame = 0
    function read() {
      frame = 0
      const index = jobs.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.43).length - 1
      setActive(Math.max(index, 0))
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div role="navigation" aria-label="Roles" className="chapters">
      {companies.map(({ company: name, focus }, i) => (
        <a key={name} aria-current={active === i ? 'location' : undefined} href={'#role-' + i}>
          <span>
            {name}
            <small>{focus}</small>
          </span>
          <ArrowDown />
        </a>
      ))}
    </div>
  )
}
