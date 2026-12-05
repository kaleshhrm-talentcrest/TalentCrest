import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CommandCenter } from './components/CommandCenter';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { DemoQuoteSection } from './components/DemoQuoteSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ModuleExplorer } from './components/ModuleExplorer';
import { Navbar } from './components/Navbar';
import {
  CountrySpotlight,
  RegionalLocations,
  type RegionalLocation,
} from './components/RegionalLocations';
import { VerticalSolutions } from './components/VerticalSolutions';
import { ERP_CATEGORIES } from './data/erpData';

const PAGE_BG_IMAGE = '/src/assets/images/talentcrest_exec_laptop_v2_1796410666247.jpg';

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('hr');
  const [activeSubModuleId, setActiveSubModuleId] = useState<string>('hr-directory');
  const [activeLocationId, setActiveLocationId] = useState<RegionalLocation['id']>('qatar');
  const [bgFailed, setBgFailed] = useState(false);

  const [selectedCoreModules, setSelectedCoreModules] = useState<string[]>([
    'hr',
    'payroll',
    'compliance',
    'finance',
  ]);
  const [selectedVerticals, setSelectedVerticals] = useState<string[]>(['tallyprime']);
  const [selectedCountry, setSelectedCountry] = useState<string>('Qatar');
  const [selectedCurrency, setSelectedCurrency] = useState<string>('QAR');

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCommandModule = (categoryId: string, subModuleId: string) => {
    setActiveCategoryId(categoryId);
    setActiveSubModuleId(subModuleId);
  };

  const handleLaunchInCommandCenter = (categoryId: string, subModuleId: string) => {
    setActiveCategoryId(categoryId);
    setActiveSubModuleId(subModuleId);
    scrollToElement('command-center');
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
    scrollToElement('demo-form');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col text-slate-100 bg-slate-950">
        {/* Crisp unblurred ambient workspace background layer */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none bg-slate-950"
        >
          {!bgFailed && (
            <img
              src={PAGE_BG_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-slate-950/20" />
        </div>

        <Navbar onBookDemo={() => scrollToElement('demo-form')} />

        <main className="flex-1">
          <HeroSection
            onBookDemo={() => scrollToElement('demo-form')}
            onExploreModules={() => scrollToElement('core-erp')}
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
          />

          <ModuleExplorer
            onLaunchInCommandCenter={handleLaunchInCommandCenter}
            selectedQuoteModules={selectedCoreModules}
            onToggleQuoteModule={handleToggleCoreModule}
          />

          <VerticalSolutions
            selectedVerticals={selectedVerticals}
            onToggleVertical={handleToggleVertical}
            onJumpToQuote={() => scrollToElement('demo-form')}
          />

          <ComparisonMatrix />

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
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
