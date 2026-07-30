import logoMark from '@/assets/SP.png';

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/sosopkhakadze' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/soso-pkhakadze-733428274/' },
];

const Footer = () => {
  const scrollToTop = () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative z-10 border-t border-border">
      <div className="container mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span
            className="block w-4 h-4 bg-muted-foreground"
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
            aria-hidden="true"
          />
          <span className="font-mono text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Soso Pkhakadze
          </span>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-muted-foreground">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hover:text-foreground transition-colors"
            >
              {social.label}
            </a>
          ))}
          <button
            onClick={scrollToTop}
            className="link-underline hover:text-foreground transition-colors"
          >
            Back to top &#8593;
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
