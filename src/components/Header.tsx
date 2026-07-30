import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ResumeViewer } from './ResumeViewer';
import { Menu, X } from 'lucide-react';
import logoMark from '@/assets/SP.png';

const NAV_ITEMS = [
  { label: 'Work', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const lastScrollY = useRef(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsScrolled(y > 24);
        if (!isMenuOpen) {
          setHidden(y > lastScrollY.current && y > 160);
        }
        lastScrollY.current = y;
        tickingRef.current = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const activeIndex = NAV_ITEMS.findIndex((item) => item.id === activeId);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      } ${isScrolled ? 'border-b border-border bg-background/85 backdrop-blur-md' : 'border-b border-transparent'}`}
    >
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollToSection('hero')}
            aria-label="Scroll to top"
            className="group p-1 -m-1"
          >
            <span
              className="block w-7 h-7 bg-foreground transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:scale-110"
              style={{
                WebkitMaskImage: `url(${logoMark})`,
                maskImage: `url(${logoMark})`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            />
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 relative">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  activeId === item.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {activeId === item.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-1 -bottom-px h-px bg-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {activeIndex >= 0 && (
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(NAV_ITEMS.length).padStart(2, '0')}
              </span>
            )}
            <ResumeViewer triggerType="icon" />
            <ThemeToggle />
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              className="p-2 text-foreground"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile full-screen nav */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-background transition-opacity duration-200 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="container mx-auto px-6 py-10 flex flex-col gap-1">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{ transitionDelay: isMenuOpen ? `${i * 40}ms` : '0ms' }}
              className={`font-display text-3xl text-left py-3 border-b border-border transition-all duration-300 ${
                activeId === item.id ? 'text-primary' : 'text-foreground'
              } ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-6">
            <ResumeViewer triggerType="button" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
