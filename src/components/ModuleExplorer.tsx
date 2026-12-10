import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ParallaxBackdrop, SlideReveal } from './ScrollSlideEffects';
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  Briefcase,
  Calculator,
  Check,
  FileSpreadsheet,
  Image as ImageIcon,
  Landmark,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingCart,
  Truck,
  UserCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  ACCENT_STYLES,
  ERP_CATEGORIES,
  type ErpModuleCategory,
} from '../data/erpData';

interface ModuleExplorerProps {
  onLaunchInCommandCenter: (categoryId: string, subModuleId: string) => void;
  selectedQuoteModules: string[];
  onToggleQuoteModule: (categoryId: string) => void;
  onOpenQuickSearch?: () => void;
  onJumpToQuote?: () => void;
}

type ExplorerFilter =
  | 'all'
  | 'hr-payroll'
  | 'operations-fleet'
  | 'finance-procurement'
  | 'compliance-self-service'
  | 'commercial-projects';

const FILTER_TABS: Array<{ id: ExplorerFilter; label: string }> = [
  { id: 'all', label: 'All Suites' },
  { id: 'hr-payroll', label: 'HR & Payroll' },
  { id: 'operations-fleet', label: 'Assets & Fleet' },
  { id: 'finance-procurement', label: 'Finance, Accounting & PR/LPO' },
  { id: 'compliance-self-service', label: 'Compliance & Self-Service' },
  { id: 'commercial-projects', label: 'Projects, Sales & Purchase' },
];

const hasDigits = (value?: string) => Boolean(value && /\d/.test(value));

const CATEGORY_ICONS: Record<string, typeof Users> = {
  hr: Users,
  payroll: Wallet,
  assets: Boxes,
  procurement: ShoppingCart,
  finance: Landmark,
  accounting: Calculator,
  vehicles: Truck,
  compliance: ShieldCheck,
  reports: BarChart3,
  'self-service': UserCheck,
  'projects-clients': Briefcase,
  'sales-finance': FileSpreadsheet,
  'purchase-mgmt': PackageCheck,
};

const REFERENCE_CAPTURES = [
  {
    src: '/assets/aistudio/Module_1_b981a603.png',
    title: 'HR & Payroll (WPS)',
    caption: 'Employee Directory, Separation & DCF, CTC Matrix, Payroll & WPS, Attendance LIVE, F&F Settlement',
  },
  {
    src: '/assets/aistudio/Module_2_2ff02d62.png',
    title: 'Assets, Procurement & Finance',
    caption: 'Asset Protocols, PR & LPO workflows, Petty Cash Active float, Visa Requisitions, Financial Closures',
  },
  {
    src: '/assets/aistudio/Module_3_6b045484.png',
    title: 'Fleet, Compliance & Self-Service',
    caption: 'Vehicles Register, Labour Law Compliance, Expiring Docs, AI HR Letters, EOSB & Salary Advance QAR',
  },
  {
    src: '/assets/aistudio/image_78b5f221.png',
    title: 'Projects, Sales & Purchase Management',
    caption: 'Projects & Clients, Customer Quotations, Invoices, Proforma, PO, Inventory & Matching',
  },
];

const HR_SECTION_BG = '/src/assets/images/hr_team_collaboration_1796412280753.jpg';

export function ModuleExplorer({
  onLaunchInCommandCenter,
  selectedQuoteModules,
  onToggleQuoteModule,
  onOpenQuickSearch,
  onJumpToQuote,
}: ModuleExplorerProps) {
  const [filter, setFilter] = useState<ExplorerFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerCategory, setDrawerCategory] = useState<ErpModuleCategory | null>(null);
  const [showCapturesModal, setShowCapturesModal] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerCategory(null);
        setShowCapturesModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ERP_CATEGORIES.filter((cat) => {
      const matchesGroup = filter === 'all' || cat.explorerGroup === filter;
      if (!matchesGroup) return false;
      if (!q) return true;
      const inName = cat.name.toLowerCase().includes(q) || cat.tagline.toLowerCase().includes(q);
      const inSubs = cat.subModules.some(
        (sub) =>
          sub.name.toLowerCase().includes(q) ||
          (sub.badge && sub.badge.toLowerCase().includes(q))
      );
      return inName || inSubs;
    });
  }, [filter, searchQuery]);

  return (
    <section
      id="core-erp"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-[#040B14] border-t border-slate-800/70 text-slate-100"
    >
      {/* Smooth scroll-linked parallax backdrop behind dark glass modules */}
      <ParallaxBackdrop
        src={HR_SECTION_BG}
        alt="HR professionals collaborating around workforce analytics"
        opacityClass="opacity-40"
        scrimStyle="linear-gradient(180deg, rgba(4, 11, 20, 0.88) 0%, rgba(4, 11, 20, 0.65) 50%, rgba(4, 11, 20, 0.90) 100%)"
      />

      <div className="relative w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SlideReveal direction="left" className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-400">
              Core All-in-One Management ERP Suite
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Thirteen Integrated Operational Suites, Zero Silos
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Every module shares one employee master, one QAR multi-currency ledger, and one approval engine.
              Inspect any suite below to view sub-modules or launch it directly inside the live preview.
            </p>
          </SlideReveal>

          <SlideReveal direction="right" delay={0.06} className="self-start lg:self-auto flex flex-wrap items-center gap-3">
            {onOpenQuickSearch && (
              <button
                type="button"
                onClick={onOpenQuickSearch}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/35 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Quick Finder (⌘K)
              </button>
            )}
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowCapturesModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-cyan-300" />
              View Reference ERP Sidebar Captures
            </motion.button>
          </SlideReveal>
        </div>

        {/* Interactive Filter Bar & Search */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/90">
          <div
            role="tablist"
            data-inner-scroll="true"
            aria-label="Filter core ERP suites"
            className="flex items-center gap-1 p-1 bg-slate-900/90 border border-slate-800 rounded-xl overflow-x-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="explorer-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-cyan-400 rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search WPS, EOSB, LPO, QAR..."
              aria-label="Search ERP modules"
              className="w-full pl-9 pr-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-800 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Module Cards Grid */}
        {filteredCategories.length === 0 ? (
          <div className="mt-10 py-14 text-center border border-slate-800 rounded-2xl bg-[#081523]/90">
            <p className="text-base font-semibold text-white">No ERP modules match "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg cursor-pointer"
            >
              Reset Module Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 xl:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredCategories.map((cat, idx) => {
                const Icon = CATEGORY_ICONS[cat.id] ?? Users;
                const style = ACCENT_STYLES[cat.accent];
                const isSelected = selectedQuoteModules.includes(cat.id);

                return (
                  <motion.article
                    layout
                    key={cat.id}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.08 }}
                    exit={{ opacity: 0, scale: 0.96, y: 8 }}
                    transition={{
                      duration: 0.36,
                      delay: Math.min(idx * 0.03, 0.2),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="group relative bg-[#081523]/92 backdrop-blur-xs border border-slate-800 hover:border-cyan-400/60 hover:shadow-2xl hover:shadow-cyan-500/10 rounded-2xl p-6 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <motion.div
                          whileHover={{ rotate: 4, scale: 1.06 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                          className={`w-10 h-10 rounded-xl ${style.darkBgSoft} border border-white/5 flex items-center justify-center shrink-0`}
                        >
                          <Icon className={`w-5 h-5 ${style.darkText}`} />
                        </motion.div>
                        {cat.badge && !hasDigits(cat.badge) && (
                          <p className={`text-xs font-mono text-right ${style.darkText}`}>
                            {cat.badge}
                          </p>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {cat.name}
                      </h3>
                      {(cat.id === 'hr' || cat.id === 'procurement') && (
                        <p className="mt-1.5 text-xs font-semibold text-amber-300">
                          Limited-Time Offer · Up to 75% OFF
                        </p>
                      )}
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">{cat.tagline}</p>

                      <ul className="mt-5 pt-4 border-t border-slate-800/90 space-y-2">
                        {cat.subModules.map((sub) => (
                          <li key={sub.id} className="flex items-center justify-between gap-3 text-xs">
                            <button
                              type="button"
                              onClick={() => onLaunchInCommandCenter(cat.id, sub.id)}
                              className="text-left text-slate-200 hover:text-cyan-300 font-medium truncate cursor-pointer transition-colors"
                            >
                              {sub.name}
                            </button>
                            {sub.badge && !hasDigits(sub.badge) && (
                              <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                                {sub.badge}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800/90 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setDrawerCategory(cat)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect Suite
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onToggleQuoteModule(cat.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                        {isSelected ? 'In Quote' : 'Add to Quote'}
                      </motion.button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {onJumpToQuote && selectedQuoteModules.length > 0 && (
          <div className="mt-8 rounded-2xl border border-slate-800 bg-[#081523]/92 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300">
              <span className="font-mono font-bold text-cyan-300 tabular-nums">
                {selectedQuoteModules.length} / {ERP_CATEGORIES.length}
              </span>{' '}
              Core ERP Suites selected in your proposal builder.
            </p>
            <button
              type="button"
              onClick={onJumpToQuote}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Review Scope in Quote Builder
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive Module Detail Drawer */}
      <AnimatePresence>
      {drawerCategory && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${drawerCategory.name} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs"
          onClick={() => setDrawerCategory(null)}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl bg-[#07131E] text-slate-100 h-full shadow-2xl border-l border-slate-800 overflow-y-auto p-6 sm:p-8 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <p className="text-xs font-medium text-cyan-400">
                    Core ERP Suite
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {drawerCategory.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerCategory(null)}
                  aria-label="Close suite details"
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-5 text-sm text-slate-300 leading-relaxed">{drawerCategory.outcome}</p>

              <div className="mt-6 space-y-4">
                {drawerCategory.subModules.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-sm font-bold text-white">
                        <span>{sub.name}</span>
                        {sub.badge && !hasDigits(sub.badge) && (
                          <span className="font-mono text-xs text-cyan-300">
                            ({sub.badge})
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{sub.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const catId = drawerCategory.id;
                        setDrawerCategory(null);
                        onLaunchInCommandCenter(catId, sub.id);
                      }}
                      className="px-3 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Open Live
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onToggleQuoteModule(drawerCategory.id);
                }}
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedQuoteModules.includes(drawerCategory.id)
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {selectedQuoteModules.includes(drawerCategory.id)
                  ? 'Selected in Quote'
                  : 'Include Suite in Quote'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const catId = drawerCategory.id;
                  const firstSub = drawerCategory.subModules[0].id;
                  setDrawerCategory(null);
                  onLaunchInCommandCenter(catId, firstSub);
                }}
                className="px-5 py-2.5 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Launch in Command Center
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Reference ERP Sidebar Captures Modal */}
      <AnimatePresence>
      {showCapturesModal && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Reference ERP sidebar captures"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
          onClick={() => setShowCapturesModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Reference ERP Sidebar Captures
                </h3>
                <p className="text-xs text-slate-400">
                  Original module architecture mirrored in the Live Command Center above
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCapturesModal(false)}
                aria-label="Close reference captures"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REFERENCE_CAPTURES.map((cap) => (
                <div
                  key={cap.src}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col gap-3"
                >
                  <div className="rounded-lg overflow-hidden bg-[#040D15] border border-slate-800 flex items-center justify-center p-2">
                    <img
                      src={cap.src}
                      alt={cap.title}
                      referrerPolicy="no-referrer"
                      className="max-h-80 w-auto object-contain rounded"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{cap.title}</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{cap.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
}
