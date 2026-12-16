import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  Plus,
  ChevronRight,
  CodeXml,
  Orbit,
  Workflow,
  Terminal,
  Feather,
} from 'lucide-react'
import { methods, projects } from '../work'
import { Passage, Scene } from './Winter'
import atlas from '../assets/atlas.webp'
import folio from '../assets/folio.webp'

const destinations = ['Fitness', 'Virtual fitting', 'Film studio', 'Company records', 'Dream journal']
export function ProjectGuide() {
  const view = useRef<HTMLDivElement>(null)
  const move = (by: number) => {
    const el = view.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    el.scrollTo({
      left:
        by < 0 && el.scrollLeft < 2
          ? max
          : by > 0 && el.scrollLeft >= max - 2
            ? 0
            : el.scrollLeft + (by * el.scrollWidth) / 5,
    })
  }
  return (
    <div className="guide">
      <h2 id="work-title">
        Selected <em>projects</em>
      </h2>
      <div className="map-wrap">
        <div className="map-window" ref={view}>
          <div id="projectmap" role="navigation" aria-label="Jump to a project">
            <img src={atlas} alt="" loading="lazy" />
            {projects.map((p, i) => (
              <a key={p.id} href={'#' + p.id} aria-label={p.name + ', ' + destinations[i]}>
                <b>{p.id === 'chargegrove' ? 'Chargegrove' : p.name}</b>
                <span>{destinations[i]}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="map-arrows">
          <button aria-label="Scroll map left" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Scroll map right" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}

const icons = [CodeXml, Orbit, Terminal, Workflow]
const examples = [
  [
    'I built a mobile coach that lets you review a meal before adding it to your log.',
    'Explore EPOCH',
    'epoch',
  ],
  [
    'In Glimser, shoppers can see clothes from different stores on their own photo.',
    'Try the fitting room',
    'glimser',
  ],
  [
    'I write reusable skills for both agents, then review the changes and test the result on desktop and mobile.',
    'See my work at PMC Global',
    'role-0',
  ],
  [
    'I connected booking and CRM tools so a rescheduled call wouldn’t send a second welcome message.',
    'See WarriorBabe',
    'role-2',
  ],
]
export function SkillBook() {
  const [index, setIndex] = useState(0)
  const [heading, description] = methods[index]
  const [expanded, setExpanded] = useState<number | null>(null)
  const [example, link, anchor] = examples[index]
  const change = (delta: number) => setIndex((i) => (i + methods.length + delta) % methods.length)
  return (
    <section className="study chapter" id="skills" aria-labelledby="skills-title">
      <Scene place="observatory" />
      <Passage />
      <div className="book">
        <img className="binding" src={folio} alt="" loading="lazy" />
        <div className="contents">
          <h2 id="skills-title">Skills</h2>
          <div className="chapters-list" role="group" aria-label="Skill chapters">
            {methods.map(([title, , scope], i) => {
              const Icon = icons[i]
              return (
                <button
                  key={title}
                  aria-pressed={index === i}
                  aria-controls="leaf"
                  onClick={() => setIndex(i)}
                >
                  <Icon aria-hidden="true" strokeWidth={1.5} />
                  <span>
                    {title}
                    <small>{scope}</small>
                  </span>
                  <ChevronRight aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>
        <div className="field-notes">
          {methods.map(([title, skills], i) => {
            const Icon = icons[i]
            const [story, label, target] = examples[i]
            return (
              <div key={title} className="skill-note">
                <h3>
                  <button
                    aria-expanded={expanded === i}
                    aria-controls={'story-' + i}
                    onClick={() => setExpanded(expanded === i ? null : i)}
                  >
                    <Icon aria-hidden="true" />
                    {title}
                    <Plus aria-hidden="true" />
                  </button>
                </h3>
                <p>{skills}</p>
                <div hidden={expanded !== i} id={'story-' + i} className="ink">
                  <p className="example">{story}</p>
                  <a href={'#' + target}>
                    {label}
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
        <div className="leaf" id="leaf">
          <div aria-live="polite" aria-atomic="true">
            <div className="ink" key={heading}>
              <Feather aria-hidden="true" />
              <h3>{heading}</h3>
              <p>{description}</p>
              <p className="example">{example}</p>
              <a href={'#' + anchor}>
                {link}
                <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="page-turn">
            <button aria-label="Previous skill" onClick={() => change(-1)}>
              <ChevronLeft />
            </button>
            <span>
              {index + 1} / {methods.length}
            </span>
            <button aria-label="Next skill" onClick={() => change(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
