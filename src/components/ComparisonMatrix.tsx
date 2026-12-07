import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calculator, Check } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/erpData';
import { ParallaxBackdrop, SlideReveal } from './ScrollSlideEffects';

type MatrixView = 'matrix' | 'outcomes' | 'roi';

interface ComparisonMatrixProps {
  onApplyRoiToQuote?: (payload: {
    country: string;
    currency: string;
    teamSize: string;
  }) => void;
}

const OUTCOME_CARDS = [
  {
    metric: '100% SIF Accuracy',
    claim: 'WPS Payroll & Bank File Validation',
    detail: 'Pre-validates QIDs, IBAN formats, and variable overtime before bank upload across all staff.',
    accent: 'text-emerald-300',
  },
  {
    metric: '0 Missed Renewals',
    claim: 'Automated 90 / 60 / 30-Day Expiry Radar',
    detail: 'Tracks 16+ expiring QIDs, passports, trade licenses, and vehicle Istimaras in one queue.',
    accent: 'text-rose-300',
  },
  {
    metric: '2-Way Ledger Sync',
    claim: 'TallyPrime & Multi-Currency QAR Closures',
    detail: 'Eliminates manual voucher re-entry between HR payroll, petty cash floats, and TallyPrime.',
    accent: 'text-indigo-300',
  },
  {
    metric: '70% Fewer Walk-Ins',
    claim: 'Employee Self-Service & Roster Portal',
    detail: 'Staff check live punches, leave eligibility, and QAR salary advances directly on mobile.',
    accent: 'text-cyan-300',
  },
];

const ROI_CURRENCIES: Array<{
  country: string;
  currency: 'QAR' | 'KWD' | 'OMR' | 'AED' | 'INR';
  hourlyRate: number;
  monthlyLeakagePerHead: number;
}> = [
  { country: 'Qatar', currency: 'QAR', hourlyRate: 95, monthlyLeakagePerHead: 42 },
  { country: 'Kuwait', currency: 'KWD', hourlyRate: 8, monthlyLeakagePerHead: 3.5 },
  { country: 'Oman', currency: 'OMR', hourlyRate: 10, monthlyLeakagePerHead: 4.4 },
  { country: 'UAE', currency: 'AED', hourlyRate: 96, monthlyLeakagePerHead: 43 },
  { country: 'India', currency: 'INR', hourlyRate: 950, monthlyLeakagePerHead: 380 },
];

const COMPARE_BG_IMAGE = '/src/assets/images/hr_workplace_operations_1796412281480.jpg';

export function ComparisonMatrix({ onApplyRoiToQuote }: ComparisonMatrixProps) {
  const [view, setView] = useState<MatrixView>('matrix');
  const [staffCount, setStaffCount] = useState(120);
  const [roiCountryIdx, setRoiCountryIdx] = useState(0);
  const [includePayroll, setIncludePayroll] = useState(true);
  const [includeCompliance, setIncludeCompliance] = useState(true);
  const [includeFinance, setIncludeFinance] = useState(true);

  const selectedRegion = ROI_CURRENCIES[roiCountryIdx] ?? ROI_CURRENCIES[0];

  const roiStats = useMemo(() => {
    const scopeMultiplier =
      (includePayroll ? 0.45 : 0) +
      (includeCompliance ? 0.3 : 0) +
      (includeFinance ? 0.25 : 0);
    const activeMultiplier = Math.max(0.25, scopeMultiplier);

    const hoursSavedMonthly = Math.round(
      (16 + staffCount * 0.48) * activeMultiplier
    );
    const annualAdminSavings = Math.round(
      hoursSavedMonthly * 12 * selectedRegion.hourlyRate +
        staffCount * 12 * selectedRegion.monthlyLeakagePerHead * activeMultiplier
    );

    const teamSizeBracket =
      staffCount <= 50
        ? '1–50'
        : staffCount <= 200
          ? '51–200'
          : staffCount <= 500
            ? '201–500'
            : '500+';

    return {
      hoursSavedMonthly,
      annualAdminSavings,
      teamSizeBracket,
      reclaimedWorkdays: Math.max(1, Math.round(hoursSavedMonthly / 8)),
    };
  }, [staffCount, selectedRegion, includePayroll, includeCompliance, includeFinance]);

  return (
    <section
      id="compare"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-[#040B14] border-t border-slate-800/70 text-slate-100"
    >
      <ParallaxBackdrop
        src={COMPARE_BG_IMAGE}
        alt="Modern enterprise HR and operations floor in natural daylight"
        opacityClass="opacity-45"
        scrimStyle="linear-gradient(180deg, rgba(4, 11, 20, 0.86) 0%, rgba(4, 11, 20, 0.62) 50%, rgba(4, 11, 20, 0.88) 100%)"
      />

      <div className="relative w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SlideReveal direction="left" className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-400">
              Platform Architecture, Impact &amp; ROI
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Why Enterprises Consolidate onto TalentCrest
            </h2>
          </SlideReveal>

          <SlideReveal
            direction="right"
            delay={0.05}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-900/90 border border-slate-800 rounded-xl self-start lg:self-auto"
          >
            {(
              [
                { id: 'matrix', label: 'Capabilities Matrix' },
                { id: 'outcomes', label: 'Measurable Outcomes' },
                { id: 'roi', label: 'ROI & Savings Calculator' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`relative px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === tab.id ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {view === tab.id && (
                  <motion.span
                    layoutId="matrix-view-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-cyan-400 rounded-lg shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {tab.id === 'roi' && <Calculator className="w-3.5 h-3.5" />}
                  {tab.label}
                </span>
              </button>
            ))}
          </SlideReveal>
        </div>

        <AnimatePresence mode="wait">
          {view === 'matrix' ? (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 bg-[#081523]/92 backdrop-blur-xs border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-900/90 text-xs font-semibold text-slate-300">
                      <th className="py-4 px-5 w-1/4">Operational Pillar</th>
                      <th className="py-4 px-5 w-1/4">Disconnected Spreadsheets</th>
                      <th className="py-4 px-5 w-1/4 text-cyan-300 bg-cyan-500/10">
                        TalentCrest Core ERP Suite
                      </th>
                      <th className="py-4 px-5 w-1/4 text-indigo-300 bg-indigo-500/10">
                        Core ERP + Vertical Software
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/90 text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.capability} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-4 px-5 font-semibold text-white">{row.capability}</td>
                        <td className="py-4 px-5 text-slate-400 text-xs sm:text-sm">
                          {row.spreadsheets}
                        </td>
                        <td className="py-4 px-5 text-slate-200 bg-cyan-500/5 text-xs sm:text-sm font-medium">
                          {row.coreSuite}
                        </td>
                        <td className="py-4 px-5 text-slate-100 bg-indigo-500/5 text-xs sm:text-sm font-medium">
                          {row.enterpriseBundle}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : view === 'outcomes' ? (
            <motion.div
              key="outcomes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {OUTCOME_CARDS.map((card, idx) => (
                <motion.div
                  key={card.claim}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className="bg-[#081523]/92 backdrop-blur-xs border border-slate-800 hover:border-cyan-400/50 rounded-2xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <p className={`font-display text-2xl font-extrabold tabular-nums ${card.accent}`}>
                      {card.metric}
                    </p>
                    <h3 className="mt-2 text-base font-bold text-white">{card.claim}</h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{card.detail}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="roi"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 rounded-2xl border border-cyan-500/30 bg-[#081523]/95 backdrop-blur-xs p-6 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Left Interactive Calculator Controls */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Multi-Currency ERP Savings &amp; Hours Estimator
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Model administrative hours reclaimed and annual overhead avoided when replacing
                    manual WPS prep, document trackers, and spreadsheet reconciliation.
                  </p>
                </div>

                {/* Staff Count Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="roi-staff-slider"
                      className="text-xs font-semibold text-slate-200"
                    >
                      Active Workforce Size
                    </label>
                    <span className="font-mono text-base font-bold text-cyan-300 tabular-nums">
                      {staffCount.toLocaleString()} Employees
                    </span>
                  </div>
                  <input
                    id="roi-staff-slider"
                    type="range"
                    min={15}
                    max={1000}
                    step={5}
                    value={staffCount}
                    onChange={(e) => setStaffCount(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-2">
                    {[35, 120, 300, 650].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setStaffCount(preset)}
                        className={`px-3 py-1 text-xs font-mono rounded-lg border transition-colors cursor-pointer ${
                          staffCount === preset
                            ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-bold'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        {preset} Staff
                      </button>
                    ))}
                  </div>
                </div>

                {/* Operating Country / Currency */}
                <div>
                  <span className="block text-xs font-semibold text-slate-200 mb-2">
                    Operating Country &amp; Ledger Currency
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ROI_CURRENCIES.map((reg, idx) => (
                      <button
                        key={reg.currency}
                        type="button"
                        onClick={() => setRoiCountryIdx(idx)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                          roiCountryIdx === idx
                            ? 'bg-indigo-500/20 border-indigo-400 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {reg.country} · {reg.currency}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Consolidated Workflows */}
                <div>
                  <span className="block text-xs font-semibold text-slate-200 mb-2">
                    Workflows Consolidated
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      {
                        label: 'WPS Payroll & Attendance',
                        checked: includePayroll,
                        toggle: () => setIncludePayroll((p) => !p),
                      },
                      {
                        label: 'Law 14 & Expiry Radar',
                        checked: includeCompliance,
                        toggle: () => setIncludeCompliance((p) => !p),
                      },
                      {
                        label: 'Finance & PR / LPO',
                        checked: includeFinance,
                        toggle: () => setIncludeFinance((p) => !p),
                      },
                    ].map((wf) => (
                      <button
                        key={wf.label}
                        type="button"
                        onClick={wf.toggle}
                        aria-pressed={wf.checked}
                        className={`px-3 py-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          wf.checked
                            ? 'bg-emerald-500/15 border-emerald-400/60 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        <span className="truncate">{wf.label}</span>
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                            wf.checked
                              ? 'bg-emerald-400 text-slate-950'
                              : 'border border-slate-600 bg-slate-950'
                          }`}
                        >
                          {wf.checked && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Live Calculated Output Panel */}
              <div className="lg:col-span-5 rounded-xl bg-slate-900/95 border border-slate-800 p-6 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-cyan-300">
                      Estimated Annual Operating Savings ({selectedRegion.currency})
                    </p>
                    <p className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      {selectedRegion.currency} {roiStats.annualAdminSavings.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Illustrative projection across HR, payroll prep &amp; error prevention
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                    <div>
                      <p className="text-xs text-slate-400">Admin Time Reclaimed</p>
                      <p className="mt-1 font-display text-2xl font-bold text-emerald-300 tabular-nums">
                        {roiStats.hoursSavedMonthly} hrs/mo
                      </p>
                      <p className="text-[11px] text-slate-400 tabular-nums">
                        ~{roiStats.reclaimedWorkdays} staff workdays/mo
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">HRM Launch Incentive</p>
                      <p className="mt-1 font-display text-2xl font-bold text-amber-300 tabular-nums">
                        Up to 75% OFF
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {roiStats.teamSizeBracket} Staff tier
                      </p>
                    </div>
                  </div>
                </div>

                {onApplyRoiToQuote && (
                  <button
                    type="button"
                    onClick={() =>
                      onApplyRoiToQuote({
                        country: selectedRegion.country,
                        currency: selectedRegion.currency,
                        teamSize: roiStats.teamSizeBracket,
                      })
                    }
                    className="w-full py-3 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Apply {selectedRegion.currency} Scope &amp; Claim Offer
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
