import jobSearch1 from '@/assets/Job_Search/Job_Search_1.png';
import gmailAnalyzer from '@/assets/Gmail_Analyzer_N8N/Gmail Analyzer.png';
import automatedWeeklyReport from '@/assets/Automated Weekly Marketing Performance Report/Automated Weekly Marketing Performance Report.png';
import hubspotApprovalWorkflow from '@/assets/N8N-hubspot-approval-workflow/N8N-hubspot-approval-workflow.png';
import giftAdvisor from '@/assets/GiftAdvisor/GiftAdvisor.png';
import salesDashboard from '@/assets/Sales_Dashboard/Sales_Dashboard_1.jpg';
import { SWATCHES } from '@/lib/palette';

interface Project {
  title: string;
  code: string;
  swatch: string;
  description: string;
  stack: string[];
  link?: { label: string; href: string };
  status?: string;
}

const FEATURED: Project[] = [
  {
    title: 'Epoch AI',
    code: 'EA',
    swatch: SWATCHES.terracotta,
    description:
      'A full-stack fitness app live on the App Store: real-time sync across 35+ Postgres tables under row-level security, GPT-4o coaching with 20+ tool-calling functions, HMAC-signed tier enforcement hardened through two security audits, RevenueCat subscriptions, end-to-end encrypted messaging, and a 25-tier gamified rank system in 10 languages.',
    stack: ['React Native', 'Expo', 'Supabase', 'OpenAI GPT-4o', 'RevenueCat'],
    link: { label: 'Visit site', href: 'https://www.epochai.app/' },
  },
  {
    title: 'Glimser',
    code: 'GL',
    swatch: SWATCHES.sage,
    description:
      'An AI virtual try-on and digital wardrobe app: upload a photo and any garment, get a photorealistic composite in about 15 seconds. Claude acts as an in-app stylist for wardrobe-based outfit suggestions, and "Style Scout" lets users try on garments from any shopping site.',
    stack: ['React Native', 'Fashn.ai', 'Claude AI', 'Supabase'],
    link: { label: 'Visit site', href: 'https://glimser.com/' },
  },
  {
    title: 'HubSpot RevOps Automation',
    code: 'RO',
    swatch: SWATCHES.rust,
    description:
      'A revenue operations system built for a high-ticket sales funnel: Setter, Closer, and Show Rate engines, a custom Calendly-HubSpot sync patch for 100% meeting attribution accuracy, and Speed-to-Lead tracking feeding Hyros for real-time marketing optimization.',
    stack: ['n8n', 'HubSpot API', 'Node.js', 'Calendly'],
    status: 'Internal system',
  },
  {
    title: 'GraphGuard',
    code: 'GG',
    swatch: SWATCHES.teal,
    description:
      'An LLM-powered code impact analysis pipeline that identifies which functions are affected when C code changes, across three approaches: diff-only, call-graph-augmented context, and an agent-based system with custom tool-calling. Shipped as a Python CLI and a VS Code extension.',
    stack: ['Python', 'libclang', 'GPT-4o', 'Claude Sonnet'],
    status: 'Case study',
  },
];

interface MoreProject {
  title: string;
  stack: string;
  image: string;
  href?: string;
}

const MORE: MoreProject[] = [
  {
    title: 'Intelligent Gmail Organizer',
    stack: 'n8n · OpenAI API · Gmail API',
    href: 'https://github.com/SosoPkhakadze/N8N-Gmail-Analyzer',
    image: gmailAnalyzer,
  },
  {
    title: 'AI Marketing Report Automator',
    stack: 'n8n · OpenAI API · Slack API',
    href: 'https://github.com/SosoPkhakadze/N8N-Weekly-Marketing-Performance-Report',
    image: automatedWeeklyReport,
  },
  {
    title: 'HubSpot Contact Approval Workflow',
    stack: 'n8n · HubSpot API · Slack API',
    href: 'https://github.com/SosoPkhakadze/N8N-HubSpot-Approval-Workflow',
    image: hubspotApprovalWorkflow,
  },
  {
    title: 'Job Search Platform',
    stack: 'React · Django REST · PostgreSQL',
    href: 'https://github.com/SosoPkhakadze/Job_Search',
    image: jobSearch1,
  },
  {
    title: 'GiftAdvisor',
    stack: 'AI gift recommendations · LLM',
    image: giftAdvisor,
  },
  {
    title: 'Sales Dashboard',
    stack: 'Data visualization · BI reporting',
    image: salesDashboard,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-28 md:py-36 border-t border-border">
      <div className="container mx-auto px-6">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
          04 / Work
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-foreground mb-16 max-w-xl text-balance">
          Four systems that shipped.
        </h2>

        <div className="border-t border-border">
          {FEATURED.map((project, index) => (
            <div
              key={project.title}
              className="group grid md:grid-cols-[3.5rem_1fr] gap-x-6 py-10 px-4 -mx-4 border-b border-border transition-[background-color,transform] duration-300 ease-out hover:bg-muted/25 hover:translate-x-1"
            >
              <div className="hidden md:flex flex-col items-start gap-3">
                <div className="font-display italic text-2xl text-muted-foreground/50 group-hover:text-primary transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div
                  className="w-9 h-9 flex items-center justify-center font-mono text-[10px] text-white/90 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out"
                  style={{ background: project.swatch }}
                  aria-hidden="true"
                >
                  {project.code}
                </div>
              </div>
              <div className="md:hidden font-display italic text-2xl text-muted-foreground/50 mb-2">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="grid md:grid-cols-[1fr_auto] gap-6 items-start">
                <div className="max-w-2xl">
                  <h3 className="font-display text-3xl text-foreground mb-3">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground/80">
                    {project.stack.join('  ·  ')}
                  </p>
                </div>
                <div className="font-mono text-xs whitespace-nowrap pt-1">
                  {project.link ? (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground link-underline"
                    >
                      {project.link.label}
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        &#8599;
                      </span>
                    </a>
                  ) : (
                    <span className="text-muted-foreground uppercase tracking-widest">{project.status}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
            Additional work
          </p>
          <div className="divide-y divide-border border-t border-border">
            {MORE.map((project) => {
              const content = (
                <>
                  <div className="w-16 h-12 shrink-0 overflow-hidden border border-border">
                    <img
                      src={project.image}
                      alt=""
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors truncate">
                      {project.title}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground truncate">{project.stack}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground shrink-0">
                    {project.href ? '↗' : 'Private'}
                  </span>
                </>
              );

              return project.href ? (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-6 py-5 px-4 -mx-4 transition-colors hover:bg-muted/25"
                >
                  {content}
                </a>
              ) : (
                <div key={project.title} className="group flex items-center gap-6 py-5 px-4 -mx-4">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
