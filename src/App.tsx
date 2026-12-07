import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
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
import { DECK_SLIDES, PAGE_SLIDE_VARIANTS } from './components/ScrollSlideEffects';
import { VerticalSolutions } from './components/VerticalSolutions';
import { ERP_CATEGORIES } from './data/erpData';

const PAGE_BG_IMAGE = '/src/assets/images/talentcrest_exec_laptop_v2_1796410666247.jpg';

export default function App() {
  const [[activeSlideIndex, slideDirection], setSlideState] = useState<[number, number]>([0, 1]);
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

  const stageRef = useRef<HTMLElement | null>(null);
  const wheelLockUntilRef = useRef<number>(0);
  const boundaryReadyAtRef = useRef<{ dir: 1 | -1; at: number } | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; insideInnerScroll: boolean } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const currentSlide = DECK_SLIDES[activeSlideIndex] ?? DECK_SLIDES[0];
  const prevSlide = activeSlideIndex > 0 ? DECK_SLIDES[activeSlideIndex - 1] : null;
  const nextSlide =
    activeSlideIndex < DECK_SLIDES.length - 1 ? DECK_SLIDES[activeSlideIndex + 1] : null;

  const getActiveSlideEl = useCallback(() => {
    return stageRef.current?.querySelector(
      `[data-slide-id="${currentSlide.id}"]`
    ) as HTMLDivElement | null;
  }, [currentSlide.id]);

  const goToSlideIndex = useCallback((nextIdx: number) => {
    setSlideState(([prevIdx]) => {
      const clamped = Math.max(0, Math.min(DECK_SLIDES.length - 1, nextIdx));
      if (clamped === prevIdx) return [prevIdx, 1];
      const dir = clamped > prevIdx ? 1 : -1;
      wheelLockUntilRef.current = Date.now() + 580;
      boundaryReadyAtRef.current = null;
      return [clamped, dir];
    });
  }, []);

  const stepSlide = useCallback(
    (delta: 1 | -1) => {
      setSlideState(([prevIdx]) => {
        const clamped = Math.max(0, Math.min(DECK_SLIDES.length - 1, prevIdx + delta));
        if (clamped === prevIdx) return [prevIdx, delta];
        wheelLockUntilRef.current = Date.now() + 580;
        boundaryReadyAtRef.current = null;
        return [clamped, delta];
      });
    },
    []
  );

  const navigateToId = useCallback(
    (id: string) => {
      const idx = DECK_SLIDES.findIndex((slide) => slide.id === id);
      if (idx !== -1) {
        goToSlideIndex(idx);
      }
    },
    [goToSlideIndex]
  );

  // Keyboard ArrowRight / ArrowLeft / PageDown / PageUp navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        stepSlide(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepSlide]);

  // Reset scroll top on newly active slide
  useEffect(() => {
    const slideEl = getActiveSlideEl();
    if (slideEl) {
      slideEl.scrollTop = 0;
    }
  }, [activeSlideIndex, getActiveSlideEl]);

  const handleWheelOnStage = (e: React.WheelEvent<HTMLElement>) => {
    if (document.querySelector('[role="dialog"]')) return;
    const now = Date.now();
    if (now < wheelLockUntilRef.current) return;

    const target = e.target as HTMLElement | null;
    const innerScroll = target?.closest('[data-inner-scroll="true"]') as HTMLElement | null;

    // Horizontal trackpad swipe slides immediately right-to-left or left-to-right
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
      if (innerScroll && innerScroll.scrollWidth > innerScroll.clientWidth + 4) {
        const atLeft = innerScroll.scrollLeft <= 2;
        const atRight =
          innerScroll.scrollLeft + innerScroll.clientWidth >= innerScroll.scrollWidth - 2;
        if ((e.deltaX > 0 && !atRight) || (e.deltaX < 0 && !atLeft)) {
          return;
        }
      }
      stepSlide(e.deltaX > 0 ? 1 : -1);
      return;
    }

    // Let nested vertical scroll containers (like CommandCenter sidebar) scroll first
    if (innerScroll && innerScroll.scrollHeight > innerScroll.clientHeight + 4) {
      const atTop = innerScroll.scrollTop <= 2;
      const atBottom =
        innerScroll.scrollTop + innerScroll.clientHeight >= innerScroll.scrollHeight - 2;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
        return;
      }
    }

    const slideEl = getActiveSlideEl();
    if (!slideEl) return;

    const hasVerticalOverflow = slideEl.scrollHeight > slideEl.clientHeight + 10;
    if (!hasVerticalOverflow) {
      if (e.deltaY > 14) {
        stepSlide(1);
      } else if (e.deltaY < -14) {
        stepSlide(-1);
      }
      return;
    }

    const atTop = slideEl.scrollTop <= 4;
    const atBottom = slideEl.scrollTop + slideEl.clientHeight >= slideEl.scrollHeight - 6;

    if (e.deltaY > 28 && atBottom) {
      const pending = boundaryReadyAtRef.current;
      if (pending && pending.dir === 1 && now - pending.at >= 260) {
        stepSlide(1);
      } else if (!pending || pending.dir !== 1) {
        boundaryReadyAtRef.current = { dir: 1, at: now };
      }
    } else if (e.deltaY < -28 && atTop) {
      const pending = boundaryReadyAtRef.current;
      if (pending && pending.dir === -1 && now - pending.at >= 260) {
        stepSlide(-1);
      } else if (!pending || pending.dir !== -1) {
        boundaryReadyAtRef.current = { dir: -1, at: now };
      }
    } else {
      boundaryReadyAtRef.current = null;
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (document.querySelector('[role="dialog"]')) return;
    const touch = e.touches[0];
    if (!touch) return;
    const target = e.target as HTMLElement | null;
    const inner = target?.closest('[data-inner-scroll="true"]') as HTMLElement | null;
    const insideHorizontalScroll = Boolean(
      inner && inner.scrollWidth > inner.clientWidth + 4
    );
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      insideInnerScroll: insideHorizontalScroll,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.insideInnerScroll) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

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

  const renderSlideContent = (slideId: string) => {
    switch (slideId) {
      case 'top':
        return (
          <HeroSection
            onBookDemo={() => navigateToId('demo-form')}
            onExploreModules={() => navigateToId('core-erp')}
          />
        );
      case 'locations':
        return (
          <RegionalLocations
            activeId={activeLocationId}
            onSelectLocationId={setActiveLocationId}
          />
        );
      case 'command-center':
        return (
          <CommandCenter
            activeCategoryId={activeCategoryId}
            activeSubModuleId={activeSubModuleId}
            onSelectModule={handleSelectCommandModule}
            selectedQuoteModules={selectedCoreModules}
            onToggleQuoteModule={handleToggleCoreModule}
          />
        );
      case 'core-erp':
        return (
          <ModuleExplorer
            onLaunchInCommandCenter={handleLaunchInCommandCenter}
            selectedQuoteModules={selectedCoreModules}
            onToggleQuoteModule={handleToggleCoreModule}
          />
        );
      case 'solutions':
        return (
          <VerticalSolutions
            selectedVerticals={selectedVerticals}
            onToggleVertical={handleToggleVertical}
            onJumpToQuote={() => navigateToId('demo-form')}
          />
        );
      case 'compare':
        return <ComparisonMatrix />;
      case 'regional-office':
        return (
          <CountrySpotlight
            activeId={activeLocationId}
            onSelectLocationId={setActiveLocationId}
            onSelectLocationForDemo={handleSelectLocationForDemo}
          />
        );
      case 'demo-form':
      default:
        return (
          <>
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
            <Footer onNavigate={navigateToId} />
          </>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-[100dvh] w-full overflow-hidden flex flex-col text-slate-100 bg-slate-950">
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

        <Navbar
          onBookDemo={() => navigateToId('demo-form')}
          onNavigate={navigateToId}
          activeSlideId={currentSlide.id}
          slideProgress={(activeSlideIndex + 1) / DECK_SLIDES.length}
        />

        {/* Horizontal Right-to-Left Slide Stage */}
        <main
          ref={stageRef}
          onWheel={handleWheelOnStage}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex-1 overflow-hidden"
        >
          <AnimatePresence initial={false} custom={slideDirection} mode="sync">
            <motion.div
              key={currentSlide.id}
              data-slide-id={currentSlide.id}
              custom={slideDirection}
              variants={shouldReduceMotion ? undefined : PAGE_SLIDE_VARIANTS}
              initial={shouldReduceMotion ? false : 'enter'}
              animate="center"
              exit={shouldReduceMotion ? undefined : 'exit'}
              style={{ willChange: 'transform, opacity' }}
              className="absolute inset-0 overflow-y-auto overflow-x-hidden erp-scroll"
            >
              {renderSlideContent(currentSlide.id)}
            </motion.div>
          </AnimatePresence>

          {/* Wide-Desktop Left/Right Edge Slide Arrows */}
          {prevSlide && (
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label={`Previous page: ${prevSlide.label}`}
              className="hidden 2xl:flex items-center justify-center w-11 h-11 rounded-full fixed left-3 top-1/2 -translate-y-1/2 z-30 bg-slate-900/85 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/60 text-slate-200 hover:text-white shadow-xl backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {nextSlide && (
            <motion.button
              type="button"
              onClick={() => stepSlide(1)}
              whileHover={{ scale: 1.06, x: 2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`Slide right to left to next page: ${nextSlide.label}`}
              className="hidden 2xl:flex items-center justify-center w-11 h-11 rounded-full fixed right-3 top-1/2 -translate-y-1/2 z-30 bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-xl shadow-cyan-500/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          )}
        </main>

        {/* Compact Bottom Horizontal Slide Control Bar (<= 36px on mobile, <= 15% sticky cap) */}
        <footer
          aria-label="Slide deck controls"
          className="relative z-30 h-9 sm:h-11 shrink-0 bg-slate-950/95 backdrop-blur-md border-t border-slate-800/90 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3"
        >
          <button
            type="button"
            disabled={!prevSlide}
            onClick={() => stepSlide(-1)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-cyan-300 disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">
              {prevSlide ? prevSlide.shortLabel : 'Start'}
            </span>
            <span className="sm:hidden">Prev</span>
          </button>

          {/* Slide Dot Indicators + Active Slide Name */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Page slides">
              {DECK_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
                    onClick={() => goToSlideIndex(idx)}
                    className="p-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-6 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.65)]'
                          : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <span className="hidden md:inline text-xs text-slate-400 font-mono tabular-nums whitespace-nowrap">
              0{activeSlideIndex + 1} / 0{DECK_SLIDES.length}
            </span>
            <span className="text-xs font-semibold text-white truncate max-w-[140px] sm:max-w-none">
              {currentSlide.label}
            </span>
          </div>

          <button
            type="button"
            disabled={!nextSlide}
            onClick={() => stepSlide(1)}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              nextSlide
                ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-sm shadow-cyan-500/20'
                : 'text-slate-500 opacity-40 pointer-events-none'
            }`}
          >
            <span className="hidden sm:inline">
              {nextSlide ? `Next: ${nextSlide.shortLabel}` : 'End'}
            </span>
            <span className="sm:hidden">{nextSlide ? 'Next' : 'End'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </MotionConfig>
  );
}
