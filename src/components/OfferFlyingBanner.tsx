import { ArrowRight, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface OfferFlyingBannerProps {
  onClaimOffer: () => void;
}

const OWNERSHIP_GUARANTEES = [
  'One-Time Payment',
  'No Yearly Renewal Fee',
  'No Subscription Fee',
  'No Hidden Cost',
  'Lifetime License Ownership',
  'Dedicated Onboarding & Support',
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function OfferFlyingBanner({ onClaimOffer }: OfferFlyingBannerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Special one-time ownership offer for ERP Software, Website Design, and Freelance HRM Service"
      className="relative z-20 bg-[#040B14] pt-3 pb-1 sm:pt-4 sm:pb-2 px-3 sm:px-6 lg:px-10 xl:px-14 2xl:px-16"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: -18, scale: 0.985 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="relative max-w-[1800px] mx-auto overflow-hidden rounded-2xl border border-amber-400/25 bg-gradient-to-r from-[#071426] via-[#0D213A] to-[#071426] shadow-[0_16px_42px_-14px_rgba(251,191,36,0.18),0_20px_44px_-16px_rgba(0,0,0,0.85)]"
      >
        {/* Top luminous hairline highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/75 to-transparent"
        />

        {/* Subtle ambient radial aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/4 w-96 h-32 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(251, 191, 36, 0.14) 0%, rgba(34, 211, 238, 0.08) 55%, transparent 100%)',
          }}
        />

        {/* Continuous smooth light shimmer flying across the banner */}
        <motion.div
          aria-hidden="true"
          animate={shouldReduceMotion ? undefined : { x: ['-35%', '140%'] }}
          transition={{ duration: 4.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-[-22deg]"
        />

        {/* Primary Row: Executive Pricing Showcase + Claim CTA */}
        <div className="relative z-10 px-4 py-3 sm:px-6 sm:py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 lg:gap-6">
          {/* Left: Offer Title & Icon */}
          <div className="flex items-center justify-between lg:justify-start gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <motion.span
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -2.5, 0] }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/25"
              >
                <Tag className="w-4 h-4" />
              </motion.span>
              <div className="min-w-0">
                <p className="font-display text-xs sm:text-sm font-bold tracking-tight text-amber-300 leading-tight">
                  Special Lifetime Ownership Offer
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 leading-tight mt-0.5">
                  Direct enterprise pricing with zero recurring lock-in
                </p>
              </div>
            </div>

            {/* Mobile CTA */}
            <button
              type="button"
              onClick={onClaimOffer}
              className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-slate-950 text-xs font-extrabold whitespace-nowrap shrink-0 shadow-md shadow-amber-500/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Claim Offer
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Center: Crisp Triple Pricing Lockup (Tight Display Numerals, Zero Overlap) */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 xl:gap-x-6 lg:justify-center">
            <div className="flex items-baseline gap-2">
              <span className="text-xs sm:text-sm font-semibold text-slate-200 whitespace-nowrap">
                ERP Software
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400 whitespace-nowrap">
                Starting
              </span>
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-amber-300 tabular-nums whitespace-nowrap">
                999 QAR
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:block h-5 w-px bg-slate-700/80 shrink-0"
            />

            <div className="flex items-baseline gap-2">
              <span className="text-xs sm:text-sm font-semibold text-slate-200 whitespace-nowrap">
                Website Design
              </span>
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-cyan-300 tabular-nums whitespace-nowrap">
                999 QAR
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:block h-5 w-px bg-slate-700/80 shrink-0"
            />

            <div className="flex items-baseline gap-2">
              <span className="text-xs sm:text-sm font-semibold text-slate-200 whitespace-nowrap">
                Freelance HRM Service
              </span>
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-emerald-300 tabular-nums whitespace-nowrap">
                999 QAR
              </span>
            </div>
          </div>

          {/* Right: Desktop Primary Action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              onClick={onClaimOffer}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 hover:from-amber-200 hover:to-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 shadow-lg shadow-amber-500/25 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Claim Offer
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Dedicated Full-Width Flying Ticker Rail Underneath (Zero Collision) */}
        <div className="relative border-t border-white/[0.08] bg-[#040B15]/75 py-2 px-4 sm:px-6 flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 whitespace-nowrap shrink-0 pr-3 border-r border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>Zero-Fee Guarantee</span>
          </div>

          <div
            className="tc-fly-marquee-wrap relative flex-1 min-w-0 overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)',
            }}
          >
            <div className="tc-fly-marquee-track items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex items-center shrink-0 pr-10 sm:pr-14 gap-8 sm:gap-12"
                >
                  {OWNERSHIP_GUARANTEES.map((item, idx) => (
                    <span
                      key={`${copyIdx}-${idx}`}
                      className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
