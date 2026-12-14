import { Mail, MapPin, Phone } from 'lucide-react';
import { SlideReveal } from './ScrollSlideEffects';

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-[#040B14] text-slate-400 border-t border-slate-800/80 py-14">
      <SlideReveal direction="up" distance={20}>
        <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
            <div className="md:col-span-5">
              <a
                href="#top"
                onClick={(e) => handleAnchor(e, 'top')}
                aria-label="TalentCrest Management Solutions — Back to top"
                className="inline-flex items-center rounded-lg transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <img
                  src="/assets/aistudio/TalentCrest_Growth_Crest_Logo_0f84e23d.png"
                  alt="TalentCrest Management Solutions"
                  className="h-16 sm:h-20 w-auto object-contain select-none [filter:invert(1)_hue-rotate(180deg)_brightness(1.18)_saturate(1.25)_drop-shadow(0_4px_14px_rgba(34,211,238,0.18))]"
                />
              </a>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
                All-in-One Enterprise Management ERP &amp; Business Software Suite built for high-accountability
                workforce, payroll, compliance, accounting, finance, and vertical operations.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-200">
                <a
                  href="tel:+97477299495"
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  +974 7729 9495
                </a>
                <a
                  href="mailto:hr@aljameh.com"
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  hr@aljameh.com
                </a>
              </div>
              <p className="mt-3 inline-flex items-start gap-2 text-xs text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>Qatar Office: Al Qamra Holding Building, Floor 7, Office 3, Al Sadd, Doha</span>
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Locations:{' '}
                <a
                  href="#locations"
                  onClick={(e) => handleAnchor(e, 'locations')}
                  className="text-slate-200 hover:text-cyan-300 transition-colors"
                >
                  Qatar · UAE · Kuwait · Oman · India
                </a>
              </p>
              <p className="mt-1.5 text-xs text-slate-500">
                Labour Law No. 14 Compliant <span aria-hidden="true">·</span> WPS SIF Ready{' '}
                <span aria-hidden="true">·</span> Multi-Branch &amp; Multi-User Login (Zero Extra Cost &amp; No Subscription Fee)
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-white">Core ERP Suite</h3>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="#command-center" onClick={(e) => handleAnchor(e, 'command-center')} className="hover:text-white transition-colors">
                    Human Resources &amp; CTC Matrix
                  </a>
                </li>
                <li>
                  <a href="#command-center" onClick={(e) => handleAnchor(e, 'command-center')} className="hover:text-white transition-colors">
                    Payroll, WPS &amp; F&amp;F Settlement
                  </a>
                </li>
                <li>
                  <a href="#core-erp" onClick={(e) => handleAnchor(e, 'core-erp')} className="hover:text-white transition-colors">
                    Accounting, General Ledger &amp; Tax
                  </a>
                </li>
                <li>
                  <a href="#core-erp" onClick={(e) => handleAnchor(e, 'core-erp')} className="hover:text-white transition-colors">
                    Projects, Sales &amp; Purchase Mgmt
                  </a>
                </li>
                <li>
                  <a href="#core-erp" onClick={(e) => handleAnchor(e, 'core-erp')} className="hover:text-white transition-colors">
                    Labour Law No. 14 &amp; EOSB Engine
                  </a>
                </li>
                <li>
                  <a href="#core-erp" onClick={(e) => handleAnchor(e, 'core-erp')} className="hover:text-white transition-colors">
                    Employee Self-Service Portal
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-white">Our Solutions</h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    HR &amp; Payroll
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    Accounting &amp; Finance
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    Sales &amp; Procurement
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    CRM
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    Real Estate Management
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    Garage Management
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    Manpower Management
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    Fleet Management
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={(e) => handleAnchor(e, 'solutions')} className="hover:text-white transition-colors">
                    Custom Website Design
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} TalentCrest Enterprise Suite. All rights reserved.</p>
            <p>All metrics shown in interactive previews are labeled sample preview data.</p>
          </div>
        </div>
      </SlideReveal>
    </footer>
  );
}
