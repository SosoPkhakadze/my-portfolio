import { useEffect, useState, MouseEvent } from 'react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Magnetic } from './Magnetic';
import { ResumeViewer } from './ResumeViewer';

const EMAIL = 'soso.pkhakadze.dev@gmail.com';

const HEADLINE = "Building something that needs shipping? Let's talk.";

const useKutaisiTime = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Tbilisi',
        }).format(new Date())
      );
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return time;
};

const Spotlight = () => (
  <div
    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    style={{
      background:
        'radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), oklch(var(--primary) / 0.14), transparent 70%)',
    }}
  />
);

const trackSpotlight = (e: MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
};

const ContactSection = () => {
  const time = useKutaisiTime();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast('Email copied to clipboard');
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="py-28 md:py-36 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-start justify-between gap-6 mb-16">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground pt-1">
            05 / Contact
          </p>

          <div className="border border-border px-4 py-3 font-mono text-xs text-muted-foreground space-y-2">
            <div className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="uppercase tracking-widest">Open to roles &amp; freelance</span>
            </div>
            {time && <div className="tabular-nums">{time} local / Kutaisi, GE</div>}
          </div>
        </div>

        <h2 className="font-display text-4xl md:text-6xl text-foreground max-w-3xl text-balance mb-20 leading-[1.1]">
          {HEADLINE.split(' ').map((word, i) => (
            <span key={i} className="inline-block mr-[0.28em]">
              <Magnetic strength={0.3} maxOffset={9}>
                <span className="inline-block hover:text-primary transition-colors">{word}</span>
              </Magnetic>
            </span>
          ))}
        </h2>

        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-end">
          <div>
            <a
              href={`mailto:${EMAIL}`}
              onMouseMove={trackSpotlight}
              className="group relative flex flex-wrap items-baseline gap-x-4 gap-y-2 py-2 -mx-2 px-2 border-b border-border"
            >
              <Spotlight />
              <span className="relative font-display text-3xl sm:text-4xl text-foreground group-hover:text-primary transition-colors break-all">
                {EMAIL}
              </span>
              <span className="relative font-mono text-xs text-muted-foreground shrink-0">Email &#8599;</span>
            </a>
            <button
              onClick={copyEmail}
              className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy address
            </button>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 font-mono text-sm">
              <a
                href="https://github.com/sosopkhakadze"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-foreground"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/soso-pkhakadze-733428274/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-foreground"
              >
                LinkedIn
              </a>
              <span className="text-muted-foreground">Kutaisi, Georgia / Remote worldwide</span>
            </div>
          </div>

          <ResumeViewer triggerType="button" />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
