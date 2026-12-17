import React, { useState } from 'react';
import {
  Calculator,
  PiggyBank,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import analyticsData from '../data/berlinbase_master_analytics.json';
import { getActiveCityConfig } from '../data/citiesRegistry';
import { CURRENCIES, convertCurrency, formatCurrency } from '../utils/cityConfig';

const DISPLAY_CURRENCY_OPTIONS = ['EUR', 'USD', 'GBP', 'CZK'];

export default function LivingCostCalculator({ cityConfig: propCityConfig }) {
  const cityConfig = propCityConfig || getActiveCityConfig('berlin');
  const nativeCurrencyCode = cityConfig.currency?.code || 'EUR';
  const defaults = cityConfig.livingCostDefaults;

  const [displayCurrency, setDisplayCurrency] = useState(nativeCurrencyCode);
  const [netSalary, setNetSalary] = useState(defaults.defaultNetIncome);
  const [housingType, setHousingType] = useState(cityConfig.roomCategories[0]);
  const [diningStyle, setDiningStyle] = useState('balanced'); // 'budget', 'balanced', 'foodie'
  const [transitPass, setTransitPass] = useState('d_ticket'); // 'd_ticket', 'bike'
  const [expandedDistricts, setExpandedDistricts] = useState({});

  const currentYear = new Date().getFullYear();
  const transitTicketPrice = cityConfig.transitPass.getMonthlyPrice(currentYear);

  const { districts_lifestyle, rentals_by_room } = analyticsData;

  const diningCosts = defaults.diningCosts;
  const transitCosts = {
    d_ticket: transitTicketPrice,
    bike: 0,
  };
  const fixedUtilitiesCost = defaults.fixedUtilitiesCost;

  const currentLifestyleCost = diningCosts[diningStyle] + transitCosts[transitPass] + fixedUtilitiesCost;

  // Format any native-currency value in the selected display currency
  const fmt = (nativeAmount, options = {}) => {
    const converted = convertCurrency(nativeAmount, nativeCurrencyCode, displayCurrency);
    return formatCurrency(converted, displayCurrency, options);
  };

  const toggleDistrictMore = (districtName) => {
    setExpandedDistricts((prev) => ({
      ...prev,
      [districtName]: !prev[districtName],
    }));
  };

  // Calculate net savings for each of the 22 districts
  const districtCalculations = districts_lifestyle.map((d) => {
    const rental = rentals_by_room.find(
      (r) => r.district_name === d.district_name && r.room_category === housingType
    );
    const rent = rental ? rental.average_monthly_rent_eur : 750;

    // Coffee index factor (Specialty coffee drinkers spend ~22 cups/mo vs ~8 cups/mo)
    const coffeeSpend = diningStyle === 'foodie'
      ? Math.round(d.flat_white_price_eur * 22)
      : Math.round(d.flat_white_price_eur * 8);

    const totalMonthlyExpense = rent + currentLifestyleCost + coffeeSpend;
    const remainingSavings = netSalary - totalMonthlyExpense;
    const savingsRatio = Math.round((remainingSavings / netSalary) * 100);

    return {
      district_name: d.district_name,
      borough: d.borough,
      inside_ringbahn: d.inside_ringbahn,
      rent,
      coffeeSpend,
      totalExpense: totalMonthlyExpense,
      savings: remainingSavings,
      savingsRatio,
    };
  }).sort((a, b) => b.savings - a.savings); // Sorted by most savings left

  const sliderPct = ((netSalary - defaults.minIncome) / (defaults.maxIncome - defaults.minIncome)) * 100;

  return (
    <div className="bg-[#15151D] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-bvg-yellow flex items-center justify-center text-bvg-dark font-black shadow-lg shadow-bvg-yellow/10">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Personalized {cityConfig.cityName} Living Cost &amp; Savings Calculator
              </h2>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-bvg-yellow/10 text-bvg-yellow border border-bvg-yellow/20">
                Pre-Relocation Tool
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Configurable Currency Switcher (Multi-City Ready) */}
          <div
            className="inline-flex items-center bg-bvg-dark/80 border border-white/10 rounded-xl p-1 gap-1"
            role="group"
            aria-label="Display currency selector"
          >
            {DISPLAY_CURRENCY_OPTIONS.map((code) => {
              const cur = CURRENCIES[code];
              const isSelected = displayCurrency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setDisplayCurrency(code)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-metro cursor-pointer min-h-[32px] ${
                    isSelected
                      ? 'bg-bvg-yellow text-bvg-dark shadow-sm'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  title={`Display amounts in ${code} (${cur.symbol})`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <div className="bg-bvg-gray/60 px-4 py-2 rounded-xl border border-white/10 text-right">
            <span className="text-[10px] text-gray-400 uppercase font-bold block">German 30% Rent Rule</span>
            <span className="text-xs font-bold text-white">
              Max Rent Advice:{' '}
              <span className="text-bvg-yellow font-mono">{fmt(Math.round(netSalary * 0.35))}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-bvg-gray/30 p-4 rounded-xl border border-white/5">
        {/* 1. Net Salary Slider */}
        <div className="space-y-3 md:col-span-1 bg-bvg-dark/60 border border-bvg-yellow/25 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-gray-200">Net Monthly Income</span>
            <span className="font-mono text-bvg-yellow text-base font-black px-2.5 py-0.5 rounded-lg bg-bvg-yellow/15 border border-bvg-yellow/40">
              {fmt(netSalary)}
            </span>
          </div>

          <div className="space-y-2 py-1">
            <input
              type="range"
              min={defaults.minIncome}
              max={defaults.maxIncome}
              step={defaults.step}
              value={netSalary}
              onChange={(e) => setNetSalary(Number(e.target.value))}
              aria-label="Set your net monthly income"
              className="w-full income-range-slider cursor-pointer"
              style={{
                background: `linear-gradient(to right, #F0D722 0%, #F59E0B ${sliderPct}%, #2C2D35 ${sliderPct}%, #2C2D35 100%)`,
              }}
            />
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-gray-400">{fmt(defaults.minIncome, { compact: true })}</span>
              <span className="text-bvg-yellow/90 font-sans font-bold uppercase tracking-wider text-[10px]">
                ↔ Set Your Budget
              </span>
              <span className="text-gray-400">{fmt(defaults.maxIncome, { compact: true })}+</span>
            </div>
          </div>

          {/* Quick Budget Presets */}
          <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-white/5">
            {defaults.presets.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setNetSalary(val)}
                className={`text-[11px] font-mono font-bold py-1 rounded-md transition-metro cursor-pointer ${
                  netSalary === val
                    ? 'bg-bvg-yellow text-bvg-dark shadow-sm'
                    : 'bg-white/5 text-gray-300 hover:bg-white/15 hover:text-white border border-white/10'
                }`}
              >
                {fmt(val, { compact: true })}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Housing Category */}
        <div className="space-y-1.5 md:col-span-1">
          <span className="text-xs font-bold text-gray-300 block">Housing Type:</span>
          <div className="flex flex-col space-y-1">
            {[
              { id: 'WG Room', label: 'WG Shared Room' },
              { id: '1-Room Studio (1+0)', label: 'Studio (1+0)' },
              { id: '1-Bedroom Flat (1+1 / 1+2)', label: '1-Bed Flat (1+1)' },
            ].map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setHousingType(h.id)}
                className={`text-xs py-1.5 px-2.5 rounded-lg font-bold text-left transition-metro cursor-pointer ${
                  housingType === h.id
                    ? 'bg-bvg-yellow text-bvg-dark shadow-sm'
                    : 'bg-bvg-dark/70 text-gray-300 hover:text-white'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Dining & Lifestyle */}
        <div className="space-y-1.5 md:col-span-1">
          <span className="text-xs font-bold text-gray-300 block">Dining Habit:</span>
          <div className="flex flex-col space-y-1">
            {[
              { id: 'budget', label: `Cook at Home (${fmt(diningCosts.budget)})` },
              { id: 'balanced', label: `Balanced Expat (${fmt(diningCosts.balanced)})` },
              { id: 'foodie', label: `Foodie & Cafés (${fmt(diningCosts.foodie)})` },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDiningStyle(d.id)}
                className={`text-xs py-1.5 px-2.5 rounded-lg font-bold text-left transition-metro cursor-pointer ${
                  diningStyle === d.id
                    ? 'bg-bvg-yellow text-bvg-dark shadow-sm'
                    : 'bg-bvg-dark/70 text-gray-300 hover:text-white'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Transit Ticket */}
        <div className="space-y-1.5 md:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-300">Transit Pass:</span>
            <span className="text-[10px] text-emerald-400 font-mono">{cityConfig.transitPass.provider}</span>
          </div>
          <div className="flex flex-col space-y-1.5">
            <button
              type="button"
              onClick={() => setTransitPass('d_ticket')}
              className={`text-xs py-2 px-2.5 rounded-lg font-bold text-left transition-metro flex items-center justify-between cursor-pointer ${
                transitPass === 'd_ticket'
                  ? 'bg-bvg-yellow text-bvg-dark shadow-sm'
                  : 'bg-bvg-dark/70 text-gray-300 hover:text-white'
              }`}
            >
              <span>{cityConfig.transitPass.name}</span>
              <span className="font-mono">{fmt(transitTicketPrice)} / mo</span>
            </button>
            <button
              type="button"
              onClick={() => setTransitPass('bike')}
              className={`text-xs py-2 px-2.5 rounded-lg font-bold text-left transition-metro flex items-center justify-between cursor-pointer ${
                transitPass === 'bike'
                  ? 'bg-bvg-yellow text-bvg-dark shadow-sm'
                  : 'bg-bvg-dark/70 text-gray-300 hover:text-white'
              }`}
            >
              <span>Bicycle / Walk</span>
              <span className="font-mono">{fmt(0)}</span>
            </button>
          </div>
          <div className="text-[9px] text-gray-400 pt-0.5">
            *{cityConfig.transitPass.notePrefix} ({currentYear} tariff)
          </div>
        </div>
      </div>

      {/* Results Ranking Grid — Compact by default, expandable via "More" button */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <PiggyBank className="w-4 h-4 text-emerald-400" />
            <span>Estimated Monthly Net Savings by District (Ranked Highest to Lowest)</span>
          </h3>
          <span className="text-xs text-gray-400 font-mono">
            {housingType} Standard
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 items-start">
          {districtCalculations.map((d, idx) => {
            const isTopSaver = idx < 3;
            const isNegative = d.savings < 0;
            const isExpanded = Boolean(expandedDistricts[d.district_name]);

            return (
              <div
                key={d.district_name}
                className={`bg-bvg-gray/40 border rounded-xl p-3.5 transition-metro ${
                  isTopSaver
                    ? 'border-emerald-500/40 bg-emerald-950/10'
                    : isNegative
                    ? 'border-red-500/30'
                    : 'border-white/10'
                }`}
              >
                {/* Compact Default View: Rank + District Name + Monthly Leftover + More button */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 min-w-0">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-white/10 text-gray-200 flex-shrink-0">
                      #{idx + 1}
                    </span>
                    <h4 className="font-bold text-white text-sm truncate">{d.district_name}</h4>
                  </div>

                  <div className="flex items-center space-x-2.5 flex-shrink-0">
                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 uppercase block leading-tight">
                        Monthly Leftover
                      </span>
                      <span
                        className={`text-base font-black font-mono leading-tight ${
                          isNegative ? 'text-red-400' : isTopSaver ? 'text-emerald-400' : 'text-bvg-yellow'
                        }`}
                      >
                        {fmt(d.savings, { signed: true })}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleDistrictMore(d.district_name)}
                      aria-expanded={isExpanded}
                      className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-metro cursor-pointer min-h-[34px] ${
                        isExpanded
                          ? 'bg-bvg-yellow text-bvg-dark border-bvg-yellow'
                          : 'bg-white/5 hover:bg-white/15 text-gray-200 border-white/15'
                      }`}
                    >
                      <span>{isExpanded ? 'Less' : 'More'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expandable Budget Breakdown Details */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-white/10 space-y-2.5">
                    <div className="bg-bvg-dark/70 rounded-lg p-2.5 border border-white/5 space-y-1 text-xs">
                      <div className="flex justify-between text-gray-400 text-[11px]">
                        <span>Zone:</span>
                        <span className="text-gray-200 font-semibold">
                          {d.inside_ringbahn ? 'Ringbahn (Zone A)' : 'Outer Ring (Zone B)'}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-400 text-[11px]">
                        <span>Average Rent ({housingType}):</span>
                        <span className="font-mono text-white font-bold">{fmt(d.rent)}</span>
                      </div>
                      <div className="flex justify-between text-gray-400 text-[11px]">
                        <span>Living, Utilities &amp; Transit:</span>
                        <span className="font-mono text-gray-300">{fmt(currentLifestyleCost)}</span>
                      </div>
                      <div className="flex justify-between text-gray-400 text-[11px]">
                        <span>Coffee &amp; Cafés Index:</span>
                        <span className="font-mono text-gray-300">{fmt(d.coffeeSpend)}</span>
                      </div>
                      <div className="border-t border-white/10 pt-1 flex justify-between font-bold text-[11px]">
                        <span className="text-gray-300">Total Monthly Cost:</span>
                        <span className="font-mono text-white">{fmt(d.totalExpense)}</span>
                      </div>
                    </div>

                    {/* Savings progress bar */}
                    <div>
                      <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                        <span>Savings Rate:</span>
                        <span
                          className={`font-bold font-mono ${
                            d.savingsRatio > 30 ? 'text-emerald-400' : 'text-gray-300'
                          }`}
                        >
                          {d.savingsRatio}% of salary
                        </span>
                      </div>
                      <div className="h-1.5 bg-bvg-dark rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isNegative ? 'bg-red-500' : isTopSaver ? 'bg-emerald-400' : 'bg-bvg-yellow'
                          }`}
                          style={{ width: `${Math.max(5, Math.min(100, d.savingsRatio))}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
