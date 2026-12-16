import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowDownToLine,
  ShoppingBag,
  Database,
  CalendarDays,
  MessagesSquare,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  Moon,
  Snowflake,
  Sparkles,
  Wind,
  Sun,
  X,
} from 'lucide-react'
import { MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../hooks/use-theme'
import ProductView from '../components/ProductView'
import { SkyShow } from '../components/SkyShow'
import { ProjectGuide, SkillBook } from '../components/Exhibits'
import { Scene, Weather, Passage } from '../components/Winter'
import { Broom, Firefly, ProjectHat, WorkIndex } from '../components/Charms'
import matinee from '../assets/matinee.webp'
import theatre from '../assets/theatre.webp'
import portrait from '../assets/profile.jpg'
import { projects, roles, email, linkedIn, github, resume } from '../work'

const nav = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]
const local = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Tbilisi',
})

function Time() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])
  const time = local.format(now)
  const [hour, minute] = time.split(':').map(Number)
  return (
    <div className="city">
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 12V7.5" transform={'rotate(' + (hour * 30 + minute / 2) + ' 12 12)'} />
        <path d="M12 12V5" transform={'rotate(' + minute * 6 + ' 12 12)'} />
      </svg>
      Kutaisi, Georgia <time dateTime={time}>{time}</time>
    </div>
  )
}

function Signature() {
  return (
    <svg width="75" height="46" fill="none" viewBox="0 0 97 56" aria-hidden="true">
      <path
        pathLength="1"
        d="M39 13C57-6 3 18 12 25c4 4 32-4 27 3C32 38 0 49 4 40c5-9 48-17 71-22M41 38c4-8 11-11 12-8 2 5-9 14-12 10-1-2 2-7 6-9 3-2 4 3 10 1 4-1 15-8 14-6-3 4-14 7-12 10 1 2 12-2 10 0-4 4-14 8-14 6 0-3 16-8 22-12 9-5 1 9-4 9-5 0 7-15 10-10 3 4 5 1 10-1M22 51C33 46 60 43 88 42"
      />
    </svg>
  )
}

function Header({ snow, onSnow }: { snow: boolean; onSnow: () => void }) {
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [active, setActive] = useState('')
  const rail = useRef<HTMLElement>(null)
  useEffect(() => {
    const sections = nav.map(([id]) => document.getElementById(id)!)
    let frame = 0
    function read() {
      frame = 0
      const distance = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      const progress = Math.min(1, Math.max(0, scrollY / distance))
      rail.current?.style.setProperty('--read', progress * 100 + '%')
      const visible = sections.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.37)
      setActive(progress > 0.998 ? 'contact' : (visible[visible.length - 1]?.id ?? ''))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (open) document.querySelector<HTMLAnchorElement>('#navigation a')?.focus({ preventScroll: true })
  }, [open])
  const dark = theme === 'dark'
  return (
    <header
      className="masthead"
      ref={rail}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="shell bar">
        <div className="progress-rail" aria-hidden="true">
          <i />
        </div>
        <a className="signature" href="#top" aria-label="Soso Pkhakadze, home" onClick={() => setOpen(false)}>
          <Signature />
        </a>
        <nav id="navigation" className={open ? 'shown' : ''} aria-label="Main navigation">
          {nav.map(([id, t]) => (
            <a
              key={id}
              aria-current={id === active ? 'location' : undefined}
              href={'#' + id}
              onClick={() => setOpen(false)}
            >
              {t}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="plain snow"
            aria-label="Winter motion"
            title={snow ? 'Pause winter motion' : 'Play winter motion'}
            aria-pressed={snow}
            onClick={onSnow}
          >
            <Snowflake />
          </button>
          <button
            className="plain"
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={dark ? 'See the castle by day' : 'See the castle by night'}
            onClick={() => setTheme(dark ? 'light' : 'dark')}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href={resume} target="_blank" rel="noopener" className="resume">
            Résumé <ArrowUpRight />
          </a>
          <button
            className="plain menu"
            ref={toggle}
            aria-controls="navigation"
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function External({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a className="external" href={to} rel="noopener noreferrer" target="_blank">
      {children}
      <ArrowUpRight />
    </a>
  )
}

function Contact({ enabled }: { enabled: boolean }) {
  const { theme } = useTheme()
  const [run, setRun] = useState(0)
  const [still, setStill] = useState(false)
  const day = theme === 'light'
  const [result, setResult] = useState('')
  const reset = useRef(0)
  useEffect(() => () => window.clearTimeout(reset.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setResult('Email copied')
    } catch {
      setResult('Select the email address to copy it.')
    }
    window.clearTimeout(reset.current)
    reset.current = window.setTimeout(() => setResult(''), 2400)
  }
  return (
    <footer id="contact">
      <Scene place="village" moving={enabled} />
      <SkyShow day={day} enabled={enabled} run={run} still={still} />
      <Passage />
      <div className="shell">
        <h2>
          Get in <em>touch</em>
        </h2>
        <div className="address">
          <a href={'mailto:' + email}>{email}</a>
          <button className="plain" aria-label="Copy email address" onClick={copy}>
            {result === 'Email copied' ? <Check /> : <Copy />}
          </button>
          <span role="status">{result}</span>
        </div>
        <div className="base">
          <External to={linkedIn}>LinkedIn</External>
          <External to={github}>GitHub</External>
          <a className="external" href={resume} download="Soso-Pkhakadze-Resume.pdf">
            Résumé <ArrowDownToLine />
          </a>
        </div>
        <div className="finale">
          <button
            className="lights"
            aria-pressed={enabled ? undefined : still}
            onClick={() => (enabled ? setRun((v) => v + 1) : setStill((v) => !v))}
          >
            {day ? <Wind /> : <Sparkles />}
            {enabled
              ? day
                ? 'Launch the balloons'
                : 'Light up the sky'
              : day
                ? 'Show balloons'
                : 'Show fireworks'}
          </button>
          <Broom />
        </div>
      </div>
    </footer>
  )
}

const glyphs = [ShoppingBag, Database, CalendarDays, MessagesSquare]

function Work() {
  return (
    <section id="projects" aria-labelledby="work-title" className="chapter">
      <Scene place="forest" />
      <Passage />
      <div className="shell">
        <ProjectGuide />
        <div className="work">
          {projects.map((project) => (
            <motion.article
              key={project.id}
              className={project.id === 'chargegrove' ? 'feature' : ''}
              id={project.id}
              initial={{ y: 36 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.58, ease: [0.19, 0.7, 0.26, 1] }}
            >
              {project.id === 'chargegrove' && (
                <>
                  <img className="stage night-image" loading="lazy" src={theatre} alt="" />
                  <img className="stage day-image" loading="lazy" src={matinee} alt="" />
                </>
              )}
              <div className="project-info">
                <div className="project-name">
                  <h3>
                    <a href={project.url} rel="noopener noreferrer" target="_blank">
                      {project.name}
                    </a>
                  </h3>
                  <span>{project.category}</span>
                </div>
                {project.id !== 'chargegrove' && <p className="purpose">{project.purpose}</p>}
                <p className="contribution">{project.contribution}</p>
                {project.id !== 'chargegrove' && <p className="stack">{project.tools}</p>}
                <div className="links">
                  {project.app && <External to={project.app}>App Store</External>}
                  <External to={project.url}>
                    {project.id === 'chargegrove' ? 'Visit the studio' : 'Website'}
                  </External>
                </div>
              </div>
              <ProductView id={project.id} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Index() {
  const reduced = useReducedMotion()
  const [moving, setMoving] = useState<boolean | null>(null)
  const snow = moving ?? !reduced
  useEffect(() => {
    // The browser may try to restore a fragment before React has drawn the page.
    const id = window.location.hash.slice(1)
    if (!id) return
    const target = document.getElementById(id)
    if (!target) return
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled && window.location.hash === '#' + id) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <MotionConfig reducedMotion={snow ? 'user' : 'always'}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Weather enabled={snow} />
      <Header snow={snow} onSnow={() => setMoving(!snow)} />
      <div className="opening" id="top" data-motion={snow}>
        <Scene place="castle" />
        <Firefly />
        <section className="hero shell" id="main" aria-labelledby="intro">
          <div className="hero-copy">
            <div className="byline">
              <div className="portrait">
                <img src={portrait} alt="" width="1384" height="2048" fetchPriority="high" />
              </div>
              <div>
                <strong>Soso Pkhakadze</strong>
                <Time />
              </div>
            </div>
            <h1 id="intro">
              Full-stack engineer
              <br />
              <em>and founder.</em>
            </h1>
            <p>
              I build checkout systems and sales tools. I also run <a href="#reestri">Reestri</a> and have
              shipped two iOS apps, <a href="#epoch">EPOCH</a> and <a href="#glimser">Glimser</a>.
            </p>
            <div className="hero-links">
              <a className="action" href="#projects">
                View projects{' '}
                <span>
                  <ArrowDown />
                </span>
              </a>
              <External to={linkedIn}>LinkedIn</External>
              <External to={github}>GitHub</External>
            </div>
          </div>
        </section>
      </div>
      <main>
        <Work />
        <div className="history chapter">
          <Scene place="library" />
          <Passage />
          <section className="shell split" id="experience">
            <div className="chronicle">
              <h2>Experience</h2>
              <WorkIndex companies={roles} />
              <a href={resume} className="external" target="_blank" rel="noopener">
                Read résumé <ArrowUpRight />
              </a>
            </div>
            <div className="positions">
              {roles.map((job, i) => {
                const Glyph = glyphs[i]
                return (
                  <motion.article
                    id={'role-' + i}
                    key={job.company}
                    initial={{ y: 18 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                  >
                    <span className="role-icon">
                      <Glyph aria-hidden="true" />
                    </span>
                    <div className="job">
                      <div>
                        <h3>{job.company}</h3>
                        <strong>{job.role}</strong>
                      </div>
                      <div className="period">
                        {job.term}
                        <small>{job.type}</small>
                      </div>
                    </div>
                    <p>{job.detail}</p>
                    <p className="role-outcome">{job.outcome}</p>
                  </motion.article>
                )
              })}
            </div>
          </section>
        </div>
        <SkillBook />
        <section id="education" aria-labelledby="degree">
          <Scene place="cloister" />
          <Passage />
          <div className="college">
            <h2 id="degree">Education</h2>
            <h3>Kutaisi International University</h3>
            <p>
              Computer Science <span>2022 to 2026</span>
            </p>
            <p>Kutaisi, Georgia</p>
          </div>
          <ProjectHat />
        </section>
      </main>
      <Contact enabled={snow} />
    </MotionConfig>
  )
}
