import { useState } from 'react';
import { ArrowRight, BadgePercent, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface HeroSectionProps {
  onBookDemo: () => void;
  onExploreModules: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/talentcrest_exec_branded_1796925386540.jpg';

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
          className="w-full lg:w-[43%] xl:w-[40%] max-w-2xl flex flex-col justify-center"
        >
          <h1 className="font-display tracking-tight text-white">
            <span
              className="block font-extrabold leading-[1.02] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-indigo-300 drop-shadow-[0_2px_18px_rgba(4,11,20,0.85)]"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.75rem)' }}
            >
              TalentCrest
            </span>
            <span
              className="mt-2.5 block font-bold leading-tight text-slate-100 drop-shadow-[0_2px_12px_rgba(4,11,20,0.9)]"
              style={{ fontSize: 'clamp(1.3rem, 2.15vw, 2.15rem)', textWrap: 'balance' }}
            >
              All-in-one Business Management ERP Software
            </span>
          </h1>

          <p className="mt-4 font-display text-lg sm:text-xl xl:text-[1.3rem] font-semibold text-cyan-200 leading-snug max-w-2xl">
            One Platform. Every Part of Your Business.
          </p>

          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
            Smart software for{' '}
            <strong className="font-bold text-white">HRMS &amp; Payroll</strong>,{' '}
            <strong className="font-bold text-white">Accounting &amp; Finance</strong>,{' '}
            <strong className="font-bold text-white">Sales &amp; Procurement</strong>,{' '}
            <strong className="font-bold text-white">CRM</strong>,{' '}
            <strong className="font-bold text-white">Real Estate Management</strong>,{' '}
            <strong className="font-bold text-white">Garage Management</strong>,{' '}
            <strong className="font-bold text-white">Manpower Management</strong>,{' '}
            <strong className="font-bold text-white">Fleet Management</strong>, and{' '}
            <strong className="font-bold text-white">Custom Website Design</strong>, built to help you work faster
            and grow with confidence.
          </p>

          {/* Borderless Animated Limited-Time Offer Block */}
          <motion.button
            type="button"
            onClick={onBookDemo}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            className="group relative mt-6 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900/90 via-[#091524]/92 to-slate-950/85 backdrop-blur-md px-5 py-4 sm:px-6 sm:py-5 text-left shadow-[0_22px_50px_-14px_rgba(0,0,0,0.75)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {/* Subtle warm corner glow without any outer border */}
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                background:
                  'radial-gradient(circle at 8% 15%, rgba(251, 191, 36, 0.18) 0%, rgba(6, 182, 212, 0.08) 46%, transparent 78%)',
              }}
            />
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { x: ['-130%', '230%'] }}
              transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-[-18deg]"
            />

            <span className="relative block space-y-3">
              {/* Top Row: Animated Offer Badge + Action Pill */}
              <span className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <motion.span
                    animate={shouldReduceMotion ? undefined : { rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/25"
                  >
                    <BadgePercent className="w-5 h-5" />
                  </motion.span>
                  <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-400">
                    Up to 75% OFF — Limited-Time Offer
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 group-hover:from-amber-200 group-hover:to-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 shadow-md shadow-amber-500/20 transition-all">
                  Claim Offer
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>

              {/* Full-Width Clean Copy Below */}
              <span className="block">
                <span className="block font-display text-lg sm:text-xl font-bold text-white leading-snug">
                  Run Your Business, Not Your Spreadsheets
                </span>
                <span className="mt-1.5 block text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Disconnected systems slow you down. TalentCrest brings your people, money, customers
                  and assets together in one place, so you spend less time chasing information and more
                  time making decisions.
                </span>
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
