import { useState } from 'react';
import { ArrowRight, BadgePercent, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onBookDemo: () => void;
  onExploreModules: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/talentcrest_exec_laptop_v2_1796410666247.jpg';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onBookDemo, onExploreModules }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950/80 text-white pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-slate-800/80"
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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <h1 className="font-display tracking-tight text-white">
              <span
                className="block font-extrabold leading-[1.02] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-indigo-300"
                style={{ fontSize: 'clamp(2.85rem, 5.4vw, 4.65rem)' }}
              >
                TalentCrest
              </span>
              <span
                className="mt-2 block font-bold leading-tight text-slate-100"
                style={{ fontSize: 'clamp(1.45rem, 2.35vw, 2.15rem)', textWrap: 'balance' }}
              >
                Business Management Solution Software
              </span>
            </h1>

            <p className="mt-4 font-display text-lg sm:text-xl font-semibold text-cyan-200 leading-snug max-w-xl">
              Unify Operations, Payroll, Compliance &amp; Vertical Software in One Platform
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Replace disconnected spreadsheets and siloed tools with one unified ERP covering HR, Payroll,
              Projects, Quotations, Procurement, QAR Finance, Fleet, Self-Service, and nine specialized
              industry solutions.
            </p>

            {/* Animated HRM ERP Promotional Offer Badge */}
            <motion.button
              type="button"
              onClick={onBookDemo}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT }}
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group relative mt-6 self-start overflow-hidden rounded-xl border border-amber-400/55 bg-gradient-to-r from-amber-500/20 via-amber-400/10 to-cyan-500/15 px-4 py-2.5 text-left shadow-lg shadow-amber-500/10 hover:border-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <motion.span
                aria-hidden="true"
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/25 to-transparent skew-x-[-18deg]"
              />
              <span className="relative flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-display font-extrabold text-amber-300 whitespace-nowrap">
                  <BadgePercent className="w-4 h-4 text-amber-300 shrink-0" />
                  Up to 75% OFF
                </span>
                <span aria-hidden="true" className="text-amber-400/50">·</span>
                <span className="font-semibold text-white whitespace-nowrap">
                  HRM ERP Software
                </span>
                <span className="inline-flex items-center gap-1 text-cyan-300 font-semibold whitespace-nowrap group-hover:translate-x-0.5 transition-transform">
                  Claim Offer
                  <ArrowRight className="w-3.5 h-3.5" />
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
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="group relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-cyan-400/35 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 shadow-2xl">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Young business executive working on TalentCrest ERP module dashboard on her laptop"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-[56%_center] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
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
