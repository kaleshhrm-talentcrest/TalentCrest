import { useState } from 'react';
import { ArrowRight, BadgePercent, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroSectionProps {
  onBookDemo: () => void;
  onExploreModules: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/talentcrest_exec_laptop_v2_1796410666247.jpg';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onBookDemo, onExploreModules }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950/80 text-white py-10 sm:py-14 min-h-full flex items-center"
    >
      {/* Subtle animated ambient aura */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.72, 0.45], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-[540px] h-[540px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, rgba(79, 70, 229, 0.1) 48%, transparent 72%)',
        }}
      />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <h1 className="font-display tracking-tight text-white">
              <span
                className="block font-extrabold leading-[1.02] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-indigo-300"
                style={{ fontSize: 'clamp(3.15rem, 5.8vw, 5.1rem)' }}
              >
                TalentCrest
              </span>
              <span
                className="mt-2 block font-bold leading-tight text-slate-100"
                style={{ fontSize: 'clamp(1.55rem, 2.55vw, 2.3rem)', textWrap: 'balance' }}
              >
                Business Management Solution Software
              </span>
            </h1>

            <p className="mt-4 font-display text-xl sm:text-[1.35rem] font-semibold text-cyan-200 leading-snug max-w-xl">
              Unify Operations, Payroll, Compliance &amp; Vertical Software in One Platform
            </p>

            <p className="mt-3 text-base sm:text-[1.05rem] text-slate-300 leading-relaxed max-w-xl">
              Replace disconnected spreadsheets and siloed tools with one unified ERP covering HR, Payroll,
              Projects, Quotations, Procurement, QAR Finance, Fleet, Self-Service, and nine specialized
              industry solutions.
            </p>

            {/* Animated HRM ERP Promotional Offer Badge */}
            <motion.button
              type="button"
              onClick={onBookDemo}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 20, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group relative mt-6 w-full sm:w-auto overflow-hidden rounded-2xl border-2 border-amber-400/70 bg-gradient-to-r from-amber-500/25 via-slate-900/90 to-cyan-500/20 px-5 py-3.5 sm:px-6 sm:py-4 text-left shadow-xl shadow-amber-500/15 hover:border-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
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
              <span className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
                <span className="flex items-center gap-3.5">
                  <motion.span
                    animate={{ rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                    className="w-11 h-11 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-md shadow-amber-500/30"
                  >
                    <BadgePercent className="w-6 h-6" />
                  </motion.span>
                  <span>
                    <span className="block font-display text-xl sm:text-2xl font-extrabold tracking-tight text-amber-300 leading-tight">
                      Up to 75% OFF
                    </span>
                    <span className="mt-0.5 block text-sm sm:text-base font-semibold text-white">
                      Limited-Time Offer on HRM ERP Software
                    </span>
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 group-hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-colors">
                  Claim Offer
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </motion.button>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl shadow-lg shadow-cyan-500/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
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
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <Layers className="w-4 h-4 text-cyan-300" />
                Explore All Modules
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="group relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-cyan-400/35 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 shadow-2xl">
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
