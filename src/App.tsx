import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { CommandCenter } from './components/CommandCenter';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { DemoQuoteSection } from './components/DemoQuoteSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LogoSelectorStudio, type LogoConceptId } from './components/BrandLogos';
import { ModuleExplorer } from './components/ModuleExplorer';
import { Navbar } from './components/Navbar';
import { OfferFlyingBanner } from './components/OfferFlyingBanner';
import { QuickNavigator } from './components/QuickNavigator';
import {
  CountrySpotlight,
  RegionalLocations,
  type RegionalLocation,
} from './components/RegionalLocations';
import { VerticalSolutions } from './components/VerticalSolutions';
import { ERP_CATEGORIES } from './data/erpData';

const SECTION_IDS = [
  'top',
  'locations',
  'command-center',
  'core-erp',
  'solutions',
  'compare',
  'regional-office',
  'demo-form',
];

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('top');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('hr');
  const [activeSubModuleId, setActiveSubModuleId] = useState<string>('hr-directory');
  const [activeLocationId, setActiveLocationId] = useState<RegionalLocation['id']>('qatar');
  const [quickNavOpen, setQuickNavOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [selectedCoreModules, setSelectedCoreModules] = useState<string[]>([
    'hr',
    'payroll',
    'compliance',
    'finance',
  ]);
  const [selectedVerticals, setSelectedVerticals] = useState<string[]>(['accounting-finance']);
  const [selectedCountry, setSelectedCountry] = useState<string>('Qatar');
  const [selectedCurrency, setSelectedCurrency] = useState<string>('QAR');
  const [selectedTeamSize, setSelectedTeamSize] = useState<string>('51–200');
  const [offerClaimed, setOfferClaimed] = useState<boolean>(false);
  const [previewLogoId, setPreviewLogoId] = useState<LogoConceptId | null>('crest');

  const navigateToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track active navigation link via IntersectionObserver + toggle back-to-top visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      setShowBackToTop(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Global Ctrl+K / Cmd+K Quick Navigator shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickNavOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectCommandModule = (categoryId: string, subModuleId: string) => {
    setActiveCategoryId(categoryId);
    setActiveSubModuleId(subModuleId);
  };

  const handleLaunchInCommandCenter = (categoryId: string, subModuleId: string) => {
    setActiveCategoryId(categoryId);
    setActiveSubModuleId(subModuleId);
    navigateToId('command-center');
  };

  const handleToggleCoreModule = (categoryId: string) => {
    setSelectedCoreModules((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
    );
  };

  const handleSelectAllCoreModules = () => {
    setSelectedCoreModules(ERP_CATEGORIES.map((c) => c.id));
  };

  const handleToggleVertical = (verticalId: string) => {
    setSelectedVerticals((prev) =>
      prev.includes(verticalId) ? prev.filter((id) => id !== verticalId) : [...prev, verticalId]
    );
  };

  const handleSelectLocationForDemo = (location: RegionalLocation) => {
    setSelectedCountry(location.country);
    setSelectedCurrency(location.currency);
    navigateToId('demo-form');
  };

  const handleApplyRoiToQuote = ({
    country,
    currency,
    teamSize,
  }: {
    country: string;
    currency: string;
    teamSize: string;
  }) => {
    setSelectedCountry(country);
    setSelectedCurrency(currency);
    setSelectedTeamSize(teamSize);
    navigateToId('demo-form');
  };

  const handleClaimOffer = () => {
    setOfferClaimed(true);
    setSelectedVerticals((prev) =>
      prev.includes('website-creation') ? prev : [...prev, 'website-creation']
    );
    navigateToId('demo-form');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#040B14] text-slate-100">
        <Navbar
          onBookDemo={() => navigateToId('demo-form')}
          onNavigate={navigateToId}
          activeSectionId={activeSectionId}
          logoVariant={previewLogoId}
        />

        <main className="flex-1">
          <OfferFlyingBanner onClaimOffer={handleClaimOffer} />

          <LogoSelectorStudio
            selectedId={previewLogoId}
            onSelect={setPreviewLogoId}
          />

          <HeroSection
            onBookDemo={() => navigateToId('demo-form')}
            onExploreModules={() => navigateToId('core-erp')}
          />

          <RegionalLocations
            activeId={activeLocationId}
            onSelectLocationId={setActiveLocationId}
          />

          <CommandCenter
            activeCategoryId={activeCategoryId}
            activeSubModuleId={activeSubModuleId}
            onSelectModule={handleSelectCommandModule}
            selectedQuoteModules={selectedCoreModules}
            onToggleQuoteModule={handleToggleCoreModule}
            onOpenQuickSearch={() => setQuickNavOpen(true)}
          />

          <ModuleExplorer
            onLaunchInCommandCenter={handleLaunchInCommandCenter}
            selectedQuoteModules={selectedCoreModules}
            onToggleQuoteModule={handleToggleCoreModule}
            onOpenQuickSearch={() => setQuickNavOpen(true)}
            onJumpToQuote={() => navigateToId('demo-form')}
          />

          <VerticalSolutions
            selectedVerticals={selectedVerticals}
            onToggleVertical={handleToggleVertical}
            onJumpToQuote={() => navigateToId('demo-form')}
          />

          <ComparisonMatrix onApplyRoiToQuote={handleApplyRoiToQuote} />

          {/* Second-last section: Country Spotlight */}
          <CountrySpotlight
            activeId={activeLocationId}
            onSelectLocationId={setActiveLocationId}
            onSelectLocationForDemo={handleSelectLocationForDemo}
          />

          <DemoQuoteSection
            selectedCoreModules={selectedCoreModules}
            onToggleCoreModule={handleToggleCoreModule}
            onSelectAllCoreModules={handleSelectAllCoreModules}
            selectedVerticals={selectedVerticals}
            onToggleVertical={handleToggleVertical}
            country={selectedCountry}
            onCountryChange={setSelectedCountry}
            currency={selectedCurrency}
            onCurrencyChange={setSelectedCurrency}
            teamSize={selectedTeamSize}
            onTeamSizeChange={setSelectedTeamSize}
            offerClaimed={offerClaimed}
          />
        </main>

        <Footer onNavigate={navigateToId} logoVariant={previewLogoId} />

        {/* Subtle Back-to-Top Control */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-30 w-10 h-10 rounded-full bg-slate-900/90 hover:bg-cyan-400 text-slate-200 hover:text-slate-950 border border-slate-700 hover:border-cyan-400 shadow-xl backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 print:hidden"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Global Ctrl+K / Quick Module Finder */}
        <QuickNavigator
          open={quickNavOpen}
          onClose={() => setQuickNavOpen(false)}
          onJumpToModule={handleLaunchInCommandCenter}
          onJumpToVertical={() => navigateToId('solutions')}
          onSelectRegion={(loc) => {
            setActiveLocationId(loc.id);
            navigateToId('regional-office');
          }}
          onJumpToSection={navigateToId}
        />
      </div>
    </MotionConfig>
  );
}
