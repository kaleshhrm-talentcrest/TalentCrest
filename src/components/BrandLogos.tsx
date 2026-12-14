import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export type LogoConceptId = 'crest' | 'hub' | 'crown' | 'monogram';

export interface LogoConceptOption {
  id: LogoConceptId;
  optionNumber: string;
  name: string;
  subtitle: string;
  bestFor: string;
  imagePath: string;
}

export const LOGO_CONCEPTS: LogoConceptOption[] = [
  {
    id: 'crest',
    optionNumber: 'Option 1',
    name: 'Shield Crest & Peak',
    subtitle: 'Architectural shield crest with TC geometry and rising summit peak.',
    bestFor: 'Corporate authority & enterprise trust',
    imagePath: '/src/assets/images/talentcrest_logo_crest_1797104353105.jpg',
  },
  {
    id: 'hub',
    optionNumber: 'Option 2',
    name: 'Unified Modular Hub',
    subtitle: 'Interlocking isometric hex core representing connected ERP suites.',
    bestFor: 'Modern cloud ERP & multi-module platform',
    imagePath: '/src/assets/images/talentcrest_logo_hub_1797104354789.jpg',
  },
  {
    id: 'crown',
    optionNumber: 'Option 3',
    name: 'Executive Crown & Peak',
    subtitle: 'Gold and cyan angular crest crown paired with a structured T stem.',
    bestFor: 'Executive leadership matching gold offer accents',
    imagePath: '/src/assets/images/talentcrest_logo_crown_1797104355751.jpg',
  },
  {
    id: 'monogram',
    optionNumber: 'Option 4',
    name: 'Precision Growth Monogram',
    subtitle: 'Circular Swiss-minimalist TC seal with rising cyan-emerald growth arrow.',
    bestFor: 'Sharp visibility at header & app-icon scale',
    imagePath: '/src/assets/images/talentcrest_logo_monogram_1797104356445.jpg',
  },
];

export function TalentCrestMark({
  variant,
  className = 'w-7 h-7',
}: {
  variant: LogoConceptId;
  className?: string;
}) {
  if (variant === 'crest') {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <defs>
          <linearGradient id="tc-crest-grad" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <path
          d="M18 3L29 8.2V17.4C29 24.4 24.2 30.2 18 33C11.8 30.2 7 24.4 7 17.4V8.2L18 3Z"
          stroke="url(#tc-crest-grad)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 14.5L18 9.2L24.5 14.5"
          stroke="#22D3EE"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 16.5H21.5M18 16.5V25.5"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'hub') {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <path
          d="M18 3.5L6.5 10.1V23.3L18 16.7V3.5Z"
          fill="#22D3EE"
          fillOpacity="0.22"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M18 3.5L29.5 10.1V23.3L18 16.7V3.5Z"
          fill="#10B981"
          fillOpacity="0.22"
          stroke="#10B981"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 23.3L18 29.9L29.5 23.3L18 16.7L6.5 23.3Z"
          fill="#6366F1"
          fillOpacity="0.28"
          stroke="#818CF8"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="16.7" r="3" fill="#FFFFFF" />
      </svg>
    );
  }

  if (variant === 'crown') {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <path
          d="M6.5 17L9.5 8.5L15 13L18 6L21 13L26.5 8.5L29.5 17H6.5Z"
          stroke="#FBBF24"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M13 13.5L18 8.5L23 13.5"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 21H25M18 21V31"
          stroke="#22D3EE"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M16.2 21V31" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="tc-mono-arrow" x1="9" y1="27" x2="27" y2="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="13.5" stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="58 14" />
      <path d="M12.5 13H23.5M18 13V25.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M11 25L23.5 12.5M23.5 12.5H17.5M23.5 12.5V18.5"
        stroke="url(#tc-mono-arrow)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface LogoSelectorStudioProps {
  selectedId: LogoConceptId | null;
  onSelect: (id: LogoConceptId) => void;
}

export function LogoSelectorStudio({ selectedId, onSelect }: LogoSelectorStudioProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-label="TalentCrest Visual Logo Suggestions"
      className="relative z-20 bg-[#050E1B] border-b border-slate-800/90 text-white py-5 sm:py-7 px-3 sm:px-6 lg:px-10 xl:px-14 2xl:px-16"
    >
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-cyan-400">
              Logo Design Preview <span aria-hidden="true">·</span> Select Before Applying
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
              Choose Your Smart TalentCrest Logo Concept
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Click any concept below to test its vector icon live in the site header and footer, then reply with Option 1–4 to lock it in permanently.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            {collapsed ? (
              <>
                <ChevronDown className="w-4 h-4 text-cyan-300" />
                Show 4 Visual Options
              </>
            ) : (
              <>
                <ChevronUp className="w-4 h-4 text-cyan-300" />
                Collapse Preview
              </>
            )}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {LOGO_CONCEPTS.map((concept) => {
                const isSelected = selectedId === concept.id;
                const imgFailed = failedImages[concept.id];

                return (
                  <article
                    key={concept.id}
                    className={`rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'bg-[#0A1E33] border-cyan-400 shadow-[0_14px_32px_-12px_rgba(34,211,238,0.3)]'
                        : 'bg-[#081523] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#040B14] border border-slate-800/80">
                        {!imgFailed ? (
                          <img
                            src={concept.imagePath}
                            alt={`${concept.optionNumber}: ${concept.name} logo concept for TalentCrest`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [concept.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6">
                            <TalentCrestMark variant={concept.id} className="w-20 h-20" />
                            <span className="font-display text-lg font-extrabold text-white">
                              TalentCrest
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="mt-4">
                        <p className="text-xs font-mono text-cyan-300">
                          {concept.optionNumber} <span aria-hidden="true">·</span> {concept.bestFor}
                        </p>
                        <h3 className="mt-1 font-display text-base font-bold text-white">
                          {concept.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                          {concept.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/90 space-y-3">
                      {/* Real-scale header lockup preview */}
                      <div className="rounded-lg bg-[#040B14] border border-slate-800/80 px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-400">Header Scale</span>
                        <span className="inline-flex items-center gap-2 font-display text-sm font-extrabold tracking-tight text-white">
                          <TalentCrestMark variant={concept.id} className="w-5 h-5" />
                          <span>TalentCrest</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelect(concept.id)}
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-cyan-400 text-slate-950'
                            : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-4 h-4" />
                            Previewing in Header
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 text-cyan-300" />
                            Preview This Logo
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
