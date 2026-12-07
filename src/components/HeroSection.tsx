import { useState } from 'react';
import { ArrowRight, BadgePercent, Layers, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroSectionProps {
  onBookDemo: () => void;
  onExploreModules: () => void;
  onOpenQuickSearch: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/talentcrest_exec_laptop_v2_1796410666247.jpg';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  onBookDemo,
  onExploreModules,
  onOpenQuickSearch,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#040B14] text-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Clean architectural grid + subtle radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(56, 189, 248, 0.45) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 30%, transparent 100%)',
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { opacity: [0.45, 0.72, 0.45], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 -left-24 w-[620px] h-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, rgba(79, 70, 229, 0.08) 48%, transparent 72%)',
        }}
      />

      <div className="relative w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        {/* Balanced Full-Screen SaaS Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_OUT }}
            className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center"
          >
            <h1 className="font-display tracking-tight text-white">
              <span
                className="block font-extrabold leading-[1.02] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-indigo-300"
                style={{ fontSize: 'clamp(2.6rem, 5.2vw, 5.1rem)' }}
              >
                TalentCrest
              </span>
              <span
                className="mt-2.5 block font-bold leading-tight text-slate-100"
                style={{ fontSize: 'clamp(1.35rem, 2.35vw, 2.35rem)', textWrap: 'balance' }}
              >
                Business Management Solution Software
              </span>
            </h1>

            <p className="mt-4 font-display text-lg sm:text-xl xl:text-[1.35rem] font-semibold text-cyan-200 leading-snug max-w-2xl">
              Unify Operations, Payroll, Compliance &amp; Vertical Software in One Platform
            </p>

            <p className="mt-3 text-sm sm:text-base xl:text-[1.05rem] text-slate-300 leading-relaxed max-w-2xl">
              Replace disconnected spreadsheets and siloed tools with one unified ERP covering HR, Payroll,
              Projects, Quotations, Procurement, QAR Finance, Fleet, Self-Service, and nine specialized
              industry solutions.
            </p>

            {/* Animated HRM ERP Promotional Offer Badge */}
            <motion.button
              type="button"
              onClick={onBookDemo}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group relative mt-6 w-full sm:w-auto overflow-hidden rounded-2xl border-2 border-amber-400/70 bg-gradient-to-r from-amber-500/25 via-slate-900/95 to-cyan-500/20 px-4 py-3.5 sm:px-6 sm:py-4 text-left shadow-xl shadow-amber-500/15 hover:border-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.75, 0.35] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-400/15 via-transparent to-cyan-400/15"
              />
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 3.0, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent skew-x-[-18deg]"
              />
              <span className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
                <span className="flex items-center gap-3 sm:gap-3.5">
                  <motion.span
                    animate={{ rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-md shadow-amber-500/30"
                  >
                    <BadgePercent className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.span>
                  <span>
                    <span className="block font-display text-lg sm:text-2xl font-extrabold tracking-tight text-amber-300 leading-tight">
                      Up to 75% OFF
                    </span>
                    <span className="mt-0.5 block text-xs sm:text-base font-semibold text-white">
                      Limited-Time Offer on HRM ERP Software
                    </span>
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-amber-400 group-hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-colors">
                  Claim Offer
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </motion.button>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                onClick={onBookDemo}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm sm:text-base font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl shadow-lg shadow-cyan-500/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Book Live Demo
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                onClick={onExploreModules}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <Layers className="w-4 h-4 text-cyan-300" />
                Explore All Modules
              </motion.button>

              <button
                type="button"
                onClick={onOpenQuickSearch}
                className="inline-flex items-center gap-2 px-3.5 py-3 text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
              >
                <Search className="w-4 h-4 text-cyan-400" />
                <span>Module Finder</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-700 rounded">
                  Ctrl+K
                </kbd>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-6 xl:col-span-7"
          >
            <div className="group relative h-64 sm:h-80 md:h-96 lg:h-[min(64vh,600px)] min-h-[260px] rounded-2xl overflow-hidden border border-cyan-400/30 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 shadow-2xl">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Young business executive working on TalentCrest ERP module dashboard on her laptop"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-[56%_center] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-slate-300">
                  TalentCrest Enterprise Workspace Preview
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3 text-xs text-slate-100">
                <span className="font-medium">TalentCrest Unified Workspace</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
