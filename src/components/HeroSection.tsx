import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Globe,
  Handshake,
  HardHat,
  Layers,
  ShoppingCart,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroSectionProps {
  onBookDemo: () => void;
  onExploreModules: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/talentcrest_exec_branded_1796925386540.jpg';

const HERO_MODULES = [
  {
    id: 'hr',
    label: 'HRMS & Payroll',
    caption: 'WPS & Attendance',
    Icon: Users,
    iconBox: 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300',
    hoverBorder: 'hover:border-cyan-400/60 hover:shadow-cyan-500/15',
    topBar: 'from-cyan-400/70 via-cyan-300/30 to-transparent',
  },
  {
    id: 'accounting',
    label: 'Accounting & Finance',
    caption: 'GL, Tax & Cash Flow',
    Icon: Calculator,
    iconBox: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300',
    hoverBorder: 'hover:border-emerald-400/60 hover:shadow-emerald-500/15',
    topBar: 'from-emerald-400/70 via-emerald-300/30 to-transparent',
  },
  {
    id: 'sales',
    label: 'Sales & Procurement',
    caption: 'Quotes, POs & Billing',
    Icon: ShoppingCart,
    iconBox: 'bg-sky-500/15 border-sky-400/35 text-sky-300',
    hoverBorder: 'hover:border-sky-400/60 hover:shadow-sky-500/15',
    topBar: 'from-sky-400/70 via-sky-300/30 to-transparent',
  },
  {
    id: 'crm',
    label: 'CRM',
    caption: 'Leads & Follow-Ups',
    Icon: Handshake,
    iconBox: 'bg-indigo-500/15 border-indigo-400/35 text-indigo-300',
    hoverBorder: 'hover:border-indigo-400/60 hover:shadow-indigo-500/15',
    topBar: 'from-indigo-400/70 via-indigo-300/30 to-transparent',
  },
  {
    id: 'real-estate',
    label: 'Real Estate Management',
    caption: 'Tenants & Rent',
    Icon: Building2,
    iconBox: 'bg-violet-500/15 border-violet-400/35 text-violet-300',
    hoverBorder: 'hover:border-violet-400/60 hover:shadow-violet-500/15',
    topBar: 'from-violet-400/70 via-violet-300/30 to-transparent',
  },
  {
    id: 'garage',
    label: 'Garage Management',
    caption: 'Job Cards & Parts',
    Icon: Wrench,
    iconBox: 'bg-amber-500/15 border-amber-400/35 text-amber-300',
    hoverBorder: 'hover:border-amber-400/60 hover:shadow-amber-500/15',
    topBar: 'from-amber-400/70 via-amber-300/30 to-transparent',
  },
  {
    id: 'manpower',
    label: 'Manpower Management',
    caption: 'Projects & Timesheets',
    Icon: HardHat,
    iconBox: 'bg-teal-500/15 border-teal-400/35 text-teal-300',
    hoverBorder: 'hover:border-teal-400/60 hover:shadow-teal-500/15',
    topBar: 'from-teal-400/70 via-teal-300/30 to-transparent',
  },
  {
    id: 'fleet',
    label: 'Fleet Management',
    caption: 'Vehicles, Drivers & Fuel',
    Icon: Truck,
    iconBox: 'bg-blue-500/15 border-blue-400/35 text-blue-300',
    hoverBorder: 'hover:border-blue-400/60 hover:shadow-blue-500/15',
    topBar: 'from-blue-400/70 via-blue-300/30 to-transparent',
  },
  {
    id: 'website',
    label: 'Custom Website Design',
    caption: 'Brand Web Presence',
    Icon: Globe,
    iconBox: 'bg-rose-500/15 border-rose-400/35 text-rose-300',
    hoverBorder: 'hover:border-rose-400/60 hover:shadow-rose-500/15',
    topBar: 'from-rose-400/70 via-rose-300/30 to-transparent',
  },
] as const;

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  onBookDemo,
  onExploreModules,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#040B14] text-white pt-3 pb-12 sm:pb-14 lg:py-10 xl:py-12 lg:min-h-[530px] xl:min-h-[575px] flex items-center"
    >
      {/* Large Blended Desktop Photo Layer — positioned so the TalentCrest laptop screen & executive are 100% clear */}
      {!imgFailed ? (
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-[34%] xl:left-[33%] right-0 overflow-hidden"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.6) 8%, black 16%, black 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.6) 8%, black 16%, black 100%)',
          }}
        >
          <motion.img
            src={HERO_IMAGE_PATH}
            alt="Business executive using TalentCrest ERP dashboard with TalentCrest branding visible on the laptop screen"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            initial={shouldReduceMotion ? false : { opacity: 0.8, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
            className="w-full h-full object-cover object-[64%_30%] xl:object-[66%_30%]"
          />
          {/* Top & bottom soft vertical feather into #040B14 */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(4, 11, 20, 0.7) 0%, transparent 14%, transparent 82%, #040B14 100%)',
            }}
          />
        </div>
      ) : null}

      {/* Left-edge protective backdrop strictly behind the writing area */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-[45%] xl:w-[44%]"
        style={{
          background:
            'linear-gradient(90deg, #040B14 0%, #040B14 76%, rgba(4, 11, 20, 0.82) 90%, transparent 100%)',
        }}
      />

      {/* Clean subtle architectural dot grid behind writing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(56, 189, 248, 0.45) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage:
            'radial-gradient(ellipse 52% 75% at 20% 45%, black 20%, transparent 100%)',
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { opacity: [0.4, 0.68, 0.4], scale: [1, 1.04, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 -left-24 w-[580px] h-[580px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, rgba(79, 70, 229, 0.08) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        {/* Mobile & Tablet Blended Top Showcase (full laptop screen + TalentCrest branding clearly visible above copy) */}
        {!imgFailed && (
          <div className="lg:hidden relative -mx-4 sm:-mx-6 mb-5 aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
            <img
              src={HERO_IMAGE_PATH}
              alt="Business executive using TalentCrest ERP dashboard with TalentCrest branding visible on the laptop screen"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-[54%_30%]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(4, 11, 20, 0.25) 0%, transparent 25%, transparent 65%, rgba(4, 11, 20, 0.72) 86%, #040B14 100%)',
              }}
            />
          </div>
        )}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: EASE_OUT }}
          className="w-full lg:w-[48%] xl:w-[46%] max-w-3xl flex flex-col justify-center"
        >
          <h1
            className="font-display font-extrabold tracking-tight leading-[1.08] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-indigo-300 drop-shadow-[0_2px_18px_rgba(4,11,20,0.85)]"
            style={{ fontSize: 'clamp(2.1rem, 3.65vw, 3.65rem)', textWrap: 'balance' }}
          >
            Run Your Business, Not Your Spreadsheets
          </h1>

          <p className="mt-3.5 font-display text-lg sm:text-xl xl:text-[1.3rem] font-semibold text-cyan-200 leading-snug max-w-xl">
            TalentCrest is all-in-one ERP software for growing businesses in Qatar.
          </p>

          <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
            Manage your people, payroll, finances, sales, purchasing and fleet in one connected platform.
            Spend less time chasing information and more time making decisions.
          </p>

          <div
            aria-label="Core ERP and business software modules"
            className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3"
          >
            {HERO_MODULES.map(({ id, label, caption, Icon, iconBox, hoverBorder, topBar }, idx) => (
              <motion.a
                key={id}
                href="#solutions"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.04 * idx, ease: EASE_OUT }}
                whileHover={{ y: -3 }}
                className={`group/mod relative overflow-hidden flex items-start gap-3 px-3 py-2.5 sm:px-3.5 sm:py-3 rounded-xl bg-gradient-to-br from-slate-900/90 via-[#091526]/90 to-slate-950/90 backdrop-blur-sm border border-slate-800/90 ${hoverBorder} shadow-lg shadow-black/30 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r ${topBar} opacity-75 group-hover/mod:opacity-100 transition-opacity`}
                />
                <span
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 shadow-inner transition-transform duration-200 group-hover/mod:scale-105 ${iconBox}`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-1">
                    <span className="font-display text-xs sm:text-[12.5px] font-bold text-white leading-snug">
                      {label}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-3 h-3 mt-0.5 text-slate-500 group-hover/mod:text-cyan-300 group-hover/mod:translate-x-0.5 group-hover/mod:-translate-y-0.5 transition-all shrink-0"
                    />
                  </span>
                  <span className="mt-1 block text-[11px] text-slate-400 group-hover/mod:text-slate-300 leading-tight transition-colors">
                    {caption}
                  </span>
                </span>
              </motion.a>
            ))}
          </div>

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
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-xl backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Layers className="w-4 h-4 text-cyan-300" />
              Explore All Modules
            </motion.button>
          </div>

          <p className="mt-4 text-xs sm:text-[13px] font-medium text-slate-300 leading-relaxed">
            <span className="text-emerald-300 font-semibold">Multiple Branch &amp; Multiple User Login</span>{' '}
            <span aria-hidden="true" className="text-slate-500 mx-1">·</span>{' '}
            <span>Without Any Extra Cost</span>{' '}
            <span aria-hidden="true" className="text-slate-500 mx-1">·</span>{' '}
            <span>No Subscription Fee</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
