import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import profileImage from '@/assets/profile.jpg';

const FACTS: [string, string][] = [
  ['Currently', 'Co-Founder & CTO, AdWill Agency'],
  ['Also', 'Sales Ops & Tech Manager, WarriorBabe'],
  ['Based in', 'Kutaisi, Georgia · Remote'],
  ['Focus', 'AI automation, RevOps, full-stack'],
  ['Education', 'B.S. Computer Science, KIU ’22-’26'],
];

const AboutSection = () => {
  // Observed on an unclipped wrapper rather than the clip-path element itself:
  // a clip-path that starts fully hidden reports a ~0 intersection ratio for
  // its own element, so it can never cross a >0 threshold to reveal itself.
  const frameRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [imageInView, setImageInView] = useState(false);

  const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 20 });

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = tiltRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 16);
    rotateX.set(py * -14);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section id="about" className="py-28 md:py-36">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
              01 / About
            </p>
            <p className="font-display italic text-2xl md:text-[2rem] leading-[1.35] text-foreground text-balance mb-10">
              I turn ambiguous business problems into software that ships: mobile apps
              carrying real AI coaching, revenue systems that replace whole teams of manual
              work, and infrastructure quiet enough that no one thinks about it.
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-xl mb-6">
              Three years in, I&rsquo;ve worked across the stack that modern AI products actually
              need: React Native and Next.js on the front end, Python and Node on the back end,
              and n8n or custom code wherever a business process needs to run itself. I&rsquo;ve
              shipped two consumer apps to the App Store, hardened them through security audits,
              and built the HubSpot revenue infrastructure a sales team now runs on daily.
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-xl">
              I care most about the parts users never see: the tier-based rate limiting,
              the HMAC-signed requests, the sync job that has to be right every single time. Good
              architecture is the part of the job that makes everything after it easier.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="relative lg:-mt-10 lg:ml-6 max-w-[16rem] lg:max-w-none">
              <div ref={frameRef} className="relative" style={{ perspective: 1000 }}>
                {/* offset color blocks, peeking out behind the frame */}
                <div className="absolute inset-0 translate-x-4 translate-y-4 bg-primary" aria-hidden="true" />
                <div className="absolute inset-0 -translate-x-3 -translate-y-3 bg-accent" aria-hidden="true" />

                <motion.div
                  ref={tiltRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={resetTilt}
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  className="relative border border-border overflow-hidden bg-background"
                >
                  <div
                    style={{
                      clipPath: imageInView ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
                      transition: 'clip-path 900ms cubic-bezier(0.23, 1, 0.32, 1)',
                    }}
                  >
                    <img
                      src={profileImage}
                      alt="Soso Pkhakadze"
                      className="w-full aspect-[4/5] object-cover saturate-[1.05] contrast-[1.03]"
                    />
                  </div>
                </motion.div>
              </div>

              <p className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mt-5 text-right">
                Kutaisi, GE / 2026
              </p>
            </div>

            <dl className="mt-10 divide-y divide-border border-t border-border">
              {FACTS.map(([term, detail]) => (
                <div key={term} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="text-foreground text-right">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
