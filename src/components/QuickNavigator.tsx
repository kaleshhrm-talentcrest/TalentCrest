import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  Layers,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ERP_CATEGORIES, VERTICAL_SOLUTIONS } from '../data/erpData';
import { REGIONAL_LOCATIONS, type RegionalLocation } from './RegionalLocations';

interface QuickNavigatorProps {
  open: boolean;
  onClose: () => void;
  onJumpToModule: (categoryId: string, subModuleId: string) => void;
  onJumpToVertical: (verticalId: string) => void;
  onSelectRegion: (location: RegionalLocation) => void;
  onJumpToSection: (sectionId: string) => void;
}

interface SearchItem {
  id: string;
  group: 'Core Sub-Module' | 'Vertical Software' | 'Regional Hub' | 'Quick Action';
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

export function QuickNavigator({
  open,
  onClose,
  onJumpToModule,
  onJumpToVertical,
  onSelectRegion,
  onJumpToSection,
}: QuickNavigatorProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 40);
    return () => clearTimeout(timer);
  }, [open]);

  const allItems = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [
      {
        id: 'act-roi',
        group: 'Quick Action',
        title: 'Open ROI & Annual Savings Calculator',
        subtitle: 'Estimate monthly HR/finance hours reclaimed & multi-currency savings',
        keywords: 'roi savings calculator cost qar kwd omr aed inr hours',
        action: () => {
          onClose();
          onJumpToSection('compare');
        },
      },
      {
        id: 'act-offer',
        group: 'Quick Action',
        title: 'Claim Up to 75% OFF HRM ERP Offer',
        subtitle: 'Configure your deployment scope & request a tailored rollout brief',
        keywords: 'offer 75% discount hrm demo quote proposal book',
        action: () => {
          onClose();
          onJumpToSection('demo-form');
        },
      },
    ];

    for (const cat of ERP_CATEGORIES) {
      for (const sub of cat.subModules) {
        items.push({
          id: `sub-${cat.id}-${sub.id}`,
          group: 'Core Sub-Module',
          title: sub.name,
          subtitle: `${cat.name} · ${sub.summary}`,
          keywords: `${cat.name} ${sub.name} ${sub.headline} ${sub.summary} ${sub.badge ?? ''}`.toLowerCase(),
          action: () => {
            onClose();
            onJumpToModule(cat.id, sub.id);
          },
        });
      }
    }

    for (const sol of VERTICAL_SOLUTIONS) {
      items.push({
        id: `vert-${sol.id}`,
        group: 'Vertical Software',
        title: sol.name,
        subtitle: `${sol.sector} · ${sol.tagline}`,
        keywords: `${sol.name} ${sol.sector} ${sol.tagline} ${sol.capabilities.join(' ')}`.toLowerCase(),
        action: () => {
          onClose();
          onJumpToVertical(sol.id);
        },
      });
    }

    for (const loc of REGIONAL_LOCATIONS) {
      items.push({
        id: `loc-${loc.id}`,
        group: 'Regional Hub',
        title: `${loc.country} (${loc.currency}) — ${loc.cityHub}`,
        subtitle: loc.complianceLabel,
        keywords: `${loc.country} ${loc.cityHub} ${loc.currency} ${loc.complianceLabel} ${loc.headline}`.toLowerCase(),
        action: () => {
          onClose();
          onSelectRegion(loc);
        },
      });
    }

    return items;
  }, [onClose, onJumpToModule, onJumpToVertical, onSelectRegion, onJumpToSection]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.slice(0, 12);
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.includes(q)
      )
      .slice(0, 16);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filteredItems.length ? (prev + 1) % filteredItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
        );
      } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
        e.preventDefault();
        filteredItems[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, filteredItems, activeIndex]);

  const getGroupIcon = (group: SearchItem['group']) => {
    switch (group) {
      case 'Core Sub-Module':
        return <Layers className="w-4 h-4 text-cyan-400 shrink-0" />;
      case 'Vertical Software':
        return <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />;
      case 'Regional Hub':
        return <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />;
      default:
        return <Compass className="w-4 h-4 text-amber-400 shrink-0" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick module and solution finder"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-slate-950/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-slate-700/80 bg-[#07131E] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
              <Search className="w-5 h-5 text-cyan-400 shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 50+ ERP modules, Accounting, CRM, Fleet, Garage, Real Estate, Qatar, UAE..."
                aria-label="Search ERP modules and solutions"
                className="w-full bg-transparent text-base sm:text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close module finder"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto erp-scroll divide-y divide-slate-800/70">
              {filteredItems.length === 0 ? (
                <div className="py-10 px-6 text-center text-sm text-slate-400">
                  No modules or regions match "{query}". Try searching "WPS", "EOSB", "TallyPrime", or "Qatar".
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        selected ? 'bg-cyan-500/12' : 'hover:bg-slate-900/70'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="mt-0.5">{getGroupIcon(item.group)}</div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-sm font-semibold text-white">
                            <span className="truncate">{item.title}</span>
                            <span className="text-[11px] font-normal text-slate-400 shrink-0">
                              · {item.group}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 truncate mt-0.5">{item.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          selected ? 'text-cyan-300 translate-x-0.5' : 'text-slate-600'
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>Use ↑↓ to navigate · Enter to jump directly to module</span>
              <span className="font-mono text-slate-500">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
