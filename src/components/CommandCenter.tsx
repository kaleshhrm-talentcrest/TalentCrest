import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SlideReveal } from './ScrollSlideEffects';
import {
  BarChart3,
  Boxes,
  Briefcase,
  Calculator,
  ChevronDown,
  ChevronRight,
  FileSpreadsheet,
  Landmark,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  Truck,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ACCENT_STYLES,
  ERP_CATEGORIES,
  type AccentColor,
  type ErpModuleCategory,
  type ErpSubModule,
  type SubModuleTableRow,
} from '../data/erpData';

interface CommandCenterProps {
  activeCategoryId: string;
  activeSubModuleId: string;
  onSelectModule: (categoryId: string, subModuleId: string) => void;
  selectedQuoteModules: string[];
  onToggleQuoteModule: (categoryId: string) => void;
  onOpenQuickSearch?: () => void;
}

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

const QUICK_JUMP_PRESETS = [
  { label: 'Employee Directory (47)', categoryId: 'hr', subModuleId: 'hr-directory' },
  { label: 'Payroll & WPS', categoryId: 'payroll', subModuleId: 'payroll-wps' },
  { label: 'Accounting & GL', categoryId: 'accounting', subModuleId: 'acc-gl' },
  { label: 'Labour Law No. 14', categoryId: 'compliance', subModuleId: 'comp-law14' },
  { label: 'Projects (5)', categoryId: 'projects-clients', subModuleId: 'pc-projects' },
  { label: 'Quotations (4)', categoryId: 'sales-finance', subModuleId: 'sf-quotations' },
  { label: 'Inventory (11 low)', categoryId: 'purchase-mgmt', subModuleId: 'pm-inventory' },
  { label: 'Self-Service Portal', categoryId: 'self-service', subModuleId: 'ssp-overview' },
];

const BADGE_CLASSES: Record<AccentColor, string> = {
  cyan: 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30',
  indigo: 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30',
  emerald: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
  amber: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
  rose: 'bg-rose-500/15 text-rose-300 border border-rose-500/30',
};

const ROW_STATUS_CLASSES: Record<AccentColor, string> = {
  cyan: 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/25',
  indigo: 'text-indigo-300 bg-indigo-500/10 border border-indigo-500/25',
  emerald: 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/25',
  amber: 'text-amber-300 bg-amber-500/10 border border-amber-500/25',
  rose: 'text-rose-300 bg-rose-500/10 border border-rose-500/25',
};

export function CommandCenter({
  activeCategoryId,
  activeSubModuleId,
  onSelectModule,
  selectedQuoteModules,
  onToggleQuoteModule,
  onOpenQuickSearch,
}: CommandCenterProps) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    hr: true,
    payroll: true,
    assets: true,
    procurement: true,
    finance: true,
    accounting: true,
    vehicles: true,
    compliance: true,
    reports: false,
    'self-service': true,
    'projects-clients': true,
    'sales-finance': true,
    'purchase-mgmt': true,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [simulatedEntries, setSimulatedEntries] = useState<Record<string, SubModuleTableRow[]>>({});

  // Interactive EOSB Gratuity Calculator state inside comp-eosb
  const [eosbBasicSalary, setEosbBasicSalary] = useState(9500);
  const [eosbYears, setEosbYears] = useState(4.5);

  const activeCategory: ErpModuleCategory = useMemo(
    () => ERP_CATEGORIES.find((c) => c.id === activeCategoryId) ?? ERP_CATEGORIES[0],
    [activeCategoryId]
  );

  const activeSubModule: ErpSubModule = useMemo(
    () =>
      activeCategory.subModules.find((s) => s.id === activeSubModuleId) ??
      activeCategory.subModules[0],
    [activeCategory, activeSubModuleId]
  );

  const allRows = useMemo(() => {
    const extra = simulatedEntries[activeSubModule.id] ?? [];
    const base = [...extra, ...activeSubModule.rows];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (r) =>
        r.primary.toLowerCase().includes(q) ||
        r.secondary.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    );
  }, [activeSubModule, simulatedEntries, searchQuery]);

  const maxChartValue = useMemo(() => {
    const vals = activeSubModule.chartData.map((d) => Math.abs(d.value));
    return Math.max(1, ...vals);
  }, [activeSubModule]);

  const computedEosb = useMemo(() => {
    // Labour Law No. 14 Art. 54 baseline: 3 weeks (21 days) per year of basic salary
    const dailyWage = (eosbBasicSalary * 12) / 365;
    const daysPerYear = eosbYears >= 5 ? 28 : 21;
    return Math.round(dailyWage * daysPerYear * eosbYears);
  }, [eosbBasicSalary, eosbYears]);

  const handleToggleGroup = (cat: ErpModuleCategory) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [cat.id]: !prev[cat.id],
    }));
  };

  const handleSelectSubModule = (catId: string, subId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [catId]: true }));
    setSearchQuery('');
    onSelectModule(catId, subId);
  };

  const handleSimulateEmptyEntry = () => {
    if (activeSubModule.id === 'assets-stock') {
      setSimulatedEntries((prev) => ({
        ...prev,
        'assets-stock': [
          {
            id: 'SKU-101',
            primary: '3M Safety Helmet & Harness Pack',
            secondary: 'GRN #2026-019 · Zone A Bin 04',
            category: '40 Units',
            amountOrMetric: 'QAR 6,400',
            status: 'In Stock',
            statusTone: 'emerald',
          },
          {
            id: 'SKU-102',
            primary: 'Cat6 Armored Network Drum (305m)',
            secondary: 'GRN #2026-020 · Zone B Bin 11',
            category: '6 Drums',
            amountOrMetric: 'QAR 3,900',
            status: 'In Stock',
            statusTone: 'cyan',
          },
        ],
      }));
    } else if (activeSubModule.id === 'proc-vendors') {
      setSimulatedEntries((prev) => ({
        ...prev,
        'proc-vendors': [
          {
            id: 'VND-01',
            primary: 'Al-Binaa Industrial Trading W.L.L.',
            secondary: 'CR #88412 · Net 30 · Tally Synced',
            category: 'QAR 150,000',
            amountOrMetric: 'IBAN Verified',
            status: 'Approved',
            statusTone: 'emerald',
          },
          {
            id: 'VND-02',
            primary: 'Doha Technical Fleet Spares',
            secondary: 'CR #71209 · Net 15 · Tax Card OK',
            category: 'QAR 65,000',
            amountOrMetric: 'IBAN Verified',
            status: 'Approved',
            statusTone: 'cyan',
          },
        ],
      }));
    }
  };

  const isIncludedInQuote = selectedQuoteModules.includes(activeCategory.id);
  const accentStyle = ACCENT_STYLES[activeCategory.accent];

  return (
    <section
      id="command-center"
      className="py-16 sm:py-20 lg:py-24 bg-[#040B14] border-t border-slate-800/70 text-slate-100"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SlideReveal direction="left">
            <p className="text-xs sm:text-sm font-medium text-cyan-400">
              Interactive Live ERP Command Center <span aria-hidden="true">·</span> Sample Preview Data
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Click Through Every Module &amp; Live Workflow
            </h2>
          </SlideReveal>

          <SlideReveal direction="right" delay={0.06} className="flex flex-wrap items-center gap-2">
            {QUICK_JUMP_PRESETS.map((preset) => {
              const active =
                activeCategory.id === preset.categoryId &&
                activeSubModule.id === preset.subModuleId;
              return (
                <motion.button
                  key={preset.subModuleId}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleSelectSubModule(preset.categoryId, preset.subModuleId)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {preset.label}
                </motion.button>
              );
            })}
          </SlideReveal>
        </div>

        {/* ERP Application Window Shell */}
        <SlideReveal direction="up" distance={24}>
        <div className="rounded-2xl border border-cyan-500/25 bg-[#06111B] shadow-2xl overflow-hidden">
          {/* Top App Window Bar */}
          <div className="px-4 sm:px-6 py-3 bg-[#040D15] border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-mono font-semibold text-cyan-300 tracking-wide whitespace-nowrap">
                TalentCrest Workspace
              </span>
              <span className="text-slate-600" aria-hidden="true">
                /
              </span>
              <span className="text-xs text-slate-300 truncate">
                {activeCategory.name} / {activeSubModule.name}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              {onOpenQuickSearch && (
                <button
                  type="button"
                  onClick={onOpenQuickSearch}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Jump to Module</span>
                </button>
              )}
              <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 whitespace-nowrap">
                Sample Preview Data
              </span>
              <button
                type="button"
                onClick={() => onToggleQuoteModule(activeCategory.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isIncludedInQuote
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {isIncludedInQuote ? 'Selected in Quote' : '+ Add Suite to Quote'}
              </button>
            </div>
          </div>

          {/* Main Split: Authentic Dark Teal-Navy Sidebar + Interactive Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Authentic Sidebar Matching Reference Screenshots */}
            <aside
              data-inner-scroll="true"
              className="lg:col-span-4 xl:col-span-3 bg-[#05101A] border-b lg:border-b-0 lg:border-r border-slate-800/90 p-3 max-h-[300px] sm:max-h-[380px] lg:max-h-[720px] overflow-y-auto erp-scroll"
            >
              <div className="space-y-1.5">
                {ERP_CATEGORIES.map((category) => {
                  const Icon = CATEGORY_ICONS[category.id] ?? Users;
                  const isExpanded = expandedGroups[category.id] ?? true;
                  const isCatActive = activeCategory.id === category.id;

                  return (
                    <div
                      key={category.id}
                      className={`rounded-xl transition-colors ${
                        isCatActive ? 'bg-[#091A2A]/90 border border-cyan-500/25' : 'border border-transparent'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleGroup(category)}
                        className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left rounded-xl hover:bg-slate-800/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isCatActive ? 'text-cyan-400' : 'text-slate-400'
                            }`}
                          />
                          <span
                            className={`text-sm font-medium truncate ${
                              isCatActive ? 'text-white' : 'text-slate-200'
                            }`}
                          >
                            {category.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {category.badge && !/\d/.test(category.badge) && (
                            <span
                              className={`text-[11px] font-mono px-2 py-0.5 rounded-full whitespace-nowrap ${
                                BADGE_CLASSES[category.badgeTone ?? 'cyan']
                              }`}
                            >
                              {category.badge}
                            </span>
                          )}
                          {isExpanded ? (
                            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="pl-4 pr-2 pb-2 space-y-1 border-l border-cyan-500/25 ml-5 mt-0.5">
                          {category.subModules.map((sub) => {
                            const isSubActive =
                              activeCategory.id === category.id && activeSubModule.id === sub.id;
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => handleSelectSubModule(category.id, sub.id)}
                                className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                                  isSubActive
                                    ? 'bg-cyan-500/15 text-white font-semibold border border-cyan-400/50 shadow-sm'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
                                }`}
                              >
                                <span className="truncate">{sub.name}</span>
                                {sub.badge && !/\d/.test(sub.badge) && (
                                  <span
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                                      isSubActive
                                        ? 'bg-cyan-400 text-slate-950 font-bold'
                                        : BADGE_CLASSES[sub.badgeTone ?? 'cyan']
                                    }`}
                                  >
                                    {sub.badge}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Right Interactive Module Canvas */}
            <div className="lg:col-span-8 xl:col-span-9 bg-[#091826] p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSubModule.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-6"
                >
              {/* Sub-Module Title & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/90">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{activeCategory.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSubModule.name}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    {activeSubModule.headline}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 max-w-2xl">{activeSubModule.summary}</p>
                </div>

                <div className="relative w-full sm:w-64 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter preview rows..."
                    aria-label="Filter preview rows"
                    className="w-full pl-9 pr-3 py-2 text-base sm:text-xs bg-slate-900/90 border border-slate-700 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* 4-Card KPI Strip */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3.5">
                {activeSubModule.metrics.map((m) => {
                  const tone = ACCENT_STYLES[m.tone ?? 'cyan'];
                  return (
                    <motion.div
                      key={m.label}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.15 }}
                      className="rounded-xl bg-[#0D2133] border border-slate-800 hover:border-cyan-500/35 p-4 transition-colors"
                    >
                      <p className="text-xs text-slate-400 truncate">{m.label}</p>
                      <p className={`mt-1.5 font-display text-xl font-bold tabular-nums ${tone.darkText}`}>
                        {m.value}
                      </p>
                      <p className="mt-1 text-xs text-slate-300 truncate">{m.context}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Visualization + Interactive Calculator (for EOSB) or Chart */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div
                  className={`${
                    activeSubModule.id === 'comp-eosb' ? 'xl:col-span-7' : 'xl:col-span-12'
                  } rounded-xl bg-[#0D2133] border border-slate-800 p-5`}
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h4 className="text-sm font-semibold text-white">{activeSubModule.chartTitle}</h4>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      Unit: {activeSubModule.chartUnit}
                    </span>
                  </div>

                  {/* Crisp High-DPI Bar Visualization */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 items-end pt-2">
                    {activeSubModule.chartData.map((point, idx) => {
                      const pct = Math.max(
                        12,
                        Math.round((Math.abs(point.value) / maxChartValue) * 100)
                      );
                      return (
                        <div key={point.label} className="flex flex-col gap-1.5">
                          <div className="flex items-baseline justify-between text-xs font-mono tabular-nums">
                            <span className="text-slate-400 truncate">{point.label}</span>
                            <span className="text-white font-semibold">{point.value}</span>
                          </div>
                          <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: 0.35,
                                delay: idx * 0.04,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="h-full rounded-full"
                              style={{
                                transformOrigin: '0% 50%',
                                width: `${pct}%`,
                                backgroundColor: accentStyle.barColor,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {activeSubModule.id === 'comp-eosb' && (
                  <div className="xl:col-span-5 rounded-xl bg-[#0D2133] border border-indigo-500/35 p-5 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-indigo-300">
                        Interactive Law No. 14 Gratuity Estimator
                      </p>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="block">
                          <span className="text-xs text-slate-300">Basic Salary (QAR)</span>
                          <input
                            type="number"
                            min={1500}
                            max={100000}
                            step={500}
                            value={eosbBasicSalary}
                            onChange={(e) => setEosbBasicSalary(Math.max(1000, Number(e.target.value) || 0))}
                            className="mt-1 w-full px-2.5 py-1.5 text-base sm:text-sm font-mono tabular-nums bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs text-slate-300">Service Years</span>
                          <input
                            type="number"
                            min={1}
                            max={35}
                            step={0.5}
                            value={eosbYears}
                            onChange={(e) => setEosbYears(Math.max(1, Number(e.target.value) || 1))}
                            className="mt-1 w-full px-2.5 py-1.5 text-base sm:text-sm font-mono tabular-nums bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                          />
                        </label>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-baseline justify-between">
                      <span className="text-xs text-slate-300">
                        Accrued Gratuity ({eosbYears >= 5 ? '28d/yr' : '21d/yr'})
                      </span>
                      <span className="font-mono text-xl font-bold text-emerald-300 tabular-nums">
                        QAR {computedEosb.toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* High-Density Data Table with Empty State Support */}
              <div className="rounded-xl bg-[#0D2133] border border-slate-800 overflow-hidden">
                <div data-inner-scroll="true" className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-[#0A1928] text-[11px] font-semibold text-slate-400">
                        <th className="py-3 px-4">{activeSubModule.tableHeaders[0]}</th>
                        <th className="py-3 px-4">{activeSubModule.tableHeaders[1]}</th>
                        <th className="py-3 px-4 text-right">{activeSubModule.tableHeaders[2]}</th>
                        <th className="py-3 px-4 text-right">{activeSubModule.tableHeaders[3]}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-xs">
                      {allRows.length > 0 ? (
                        allRows.map((row) => (
                          <tr
                            key={row.id}
                            className="hover:bg-slate-800/40 transition-colors"
                          >
                            <td className="py-3 px-4">
                              <div className="font-semibold text-white">{row.primary}</div>
                              <div className="text-[11px] text-slate-400 mt-0.5">{row.secondary}</div>
                            </td>
                            <td className="py-3 px-4 text-slate-300 whitespace-nowrap">{row.category}</td>
                            <td className="py-3 px-4 text-right font-mono font-semibold text-white tabular-nums whitespace-nowrap">
                              {row.amountOrMetric}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <span
                                className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-md ${
                                  ROW_STATUS_CLASSES[row.statusTone]
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="py-10 px-6 text-center">
                            <p className="text-sm font-semibold text-white">
                              {searchQuery
                                ? 'No matching records found for your filter.'
                                : `No active records yet in ${activeSubModule.name} (0)`}
                            </p>
                            <p className="mt-1 text-xs text-slate-400 max-w-md mx-auto">
                              {searchQuery
                                ? 'Try clearing the search query to inspect all sample records.'
                                : 'This module starts clean on day one. Click below to simulate adding your first live records.'}
                            </p>
                            {!searchQuery && activeSubModule.emptyActionLabel && (
                              <button
                                type="button"
                                onClick={handleSimulateEmptyEntry}
                                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                {activeSubModule.emptyActionLabel}
                              </button>
                            )}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        </SlideReveal>
      </div>
    </section>
  );
}
