import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ERP_CATEGORIES, VERTICAL_SOLUTIONS } from '../data/erpData';
import { ParallaxBackdrop, SlideReveal } from './ScrollSlideEffects';

interface DemoQuoteSectionProps {
  selectedCoreModules: string[];
  onToggleCoreModule: (id: string) => void;
  onSelectAllCoreModules: () => void;
  selectedVerticals: string[];
  onToggleVertical: (id: string) => void;
  country: string;
  onCountryChange: (country: string) => void;
  currency: string;
  onCurrencyChange: (currency: string) => void;
  teamSize?: string;
  onTeamSizeChange?: (size: string) => void;
  offerClaimed?: boolean;
}

interface ProposalReceipt {
  referenceId: string;
  submittedAt: string;
  companyName: string;
  contactName: string;
  workEmail: string;
  phone: string;
  country: string;
  industry: string;
  teamSize: string;
  currency: string;
  deployment: string;
  coreModules: string[];
  verticalSolutions: string[];
  recommendedEdition: string;
  estimatedRolloutWeeks: number;
  phases: Array<{ phase: string; window: string; focus: string }>;
}

const COUNTRIES = ['Qatar', 'Kuwait', 'Oman', 'UAE', 'India', 'Other'];
const TEAM_SIZES = ['1–50', '51–200', '201–500', '500+'];
const CURRENCIES = ['QAR', 'KWD', 'OMR', 'AED', 'INR', 'SAR', 'USD'];
const DEPLOYMENTS = ['Cloud SaaS', 'Private Cloud / On-Premise'];

const DEMO_BG_IMAGE = '/src/assets/images/hr_onboarding_meeting_1796412279989.jpg';

export function DemoQuoteSection({
  selectedCoreModules,
  onToggleCoreModule,
  onSelectAllCoreModules,
  selectedVerticals,
  onToggleVertical,
  country,
  onCountryChange,
  currency,
  onCurrencyChange,
  teamSize: controlledTeamSize,
  onTeamSizeChange,
  offerClaimed = false,
}: DemoQuoteSectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState('Contracting & Manpower');
  const [internalTeamSize, setInternalTeamSize] = useState('51–200');
  const teamSize = controlledTeamSize ?? internalTeamSize;
  const setTeamSize = (nextSize: string) => {
    setInternalTeamSize(nextSize);
    onTeamSizeChange?.(nextSize);
  };
  const [deployment, setDeployment] = useState('Cloud SaaS');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ProposalReceipt | null>(null);
  const [emailDelivered, setEmailDelivered] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  const buildProposalText = (r: ProposalReceipt) => {
    const coreNames = r.coreModules
      .map((id) => ERP_CATEGORIES.find((c) => c.id === id)?.name ?? id)
      .join(', ');
    const verticalNames = r.verticalSolutions
      .map((id) => VERTICAL_SOLUTIONS.find((v) => v.id === id)?.name ?? id)
      .join(', ');

    return [
      `TalentCrest ERP Proposal Brief — Ref: ${r.referenceId}`,
      `Company: ${r.companyName} (${r.country} · ${r.teamSize} Staff · ${r.currency})`,
      `Contact: ${r.contactName} | ${r.workEmail} | ${r.phone}`,
      `Edition: ${r.recommendedEdition} (${r.deployment})`,
      `Estimated Rollout: ${r.estimatedRolloutWeeks} Weeks`,
      `Core ERP Suites: ${coreNames || 'None'}`,
      `Specialized Solutions: ${verticalNames || 'None'}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildFallbackReceipt = (): ProposalReceipt => {
    const totalScope = selectedCoreModules.length + selectedVerticals.length;
    const hasCustom =
      selectedVerticals.includes('website-creation') || selectedVerticals.includes('customised');
    const hasTally =
      selectedVerticals.includes('accounting-finance') ||
      selectedVerticals.includes('tallyprime') ||
      selectedCoreModules.includes('accounting');
    const hasCompliance =
      selectedCoreModules.includes('compliance') ||
      selectedCoreModules.includes('payroll') ||
      selectedVerticals.includes('hr-payroll');

    let baseWeeks = 2;
    if (totalScope >= 5) baseWeeks += 1;
    if (totalScope >= 9) baseWeeks += 1;
    if (teamSize === '201–500' || teamSize === '500+') baseWeeks += 1;
    if (hasCustom) baseWeeks += 2;
    if (deployment === 'Private Cloud / On-Premise') baseWeeks += 1;

    const recommendedEdition =
      hasCustom || selectedVerticals.length >= 2 || teamSize === '500+'
        ? 'Enterprise Suite + Tailored Vertical Bundle'
        : selectedVerticals.length === 1 || selectedCoreModules.length >= 5
          ? 'Growth Unified ERP Edition'
          : 'Core Operations Starter';

    const refSuffix = Math.random().toString(16).slice(2, 8).toUpperCase().padEnd(6, '0');

    return {
      referenceId: `TC-${refSuffix}`,
      submittedAt: new Date().toISOString(),
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      workEmail: workEmail.trim().toLowerCase(),
      phone: phone.trim(),
      country,
      industry,
      teamSize,
      currency,
      deployment,
      coreModules: [...selectedCoreModules],
      verticalSolutions: [...selectedVerticals],
      recommendedEdition,
      estimatedRolloutWeeks: baseWeeks,
      phases: [
        {
          phase: 'Phase 01',
          window: 'Week 1',
          focus: `Tenant provisioning (${deployment}), role permissions, and organization chart import`,
        },
        {
          phase: 'Phase 02',
          window: baseWeeks <= 3 ? 'Week 2' : 'Weeks 2–3',
          focus: [
            hasCompliance
              ? 'WPS payroll rules & Labour Law No. 14 EOSB setup'
              : 'Core workflow configuration',
            hasTally
              ? 'TallyPrime bidirectional ledger & voucher mapping'
              : 'Opening balances & vendor/asset registers',
          ].join(' · '),
        },
        {
          phase: 'Phase 03',
          window: `Week ${baseWeeks}`,
          focus: `${selectedVerticals.length > 0 ? 'Vertical solution UAT, ' : ''}team onboarding, and production go-live`,
        },
      ],
    };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedCompany = companyName.trim();
    const trimmedContact = contactName.trim();
    const trimmedEmail = workEmail.trim().toLowerCase();
    const trimmedPhone = phone.trim();

    if (trimmedCompany.length < 2) {
      setErrorMessage('Please enter your company name.');
      return;
    }
    if (trimmedContact.length < 2) {
      setErrorMessage('Please enter your contact name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please provide a valid work email address.');
      return;
    }
    if (trimmedPhone.length < 6) {
      setErrorMessage('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (selectedCoreModules.length === 0 && selectedVerticals.length === 0) {
      setErrorMessage('Please select at least one Core ERP Suite or Specialized Software Solution.');
      return;
    }

    const requestBody = JSON.stringify({
      companyName: trimmedCompany,
      contactName: trimmedContact,
      workEmail: trimmedEmail,
      phone: trimmedPhone,
      country,
      industry,
      teamSize,
      currency,
      deployment,
      coreModules: selectedCoreModules,
      verticalSolutions: selectedVerticals,
      notes: notes.trim(),
    });

    const sendViaWeb3Forms = async (targetReceipt: ProposalReceipt): Promise<boolean> => {
      const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();
      if (!accessKey) return false;

      const coreNames = targetReceipt.coreModules
        .map((id) => ERP_CATEGORIES.find((c) => c.id === id)?.name ?? id)
        .join(', ');
      const verticalNames = targetReceipt.verticalSolutions
        .map((id) => VERTICAL_SOLUTIONS.find((v) => v.id === id)?.name ?? id)
        .join(', ');

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: accessKey,
            subject: `New TalentCrest Live Demo Booking — ${targetReceipt.companyName} (${targetReceipt.referenceId})`,
            from_name: targetReceipt.contactName,
            replyto: targetReceipt.workEmail,
            reference: targetReceipt.referenceId,
            company: targetReceipt.companyName,
            email: targetReceipt.workEmail,
            phone: targetReceipt.phone,
            location: `${targetReceipt.country} · ${targetReceipt.industry}`,
            scope: `${targetReceipt.teamSize} Staff · ${targetReceipt.currency} · ${targetReceipt.deployment}`,
            recommended_edition: `${targetReceipt.recommendedEdition} (${targetReceipt.estimatedRolloutWeeks} Weeks)`,
            core_erp_suites: coreNames || 'None',
            specialized_solutions: verticalNames || 'None',
            notes: notes.trim() || 'None',
          }),
        });
        if (!res.ok) return false;
        const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
        return data?.success === true;
      } catch {
        return false;
      } finally {
        clearTimeout(timer);
      }
    };

    const sendViaFormSubmit = async (targetReceipt: ProposalReceipt): Promise<boolean> => {
      const coreNames = targetReceipt.coreModules
        .map((id) => ERP_CATEGORIES.find((c) => c.id === id)?.name ?? id)
        .join(', ');
      const verticalNames = targetReceipt.verticalSolutions
        .map((id) => VERTICAL_SOLUTIONS.find((v) => v.id === id)?.name ?? id)
        .join(', ');

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 25000);
      try {
        const res = await fetch('https://formsubmit.co/ajax/talentcrestmanagement@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            name: targetReceipt.contactName,
            email: targetReceipt.workEmail,
            _replyto: targetReceipt.workEmail,
            _subject: `New TalentCrest Live Demo Booking — ${targetReceipt.companyName} (${targetReceipt.referenceId})`,
            _template: 'table',
            _captcha: 'false',
            Reference: targetReceipt.referenceId,
            Company: targetReceipt.companyName,
            Phone: targetReceipt.phone,
            Location: `${targetReceipt.country} · ${targetReceipt.industry}`,
            Scope: `${targetReceipt.teamSize} Staff · ${targetReceipt.currency} · ${targetReceipt.deployment}`,
            RecommendedEdition: `${targetReceipt.recommendedEdition} (${targetReceipt.estimatedRolloutWeeks} Weeks)`,
            CoreERPSuites: coreNames || 'None',
            SpecializedSolutions: verticalNames || 'None',
            Notes: notes.trim() || 'None',
          }),
        });
        if (!res.ok) return false;
        const data = (await res.json().catch(() => null)) as { success?: boolean | string } | null;
        return data?.success === true || data?.success === 'true';
      } catch {
        return false;
      } finally {
        clearTimeout(timer);
      }
    };

    const deliverFallbackEmail = async (targetReceipt: ProposalReceipt): Promise<boolean> => {
      if (await sendViaWeb3Forms(targetReceipt)) return true;
      return sendViaFormSubmit(targetReceipt);
    };

    const postDemoRequest = async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      try {
        return await fetch('/api/demo-requests', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: requestBody,
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timer);
      }
    };

    setSubmitting(true);
    try {
      let response: Response;
      try {
        response = await postDemoRequest();
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 500));
        response = await postDemoRequest();
      }

      if (response.status >= 500) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        response = await postDemoRequest();
      }

      const rawText = await response.text();
      let payload: {
        error?: string;
        emailDelivered?: boolean;
        receipt?: ProposalReceipt;
      } | null = null;

      if (rawText) {
        try {
          payload = JSON.parse(rawText) as {
            error?: string;
            emailDelivered?: boolean;
            receipt?: ProposalReceipt;
          };
        } catch {
          payload = null;
        }
      }

      if (payload && response.status >= 400 && response.status < 500) {
        setErrorMessage(payload.error ?? 'Unable to process request. Please check your entries.');
        return;
      }

      if (response.ok && payload?.receipt) {
        const delivered = Boolean(payload.emailDelivered) || (await deliverFallbackEmail(payload.receipt));
        setEmailDelivered(delivered);
        setReceipt(payload.receipt);
        return;
      }

      // If endpoint is unreachable/non-JSON (e.g., static hosting or Cloudflare Workers assets), deliver via Web3Forms/FormSubmit
      const fallbackReceipt = buildFallbackReceipt();
      const delivered = await deliverFallbackEmail(fallbackReceipt);
      setEmailDelivered(delivered);
      setReceipt(fallbackReceipt);
    } catch {
      const fallbackReceipt = buildFallbackReceipt();
      const delivered = await deliverFallbackEmail(fallbackReceipt);
      setEmailDelivered(delivered);
      setReceipt(fallbackReceipt);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!receipt) return;
    const text = buildProposalText(receipt);

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be blocked in restricted iframes; silently ignore
    }
  };

  return (
    <section
      id="demo-form"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-[#040B14] border-t border-slate-800/70 text-slate-100"
    >
      {/* Smooth parallax HR consultation & onboarding background behind dark slate glass */}
      <ParallaxBackdrop
        src={DEMO_BG_IMAGE}
        alt="HR specialist conducting an enterprise onboarding session"
        opacityClass="opacity-40"
        scrimStyle="linear-gradient(180deg, rgba(4, 11, 20, 0.88) 0%, rgba(4, 11, 20, 0.65) 50%, rgba(4, 11, 20, 0.90) 100%)"
      />

      <div className="relative w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SlideReveal direction="left" className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-400">
              Interactive Demo &amp; Quote Request
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Configure Your Suite &amp; Receive an Instant Rollout Brief
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Select the Core ERP modules and specialized software products your organization requires.
              Submit your details for an immediate tailored architecture summary and live walkthrough booking.
            </p>
          </SlideReveal>

          <SlideReveal direction="right" delay={0.06} className="rounded-2xl border border-slate-800 bg-[#081523]/90 backdrop-blur-xs px-5 py-4 flex flex-col gap-3 shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <a
                href="tel:+97477299495"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-mono tabular-nums">+974 7729 9495</span>
              </a>
              <span className="hidden sm:inline text-slate-700" aria-hidden="true">
                |
              </span>
              <a
                href="mailto:talentcrestmanagement@gmail.com"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>talentcrestmanagement@gmail.com</span>
              </a>
            </div>
            <p className="inline-flex items-start gap-2 text-xs text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <span>Al Qamra Holding Building, Floor 7, Office 3, Al Sadd, Doha</span>
            </p>
          </SlideReveal>
        </div>

        {offerClaimed && !receipt && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl border border-amber-400/35 bg-amber-400/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <p className="text-xs sm:text-sm font-bold text-amber-300">
                One-Time Offer Selected · ERP Software Starting <span className="font-mono tabular-nums">999 QAR</span> · Website Design <span className="font-mono tabular-nums">999 QAR</span> · Freelance HRM Service <span className="font-mono tabular-nums">999 QAR</span>
              </p>
              <p className="mt-0.5 text-xs text-slate-200">
                One-time payment <span aria-hidden="true">·</span> No yearly renewal fee <span aria-hidden="true">·</span> No subscription fee <span aria-hidden="true">·</span> No hidden cost
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-300 whitespace-nowrap shrink-0">
              Offer Applied to Request
            </span>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
        {receipt ? (
          <motion.div
            key="receipt"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 rounded-2xl border border-emerald-500/40 bg-[#081523]/92 backdrop-blur-xs p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-mono font-semibold text-emerald-300 tabular-nums">
                    Confirmation Reference: {receipt.referenceId}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    Tailored ERP Summary for {receipt.companyName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Prepared for {receipt.contactName} ({receipt.workEmail}) <span aria-hidden="true">·</span>{' '}
                    {receipt.country} <span aria-hidden="true">·</span> {receipt.teamSize} Staff{' '}
                    <span aria-hidden="true">·</span> {receipt.currency} Ledger
                  </p>
                  <p className={`mt-1.5 text-xs ${emailDelivered ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {emailDelivered
                      ? 'Our demo desk has been notified by email and will contact you shortly.'
                      : 'Proposal reference recorded. For immediate priority scheduling, call +974 7729 9495 or email talentcrestmanagement@gmail.com.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {!emailDelivered && (
                  <>
                    <a
                      href={`https://wa.me/97477299495?text=${encodeURIComponent(
                        buildProposalText(receipt)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-emerald-200 bg-emerald-500/15 border border-emerald-500/40 hover:bg-emerald-500/25 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:talentcrestmanagement@gmail.com?subject=${encodeURIComponent(
                        `TalentCrest Live Demo Request — ${receipt.companyName} (${receipt.referenceId})`
                      )}&body=${encodeURIComponent(buildProposalText(receipt))}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-cyan-200 bg-cyan-500/15 border border-cyan-500/40 hover:bg-cyan-500/25 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5 text-cyan-300" />
                      Email Demo Desk
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied Brief' : 'Copy Summary'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Brief
                </button>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Modify Scope
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400">Recommended Edition</p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {receipt.recommendedEdition}
                </p>
                <p className="mt-1 text-xs text-slate-300">{receipt.deployment}</p>
              </div>
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400">Estimated Go-Live Timeline</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-indigo-300 tabular-nums">
                  {receipt.estimatedRolloutWeeks} Weeks
                </p>
                <p className="mt-1 text-xs text-slate-300">Includes data migration &amp; UAT</p>
              </div>
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400">Configured Scope</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-cyan-300 tabular-nums">
                  {receipt.coreModules.length} Core · {receipt.verticalSolutions.length} Vertical
                </p>
                <p className="mt-1 text-xs text-slate-300">Unified employee &amp; ledger DB</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
                <h4 className="text-sm font-bold text-white">Proposed Rollout Roadmap</h4>
                <div className="mt-4 space-y-3">
                  {receipt.phases.map((p) => (
                    <div key={p.phase} className="pb-3 border-b border-slate-800 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-cyan-300">{p.phase}</span>
                        <span className="font-mono text-slate-400 tabular-nums">{p.window}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-300">{p.focus}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
                <h4 className="text-sm font-bold text-white">Selected Modules &amp; Solutions</h4>
                <div className="mt-3 space-y-3 text-xs">
                  <div>
                    <p className="font-semibold text-slate-200">Core ERP Modules ({receipt.coreModules.length})</p>
                    <p className="mt-1 text-slate-400 leading-relaxed">
                      {receipt.coreModules.length > 0
                        ? receipt.coreModules
                            .map((id) => ERP_CATEGORIES.find((c) => c.id === id)?.name ?? id)
                            .join(' · ')
                        : 'None selected'}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-800">
                    <p className="font-semibold text-slate-200">
                      Specialized Vertical Software ({receipt.verticalSolutions.length})
                    </p>
                    <p className="mt-1 text-slate-400 leading-relaxed">
                      {receipt.verticalSolutions.length > 0
                        ? receipt.verticalSolutions
                            .map((id) => VERTICAL_SOLUTIONS.find((v) => v.id === id)?.name ?? id)
                            .join(' · ')
                        : 'None selected'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form-grid"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column: Scope Selector */}
            <SlideReveal direction="left" className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-slate-800 bg-[#081523]/88 backdrop-blur-xs p-6">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      01. Core ERP Suites ({selectedCoreModules.length}/{ERP_CATEGORIES.length})
                    </h3>
                    <p className="text-xs text-slate-400">
                      Select the core operational departments to activate
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onSelectAllCoreModules}
                    className="px-3 py-1.5 text-xs font-semibold text-cyan-300 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Select All {ERP_CATEGORIES.length}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {ERP_CATEGORIES.map((cat) => {
                    const checked = selectedCoreModules.includes(cat.id);
                    return (
                      <motion.button
                        key={cat.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onToggleCoreModule(cat.id)}
                        aria-pressed={checked}
                        className={`px-3 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-indigo-500/15 border-indigo-400 text-white shadow-xs'
                            : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        <span className="text-xs font-semibold truncate">{cat.name}</span>
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                            checked ? 'bg-indigo-500 text-white' : 'border border-slate-600 bg-slate-950'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#081523]/88 backdrop-blur-xs p-6">
                <div className="pb-4 border-b border-slate-800">
                  <h3 className="font-display text-lg font-bold text-white">
                    02. Specialized Vertical Software ({selectedVerticals.length}/{VERTICAL_SOLUTIONS.length})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Add industry solutions or TallyPrime integration
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {VERTICAL_SOLUTIONS.map((sol) => {
                    const checked = selectedVerticals.includes(sol.id);
                    return (
                      <motion.button
                        key={sol.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onToggleVertical(sol.id)}
                        aria-pressed={checked}
                        className={`px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-xs'
                            : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        <span className="text-xs font-semibold truncate">{sol.name}</span>
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                            checked ? 'bg-cyan-400 text-slate-950' : 'border border-slate-600 bg-slate-950'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </SlideReveal>

            {/* Right Column: Company Details Form */}
            <SlideReveal direction="right" delay={0.08} className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-800 bg-[#081523]/92 backdrop-blur-xs p-6 sm:p-7 shadow-2xl space-y-4"
            >
              <div className="pb-3 border-b border-slate-800">
                <h3 className="font-display text-lg font-bold text-white">
                  03. Company &amp; Deployment Details
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Instant summary generated on submission
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Company Name *</span>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Gulf Horizon Trading W.L.L."
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Your Name *</span>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Tariq Al-Mansoori"
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Work Email *</span>
                  <input
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="ops@company.qa"
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Phone / WhatsApp *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+974 5512 3456"
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Country / Location</span>
                  <select
                    value={country}
                    onChange={(e) => {
                      const nextCountry = e.target.value;
                      onCountryChange(nextCountry);
                      const currencyMap: Record<string, string> = {
                        Qatar: 'QAR',
                        UAE: 'AED',
                        Kuwait: 'KWD',
                        Oman: 'OMR',
                        India: 'INR',
                      };
                      if (currencyMap[nextCountry]) {
                        onCurrencyChange(currencyMap[nextCountry]);
                      }
                    }}
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white [color-scheme:dark] focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c === 'Other' ? 'Other International' : c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Primary Industry</span>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white [color-scheme:dark] focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  >
                    <option>Contracting &amp; Manpower</option>
                    <option>Trading &amp; Distribution</option>
                    <option>Automotive Workshop &amp; Garage</option>
                    <option>Real Estate &amp; Facility Management</option>
                    <option>Recruitment &amp; HR Services</option>
                    <option>Multi-Division Holding Group</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Team Size</span>
                  <select
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white [color-scheme:dark] focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  >
                    {TEAM_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size} Staff
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-200">Base Currency</span>
                  <select
                    value={currency}
                    onChange={(e) => onCurrencyChange(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white [color-scheme:dark] focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                  >
                    {CURRENCIES.map((cur) => (
                      <option key={cur} value={cur}>
                        {cur}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-200">Preferred Deployment</span>
                <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEPLOYMENTS.map((dep) => (
                    <button
                      key={dep}
                      type="button"
                      onClick={() => setDeployment(dep)}
                      className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                        deployment === dep
                          ? 'bg-cyan-500/15 border-cyan-400 text-cyan-200'
                          : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {dep}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-slate-200">
                  Specific Integration or Workflow Notes (Optional)
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., TallyPrime voucher sync, biometric device count, custom approval hierarchy..."
                  className="mt-1 w-full px-3 py-2 text-base sm:text-sm bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:bg-slate-900 focus:border-cyan-400"
                />
              </label>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs font-medium text-rose-200"
                >
                  {errorMessage}
                </div>
              )}

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={submitting}
                className="w-full py-3 px-5 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 rounded-xl shadow-lg shadow-cyan-500/20 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? 'Generating Tailored Brief...' : 'Generate Tailored Proposal & Book Demo'}
              </motion.button>
            </form>
            </SlideReveal>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
}
