import React, { useState, useEffect } from 'react';
import {
  Globe,
  ArrowRight,
  ThumbsUp,
  Check,
  Sparkles,
  MapPin,
  Compass,
  Smartphone,
  Calendar,
  Clock,
  Loader2,
} from 'lucide-react';
import { ACTIVE_CITIES, UPCOMING_CITIES } from '../data/citiesRegistry';
import { submitCityVote } from '../utils/cityVotesApi';
import { BBLogo } from './BBLogo';

const VOTES_STORAGE_KEY = 'citybase_user_city_votes_v1';

const TAB_ICON_MAP = {
  Compass,
  Smartphone,
  MapPin,
  Calendar,
};

const TAB_STYLE_MAP = {
  yellow: 'bg-bvg-yellow/15 text-[#FDE047] border-bvg-yellow/40 hover:bg-bvg-yellow hover:text-bvg-dark',
  cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40 hover:bg-cyan-400 hover:text-[#0B0C12]',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40 hover:bg-emerald-400 hover:text-[#0B0C12]',
  orange: 'bg-orange-500/15 text-orange-300 border-orange-400/40 hover:bg-orange-400 hover:text-[#0B0C12]',
};

export default function CityBaseHub({ onSelectCity }) {
  const [userVotes, setUserVotes] = useState(() => {
    try {
      const saved = localStorage.getItem(VOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [submittingCityId, setSubmittingCityId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(userVotes));
    } catch {
      // Ignore storage quota errors in restricted WebViews
    }
  }, [userVotes]);

  const handleVote = async (city) => {
    const alreadyVoted = userVotes.includes(city.id);
    if (alreadyVoted) {
      setUserVotes((prev) => prev.filter((id) => id !== city.id));
      return;
    }

    setUserVotes((prev) => [...prev, city.id]);
    setSubmittingCityId(city.id);
    await submitCityVote(city);
    setSubmittingCityId(null);
  };

  const berlin = ACTIVE_CITIES[0];

  return (
    <div className="min-h-screen bg-[#0B0C12] text-[#F8F9FA] flex flex-col font-sans">
      {/* Top CityBase Hub Header */}
      <header className="border-b border-white/10 bg-[#0E0F17]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 min-h-[60px] sm:min-h-[76px] py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-bvg-yellow text-bvg-dark flex items-center justify-center font-black shadow-lg shadow-bvg-yellow/20 flex-shrink-0">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white">
                  City<span className="text-bvg-yellow">Base</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-extrabold uppercase px-1.5 sm:px-2 py-0.5 rounded-full bg-bvg-yellow/15 text-bvg-yellow border border-bvg-yellow/35">
                  City Hub
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block">
                Travel &amp; City Guides — Pick Your City in 1 Tap
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectCity('berlin', 'explore')}
            className="inline-flex items-center space-x-1 sm:space-x-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-bvg-yellow hover:bg-yellow-300 text-bvg-dark text-xs sm:text-sm font-black shadow-lg shadow-bvg-yellow/25 transition-metro cursor-pointer min-h-[38px] sm:min-h-[44px] flex-shrink-0"
          >
            <span className="sm:hidden">BerlinBase</span>
            <span className="hidden sm:inline">Open BerlinBase</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 space-y-8 sm:space-y-12">
        {/* Hero Intro */}
        <section className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3">
          <div className="inline-flex items-center space-x-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full bg-bvg-yellow/10 text-bvg-yellow border border-bvg-yellow/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>One Platform • Smart City Guides</span>
          </div>
          <h1 className="text-2xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Choose Your <span className="text-bvg-yellow">CityBase</span>
          </h1>
          <p className="text-xs sm:text-base text-gray-300">
            Jump straight into an active city guide with 1 tap, or vote for the next city you want us to launch.
          </p>
        </section>

        {/* Active Live City Spotlight: BerlinBase */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-black text-white flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available Now</span>
            </h2>
          </div>

          <div
            onClick={() => onSelectCity('berlin', 'explore')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCity('berlin', 'explore');
              }
            }}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1B28] via-[#151622] to-[#1D1A12] border-2 border-bvg-yellow/55 hover:border-bvg-yellow p-4 sm:p-8 shadow-2xl shadow-bvg-yellow/10 hover:-translate-y-1 transition-metro cursor-pointer"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
              <div className="space-y-3 sm:space-y-4 flex-1">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-white/10 border border-white/20 p-1.5 sm:p-2 flex items-center justify-center shadow-lg">
                    <BBLogo className="w-full h-full" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                        Berlin<span className="text-bvg-yellow">Base</span>
                      </h3>
                      <span className="text-[10px] sm:text-[11px] font-black uppercase px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                        ● Live Full Guide
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-white/10 text-gray-300 border border-white/15">
                        {berlin.currency.code} ({berlin.currency.symbol})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1 font-medium">
                      {berlin.flag} {berlin.cityName}, {berlin.country} — {berlin.tagline}
                    </p>
                  </div>
                </div>

                {/* Exact 4 BerlinBase Main Tabs — 1-click direct entry into any module */}
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-1.5 sm:gap-2.5">
                  {berlin.tabs.map((tab) => {
                    const TabIcon = TAB_ICON_MAP[tab.iconName] || Compass;
                    const colorClasses = TAB_STYLE_MAP[tab.lineColor] || TAB_STYLE_MAP.yellow;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCity('berlin', tab.id);
                        }}
                        className={`flex items-center justify-center sm:justify-start space-x-1.5 sm:space-x-2 px-2 sm:px-3.5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border text-[11px] sm:text-sm font-extrabold transition-metro cursor-pointer min-h-[38px] sm:min-h-[46px] ${colorClasses}`}
                        title={`Open BerlinBase directly on ${tab.label}`}
                      >
                        <TabIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex-shrink-0">
                <span className="w-full lg:w-auto inline-flex items-center justify-center space-x-2 px-5 sm:px-7 py-2.5 sm:py-4 rounded-xl bg-bvg-yellow group-hover:bg-yellow-300 text-bvg-dark text-sm sm:text-lg font-black shadow-xl shadow-bvg-yellow/25 transition-metro min-h-[44px] sm:min-h-[56px]">
                  <span>Enter BerlinBase</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Coming Soon + Clean Real-Only Voting (No Fake Counts / No Bottom Bar) */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-bvg-yellow" />
                <span>Vote for the Next City</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                Tap any upcoming city below to send your real vote — your choices decide which guide we build next.
              </p>
            </div>
            <span className="text-xs font-mono text-bvg-yellow font-bold">
              {userVotes.length > 0
                ? `Voted: ${userVotes.length} ${userVotes.length === 1 ? 'city' : 'cities'}`
                : '1-click anonymous voting'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {UPCOMING_CITIES.map((city) => {
              const hasVoted = userVotes.includes(city.id);
              const isSubmitting = submittingCityId === city.id;
              return (
                <div
                  key={city.id}
                  className="bg-[#15151D] border border-white/10 hover:border-white/25 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3 sm:space-y-4 transition-metro hover:-translate-y-0.5 shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border inline-flex items-center space-x-1 ${city.accentClass}`}
                      >
                        <Clock className="w-3 h-3" />
                        <span>Coming Soon</span>
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/10">
                        {city.currency.code}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl" aria-hidden="true">
                          {city.flag}
                        </span>
                        <h3 className="text-xl font-black text-white tracking-tight">
                          {city.brandName}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {city.cityName}, {city.country}
                      </p>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed">{city.preview}</p>
                  </div>

                  {/* Clean Vote Action Only — No fake numbers or progress bars */}
                  <div className="pt-2">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleVote(city)}
                      className={`w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-metro cursor-pointer min-h-[44px] border disabled:opacity-70 ${
                        hasVoted
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 hover:bg-emerald-500/30'
                          : 'bg-white/10 hover:bg-bvg-yellow hover:text-bvg-dark text-white border-white/15 hover:border-bvg-yellow'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Recording vote...</span>
                        </>
                      ) : hasVoted ? (
                        <>
                          <Check className="w-4 h-4 stroke-[3]" />
                          <span>Voted!</span>
                        </>
                      ) : (
                        <>
                          <ThumbsUp className="w-4 h-4" />
                          <span>Vote for {city.cityName}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0E0F17] py-6 text-center text-xs text-gray-500">
        <p>© 2026 CityBase — Travel &amp; City Guide. Zero-PII GDPR compliant.</p>
      </footer>
    </div>
  );
}
