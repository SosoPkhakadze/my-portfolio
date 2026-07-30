import { useRef } from 'react';
import { motion, useSpring, useReducedMotion } from 'framer-motion';
import logoMark from '@/assets/SP.png';

const LAYERS = 9;

const maskStyle: React.CSSProperties = {
  WebkitMaskImage: `url(${logoMark})`,
  maskImage: `url(${logoMark})`,
  WebkitMaskSize: 'contain',
  maskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center',
  maskPosition: 'center',
};

/**
 * The personal monogram, rendered as a tilting extruded plate: several masked
 * layers stacked along Z with darkening color, so the silhouette reads as a
 * solid object with thickness rather than a flat image pasted on the page.
 */
const HeroMark = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rotateX = useSpring(0, { stiffness: 90, damping: 16, mass: 0.6 });
  const rotateY = useSpring(0, { stiffness: 90, damping: 16, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 42);
    rotateX.set(py * -32);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: 850 }}
    >
      <div className={reduceMotion ? '' : 'animate-heromark-float'}>
        <motion.div
          className="relative w-64 sm:w-72 lg:w-80 aspect-square"
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
        >
          {Array.from({ length: LAYERS }).map((_, i) => {
            const shade = Math.round((i / (LAYERS - 1)) * 60);
            return (
              <div
                key={i}
                className="absolute inset-0"
                style={{
                  ...maskStyle,
                  transform: `translateZ(${i * -3.6}px)`,
                  backgroundColor:
                    i === 0
                      ? 'oklch(var(--primary))'
                      : `color-mix(in oklch, oklch(var(--primary)) ${100 - shade}%, black)`,
                }}
              />
            );
          })}

          {/* sheen */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-50"
            style={{
              ...maskStyle,
              background: 'radial-gradient(circle at 32% 28%, white, transparent 55%)',
              transform: 'translateZ(1.5px)',
            }}
          />
        </motion.div>
      </div>

      {/* grounding shadow */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-40 h-8 rounded-full bg-foreground/10 blur-2xl"
        aria-hidden="true"
      />
    </div>
  );
};

export default HeroMark;
