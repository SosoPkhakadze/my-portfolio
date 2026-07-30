import { useState } from 'react';
import { Magnetic } from './Magnetic';

interface SkillGroup {
  label: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C'] },
  {
    label: 'Mobile & Web',
    items: ['React Native', 'Expo', 'Next.js', 'React', 'Node.js', 'Django', 'FastAPI', 'Flask'],
  },
  {
    label: 'AI & APIs',
    items: ['OpenAI API', 'Claude (Anthropic)', 'Fashn.ai', 'LLM Integration', 'RAG', 'Prompt Engineering', 'Bland AI'],
  },
  { label: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'MySQL', 'MariaDB', 'SQLite'] },
  {
    label: 'Automation & CRM',
    items: ['n8n', 'Make', 'Zapier', 'Pipedream', 'Clay', 'Airtable', 'HubSpot', 'Smartlead', 'Heyreach'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'CI/CD', 'Git', 'GitHub', 'Vercel', 'Postman'],
  },
];

const SkillsSection = () => {
  const [focused, setFocused] = useState<string | null>(null);

  const toggleFocus = (label: string) => setFocused((current) => (current === label ? null : label));

  return (
    <section id="skills" className="py-28 md:py-36 border-t border-border">
      <div className="container mx-auto px-6">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
          03 / Skills
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-foreground max-w-xl text-balance">
            The stack behind the projects.
          </h2>
          {focused && (
            <button
              onClick={() => setFocused(null)}
              className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors link-underline"
            >
              Clear filter
            </button>
          )}
        </div>

        <div className="max-w-4xl divide-y divide-border border-t border-border">
          {SKILL_GROUPS.map((group, index) => {
            const isFocused = focused === group.label;
            const isDimmed = focused !== null && !isFocused;

            return (
              <div
                key={group.label}
                className={`grid sm:grid-cols-[10rem_1fr] gap-x-6 gap-y-3 py-6 transition-all duration-300 ease-out ${
                  isDimmed ? 'opacity-30' : 'opacity-100'
                }`}
              >
                <button
                  onClick={() => toggleFocus(group.label)}
                  className="group flex items-baseline gap-3 text-left w-fit"
                >
                  <span
                    className={`font-mono text-xs transition-colors ${
                      isFocused ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-sm transition-transform duration-300 ${
                      isFocused ? 'text-foreground translate-x-1' : 'text-foreground'
                    }`}
                  >
                    {group.label}
                  </span>
                </button>
                <div className="flex flex-wrap gap-x-1 gap-y-2">
                  {group.items.map((item, i) => (
                    <span key={item} className="text-sm text-muted-foreground">
                      <Magnetic strength={0.4} maxOffset={7}>
                        <span className="inline-block hover:text-primary transition-colors cursor-default">
                          {item}
                        </span>
                      </Magnetic>
                      {i < group.items.length - 1 && <span className="text-line px-2">&middot;</span>}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
