import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';

interface NavbarProps {
  onBookDemo: () => void;
  onNavigate?: (sectionId: string) => void;
  activeSectionId?: string;
}

const NAV_LINKS = [
  { label: 'Locations', href: '#locations' },
  { label: 'Live Preview', href: '#command-center' },
  { label: 'Core ERP', href: '#core-erp' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Get Quote', href: '#demo-form' },
];

const WHATSAPP_URL =
  'https://wa.me/97477299495?text=Hello%20TalentCrest%20Team%2C%20I%20would%20like%20to%20enquire%20about%20a%20live%20demo.';

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.23h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.76 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.38-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.25.6.84 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5-.14.17-.31.38-.44.51-.14.14-.3.3-.13.6.17.29.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.73-.17 1.41Z" />
    </svg>
  );
}

export function Navbar({
  onBookDemo,
  onNavigate,
  activeSectionId = 'top',
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!onNavigate || !href.startsWith('#')) return;
    e.preventDefault();
    onNavigate(href.slice(1));
  };

  return (
    <header className="sticky top-0 z-40 h-16 sm:h-20 bg-[#040B14]/92 backdrop-blur-md border-b border-slate-800/80">
      <div className="w-full max-w-[1800px] mx-auto h-full px-3 sm:px-6 lg:px-10 xl:px-14 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand logo lockup blended seamlessly into header background */}
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, '#top')}
          aria-label="TalentCrest Management Solutions — Home"
          className="inline-flex items-center shrink-0 rounded-lg transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <img
            src="/assets/aistudio/TalentCrest_Growth_Crest_Logo_0f84e23d.png"
            alt="TalentCrest Management Solutions"
            className="h-11 sm:h-14 md:h-16 w-auto object-contain select-none [filter:invert(1)_hue-rotate(180deg)_brightness(1.18)_saturate(1.25)_drop-shadow(0_2px_10px_rgba(34,211,238,0.18))]"
          />
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-300">
          {NAV_LINKS.map((item) => {
            const targetId = item.href.slice(1);
            const isActive =
              activeSectionId === targetId ||
              (targetId === 'locations' && activeSectionId === 'regional-office');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded underline-offset-8 decoration-2 decoration-cyan-400 ${
                  isActive
                    ? 'text-cyan-300 underline'
                    : 'hover:text-white hover:underline'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Top-right one-click WhatsApp enquiry + Primary CTA + mobile toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp enquiry +97477299495"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-sm font-semibold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#25D366] shrink-0" />
            <span className="font-mono tabular-nums">+97477299495</span>
          </a>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            onClick={onBookDemo}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Book Live Demo
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Native Continuous Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#040B14] border-b border-slate-800 px-4 py-4 shadow-2xl"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    handleAnchorClick(e, item.href);
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-2.5 text-sm font-medium rounded-lg ${
                    activeSectionId === item.href.slice(1)
                      ? 'bg-cyan-500/15 text-cyan-300'
                      : 'text-slate-200 hover:bg-slate-900 hover:text-cyan-300'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 rounded-lg"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp +97477299495</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookDemo();
                }}
                className="mt-1 w-full px-4 py-2.5 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
              >
                Book Live Demo
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
