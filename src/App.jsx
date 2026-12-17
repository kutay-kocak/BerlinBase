import React, { useState, lazy, Suspense } from 'react';
import { 
  Smartphone, 
  MapPin, 
  Compass, 
  Sparkles, 
  Calendar,
  ExternalLink,
  Loader2,
  Globe
} from 'lucide-react';
import BestNeighborhoodQuiz from './components/BestNeighborhoodQuiz';
import UsefulApps from './components/UsefulApps';
import Activities from './components/Activities';
import LivingCostCalculator from './components/LivingCostCalculator';
import FeedbackModal from './components/FeedbackModal';
import NexumHero from './components/NexumHero';
import CityBaseHub from './components/CityBaseHub';
import MobilePreviewFrame from './components/MobilePreviewFrame';
import NetworkStatusBanner from './components/NetworkStatusBanner';
import { BBLogo } from './components/BBLogo';
import { getActiveCityConfig } from './data/citiesRegistry';
import { isMobileAppEnvironment } from './utils/cityConfig';

// Heavy secondary tabs loaded on-demand (Code-Splitting for speed & zero initial lag)
const BerlinDistrictMap = lazy(() => import('./components/BerlinDistrictMap'));
const PowerBIDashboard = lazy(() => import('./components/PowerBIDashboard'));
const ItineraryPlannerModal = lazy(() => import('./components/ItineraryPlannerModal'));

// Elegant BVG-styled skeleton loader for deferred tab transitions
const TabFallbackLoader = ({ message = 'Loading Berlin module...' }) => (
  <div className="flex flex-col items-center justify-center min-h-[360px] p-12 rounded-2xl bg-[#12131C]/60 border border-white/10 space-y-4">
    <div className="w-12 h-12 rounded-full border-2 border-bvg-yellow/20 border-t-bvg-yellow animate-spin flex items-center justify-center">
      <div className="w-3 h-3 rounded-full bg-bvg-yellow animate-pulse" />
    </div>
    <p className="text-sm font-medium text-gray-300 tracking-wide">{message}</p>
  </div>
);

export default function App() {
  // On desktop browsers visiting ?mode=app (outside an iframe and outside Capacitor),
  // display the app inside an authentic phone-sized viewport frame so mobile layout & bottom nav can be tested accurately.
  const showPhoneFrame = (() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const isNative = Boolean(window.Capacitor?.isNativePlatform?.());
      const inIframe = window.self !== window.top;
      return (
        params.get('mode') === 'app' &&
        params.get('frame') !== '1' &&
        !isNative &&
        !inIframe &&
        window.innerWidth >= 768
      );
    } catch {
      return false;
    }
  })();

  // Multi-city shell:
  // - Inside the CityBase mobile app (Capacitor or ?mode=app), open CityBase Hub first so users pick their city in 1 tap.
  // - On web (berlinbase.vercel.app), keep BerlinBase as default landing unless ?view=hub is requested.
  const [activeCity, setActiveCity] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const cityParam = params.get('city');
      if (cityParam) return cityParam;
      if (params.get('view') === 'hub') return null;
      if (isMobileAppEnvironment()) return null;
      return 'berlin';
    } catch {
      return 'berlin';
    }
  });
  const [activeTab, setActiveTab] = useState('explore');

  const cityConfig = getActiveCityConfig(activeCity || 'berlin');
  const tabIcons = { Compass, Smartphone, MapPin, Calendar };

  // Streamlined tabs with permanent U-Bahn Line Colors theme from standardized city schema
  const tabs = cityConfig.tabs.map((t) => ({
    ...t,
    icon: tabIcons[t.iconName] || Compass,
  }));

  const getTabClasses = (tab, isActive) => {
    const activeStyles = {
      yellow: 'bg-bvg-yellow text-bvg-dark font-black border-bvg-yellow shadow-lg shadow-bvg-yellow/25',
      cyan: 'bg-cyan-400 text-[#0B0C12] font-black border-cyan-300 shadow-lg shadow-cyan-400/25',
      emerald: 'bg-emerald-400 text-[#0B0C12] font-black border-emerald-300 shadow-lg shadow-emerald-400/25',
      orange: 'bg-orange-400 text-[#0B0C12] font-black border-orange-300 shadow-lg shadow-orange-400/25',
    };
    const inactiveStyles = {
      yellow: 'bg-bvg-yellow/10 text-[#FDE047] border-bvg-yellow/35 hover:bg-bvg-yellow/20',
      cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-400/35 hover:bg-cyan-500/20',
      emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-400/35 hover:bg-emerald-500/20',
      orange: 'bg-orange-500/10 text-orange-300 border-orange-400/35 hover:bg-orange-500/20',
    };
    return isActive ? activeStyles[tab.lineColor] : inactiveStyles[tab.lineColor];
  };

  const getTabIconColor = (tab, isActive) => {
    if (isActive) return 'text-[#0B0C12]';
    if (tab.lineColor === 'yellow') return 'text-bvg-yellow';
    if (tab.lineColor === 'cyan') return 'text-cyan-400';
    if (tab.lineColor === 'emerald') return 'text-emerald-400';
    return 'text-orange-400';
  };

  // Smooth scroll handler for hero intent cards
  const handleHeroIntent = (targetId) => {
    setActiveTab('explore');
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  if (showPhoneFrame) {
    return <MobilePreviewFrame />;
  }

  // If user opens the CityBase Hub (multi-city launcher & "Vote for Next City")
  if (!activeCity) {
    return (
      <>
        <NetworkStatusBanner />
        <CityBaseHub
          onSelectCity={(cityId, initialTab = 'explore') => {
            setActiveCity(cityId);
            setActiveTab(initialTab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
        <FeedbackModal />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0C12] text-[#F8F9FA] flex flex-col font-sans selection:bg-bvg-yellow selection:text-bvg-dark scroll-smooth">
      <NetworkStatusBanner />
      
      {/* 1. TOP BRAND & TAB HEADER (EN ÜST KISIM) */}
      <header className="border-b border-white/10 bg-[#0E0F17]/95 backdrop-blur-md sticky top-0 z-50 transition-colors">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 min-h-[68px] sm:min-h-[76px] py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          
          {/* Official BB Logo #31 Brand + CityBase Hub Switcher */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <div 
              className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group min-w-0" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/10 border border-white/20 p-1 sm:p-1.5 flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shadow-md flex-shrink-0">
                <BBLogo className="w-full h-full" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center space-x-1.5">
                  <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-white truncate">Berlin<span className="text-bvg-yellow">Base</span></span>
                </div>
                <p className="text-xs text-gray-400 hidden sm:block">Real Data for Berlin Housing &amp; Living</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveCity(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center space-x-1 sm:space-x-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-white/10 hover:bg-bvg-yellow hover:text-bvg-dark text-gray-200 border border-white/15 hover:border-bvg-yellow text-[11px] sm:text-xs font-extrabold transition-metro cursor-pointer min-h-[40px] flex-shrink-0"
              title="Open CityBase Hub & vote for upcoming European cities"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden md:inline">CityBase Hub</span>
              <span className="md:hidden">Cities</span>
            </button>
          </div>

          {/* Header Quick Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">

            {/* All About Berlin with Helpful & Detailed Blog label */}
            <div className="flex items-center space-x-2.5">
              <span className="text-xs text-gray-300 hidden lg:inline font-semibold tracking-wide">Helpful &amp; Detailed Blog:</span>
              <a 
                href="https://allaboutberlin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 sm:space-x-2 text-[11px] sm:text-base font-extrabold text-white bg-gradient-to-r from-[#991B1B] via-[#C8102E] to-[#E30613] hover:from-[#B91C1C] hover:to-[#EF4444] transition-metro border border-red-400/50 px-2.5 sm:px-6 py-2 sm:py-3 rounded-lg min-h-[42px] sm:min-h-[46px] shadow-lg shadow-red-900/40 hover:shadow-red-600/45 hover:-translate-y-0.5 whitespace-nowrap"
                title="Official German relocation bureaucracy and legal guides"
              >
                <span>All About Berlin</span>
                <ExternalLink className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Tab Navigation - Optimized to fit cleanly on 850px-1024px+ screens */}
        <nav className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-1.5 sm:gap-2 lg:gap-3 overflow-x-auto no-scrollbar py-2.5 border-t border-white/10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center space-x-2 px-3 sm:px-3.5 md:px-4 lg:px-5 xl:px-6 py-2.5 lg:py-3 rounded-xl text-xs sm:text-sm md:text-[14px] lg:text-base xl:text-[17px] font-bold whitespace-nowrap transition-metro min-h-[48px] lg:min-h-[52px] cursor-pointer border flex-shrink-0 ${getTabClasses(tab, isActive)}`}
              >
                <Icon className={`w-4 h-4 lg:w-5 lg:h-5 flex-shrink-0 ${getTabIconColor(tab, isActive)}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* 2. CINEMATIC VIDEO HERO (ANIMASYON) - Yalnızca Explore sekmesinde aktif */}
      {activeTab === 'explore' && (
        <NexumHero onSelectIntent={handleHeroIntent} />
      )}

      {/* 3. MAIN CONTENT AREA (ANIMASYONUN HEMEN ALTI DİREKT BEST NEIGHBORHOOD İLE BAŞLAR) */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 md:pb-8 space-y-12">
        
        {/* TAB 1: EXPLORE & VIBE */}
        {activeTab === 'explore' && (
          <div className="space-y-16">
            
            {/* 1. Best Neighborhood Section */}
            <section id="best-neighborhood" className="scroll-mt-36 space-y-8">
              {/* Quiz Wizard */}
              <BestNeighborhoodQuiz onNavigateToDistrict={() => setActiveTab('map')} />

              {/* Living Cost Calculator (wired to configurable multi-city schema & currency) */}
              <LivingCostCalculator cityConfig={cityConfig} />
            </section>

            {/* 2. Activities & Flea Markets Section */}
            <section id="activities" className="scroll-mt-36 space-y-6 pt-6 border-t border-white/10">
              {/* Activities Component */}
              <Activities />
            </section>
          </div>
        )}

        {/* TAB 2: APPS & LIFE HACKS */}
        {activeTab === 'apps' && (
          <section className="space-y-4">
            <UsefulApps />
          </section>
        )}

        {/* TAB 3: MAP & PRICE ANALYTICS */}
        {activeTab === 'map' && (
          <section className="space-y-8">
            <Suspense fallback={<TabFallbackLoader message="Rendering interactive Berlin district map & metrics..." />}>
              {/* Interactive Leaflet Map Component with real PostgreSQL metric layers */}
              <BerlinDistrictMap />

              {/* Embedded Interactive 4-Page Power BI Dashboard Hub */}
              <PowerBIDashboard />
            </Suspense>
          </section>
        )}

        {/* TAB 4: PLAN YOUR TRAVEL (Direct Itinerary Planner Page) */}
        {activeTab === 'planner' && (
          <section className="space-y-6">
            <Suspense fallback={<TabFallbackLoader message="Loading Berlin Travel Itinerary Planner..." />}>
              <ItineraryPlannerModal isOpen={true} embedded={true} />
            </Suspense>
          </section>
        )}
      </main>

      {/* Mobile App Bottom Navigation Bar (Option 1-A) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0E0F17]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 flex items-center justify-around shadow-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 min-w-[64px] min-h-[48px] ${
                isActive
                  ? 'text-bvg-yellow font-bold bg-white/5'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 transition-transform ${isActive ? 'scale-110 text-bvg-yellow' : ''}`} />
              <span className="text-[10px] tracking-tight">{tab.id === 'explore' ? 'Explore' : tab.id === 'apps' ? 'Apps' : tab.id === 'map' ? 'Map' : 'Plan Trip'}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0E0F17] py-6 pb-20 md:pb-6 text-center text-xs text-gray-500">
        <p>© 2026 BerlinBase. Non-commercial, data-driven Berlin relocation & discovery guide. Follows zero-PII GDPR standards.</p>
      </footer>

      {/* Floating Center Feedback Modal */}
      <FeedbackModal />

    </div>
  );
}
