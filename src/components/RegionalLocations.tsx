import { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Globe2, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SlideReveal } from './ScrollSlideEffects';
import { ERP_CATEGORIES } from '../data/erpData';

export interface RegionalLocation {
  id: 'qatar' | 'uae' | 'kuwait' | 'oman' | 'india';
  country: string;
  cityHub: string;
  landmarkName: string;
  imagePath: string;
  currency: 'QAR' | 'AED' | 'KWD' | 'OMR' | 'INR';
  complianceLabel: string;
  officeAddress?: string;
  headline: string;
  summary: string;
  highlights: string[];
  accentText: string;
  accentBorder: string;
  accentRing: string;
}

export const REGIONAL_LOCATIONS: RegionalLocation[] = [
  {
    id: 'qatar',
    country: 'Qatar',
    cityHub: 'Doha',
    landmarkName: 'Doha Corniche & West Bay',
    imagePath: '/src/assets/images/landmark_qatar_doha_1796412439297.jpg',
    currency: 'QAR',
    complianceLabel: 'Labour Law No. 14 · WPS SIF',
    officeAddress: 'Al Qamra Holding Building, Floor 7, Office 3, Al Sadd, Doha',
    headline: 'Headquartered for Qatar Enterprise Operations & WPS',
    summary:
      'Native support for Qatar Labour Law No. 14 gratuity tiers, bank-ready Wage Protection System (WPS) SIF export, QID/Visa expiry tracking, and QAR multi-site accounting.',
    highlights: [
      'Automated WPS SIF payroll generation & bank submission checklists',
      'QID, Passport, Health Card & Municipal License expiry alerts',
      'Qatar Labour Law No. 14 EOSB gratuity & full-and-final settlement',
      'Direct implementation & on-site training across Doha & Industrial Area',
    ],
    accentText: 'text-cyan-300',
    accentBorder: 'border-cyan-400',
    accentRing: 'ring-cyan-400/30',
  },
  {
    id: 'kuwait',
    country: 'Kuwait',
    cityHub: 'Kuwait City',
    landmarkName: 'Kuwait Towers Waterfront',
    imagePath: '/src/assets/images/landmark_kuwait_towers_1796412440684.jpg',
    currency: 'KWD',
    complianceLabel: 'Law No. 6 · PIFSS & Civil ID',
    headline: 'Precision KWD Payroll, Civil ID & Manpower Controls',
    summary:
      'Built for Kuwaiti contracting, logistics, and manpower groups requiring 3-decimal KWD financial accuracy, PIFSS social security calculations, and Civil ID residency compliance.',
    highlights: [
      'Kuwait Labour Law No. 6/2010 leave & indemnity accrual engine',
      'Civil ID, Article 18 visa & work permit expiry monitoring',
      'Client manpower deployment rosters, timesheets & KWD invoicing',
      'Vehicle fleet registration, maintenance & petty cash reconciliation',
    ],
    accentText: 'text-sky-300',
    accentBorder: 'border-sky-400',
    accentRing: 'ring-sky-400/30',
  },
  {
    id: 'oman',
    country: 'Oman',
    cityHub: 'Muscat',
    landmarkName: 'Sultan Qaboos Grand Mosque',
    imagePath: '/src/assets/images/landmark_oman_muscat_1796412440291.jpg',
    currency: 'OMR',
    complianceLabel: 'Oman Labour Law · SPF & OMR',
    headline: 'Muscat & Sohar Operations with SPF & Omanisation Tracking',
    summary:
      'Empower Omani enterprises across Muscat, Sohar, and Salalah with 3-decimal OMR ledgers, Social Protection Fund (SPF) contribution rules, and Omanisation workforce reporting.',
    highlights: [
      'Social Protection Fund (SPF) & Royal Decree 53/2023 leave/EOSB rules',
      'Resident Card & Ministry of Labour clearance expiry alerts',
      'Real-time Omanisation ratio analytics across departments & projects',
      'Procurement LPO approvals, warehouse stock & project BOQ tracking',
    ],
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400',
    accentRing: 'ring-amber-400/30',
  },
  {
    id: 'uae',
    country: 'UAE',
    cityHub: 'Dubai & Abu Dhabi',
    landmarkName: 'Burj Khalifa & Downtown Skyline',
    imagePath: '/src/assets/images/landmark_uae_dubai_1796412439781.jpg',
    currency: 'AED',
    complianceLabel: 'MOHRE WPS · UAE VAT & EOSB',
    headline: 'Multi-Emirate Workforce, WPS & VAT-Ready Ledgers',
    summary:
      'Streamline multi-branch operations across Dubai, Abu Dhabi, and Sharjah with MOHRE-aligned WPS payroll batches, Emirates ID tracking, and UAE Corporate Tax & VAT voucher alignment.',
    highlights: [
      'MOHRE Wage Protection System (WPS) salary file validation',
      'Emirates ID, Establishment Card & Trade License renewal tracking',
      '5% UAE VAT invoice & TallyPrime ledger synchronization',
      'Multi-entity contracting, real estate & garage workflows in AED',
    ],
    accentText: 'text-indigo-300',
    accentBorder: 'border-indigo-400',
    accentRing: 'ring-indigo-400/30',
  },
  {
    id: 'india',
    country: 'India',
    cityHub: 'New Delhi & Mumbai',
    landmarkName: 'India Gate & Kartavya Path',
    imagePath: '/src/assets/images/landmark_india_gate_1796412441050.jpg',
    currency: 'INR',
    complianceLabel: 'PF / ESI / TDS · GST & TallyPrime',
    headline: 'Engineering, TallyPrime & Statutory India Operations Hub',
    summary:
      'Powering distributed teams and back-office hubs across India with statutory PF, ESI, PT, and TDS payroll rules alongside native GST-compliant TallyPrime accounting sync.',
    highlights: [
      'Statutory EPF, ESI, Professional Tax & TDS payroll deductions',
      'Native TallyPrime GST voucher, ledger & audit-trail synchronization',
      'Recruitment ATS & overseas mobilization pipeline for GCC deployments',
      'Dedicated engineering, customization & 24/7 enterprise support center',
    ],
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400',
    accentRing: 'ring-emerald-400/30',
  },
];

interface RegionalLocationsProps {
  activeId?: RegionalLocation['id'];
  onSelectLocationId?: (id: RegionalLocation['id']) => void;
}

interface CountrySpotlightProps {
  activeId: RegionalLocation['id'];
  onSelectLocationId: (id: RegionalLocation['id']) => void;
  onSelectLocationForDemo: (location: RegionalLocation) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const CORE_SUITE_COUNT = ERP_CATEGORIES.length;
const CORE_MODULE_COUNT = ERP_CATEGORIES.reduce((total, cat) => total + cat.subModules.length, 0);

const PLATFORM_OVERVIEW_CARDS = [
  {
    value: `${CORE_SUITE_COUNT} Suites · ${CORE_MODULE_COUNT} Modules`,
    label: 'Core Enterprise ERP',
    detail: 'HR, WPS Payroll, Accounting, Finance, Projects, Sales, Purchase & Self-Service',
    accentClass: 'text-cyan-300',
    hoverBorder: 'hover:border-cyan-400/50',
  },
  {
    value: '9 Business Solutions',
    label: 'Our Solutions Suite',
    detail: 'HR & Payroll, Accounting, Sales, CRM, Real Estate, Garage, Manpower, Fleet & Websites',
    accentClass: 'text-indigo-300',
    hoverBorder: 'hover:border-indigo-400/50',
  },
  {
    value: 'Built-In Guardrails',
    label: 'Automated Statutory Engine',
    detail: 'Automated EOSB gratuity, bank salary validation & expiry alerts',
    accentClass: 'text-emerald-300',
    hoverBorder: 'hover:border-emerald-400/50',
  },
  {
    value: 'QAR-KWD-OMR-AED-INR',
    label: 'Audit-Ready Ledger Sync',
    detail: 'Petty cash floats, visa costs, closures & accounting vouchers',
    accentClass: 'text-amber-300',
    hoverBorder: 'hover:border-amber-400/50',
  },
];

export function RegionalLocations({
  activeId: controlledActiveId,
  onSelectLocationId,
}: RegionalLocationsProps) {
  const [internalActiveId, setInternalActiveId] = useState<RegionalLocation['id']>('qatar');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeId = controlledActiveId ?? internalActiveId;
  const handleSelect = (id: RegionalLocation['id']) => {
    setInternalActiveId(id);
    onSelectLocationId?.(id);
  };

  return (
    <section
      id="locations"
      className="py-16 sm:py-20 lg:py-24 bg-[#07111F] border-t border-slate-800/70 text-white"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SlideReveal direction="left" className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-400">
              Regional Presence &amp; Localization
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Active Across Qatar, Kuwait, Oman, UAE &amp; India
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Every TalentCrest deployment ships with country-specific payroll statutes, multi-currency
              ledgers, and regional implementation support tailored to Gulf and Indian enterprises.
            </p>
          </SlideReveal>

          <SlideReveal direction="right" delay={0.06} className="text-xs text-slate-400 flex items-center gap-2 shrink-0">
            <Globe2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              5 Countries <span aria-hidden="true">·</span> Multi-Currency QAR / KWD / OMR / AED / INR
            </span>
          </SlideReveal>
        </div>

        {/* 5-Country Landmark Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {REGIONAL_LOCATIONS.map((loc, index) => {
            const isActive = loc.id === activeId;
            const imgFailed = failedImages[loc.id];

            return (
              <motion.button
                key={loc.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: EASE_OUT }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleSelect(loc.id)}
                aria-pressed={isActive}
                className={`group text-left rounded-2xl border overflow-hidden transition-colors cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? `bg-slate-900 ${loc.accentBorder} ring-2 ${loc.accentRing}`
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-800">
                  {imgFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-slate-300">
                      <Building2 className="w-7 h-7 text-cyan-400 mb-2" />
                      <span className="font-display text-sm font-bold text-white">{loc.country}</span>
                    </div>
                  ) : (
                    <img
                      src={loc.imagePath}
                      alt={`${loc.country} landmark — ${loc.landmarkName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [loc.id]: true }))}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-white leading-tight">
                      {loc.country}
                    </h3>
                    <p className="text-xs text-slate-400 truncate mt-0.5">{loc.cityHub}</p>
                  </div>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                      isActive ? loc.accentText : 'text-slate-400'
                    }`}
                  >
                    {loc.currency}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Full-width 4-column overview strip below the countries */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLATFORM_OVERVIEW_CARDS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
              whileHover={{ y: -4 }}
              className={`bg-slate-900/90 border border-slate-800 ${item.hoverBorder} rounded-xl p-5 flex flex-col justify-between transition-colors`}
            >
              <div>
                <p
                  className={`font-display text-sm lg:text-[13px] xl:text-base 2xl:text-[17px] font-bold tabular-nums tracking-tight whitespace-nowrap truncate ${item.accentClass}`}
                  title={item.value}
                >
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{item.label}</p>
              </div>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CountrySpotlight({
  activeId,
  onSelectLocationId,
  onSelectLocationForDemo,
}: CountrySpotlightProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeLocation =
    REGIONAL_LOCATIONS.find((loc) => loc.id === activeId) ?? REGIONAL_LOCATIONS[0];

  return (
    <section
      id="regional-office"
      className="py-16 sm:py-20 lg:py-24 bg-[#07111F] border-t border-slate-800/70 text-white"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <SlideReveal direction="left">
            <p className="text-xs sm:text-sm font-semibold text-cyan-400">
              Regional Headquarters &amp; Country Localization
            </p>
          </SlideReveal>
          <SlideReveal direction="right" delay={0.05}>
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900/90 border border-slate-800 rounded-xl">
              {REGIONAL_LOCATIONS.map((loc) => {
                const selected = loc.id === activeId;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onSelectLocationId(loc.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-cyan-400 text-slate-950'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {loc.country}
                  </button>
                );
              })}
            </div>
          </SlideReveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeLocation.id}
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-4 relative min-h-[220px] bg-slate-900 overflow-hidden">
              {failedImages[activeLocation.id] ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-800 to-slate-950">
                  <Building2 className="w-10 h-10 text-cyan-400 mb-2" />
                  <p className="font-display text-lg font-bold text-white">{activeLocation.country}</p>
                </div>
              ) : (
                <img
                  src={activeLocation.imagePath}
                  alt={`${activeLocation.country} — ${activeLocation.landmarkName}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeLocation.id]: true }))
                  }
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                />
              )}
            </div>

            <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className={`text-xs font-semibold ${activeLocation.accentText}`}>
                    {activeLocation.country} <span aria-hidden="true">·</span> {activeLocation.cityHub}{' '}
                    <span aria-hidden="true">·</span> {activeLocation.complianceLabel}
                  </p>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {activeLocation.headline}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-3xl">
                  {activeLocation.summary}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeLocation.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {activeLocation.officeAddress && (
                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-start gap-2.5 text-xs sm:text-sm text-cyan-200">
                    <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white font-semibold">Qatar Office:</strong>{' '}
                      {activeLocation.officeAddress}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Cloud SaaS or Private On-Premise deployment available for {activeLocation.country} teams
                </p>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectLocationForDemo(activeLocation)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request {activeLocation.country} Demo ({activeLocation.currency})
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
