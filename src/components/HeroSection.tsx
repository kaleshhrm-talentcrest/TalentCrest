import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onBookDemo: () => void;
  onExploreModules: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/talentcrest_exec_laptop_v2_1796410666247.jpg';

const HERO_METRICS = [
  {
    value: '12 Suites · 38 Modules',
    label: 'Core Enterprise ERP',
    detail: 'HR, WPS Payroll, Projects, Sales, Purchase, Assets, Finance & Self-Service',
    accentClass: 'text-cyan-300',
    hoverBorder: 'hover:border-cyan-400/50',
  },
  {
    value: '9 Vertical Apps',
    label: 'Industry-Ready Software',
    detail: 'Garage, Manpower, Real Estate, Contracts, TallyPrime, Websites & Custom',
    accentClass: 'text-indigo-300',
    hoverBorder: 'hover:border-indigo-400/50',
  },
  {
    value: 'Built-In Guardrails',
    label: 'Automated Statutory Engine',
    detail: 'Automated EOSB gratuity, bank salary validation & expiry alerts',
    accentClass: 'text-emerald-300',
    hoverBorder: 'hover:border-emerald-400/50',
  },
  {
    value: 'QAR · Multi-Currency',
    label: 'Audit-Ready Ledger Sync',
    detail: 'Petty cash floats, visa costs, closures & accounting vouchers',
    accentClass: 'text-amber-300',
    hoverBorder: 'hover:border-amber-400/50',
  },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onBookDemo, onExploreModules }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950/92 text-white pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-slate-800/80"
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

            <div className="mt-8 flex flex-wrap items-center gap-4">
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
                <span className="font-mono text-cyan-300">Live ERP Module View</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column animated overview strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 + idx * 0.06, ease: EASE_OUT }}
              whileHover={{ y: -4 }}
              className={`bg-slate-900/90 border border-slate-800 ${item.hoverBorder} rounded-xl p-5 flex flex-col justify-between transition-colors`}
            >
              <div>
                <p className={`font-display text-lg font-bold tabular-nums ${item.accentClass}`}>
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{item.label}</p>
              </div>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
