import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPARISON_ROWS } from '../data/erpData';

type MatrixView = 'matrix' | 'outcomes';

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

const COMPARE_BG_IMAGE = '/src/assets/images/hr_workplace_operations_1796412281480.jpg';

export function ComparisonMatrix() {
  const [view, setView] = useState<MatrixView>('matrix');
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section
      id="compare"
      className="relative overflow-hidden py-16 sm:py-20 bg-slate-950 text-slate-100 border-b border-slate-800/80"
    >
      {/* Crisp HR operations floor background subtly visible behind dark slate glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-slate-950">
        {!bgFailed && (
          <img
            src={COMPARE_BG_IMAGE}
            alt="Modern enterprise HR and operations floor in natural daylight"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover object-center opacity-45"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(2, 6, 23, 0.76) 0%, rgba(2, 6, 23, 0.50) 50%, rgba(2, 6, 23, 0.80) 100%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-400">
              Platform Architecture &amp; Operational Impact
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Why Enterprises Consolidate onto TalentCrest
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-900/90 border border-slate-800 rounded-xl self-start md:self-auto">
            <button
              type="button"
              onClick={() => setView('matrix')}
              className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'matrix' ? 'text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {view === 'matrix' && (
                <motion.span
                  layoutId="matrix-view-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-cyan-400 rounded-lg shadow-sm"
                />
              )}
              <span className="relative z-10">Capabilities Matrix</span>
            </button>
            <button
              type="button"
              onClick={() => setView('outcomes')}
              className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'outcomes' ? 'text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {view === 'outcomes' && (
                <motion.span
                  layoutId="matrix-view-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-cyan-400 rounded-lg shadow-sm"
                />
              )}
              <span className="relative z-10">Measurable Outcomes</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'matrix' ? (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 bg-[#081523]/90 backdrop-blur-xs border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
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
          ) : (
            <motion.div
              key="outcomes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {OUTCOME_CARDS.map((card, idx) => (
                <motion.div
                  key={card.claim}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.26, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className="bg-[#081523]/90 backdrop-blur-xs border border-slate-800 hover:border-cyan-400/50 rounded-2xl p-6 flex flex-col justify-between transition-colors"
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
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
