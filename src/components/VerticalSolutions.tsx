import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SlideReveal } from './ScrollSlideEffects';
import {
  Briefcase,
  Building2,
  Calculator,
  Check,
  Code2,
  FileSpreadsheet,
  Globe,
  HardHat,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import {
  ACCENT_STYLES,
  VERTICAL_SOLUTIONS,
  type VerticalSolution,
} from '../data/erpData';

interface VerticalSolutionsProps {
  selectedVerticals: string[];
  onToggleVertical: (verticalId: string) => void;
  onJumpToQuote: () => void;
}

const SOLUTION_ICONS: Record<string, typeof ShoppingBag> = {
  'procurement-sales': ShoppingBag,
  tallyprime: Calculator,
  garage: Wrench,
  recruitment: Briefcase,
  manpower: HardHat,
  contracts: FileSpreadsheet,
  'real-estate': Building2,
  customised: Code2,
  'website-creation': Globe,
};

export function VerticalSolutions({
  selectedVerticals,
  onToggleVertical,
  onJumpToQuote,
}: VerticalSolutionsProps) {
  const [activePreviewId, setActivePreviewId] = useState<string>(VERTICAL_SOLUTIONS[0].id);

  const activeSolution: VerticalSolution = useMemo(
    () => VERTICAL_SOLUTIONS.find((v) => v.id === activePreviewId) ?? VERTICAL_SOLUTIONS[0],
    [activePreviewId]
  );

  const activeAccent = ACCENT_STYLES[activeSolution.accent];

  return (
    <section
      id="solutions"
      className="py-16 sm:py-20 lg:py-24 bg-[#07111F] border-t border-slate-800/70 text-slate-100"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <SlideReveal direction="left" className="max-w-3xl">
          <p className="text-sm font-semibold text-cyan-400">
            Specialized &amp; Vertical Software Solutions
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Nine Industry-Specific Solutions Built on the Same Core Ledger
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Extend TalentCrest with dedicated software for trading, TallyPrime accounting, automotive garages,
            recruitment agencies, manpower supply, EPC contracts, real estate portfolios, bespoke engineering, or customised website creation.
          </p>
        </SlideReveal>

        {/* Interactive Use-Case Preview Spotlight */}
        <div
          id="solutions-spotlight"
          className="mt-10 rounded-2xl bg-[#091826] border border-slate-800 p-6 sm:p-8 scroll-mt-20"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <p className="text-xs font-mono text-slate-400">
                    Solution {activeSolution.index} <span aria-hidden="true">·</span> {activeSolution.sector}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeSolution.name}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleVertical(activeSolution.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedVerticals.includes(activeSolution.id)
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-800 hover:bg-slate-700 text-white'
                    }`}
                  >
                    {selectedVerticals.includes(activeSolution.id) && <Check className="w-3.5 h-3.5" />}
                    {selectedVerticals.includes(activeSolution.id)
                      ? 'Included in Quote'
                      : '+ Include in Quote'}
                  </button>

                  <button
                    type="button"
                    onClick={onJumpToQuote}
                    className="px-4 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Solution Demo
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 4-Stage Pipeline */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <p className="text-sm text-slate-300 leading-relaxed">{activeSolution.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeSolution.workflowSteps.map((wf, idx) => (
                  <div
                    key={wf.step}
                    className="p-4 rounded-xl bg-slate-900/90 border border-slate-800"
                  >
                    <p className={`text-xs font-mono font-semibold ${activeAccent.darkText}`}>
                      0{idx + 1}. {wf.step}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{wf.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Sample Record & Metrics */}
            <div className="lg:col-span-5 rounded-xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <span className="text-xs font-semibold text-white">
                    {activeSolution.sampleRecordTitle}
                  </span>
                  <span className="text-[11px] font-mono text-amber-300">Sample Preview Data</span>
                </div>

                <div className="mt-4 space-y-3">
                  {activeSolution.sampleRows.map((row) => (
                    <div
                      key={row.col1}
                      className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">{row.col1}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate">{row.col2}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs font-mono font-semibold text-cyan-300 tabular-nums">
                          {row.col3}
                        </p>
                        <p className="text-[11px] text-emerald-300 mt-0.5">{row.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-2 gap-4">
                {activeSolution.sampleMetrics.map((sm) => (
                  <div key={sm.label}>
                    <p className="text-[11px] text-slate-400">{sm.label}</p>
                    <p className={`mt-0.5 font-display text-lg font-bold tabular-nums ${activeAccent.darkText}`}>
                      {sm.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 9-Solution Interactive Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {VERTICAL_SOLUTIONS.map((sol, idx) => {
            const Icon = SOLUTION_ICONS[sol.id] ?? ShoppingBag;
            const style = ACCENT_STYLES[sol.accent];
            const isPreviewing = activePreviewId === sol.id;
            const isSelected = selectedVerticals.includes(sol.id);

            return (
              <motion.article
                key={sol.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.36, delay: Math.min(idx * 0.035, 0.2), ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-5 flex flex-col justify-between transition-colors border ${
                  isPreviewing
                    ? 'bg-[#0C2033] border-cyan-400/60 shadow-lg shadow-cyan-500/10'
                    : 'bg-[#081523] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg ${style.darkBgSoft} flex items-center justify-center shrink-0`}
                    >
                      <Icon className={`w-4 h-4 ${style.darkText}`} />
                    </div>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      Solution {sol.index}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-white leading-snug">
                    {sol.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{sol.sector}</p>
                  {(sol.id === 'procurement-sales' ||
                    sol.id === 'garage' ||
                    sol.id === 'real-estate' ||
                    sol.id === 'website-creation') && (
                    <p className="mt-1.5 text-xs font-semibold text-amber-300">
                      Limited-Time Offer · Up to 75% OFF
                    </p>
                  )}
                  <p className="mt-3 text-xs text-slate-300 leading-relaxed">{sol.tagline}</p>

                  <ul className="mt-4 pt-3 border-t border-slate-800/90 space-y-1.5">
                    {sol.capabilities.map((cap) => (
                      <li key={cap} className="text-[11px] text-slate-300 leading-snug">
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePreviewId(sol.id);
                      document
                        .getElementById('solutions-spotlight')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }}
                    className={`text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isPreviewing ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isPreviewing ? 'Previewing Above' : 'Preview Workflow'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleVertical(sol.id)}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {isSelected ? 'Selected' : '+ Quote'}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
