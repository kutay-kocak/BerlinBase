import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Clock, 
  Compass, 
  Sparkles, 
  Check, 
  ExternalLink, 
  ArrowUp, 
  ArrowDown, 
  AlertTriangle, 
  X, 
  ShieldCheck, 
  Coffee, 
  Utensils, 
  Music, 
  Beer, 
  Ship, 
  Landmark, 
  Layers,
  RefreshCw,
  List,
  Navigation,
  CloudRain,
  Sun,
  Coins,
  Gem,
  Download,
  CalendarPlus,
  FileText,
  Share2,
  GripVertical,
  ChevronDown
} from 'lucide-react';

import { BERLIN_EVENTS, DISTRICT_CLUSTERS } from '../data/itinerary/itineraryCatalog';
import { 
  DAY_START_PRESETS,
  generateItineraryPlan, 
  substituteItineraryStop, 
  reorderDayStops,
  updateDayStartTime,
  swapItineraryDays,
  exportItineraryToICS, 
  exportItineraryToPDF 
} from '../utils/itineraryEngine';
import { SMART_PREFERENCE_CHIPS, parseTravelPreferences, getKeywordSuggestions } from '../utils/preferenceMatcher';

export default function ItineraryPlannerModal({ isOpen = true, onClose, onApplyToChat, embedded = false }) {
  const today = new Date();
  const [currentViewDate, setCurrentViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [startDate, setStartDate] = useState(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1));
  const [endDate, setEndDate] = useState(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4));
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // New Modes: Rain Contingency & Budget vs Splurge
  const [isRainMode, setIsRainMode] = useState(false);
  const [budgetTier, setBudgetTier] = useState('budget'); // 'budget' | 'splurge'

  // Priority order for the 7 selected activities
  const [priorityOrder, setPriorityOrder] = useState([
    'museums',
    'cold_war',
    'cafes',
    'doner',
    'beer_gardens',
    'clubs',
    'boat_tours'
  ]);

  const [selectedActivities, setSelectedActivities] = useState({
    museums: true,
    cold_war: true,
    cafes: true,
    doner: true,
    beer_gardens: true,
    clubs: false,
    boat_tours: false
  });

  // 3 Museum types: 'all', 'art', 'history'
  const [museumType, setMuseumType] = useState('all');
  const [museumsPerDay, setMuseumsPerDay] = useState(1);
  const [clubGenre, setClubGenre] = useState('house');
  const [tempo, setTempo] = useState('balanced');
  const [selectedChips, setSelectedChips] = useState([]);
  const [selectedLabels, setSelectedLabels] = useState({});
  const [customDetails, setCustomDetails] = useState('');
  const [highlightedSugIdx, setHighlightedSugIdx] = useState(0);
  const [isSugDismissed, setIsSugDismissed] = useState(false);
  const [openStartMenuDayIdx, setOpenStartMenuDayIdx] = useState(null);
  const [generatedPlan, setGeneratedPlan] = useState(null);

  // Close Start Time dropdown cleanly on outside click or Escape key
  useEffect(() => {
    if (openStartMenuDayIdx === null) return;

    const handleOutsideClick = (event) => {
      if (!event.target.closest('[data-start-time-menu="true"]')) {
        setOpenStartMenuDayIdx(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenStartMenuDayIdx(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openStartMenuDayIdx]);

  // Close Calendar Picker cleanly on outside click or Escape key (preserving 1-day selection)
  useEffect(() => {
    if (!isCalendarOpen) return;

    const handleCalendarOutside = (event) => {
      if (!event.target.closest('[data-calendar-picker="true"]')) {
        if (startDate && !endDate) setEndDate(startDate);
        setIsCalendarOpen(false);
      }
    };
    const handleCalendarEsc = (event) => {
      if (event.key === 'Escape') {
        if (startDate && !endDate) setEndDate(startDate);
        setIsCalendarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleCalendarOutside);
    document.addEventListener('keydown', handleCalendarEsc);
    return () => {
      document.removeEventListener('mousedown', handleCalendarOutside);
      document.removeEventListener('keydown', handleCalendarEsc);
    };
  }, [isCalendarOpen, startDate, endDate]);

  const liveDetectedPrefs = useMemo(
    () => parseTravelPreferences(selectedChips, customDetails).appliedBadges,
    [selectedChips, customDetails]
  );

  const keywordSuggestions = useMemo(() => {
    if (isSugDismissed) return [];
    return getKeywordSuggestions(customDetails, 10)
      .filter((sug) => !selectedChips.includes(sug.ruleId))
      .slice(0, 6);
  }, [customDetails, isSugDismissed, selectedChips]);

  const handleSelectSuggestion = (suggestion) => {
    if (!suggestion) return;
    // Immediately clear the search bar so the user can type another keyword cleanly
    setCustomDetails('');
    setHighlightedSugIdx(0);
    setIsSugDismissed(false);

    // Add selected rule to active filters & remember chosen phrase label
    setSelectedChips((prev) =>
      prev.includes(suggestion.ruleId) ? prev : [...prev, suggestion.ruleId]
    );
    setSelectedLabels((prev) => ({
      ...prev,
      [suggestion.ruleId]: suggestion.text
    }));
  };

  const handleRemoveFilter = (pref) => {
    setSelectedChips((prev) => prev.filter((id) => id !== pref.id));
    setSelectedLabels((prev) => {
      const next = { ...prev };
      delete next[pref.id];
      return next;
    });

    // Also strip any matching free-text keyword still sitting in the search input
    if (customDetails.trim() && pref.matchedKeywords?.length > 0) {
      let cleaned = customDetails;
      pref.matchedKeywords.forEach((kw) => {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        cleaned = cleaned.replace(new RegExp(`(^|[^a-zA-Z0-9])${escaped}(?=[^a-zA-Z0-9]|$)`, 'gi'), '$1');
      });
      cleaned = cleaned.replace(/\s*,\s*,+/g, ',').replace(/^[\s,]+|[\s,]+$/g, '');
      setCustomDetails(cleaned);
    }
  };

  const handleClearAllFilters = () => {
    setSelectedChips([]);
    setSelectedLabels({});
    setCustomDetails('');
    setHighlightedSugIdx(0);
    setIsSugDismissed(false);
  };

  const handlePreferenceKeyDown = (e) => {
    if (keywordSuggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedSugIdx((prev) => (prev + 1) % keywordSuggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedSugIdx((prev) => (prev - 1 + keywordSuggestions.length) % keywordSuggestions.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = keywordSuggestions[highlightedSugIdx] || keywordSuggestions[0];
      handleSelectSuggestion(target);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsSugDismissed(true);
    }
  };

  const toggleChip = (chipId) => {
    setSelectedChips((prev) => {
      const exists = prev.includes(chipId);
      if (exists) {
        setSelectedLabels((labels) => {
          const next = { ...labels };
          delete next[chipId];
          return next;
        });
        return prev.filter((id) => id !== chipId);
      }
      return [...prev, chipId];
    });
  };

  const dayCount = useMemo(() => {
    if (!startDate) return 1;
    const targetEnd = endDate || startDate;
    const startMid = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    const endMid = new Date(targetEnd.getFullYear(), targetEnd.getMonth(), targetEnd.getDate());
    const diffTime = Math.abs(endMid.getTime() - startMid.getTime());
    const days = Math.round(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return Math.min(Math.max(days, 1), 10);
  }, [startDate, endDate]);

  const activeBerlinEvents = useMemo(() => {
    if (!startDate) return [];
    const targetEnd = endDate || startDate;
    const sMonth = startDate.getMonth();
    const eMonth = targetEnd.getMonth();
    const sDay = startDate.getDate();
    const eDay = targetEnd.getDate();

    return BERLIN_EVENTS.filter(evt => {
      if (evt.month >= sMonth && evt.month <= eMonth) {
        if (sMonth === eMonth) {
          return evt.startDay <= eDay && evt.endDay >= sDay;
        }
        return true;
      }
      return false;
    });
  }, [startDate, endDate]);

  if (!embedded && !isOpen) return null;

  // Calendar Day Selection (Does not close immediately; allows review + Apply button)
  const handleDayClick = (date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else {
      if (date < startDate) {
        setStartDate(date);
        setEndDate(startDate);
      } else {
        setEndDate(date);
      }
    }
  };

  const movePriority = (idx, direction) => {
    const newOrder = [...priorityOrder];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newOrder.length) return;
    const temp = newOrder[idx];
    newOrder[idx] = newOrder[targetIdx];
    newOrder[targetIdx] = temp;
    setPriorityOrder(newOrder);
  };

  const toggleActivity = (key) => {
    setSelectedActivities(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Generate Itinerary with strict SAME NEIGHBORHOOD clustering, Rain Mode & Budget/Splurge filters
  const handleGenerateItinerary = () => {
    const safeStart = startDate || new Date();
    const safeEnd = endDate || safeStart;
    if (!endDate && startDate) {
      setEndDate(startDate);
    }
    const plan = generateItineraryPlan({
      dayCount,
      startDate: safeStart,
      endDate: safeEnd,
      tempo,
      clubGenre,
      budgetTier,
      selectedActivities,
      priorityOrder,
      museumType,
      museumsPerDay,
      isRainMode,
      activeBerlinEvents,
      selectedChips,
      customDetails
    });
    setGeneratedPlan(plan);
  };

  // Substitute stop handler: supports 'same' concept or 'different' concept swap
  const handleSubstituteStop = (dayIdx, stopIdx, mode = 'same') => {
    setGeneratedPlan(prevPlan => substituteItineraryStop({
      prevPlan,
      dayIdx,
      stopIdx,
      museumType,
      clubGenre,
      mode
    }));
  };

  // Drag-and-drop stop reorder within a day (keeps original time slots fixed)
  const handleReorderDayStops = (dayIdx, reorderedStops) => {
    setGeneratedPlan(prevPlan => reorderDayStops({
      prevPlan,
      dayIdx,
      reorderedStops
    }));
  };

  // Change a day's start/end time window (Early / Normal 09:30-20:00 / Late)
  const handleSelectStartTime = (dayIdx, presetId) => {
    setGeneratedPlan(prevPlan => updateDayStartTime({
      prevPlan,
      dayIdx,
      presetId
    }));
    setOpenStartMenuDayIdx(null);
  };

  // Swap two days (Move day earlier/later)
  const handleSwapDay = (dayIdx, direction) => {
    setGeneratedPlan(prevPlan => swapItineraryDays({
      prevPlan,
      dayIdx,
      direction
    }));
    setOpenStartMenuDayIdx(null);
  };

  // 1. OFFLINE EXPORT: Download .ICS (Apple & Google Calendar Sync)
  const handleExportICS = () => {
    exportItineraryToICS({ generatedPlan, startDate });
  };

  // 2. OFFLINE EXPORT: Printable PDF Dossier (Styled Offline Document)
  const handleExportPDF = () => {
    exportItineraryToPDF({ generatedPlan });
  };

  const content = (
      <div className={
        embedded
          ? 'bg-[#12131C] border border-white/15 rounded-2xl w-full flex flex-col shadow-2xl overflow-hidden text-white'
          : 'bg-[#12131C] border border-white/15 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-white my-auto'
      }>
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10 bg-[#161724]">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-bvg-yellow flex items-center justify-center text-bvg-dark font-black shadow-md shadow-bvg-yellow/20 flex-shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Smart Berlin Itinerary Planner</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  1–10 Days Custom Route
                </span>
              </div>
            </div>
          </div>
          {!embedded && onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className={embedded ? 'p-5 sm:p-6 space-y-6' : 'flex-1 overflow-y-auto p-5 sm:p-6 space-y-6'}>

          {!generatedPlan ? (
            <>
              {/* 1. Date Range & Calendar Section (closes on outside click or Esc) */}
              <div
                data-calendar-picker="true"
                className="bg-bvg-gray/30 border border-white/10 rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <label className="text-xs font-bold uppercase text-gray-400 block mb-1 flex items-center space-x-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-bvg-yellow" />
                      <span>1. Trip Dates (Up to 2 Years Ahead)</span>
                    </label>
                    <div className="text-sm font-black text-white">
                      {startDate ? startDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Start'}
                      {endDate && startDate && endDate.toDateString() !== startDate.toDateString() ? (
                        <>
                          {'  ➔  '}
                          {endDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </>
                      ) : null}
                      <span className="ml-2 text-xs font-mono text-bvg-yellow bg-bvg-yellow/10 px-2 py-0.5 rounded-md">
                        {dayCount} {dayCount === 1 ? 'Day' : 'Days'} Trip
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                    className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-bvg-yellow text-bvg-dark font-extrabold text-xs transition-metro shadow-md cursor-pointer"
                  >
                    <CalendarIcon className="w-4 h-4" />
                    <span>{isCalendarOpen ? 'Hide Calendar' : 'Open Calendar Picker'}</span>
                  </button>
                </div>

                {/* Detected Events Banner */}
                {activeBerlinEvents.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                    <div className="font-bold text-amber-300 flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Berlin Special Event Detected in Your Dates:</span>
                    </div>
                    {activeBerlinEvents.map((evt, idx) => (
                      <div key={idx} className="text-gray-300 pl-5">
                        • <strong>{evt.name}</strong> ({evt.badge})
                      </div>
                    ))}
                  </div>
                )}

                {/* Calendar Dropdown UI with Apply & Close Button */}
                {isCalendarOpen && (
                  <div className="pt-3 border-t border-white/10 mt-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setCurrentViewDate(new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() - 1, 1))}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="text-sm font-bold text-white font-mono">
                        {currentViewDate.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
                      </span>
                      <button
                        onClick={() => setCurrentViewDate(new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() + 1, 1))}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Month Grid */}
                    <div className="grid grid-cols-7 gap-1 text-center text-xs">
                      {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => (
                        <span key={d} className="text-gray-500 font-bold py-1">{d}</span>
                      ))}
                      {Array.from({ length: (new Date(currentViewDate.getFullYear(), currentViewDate.getMonth(), 1).getDay() + 6) % 7 }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}
                      {Array.from({ length: new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() + 1, 0).getDate() }).map((_, i) => {
                        const dayNumber = i + 1;
                        const cellDate = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth(), dayNumber);
                        const isStart = startDate && cellDate.toDateString() === startDate.toDateString();
                        const isEnd = endDate && cellDate.toDateString() === endDate.toDateString();
                        const isInRange = startDate && endDate && cellDate > startDate && cellDate < endDate;

                        return (
                          <button
                            key={dayNumber}
                            onClick={() => handleDayClick(cellDate)}
                            className={`p-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                              isStart || isEnd
                                ? 'bg-bvg-yellow text-bvg-dark font-black shadow-md'
                                : isInRange
                                ? 'bg-bvg-yellow/20 text-yellow-200'
                                : 'text-gray-300 hover:bg-white/10'
                            }`}
                          >
                            {dayNumber}
                          </button>
                        );
                      })}
                    </div>

                    {/* Apply Dates & Close Panel Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/5">
                      <span className="text-[11px] text-gray-400">
                        {startDate && endDate && startDate.toDateString() !== endDate.toDateString()
                          ? `Selected: ${startDate.toLocaleDateString('en-GB')} – ${endDate.toLocaleDateString('en-GB')} (${dayCount} days)`
                          : startDate
                          ? `Single day selected: ${startDate.toLocaleDateString('en-GB')} (click another date for a range, or Apply for a 1-day trip)`
                          : 'Click one date for a 1-day trip, or Start & End dates for a range'}
                      </span>
                      <button
                        onClick={() => {
                          if (startDate && !endDate) {
                            setEndDate(startDate);
                          }
                          setIsCalendarOpen(false);
                        }}
                        className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs transition-colors shadow cursor-pointer self-end sm:self-auto"
                      >
                        Apply Dates &amp; Close
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. New Intelligent Toggles: Rain Contingency & Budget vs Splurge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Weather Adaptive Plan Toggle */}
                <div className="bg-bvg-gray/30 border border-white/10 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <CloudRain className="w-4 h-4 text-blue-400" />
                      <span>Weather Adaptive Plan</span>
                    </span>
                    <div className="flex bg-white/5 p-0.5 rounded-lg border border-white/10">
                      <button
                        onClick={() => setIsRainMode(false)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-all cursor-pointer flex items-center space-x-1 ${
                          !isRainMode ? 'bg-amber-400 text-black shadow' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        <Sun className="w-3 h-3" />
                        <span>Sunny Mode</span>
                      </button>
                      <button
                        onClick={() => setIsRainMode(true)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-all cursor-pointer flex items-center space-x-1 ${
                          isRainMode ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        <CloudRain className="w-3 h-3" />
                        <span>Rainy Mode</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-snug">
                    {isRainMode 
                      ? '☔ Automatically reroutes outdoor parks & open-air memorials to covered vaults, heated glass boats and indoor galleries.' 
                      : '☀️ Standard outdoor & open-air itinerary with riverside beer gardens.'}
                  </p>
                </div>

                {/* Budget vs Splurge Toggle */}
                <div className="bg-bvg-gray/30 border border-white/10 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <Coins className="w-4 h-4 text-emerald-400" />
                      <span>Budget vs. Luxury</span>
                    </span>
                    <div className="flex bg-white/5 p-0.5 rounded-lg border border-white/10">
                      <button
                        onClick={() => setBudgetTier('budget')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-all cursor-pointer ${
                          budgetTier === 'budget' ? 'bg-emerald-500 text-black shadow' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        € Local Value
                      </button>
                      <button
                        onClick={() => setBudgetTier('splurge')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold transition-all cursor-pointer flex items-center space-x-1 ${
                          budgetTier === 'splurge' ? 'bg-amber-400 text-black shadow' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        <Gem className="w-3 h-3" />
                        <span>✨ Luxury</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-snug">
                    {budgetTier === 'splurge' 
                      ? '✨ Upgrades to Michelin-starred dining (Cookies Cream, Nobelhart), speakeasies & botanical brunch.' 
                      : 'Authentic expat value: 4.5★ third-wave roasters, famous döner spots & craft taprooms.'}
                  </p>
                </div>
              </div>

              {/* 3. Tempo & Time Management */}
              <div className="bg-bvg-gray/30 border border-white/10 rounded-xl p-4 space-y-2.5">
                <label className="text-xs font-bold uppercase text-gray-400 block flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>3. Time Management & Trip Pace</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'chill', label: '🐢 Chill & Relaxed', desc: '1-2 key stops per day, plenty of café & park time' },
                    { id: 'balanced', label: '⚖️ Balanced (Recommended)', desc: '3-4 stops daily, efficient metro transit & great variety' },
                    { id: 'efficient', label: '⚡ Maximum Efficiency', desc: 'Full-power packed days, see as much as humanly possible' }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setTempo(t.id)}
                      className={`p-3 rounded-xl text-left border transition-metro flex flex-col justify-between cursor-pointer ${
                        tempo === t.id
                          ? 'bg-bvg-yellow text-bvg-dark border-bvg-yellow font-bold shadow-md'
                          : 'bg-bvg-dark/60 text-gray-300 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <span className="font-extrabold text-xs">{t.label}</span>
                      <span className={`text-[10px] mt-1 leading-snug ${tempo === t.id ? 'text-bvg-dark/90 font-medium' : 'text-gray-400'}`}>
                        {t.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Selected Activities & Priority Ranking with Drag-and-Drop + Arrows */}
              <div className="bg-bvg-gray/30 border border-white/10 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase text-gray-400 block flex items-center space-x-1.5">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    <span>4. Activities &amp; Smooth Priority Order</span>
                  </label>
                  <span className="text-[11px] text-bvg-yellow/90 font-medium">
                    Hold left-click to drag &amp; reorder, or use arrows
                  </span>
                </div>

                {/* Drag-and-drop Reorderable List via Framer Motion Reorder */}
                <Reorder.Group
                  axis="y"
                  values={priorityOrder}
                  onReorder={setPriorityOrder}
                  className="space-y-2 list-none p-0 m-0"
                >
                  {priorityOrder.map((key, idx) => {
                    const isSelected = selectedActivities[key];

                    const labels = {
                      museums: { title: 'Museums & Galleries', icon: Landmark, desc: 'World-class arts, cold war relics & Nefertiti' },
                      cold_war: { title: 'Cold War & Wall Memorials', icon: ShieldCheck, desc: 'East Side Gallery, Bernauer Str. & Checkpoint Charlie' },
                      cafes: { title: 'Specialty Cafés (4.2★+ Rated)', icon: Coffee, desc: 'Single origins, oat flat whites & artisanal roasters' },
                      doner: { title: 'Iconic Döner & Street Food (or Splurge Dining)', icon: Utensils, desc: 'Mustafa’s, Rüyam, or Michelin tasting menus' },
                      beer_gardens: { title: 'Craft Beer & Historic Beer Gardens (or Speakeasies)', icon: Beer, desc: 'Prater, BRLO or hidden mixology lounges' },
                      clubs: { title: 'Legendary Berlin Club Culture', icon: Music, desc: 'House, techno and iconic nightlife institutions' },
                      boat_tours: { title: 'Spree River & Canal Cruises', icon: Ship, desc: 'Historic 1h or 3.5h bridge sightseeing tours' }
                    };

                    const meta = labels[key];
                    const Icon = meta.icon;

                    return (
                      <Reorder.Item
                        key={key}
                        value={key}
                        whileDrag={{ scale: 1.02, boxShadow: '0 12px 28px rgba(0, 0, 0, 0.55)', zIndex: 20 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className={`flex items-center justify-between p-3 rounded-xl border select-none cursor-grab active:cursor-grabbing ${
                          isSelected
                            ? 'bg-bvg-dark/90 border-white/20 hover:border-bvg-yellow/40'
                            : 'bg-black/20 border-white/5 opacity-55'
                        }`}
                      >
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                          <GripVertical className="w-4 h-4 text-gray-500 flex-shrink-0" aria-hidden="true" />
                          <button
                            type="button"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={() => toggleActivity(key)}
                            aria-label={`Toggle ${meta.title}`}
                            className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all flex-shrink-0 cursor-pointer ${
                              isSelected ? 'bg-bvg-yellow text-bvg-dark border-bvg-yellow font-bold' : 'border-white/30 hover:border-white/60'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </button>
                          <Icon className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-bvg-yellow' : 'text-gray-500'}`} />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">{meta.title}</div>
                            <div className="text-[10px] text-gray-400 truncate">{meta.desc}</div>
                          </div>
                        </div>

                        {/* Priority Smooth Arrows */}
                        <div
                          className="flex items-center space-x-1 pl-2 border-l border-white/10 ml-2 flex-shrink-0"
                          onPointerDown={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => movePriority(idx, 'up')}
                            disabled={idx === 0}
                            className="p-1.5 rounded hover:bg-white/10 disabled:opacity-20 text-gray-400 hover:text-white cursor-pointer transition-transform active:scale-90"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[10px] font-mono text-gray-400 w-4 text-center font-bold">{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => movePriority(idx, 'down')}
                            disabled={idx === priorityOrder.length - 1}
                            className="p-1.5 rounded hover:bg-white/10 disabled:opacity-20 text-gray-400 hover:text-white cursor-pointer transition-transform active:scale-90"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </Reorder.Item>
                    );
                  })}
                </Reorder.Group>
              </div>

              {/* 5. Sub-Filters: Museum 3-Way Category & Clubs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Museum Specific 3-Category Slicer (All, Art, History) */}
                {selectedActivities.museums && (
                  <div className="bg-bvg-gray/30 border border-amber-500/20 rounded-xl p-3.5 space-y-3">
                    <span className="text-xs font-bold text-amber-300 flex items-center space-x-1.5">
                      <Landmark className="w-3.5 h-3.5 text-amber-400" />
                      <span>Museum Category & Pace</span>
                    </span>

                    {/* 3 Categories: All, Art, History */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-gray-400">Museum Category:</span>
                      <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                        {[
                          { id: 'all', label: 'All Museums' },
                          { id: 'art', label: '🎨 Art' },
                          { id: 'history', label: '🧱 History' }
                        ].map(m => (
                          <button
                            key={m.id}
                            onClick={() => setMuseumType(m.id)}
                            className={`py-1 px-2 rounded-lg text-[11px] font-bold text-center cursor-pointer transition-colors ${
                              museumType === m.id
                                ? 'bg-amber-400 text-black shadow'
                                : 'bg-white/5 text-gray-300 hover:bg-white/10'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-gray-400 text-[11px] pt-1 border-t border-white/5">
                      <span>Max museums per day:</span>
                      <div className="flex space-x-1">
                        {[1, 2, 3].map(n => (
                          <button
                            key={n}
                            onClick={() => setMuseumsPerDay(n)}
                            className={`px-2.5 py-0.5 rounded text-xs font-bold cursor-pointer ${
                              museumsPerDay === n ? 'bg-amber-400 text-black' : 'bg-white/5 text-gray-400'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Club Specific Sub-options */}
                {selectedActivities.clubs && (
                  <div className="bg-bvg-gray/30 border border-purple-500/20 rounded-xl p-3.5 space-y-2">
                    <span className="text-xs font-bold text-purple-300 flex items-center space-x-1.5">
                      <Music className="w-3.5 h-3.5 text-purple-400" />
                      <span>Club Sound & Genre</span>
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'house', label: 'House / Melodic' },
                        { id: 'hard_techno', label: 'Hard Techno' },
                        { id: 'non_techno', label: 'Indie / Alt' }
                      ].map(g => (
                        <button
                          key={g.id}
                          onClick={() => setClubGenre(g.id)}
                          className={`py-1.5 px-1.5 rounded-lg text-[10px] font-bold text-center cursor-pointer ${
                            clubGenre === g.id
                              ? 'bg-purple-600 text-white shadow'
                              : 'bg-white/5 text-gray-400 hover:text-white'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-purple-300/80 leading-tight pt-1">
                      Includes primary club + guaranteed nearby Backup B-Plan.
                    </p>
                  </div>
                )}
              </div>

              {/* 6. Smart Preference Chips + Keyword-Aware Custom Details with Live Autocomplete */}
              <div className="bg-bvg-gray/30 border border-white/10 rounded-xl p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center space-x-2.5">
                    <Sparkles className="w-6 h-6 text-bvg-yellow flex-shrink-0" />
                    <span>Optional: Special Interests or Dietary Preferences</span>
                  </label>
                  <span className="text-[11px] text-emerald-400 font-bold">
                    200+ smart keywords recognized live
                  </span>
                </div>

                {/* Clickable Smart Preference Chips */}
                <div className="flex flex-wrap gap-2">
                  {SMART_PREFERENCE_CHIPS.map((chip) => {
                    const active = selectedChips.includes(chip.id);
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => toggleChip(chip.id)}
                        className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-metro cursor-pointer border min-h-[38px] ${
                          active
                            ? 'bg-bvg-yellow text-bvg-dark border-bvg-yellow shadow-md shadow-bvg-yellow/20'
                            : 'bg-bvg-dark/70 text-gray-200 border-white/15 hover:border-bvg-yellow/50 hover:text-white'
                        }`}
                      >
                        <span>{chip.emoji}</span>
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={customDetails}
                    onChange={(e) => {
                      setCustomDetails(e.target.value);
                      setIsSugDismissed(false);
                      setHighlightedSugIdx(0);
                    }}
                    onKeyDown={handlePreferenceKeyDown}
                    placeholder="Start typing e.g. 'vint' for Vintage Shops, 'jazz' for Jazz Bars, 'spa' for Vabali, 'brunch', 'vegan'..."
                    className="w-full bg-bvg-dark/85 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-bvg-yellow focus:ring-2 focus:ring-bvg-yellow/25"
                  />

                  {/* Live Clickable & Keyboard-Navigable Autocomplete Suggestions */}
                  {keywordSuggestions.length > 0 && (
                    <div className="bg-[#181A28] border border-bvg-yellow/40 rounded-xl p-2.5 shadow-xl space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-bvg-yellow">
                          Matching Suggestions — Click or press Enter:
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">
                          ↑↓ Navigate • Enter Select • Esc Close
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {keywordSuggestions.map((sug, idx) => {
                          const isHighlighted = idx === highlightedSugIdx;
                          return (
                            <button
                              key={sug.text}
                              type="button"
                              onMouseEnter={() => setHighlightedSugIdx(idx)}
                              onClick={() => handleSelectSuggestion(sug)}
                              className={`inline-flex items-center space-x-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-metro cursor-pointer min-h-[38px] ${
                                isHighlighted
                                  ? 'bg-bvg-yellow text-bvg-dark border-bvg-yellow shadow-md shadow-bvg-yellow/25'
                                  : 'bg-white/10 hover:bg-bvg-yellow hover:text-bvg-dark text-white border-white/15 hover:border-bvg-yellow'
                              }`}
                            >
                              <span>{sug.emoji}</span>
                              <span>{sug.text}</span>
                              <span className="text-[10px] opacity-75 font-medium hidden sm:inline">
                                ({sug.category})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Live Detected Preferences Preview with top-right X dismiss buttons */}
                {liveDetectedPrefs.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                        ✓ Active Filters ({liveDetectedPrefs.length}):
                      </span>
                      {liveDetectedPrefs.length > 1 && (
                        <button
                          type="button"
                          onClick={handleClearAllFilters}
                          className="text-[11px] font-bold text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          Clear all
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {liveDetectedPrefs.map((pref) => (
                        <div
                          key={pref.id}
                          className="relative inline-flex items-center space-x-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-200 border border-emerald-400/40 shadow-sm"
                        >
                          <span>{pref.emoji}</span>
                          <span>{selectedLabels[pref.id] || pref.label}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveFilter(pref)}
                            aria-label={`Remove ${selectedLabels[pref.id] || pref.label}`}
                            title="Remove filter"
                            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#1C1E2E] hover:bg-[#E30613] text-gray-200 hover:text-white border border-emerald-400/60 hover:border-red-300 flex items-center justify-center shadow-md transition-metro cursor-pointer"
                          >
                            <X className="w-3 h-3 stroke-[3]" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Generate CTA */}
              <button
                onClick={handleGenerateItinerary}
                className="w-full py-3.5 rounded-xl bg-bvg-yellow hover:bg-yellow-400 text-bvg-dark font-black text-sm flex items-center justify-center space-x-2 transition-metro shadow-xl shadow-bvg-yellow/10 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Optimized {dayCount}-Day Itinerary</span>
              </button>
            </>
          ) : (
            /* Generated Itinerary Output View */
            <div className="space-y-6">
              
              {/* Status Header & Offline Export Controls */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold uppercase text-emerald-400">Single-Zone Clustered Route Ready</span>
                    {generatedPlan.isRainMode && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        ☔ Rain Contingency
                      </span>
                    )}
                    {generatedPlan.budgetTier === 'splurge' && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        ✨ Luxury Mode
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-black text-white mt-0.5">
                    {generatedPlan.dayCount}-Day Berlin Itinerary (
                    {generatedPlan.dayCount === 1
                      ? generatedPlan.startDate
                      : `${generatedPlan.startDate} – ${generatedPlan.endDate}`}
                    )
                  </h4>
                  <p className="text-xs text-gray-300">
                    Clustered in the same district per day. Click <strong>Substitute</strong> to swap any place.
                  </p>
                </div>

                {/* Offline Export Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
                  {/* Apple / Google Calendar .ICS Export */}
                  <button
                    onClick={handleExportICS}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/15 cursor-pointer shadow-sm"
                    title="Add all day stops to Apple Calendar, Google Calendar or Outlook"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Sync to Phone Calendar (.ics)</span>
                  </button>

                  {/* Printable Offline PDF */}
                  <button
                    onClick={handleExportPDF}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-bvg-yellow hover:bg-yellow-400 text-bvg-dark text-xs font-black transition-all cursor-pointer shadow-sm"
                    title="Print or save as offline PDF document"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Export PDF Dossier</span>
                  </button>

                  <button
                    onClick={() => setGeneratedPlan(null)}
                    className="text-xs font-bold px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              {/* Applied Preferences Confirmation Banner */}
              {generatedPlan.appliedPreferences?.length > 0 && (
                <div className="p-4 rounded-xl bg-bvg-yellow/10 border border-bvg-yellow/35 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-bvg-yellow">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Applied Custom Preferences ({generatedPlan.appliedPreferences.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {generatedPlan.appliedPreferences.map((pref) => (
                      <div
                        key={pref.id}
                        className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-bvg-dark/90 border border-bvg-yellow/30 text-xs"
                        title={pref.effectSummary}
                      >
                        <span>{pref.emoji}</span>
                        <span className="font-bold text-white">{pref.label}</span>
                        <span className="text-[11px] text-gray-400 hidden sm:inline">— {pref.effectSummary}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Day-by-Day Cards */}
              <div className="space-y-4">
                {generatedPlan.days.map((day, dIdx) => (
                  <div 
                    key={day.dayNumber}
                    className="bg-[#171826] border border-white/10 rounded-xl p-5 space-y-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-white/10 pb-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-bvg-yellow text-bvg-dark font-black text-xs flex items-center justify-center flex-shrink-0">
                            {day.dayNumber}
                          </span>
                          <h5 className="font-extrabold text-base text-white">{day.title}</h5>

                          {/* Swap Days Up/Down Controls (multi-day trips) */}
                          {generatedPlan.days.length > 1 && (
                            <div className="inline-flex items-center space-x-1 ml-1 bg-[#12131E] border border-white/15 rounded-lg px-1.5 py-0.5">
                              <span className="text-[10px] font-bold uppercase text-gray-400 px-1">Swap Day</span>
                              <button
                                type="button"
                                onClick={() => handleSwapDay(dIdx, 'up')}
                                disabled={dIdx === 0}
                                title="Move this day earlier"
                                aria-label={`Move Day ${day.dayNumber} earlier`}
                                className="p-1 rounded hover:bg-bvg-yellow hover:text-bvg-dark disabled:opacity-25 text-gray-200 transition-colors cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSwapDay(dIdx, 'down')}
                                disabled={dIdx === generatedPlan.days.length - 1}
                                title="Move this day later"
                                aria-label={`Move Day ${day.dayNumber} later`}
                                className="p-1 rounded hover:bg-bvg-yellow hover:text-bvg-dark disabled:opacity-25 text-gray-200 transition-colors cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 pl-8">
                          <span className="text-xs text-bvg-yellow font-medium">Zone Focus: {day.focus}</span>
                          <span className="text-[11px] text-gray-400">• Hold left-click on any stop to drag &amp; swap order (times stay fixed)</span>
                        </div>
                      </div>

                      {/* Right Controls: Start Time Dropdown + Google Maps Dual Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
                        {/* Start Time Dropdown (opens 3 stacked buttons below; closes on outside click or Esc) */}
                        <div className="relative" data-start-time-menu="true">
                          <button
                            type="button"
                            onClick={() => setOpenStartMenuDayIdx(openStartMenuDayIdx === dIdx ? null : dIdx)}
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-bvg-yellow/15 hover:bg-bvg-yellow/25 text-bvg-yellow border border-bvg-yellow/45 text-xs font-extrabold transition-metro cursor-pointer shadow-sm"
                            title="Adjust this day's start & end time window"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>
                              Start Time: {(DAY_START_PRESETS[day.startTimePreset || 'normal'] || DAY_START_PRESETS.normal).rangeLabel.split(' – ')[0]}
                            </span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openStartMenuDayIdx === dIdx ? 'rotate-180' : ''}`} />
                          </button>

                          {openStartMenuDayIdx === dIdx && (
                            <div className="absolute left-0 sm:right-0 sm:left-auto mt-1.5 w-48 rounded-xl bg-[#12131E] border border-bvg-yellow/45 p-1.5 shadow-2xl z-40 flex flex-col space-y-1">
                              {Object.values(DAY_START_PRESETS).map((preset) => {
                                const isCurrent = (day.startTimePreset || 'normal') === preset.id;
                                return (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => handleSelectStartTime(dIdx, preset.id)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition-metro cursor-pointer flex items-center justify-between ${
                                      isCurrent
                                        ? 'bg-bvg-yellow text-bvg-dark font-black shadow'
                                        : 'bg-white/5 text-gray-200 hover:bg-white/15 hover:text-white'
                                    }`}
                                  >
                                    <span>{preset.label}</span>
                                    <span className="font-mono text-[11px] opacity-90">{preset.rangeLabel}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <a
                          href={day.mapsListUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all shadow-sm cursor-pointer"
                          title="Open places as a list on Google Maps"
                        >
                          <List className="w-3.5 h-3.5" />
                          <span>Google Maps List</span>
                          <ExternalLink className="w-3 h-3 opacity-70" />
                        </a>

                        <a
                          href={day.mapsRouteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold transition-all shadow-md cursor-pointer"
                          title="Open directions route in Google Maps"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>Navigation Route</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                        </a>
                      </div>
                    </div>

                    {/* Drag-and-Drop Reorderable Timeline Stops (fixed time slots) + 3-word Substitute Bar */}
                    <Reorder.Group
                      axis="y"
                      values={day.stops}
                      onReorder={(reordered) => handleReorderDayStops(dIdx, reordered)}
                      className="space-y-3 pl-2 sm:pl-4 border-l-2 border-white/10 ml-2 list-none p-0 m-0"
                    >
                      {day.stops.map((stop, sIdx) => (
                        <Reorder.Item
                          key={stop.id || `${dIdx}-${sIdx}`}
                          value={stop}
                          whileDrag={{ scale: 1.015, boxShadow: '0 14px 32px rgba(0, 0, 0, 0.6)', zIndex: 30 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="relative pl-4 pr-2.5 py-2.5 rounded-xl bg-[#1C1E2E]/50 hover:bg-[#1C1E2E]/90 border border-white/5 hover:border-bvg-yellow/35 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 group select-none cursor-grab active:cursor-grabbing"
                        >
                          <span className="absolute -left-[21px] top-4 w-2.5 h-2.5 rounded-full bg-bvg-yellow ring-4 ring-[#171826]" />
                          
                          <div className="flex items-start space-x-2.5 flex-1 min-w-0">
                            <GripVertical className="w-4 h-4 text-gray-500 group-hover:text-bvg-yellow mt-1 flex-shrink-0 transition-colors" aria-hidden="true" />
                            <div className="space-y-0.5 flex-1 min-w-0">
                              <div className="flex items-baseline space-x-2 flex-wrap">
                                <span className="text-xs font-mono font-bold text-gray-300 bg-black/35 px-1.5 py-0.5 rounded">{stop.time}</span>
                                <span className="text-[11px] uppercase font-bold text-bvg-yellow">{stop.type}</span>
                                {stop.rating && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                    ★ {stop.rating} Google
                                  </span>
                                )}
                                {stop.price && (
                                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                    {stop.price}
                                  </span>
                                )}
                                {generatedPlan.isRainMode && stop.isIndoor && (
                                  <span className="text-[10px] font-medium px-1.5 py-0.2 rounded bg-blue-500/15 text-blue-300 border border-blue-500/20 flex items-center space-x-1">
                                    <CloudRain className="w-2.5 h-2.5" />
                                    <span>Covered</span>
                                  </span>
                                )}
                              </div>
                              <div className="text-sm font-bold text-white flex items-center flex-wrap gap-x-2">
                                <span>{stop.title}</span>
                                <span className="text-[11px] font-normal text-gray-400">({stop.location})</span>
                              </div>
                              <div className="text-xs text-gray-300 leading-relaxed">{stop.detail}</div>
                              {stop.doorWarning && (
                                <div className="text-[11px] text-amber-400 mt-1 font-medium bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                                  ⚠️ {stop.doorWarning}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Compact 3-Button Substitute Bar (Total 3 words: Substitute: | Same | Different) */}
                          <div
                            className="inline-flex items-center rounded-lg bg-[#12131E] border border-white/15 p-0.5 self-start lg:self-center shrink-0 shadow-sm"
                            onPointerDown={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => handleSubstituteStop(dIdx, sIdx, 'same')}
                              className="inline-flex items-center space-x-1 px-2 py-1.5 rounded-md text-gray-300 hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                              title="Substitute this stop"
                            >
                              <RefreshCw className="w-3 h-3 text-bvg-yellow" />
                              <span>Substitute:</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSubstituteStop(dIdx, sIdx, 'same')}
                              className="px-2.5 py-1.5 rounded-md bg-bvg-yellow/15 hover:bg-bvg-yellow text-bvg-yellow hover:text-bvg-dark text-[11px] font-extrabold transition-metro cursor-pointer border border-bvg-yellow/35 mx-0.5"
                              title="Swap to another venue with the same concept"
                            >
                              Same
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSubstituteStop(dIdx, sIdx, 'different')}
                              className="px-2.5 py-1.5 rounded-md bg-cyan-500/15 hover:bg-cyan-400 text-cyan-300 hover:text-[#0B0C12] text-[11px] font-extrabold transition-metro cursor-pointer border border-cyan-400/35"
                              title="Swap to a venue from a different concept/category"
                            >
                              Different
                            </button>
                          </div>
                        </Reorder.Item>
                      ))}
                    </Reorder.Group>
                  </div>
                ))}
              </div>

              {/* Chat transfer button (modal mode only) */}
              {!embedded && onApplyToChat && (
                <div className="p-4 rounded-xl bg-bvg-dark border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-gray-400">
                    Want Alex to answer questions or give local insider tips for these specific spots?
                  </div>
                  <button
                    onClick={() => {
                      if (onApplyToChat) {
                        onApplyToChat(`Alex, I generated a ${generatedPlan.dayCount}-day Berlin trip itinerary from ${generatedPlan.startDate} to ${generatedPlan.endDate} (${generatedPlan.isRainMode ? 'Rain Mode' : 'Sunny'}, Tier: ${generatedPlan.budgetTier}). Can you give me insider tips for these days?`);
                      }
                      if (onClose) onClose();
                    }}
                    className="px-4 py-2 rounded-lg bg-bvg-yellow text-bvg-dark font-extrabold text-xs hover:bg-yellow-400 transition-colors cursor-pointer"
                  >
                    Discuss Itinerary with Alex in Chat ➔
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      {content}
    </div>
  );
}
