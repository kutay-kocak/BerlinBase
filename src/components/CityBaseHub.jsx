import React, { useState, useEffect, useMemo } from 'react';
import {
  Globe,
  ArrowRight,
  ThumbsUp,
  Check,
  Sparkles,
  MapPin,
  Compass,
  Clock
} from 'lucide-react';
import { ACTIVE_CITIES, UPCOMING_CITIES } from '../data/citiesRegistry';
import { BBLogo } from './BBLogo';

const VOTES_STORAGE_KEY = 'citybase_user_city_votes_v1';

export default function CityBaseHub({ onSelectCity }) {
  const [userVotes, setUserVotes] = useState(() => {
    try {
      const saved = localStorage.getItem(VOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(userVotes));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [userVotes]);

  const toggleVote = (cityId) => {
    setUserVotes((prev) =>
      prev.includes(cityId) ? prev.filter((id) => id !== cityId) : [...prev, cityId]
    );
  };

  // Sort upcoming cities by total votes descending so users see live demand ranking
  const rankedUpcoming = useMemo(() => {
    const withTotals = UPCOMING_CITIES.map((city) => ({
      ...city,
      hasVoted: userVotes.includes(city.id),
      totalVotes: city.baseVotes + (userVotes.includes(city.id) ? 1 : 0)
    }));
    return withTotals.sort((a, b) => b.totalVotes - a.totalVotes);
  }, [userVotes]);

  const maxVotes = rankedUpcoming[0]?.totalVotes || 1;
  const berlin = ACTIVE_CITIES[0];

  return (
    <div className="min-h-screen bg-[#0B0C12] text-[#F8F9FA] flex flex-col font-sans">
      {/* Top CityBase Hub Header */}
      <header className="border-b border-white/10 bg-[#0E0F17]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[76px] py-3 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-bvg-yellow text-bvg-dark flex items-center justify-center font-black shadow-lg shadow-bvg-yellow/20">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  City<span className="text-bvg-yellow">Base</span>
                </span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-bvg-yellow/15 text-bvg-yellow border border-bvg-yellow/35">
                  Europe Hub
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block">
                Data-Driven City Guides, Living Costs &amp; Smart Travel Planners
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectCity('berlin')}
            className="inline-flex items-center space-x-2 px-4 sm:px-5 py-2.5 rounded-xl bg-bvg-yellow hover:bg-yellow-300 text-bvg-dark text-sm font-black shadow-lg shadow-bvg-yellow/25 transition-metro cursor-pointer min-h-[44px]"
          >
            <span>Open BerlinBase</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12">
        {/* Hero Intro */}
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-bvg-yellow/10 text-bvg-yellow border border-bvg-yellow/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>One Platform • Europe&apos;s Best Cities</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Choose Your <span className="text-bvg-yellow">CityBase</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300">
            Launch a live city guide below or vote for which European capital we should build next.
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
            onClick={() => onSelectCity('berlin')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCity('berlin');
              }
            }}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1B28] via-[#151622] to-[#1D1A12] border-2 border-bvg-yellow/55 hover:border-bvg-yellow p-6 sm:p-8 shadow-2xl shadow-bvg-yellow/10 hover:-translate-y-1 transition-metro cursor-pointer"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-4 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 p-2 flex items-center justify-center shadow-lg">
                    <BBLogo className="w-full h-full" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        Berlin<span className="text-bvg-yellow">Base</span>
                      </h3>
                      <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                        ● Live Full Guide
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1 font-medium">
                      {berlin.flag} {berlin.cityName}, {berlin.country} — {berlin.tagline}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {berlin.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-bold text-gray-200"
                    >
                      <Compass className="w-3.5 h-3.5 text-bvg-yellow flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-shrink-0">
                <span className="w-full lg:w-auto inline-flex items-center justify-center space-x-2.5 px-7 py-4 rounded-xl bg-bvg-yellow group-hover:bg-yellow-300 text-bvg-dark text-base sm:text-lg font-black shadow-xl shadow-bvg-yellow/25 transition-metro min-h-[56px]">
                  <span>Enter BerlinBase</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Coming Soon + Vote for the Next City */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-bvg-yellow" />
                <span>Vote for the Next City</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                Tap any upcoming European city below to cast your vote — highest demand launches next.
              </p>
            </div>
            <span className="text-xs font-mono text-bvg-yellow font-bold">
              {userVotes.length > 0 ? `You voted for ${userVotes.length} ${userVotes.length === 1 ? 'city' : 'cities'}` : '1-click anonymous voting'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rankedUpcoming.map((city, idx) => {
              const pct = Math.round((city.totalVotes / maxVotes) * 100);
              return (
                <div
                  key={city.id}
                  className="bg-[#15151D] border border-white/10 hover:border-white/25 rounded-2xl p-5 flex flex-col justify-between space-y-4 transition-metro hover:-translate-y-0.5 shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border inline-flex items-center space-x-1 ${city.accentClass}`}>
                        <Clock className="w-3 h-3" />
                        <span>Coming Soon</span>
                      </span>
                      {idx === 0 ? (
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-bvg-yellow/15 text-bvg-yellow border border-bvg-yellow/35">
                          #1 Most Requested
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-gray-400">#{idx + 1}</span>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl" aria-hidden="true">{city.flag}</span>
                        <h3 className="text-xl font-black text-white tracking-tight">
                          {city.brandName}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{city.cityName}, {city.country}</p>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed">
                      {city.preview}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/10">
                    {/* Live Demand Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-400 font-semibold">Community Demand</span>
                        <span className="font-mono font-black text-white">
                          {city.totalVotes.toLocaleString()} votes
                        </span>
                      </div>
                      <div className="h-2 w-full bg-bvg-dark rounded-full overflow-hidden border border-white/5">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${city.barClass}`}
                          style={{ width: `${Math.max(12, pct)}%` }}
                        />
                      </div>
                    </div>

                    {/* One-Click Vote Button */}
                    <button
                      type="button"
                      onClick={() => toggleVote(city.id)}
                      className={`w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-metro cursor-pointer min-h-[44px] border ${
                        city.hasVoted
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 hover:bg-emerald-500/30'
                          : 'bg-white/10 hover:bg-bvg-yellow hover:text-bvg-dark text-white border-white/15 hover:border-bvg-yellow'
                      }`}
                    >
                      {city.hasVoted ? (
                        <>
                          <Check className="w-4 h-4 stroke-[3]" />
                          <span>Voted! (Click to undo)</span>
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
        <p>© 2026 CityBase. Modular European relocation &amp; city travel platform. Zero-PII GDPR compliant.</p>
      </footer>
    </div>
  );
}
