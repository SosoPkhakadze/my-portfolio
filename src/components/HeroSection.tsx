import { useEffect, useState } from 'react';
import { ResumeViewer } from './ResumeViewer';
import { Magnetic } from './Magnetic';
import HeroMark from './HeroMark';

const STATS = [
  { value: '3+', label: 'Years shipping production software' },
  { value: '2', label: 'Apps live on the App Store' },
  { value: '6', label: 'Companies as engineer & automation lead' },
];

const HeroSection = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-6 pt-28 pb-16 lg:pt-16">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
          {/* Text column */}
          <div
            className={`transition-all duration-700 ease-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-primary mb-6">
              Software Engineer / AI &amp; Automation
            </p>

            <h1 className="font-display text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.2rem] tracking-tight text-foreground text-balance mb-8">
              Soso Pkhakadze
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-10">
              I build production AI applications and revenue automation systems: React Native
              apps powered by GPT&#8209;4o and Claude, HubSpot RevOps engines, and n8n pipelines that
              run real businesses end to end.
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-14 font-mono text-sm">
              <Magnetic>
                <button onClick={() => scrollToSection('projects')} className="link-underline text-foreground">
                  View Work &#8599;
                </button>
              </Magnetic>
              <Magnetic>
                <ResumeViewer triggerType="button">
                  <button className="link-underline text-foreground">Resume &#8599;</button>
                </ResumeViewer>
              </Magnetic>
              <Magnetic>
                <a href="mailto:soso.pkhakadze.dev@gmail.com" className="link-underline text-foreground">
                  Email &#8599;
                </a>
              </Magnetic>
            </div>

            <div className="flex flex-wrap gap-x-10 gap-y-6 pt-8 border-t border-border max-w-xl">
              {STATS.map((stat) => (
                <div key={stat.label} className="max-w-[9rem]">
                  <div className="font-display text-3xl text-foreground mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground leading-snug">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Logo mark */}
          <div
            className={`relative h-[22rem] sm:h-[28rem] lg:h-[32rem] transition-opacity duration-1000 delay-300 ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            <HeroMark />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to about section"
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <span className="block w-px h-10 bg-current opacity-40" />
      </button>
    </section>
  );
};

export default HeroSection;
