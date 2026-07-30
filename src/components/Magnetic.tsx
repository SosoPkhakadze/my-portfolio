import { useMemo, useRef, ReactNode } from 'react';
import { motion, useSpring } from 'framer-motion';

const DEFAULT_STRENGTH = 0.35;
const DEFAULT_MAX_OFFSET = 10;

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

/** Nudges its child toward the cursor within a small, capped range. Decorative only. */
export const Magnetic = ({ children, className, strength = DEFAULT_STRENGTH, maxOffset = DEFAULT_MAX_OFFSET }: MagneticProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const canHover = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    []
  );

  const x = useSpring(0, { stiffness: 150, damping: 12, mass: 0.4 });
  const y = useSpring(0, { stiffness: 150, damping: 12, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-maxOffset, Math.min(maxOffset, relX * strength)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, relY * strength)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className={`inline-block ${className ?? ''}`}
    >
      {children}
    </motion.div>
  );
};
