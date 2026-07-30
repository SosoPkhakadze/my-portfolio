import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface Role {
  id: string;
  title: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
  stack: string[];
  /** month index since Jan 2023, used only by the timeline chart */
  start: number;
  end: number;
}

const TIMELINE_END = 42; // Jul 2026
const TIMELINE_START = 2; // Mar 2023
const TIMELINE_SPAN = TIMELINE_END - TIMELINE_START;

const ROLES: Role[] = [
  {
    id: 'warriorbabe',
    title: 'Sales Operations & Tech Manager',
    company: 'WarriorBabe',
    period: 'Dec 2025 - Present',
    current: true,
    start: 35,
    end: TIMELINE_END,
    points: [
      'Architected a full-scale HubSpot Revenue Operations system, implementing Setter, Closer, and Show Rate engines to automate the high-ticket sales funnel.',
      'Built a custom Calendly-HubSpot sync patch using Node.js and HubSpot Private Apps, mapping unique event URIs for 100% accurate meeting attribution.',
      'Engineered Speed-to-Lead tracking with custom office-hour logic and Conditional Stage Properties, feeding real-time lead quality data into Hyros.',
    ],
    stack: ['HubSpot', 'Node.js', 'Calendly API', 'Hyros', 'CRM Automation'],
  },
  {
    id: 'adwill',
    title: 'Co-Founder & CTO',
    company: 'AdWill Agency',
    period: 'May 2026 - Present',
    current: true,
    start: 40,
    end: TIMELINE_END,
    points: [
      "Built the agency's marketing website on Next.js 16 App Router, TypeScript, and Tailwind CSS v4, with end-to-end GA4 + GTM conversion tracking and a Resend lead-notification pipeline.",
      'Architected Google Search Ads infrastructure for international clients: keyword strategy, conversion configuration, and cost-per-booked-appointment tracking across the US, UK, Canada, and Australia.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'Vercel', 'GA4 / GTM'],
  },
  {
    id: 'pyrashyut',
    title: 'Software Engineer & QA Automation Engineer',
    company: 'Pyrashyut LLC',
    period: 'Jan 2024 - Jun 2026',
    start: 12,
    end: 41,
    points: [
      'Architected the Copilots (travel dating app) MVP using React Native, Expo, and Supabase, with real-time chat.',
      'Built backend APIs and custom n8n/Make workflows that cut manual intervention by 80%.',
      'Designed Clay and Airtable automations that reduced manual data entry by 70%.',
      'Optimized CI/CD pipelines on AWS Ubuntu servers, improving deployment efficiency by 90%.',
    ],
    stack: ['React Native', 'Expo', 'Supabase', 'n8n', 'AWS'],
  },
  {
    id: 'notretek',
    title: 'AI Automation Developer',
    company: 'Notretek Solutions Inc.',
    period: 'Jul 2025 - Dec 2025',
    start: 30,
    end: 35,
    points: [
      'Built and maintained automation workflows across no-code tools (n8n, Make) and custom JavaScript/Python to integrate APIs and AI services.',
      'Translated stakeholder requirements into scalable, documented automation solutions.',
    ],
    stack: ['n8n', 'Make', 'JavaScript', 'Python'],
  },
  {
    id: 'devsdata',
    title: 'QA Engineer',
    company: 'DevsData',
    period: 'Jul 2024 - Jan 2025',
    start: 18,
    end: 24,
    points: [
      'Conducted in-depth QA across Python and JavaScript applications, reviewing 10+ new features monthly.',
      'Built automated test scripts that cut manual testing time by 80%, wired into the existing CI/CD pipeline.',
    ],
    stack: ['Python', 'JavaScript', 'CI/CD', 'Automated Testing'],
  },
  {
    id: 'blueberry',
    title: 'Software Developer',
    company: 'Blueberry Systems AI',
    period: 'Mar 2023 - Mar 2025',
    start: 2,
    end: 26,
    points: [
      'Developed a RAG-based AI legal assistant using Pinecone and OpenAI for querying legal documents.',
      'Built RESTful APIs and PostgreSQL/MongoDB pipelines, improving response times by 75% and cutting processing time by 55%.',
    ],
    stack: ['Python', 'Pinecone', 'PostgreSQL', 'MongoDB', 'OAuth2'],
  },
];

const YEAR_MARKS = [
  { label: '2023', pct: 0 },
  { label: '2024', pct: ((12 - TIMELINE_START) / TIMELINE_SPAN) * 100 },
  { label: '2025', pct: ((24 - TIMELINE_START) / TIMELINE_SPAN) * 100 },
  { label: '2026', pct: ((36 - TIMELINE_START) / TIMELINE_SPAN) * 100 },
];

const ExperienceSection = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.8', 'end 0.35'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  const jumpTo = (id: string) => {
    document.getElementById(`role-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setHighlighted(id);
    window.setTimeout(() => setHighlighted((current) => (current === id ? null : current)), 1400);
  };

  return (
    <section id="experience" className="py-28 md:py-36 border-t border-border">
      <div className="container mx-auto px-6">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
          02 / Experience
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground mb-14 max-w-xl text-balance">
          Six roles, one throughline: automate the work no one wants to do by hand.
        </h2>

        {/* Overlapping career timeline */}
        <div className="max-w-4xl mb-20">
          <p className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-4">
            Career timeline / click a role
          </p>
          <div className="space-y-2">
            {ROLES.map((role) => (
              <button
                key={role.id}
                onClick={() => jumpTo(role.id)}
                className="group grid grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr] items-center gap-3 w-full text-left"
              >
                <span className="text-xs text-muted-foreground truncate group-hover:text-foreground transition-colors">
                  {role.company}
                </span>
                <span className="relative h-2.5 bg-muted">
                  <span
                    className={`absolute inset-y-0 transition-all duration-300 ${
                      role.current ? 'bg-accent' : 'bg-primary'
                    } group-hover:brightness-110`}
                    style={{
                      left: `${((role.start - TIMELINE_START) / TIMELINE_SPAN) * 100}%`,
                      width: `${Math.max(((role.end - role.start) / TIMELINE_SPAN) * 100, 3)}%`,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="relative h-4 mt-1 ml-[7.75rem] sm:ml-[9.75rem]">
            {YEAR_MARKS.map((mark) => (
              <span
                key={mark.label}
                className="absolute font-mono text-[10px] text-muted-foreground/70"
                style={{ left: `${mark.pct}%` }}
              >
                {mark.label}
              </span>
            ))}
          </div>
        </div>

        <div ref={listRef} className="max-w-4xl relative">
          <div className="hidden sm:block absolute top-0 bottom-0 left-[9.5rem] w-px bg-line" />
          <motion.div
            className="hidden sm:block absolute top-0 left-[9.5rem] w-px bg-primary origin-top"
            style={{ height: '100%', scaleY: lineScale }}
          />

          {ROLES.map((role, index) => (
            <div
              key={role.id}
              id={`role-${role.id}`}
              className={`group grid sm:grid-cols-[8rem_1px_1fr] gap-x-6 rounded-sm transition-colors duration-500 ${
                highlighted === role.id ? 'bg-primary/10' : ''
              }`}
            >
              <div className="hidden sm:block font-mono text-xs text-muted-foreground pt-1.5">
                {role.period}
              </div>

              <div className="relative hidden sm:flex justify-center">
                <span
                  className={`relative z-10 mt-1.5 h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${
                    role.current ? 'bg-accent' : 'bg-primary'
                  }`}
                />
              </div>

              <div
                className={`pb-14 transition-transform duration-300 ease-out group-hover:translate-x-1 ${
                  index === ROLES.length - 1 ? 'pb-0' : ''
                }`}
              >
                <div className="sm:hidden font-mono text-xs text-muted-foreground mb-2">
                  {role.period}
                </div>
                <h3 className="font-display text-2xl text-foreground mb-1 group-hover:text-primary transition-colors">
                  {role.title}
                </h3>
                <p className="text-sm text-primary mb-5">
                  {role.company}
                  {role.current && (
                    <span className="ml-2 font-mono text-[10px] tracking-widest uppercase text-accent">
                      / current
                    </span>
                  )}
                </p>
                <ul className="space-y-3 mb-5">
                  {role.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="text-line mt-2 shrink-0">&bull;</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-xs text-muted-foreground/80">
                  {role.stack.join('  ·  ')}
                </p>
              </div>
            </div>
          ))}

          {/* Education, folded in as the final entry on the same rail */}
          <div className="group grid sm:grid-cols-[8rem_1px_1fr] gap-x-6">
            <div className="hidden sm:block font-mono text-xs text-muted-foreground pt-1.5">
              2022 - 2026
            </div>
            <div className="relative hidden sm:flex justify-center">
              <span className="relative z-10 mt-1.5 h-2 w-2 rounded-full border border-muted-foreground bg-background" />
            </div>
            <div>
              <div className="sm:hidden font-mono text-xs text-muted-foreground mb-2">2022 - 2026</div>
              <h3 className="font-display text-2xl text-foreground mb-1">B.S. Computer Science</h3>
              <p className="text-sm text-primary mb-5">Kutaisi International University</p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                Core coursework across algorithms, backend systems, databases, and software
                architecture, alongside business fundamentals and applied mathematics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
