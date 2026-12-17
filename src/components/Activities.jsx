import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Clock, 
  Film, 
  Waves, 
  Music, 
  ExternalLink, 
  ShieldAlert, 
  Compass,
  CheckCircle2,
  Tag,
  Info,
  Layers,
  Landmark,
  Ticket,
  ArrowRight,
  Globe
} from 'lucide-react';
import museumsData from '../data/berlin_museums.json';
import openAirCinemas from '../data/berlin_open_air_cinemas.json';

export default function Activities() {
  const [activeCategory, setActiveCategory] = useState('museums');
  const [selectedMuseumSubcategory, setSelectedMuseumSubcategory] = useState('all');

  const categories = [
    { id: 'museums', label: '🏛️ Top 16 Museums & Tickets', color: 'yellow' },
    { id: 'flea_markets', label: 'Sunday Flea Markets', color: 'orange' },
    { id: 'lakes', label: 'Swimming Lakes (Badeseen)', color: 'cyan' },
    { id: 'cinemas', label: 'Open-Air Cinemas (Freiluftkino)', color: 'emerald' },
    { id: 'clubs', label: 'Clubs & Techno Culture', color: 'purple' }
  ];

  // Permanent U-Bahn Multi-Color styling for Activities sub-tabs
  const getSubTabButtonClass = (cat, isActive) => {
    const activeMap = {
      yellow: 'bg-bvg-yellow text-bvg-dark border-bvg-yellow shadow-lg shadow-bvg-yellow/25',
      orange: 'bg-orange-400 text-[#0B0C12] border-orange-300 shadow-lg shadow-orange-400/25',
      cyan: 'bg-cyan-400 text-[#0B0C12] border-cyan-300 shadow-lg shadow-cyan-400/25',
      emerald: 'bg-emerald-400 text-[#0B0C12] border-emerald-300 shadow-lg shadow-emerald-400/25',
      purple: 'bg-fuchsia-400 text-[#0B0C12] border-fuchsia-300 shadow-lg shadow-fuchsia-400/25',
    };
    const inactiveMap = {
      yellow: 'bg-bvg-yellow/15 text-[#FDE047] border-bvg-yellow/45 hover:bg-bvg-yellow/25',
      orange: 'bg-orange-500/15 text-orange-300 border-orange-400/45 hover:bg-orange-500/25',
      cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/45 hover:bg-cyan-500/25',
      emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/45 hover:bg-emerald-500/25',
      purple: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/45 hover:bg-fuchsia-500/25',
    };
    return isActive ? activeMap[cat.color] : inactiveMap[cat.color];
  };

  const museumSubcategories = [
    { id: 'all', label: 'All 16 Museums' },
    { id: 'modern_art', label: '🎨 Modern & Contemporary Art' },
    { id: 'history', label: '🧱 History & Cold War' },
    { id: 'classical', label: '🏛️ Classical Antiquities' },
    { id: 'science', label: '🚀 Science & Technology' }
  ];

  const filteredMuseums = selectedMuseumSubcategory === 'all'
    ? museumsData
    : museumsData.filter(m => m.category === selectedMuseumSubcategory);

  // Flea markets with exact Google Maps search queries and timing
  const fleaMarkets = [
    {
      name: 'Flohmarkt im Mauerpark',
      district: 'Prenzlauer Berg',
      scale: 'Mega Scale • Iconic',
      time: 'Sundays • 10:00 – 18:00',
      description: 'Berlin’s most famous Sunday tradition. Hundreds of stalls selling vintage clothes, vinyl records, handmade jewelry, antique bikes, and street food. Outdoor amphitheater karaoke starts around 15:00 in good weather.',
      vibe: 'Bustling, vibrant, energetic',
      transit: 'U8 Bernauer Str. or M10 Wolliner Str.',
      badge: '#1 Sunday Tradition',
      mapQuery: 'Flohmarkt im Mauerpark, Bernauer Str. 63-64, 13355 Berlin',
      mapUrl: 'https://www.google.com/maps/place/Mauerpark+Flohmarkt/@52.5413884,13.3976021,17z/data=!4m10!1m2!2m1!1sFlohmarkt+im+Mauerpark,+Bernauer+Str.+63-64,+13355+Berlin!3m6!1s0x47a85162d3293ec5:0x59decc88722be21e!8m2!3d52.5413884!4d13.4023657!15sCjlGbG9obWFya3QgaW0gTWF1ZXJwYXJrLCBCZXJuYXVlciBTdHIuIDYzLTY0LCAxMzM1NSBCZXJsaW5aOCI2ZmxvaG1hcmt0IGltIG1hdWVycGFyayBiZXJuYXVlciBzdHIgNjMgNjQgMTMzNTUgYmVybGlukgELZmxlYV9tYXJrZXSaASRDaGREU1VoTk1HOW5TMFZKUTBGblNVTmZObU5pZW5KUlJSQULgAQD6AQQIABA2!16s%2Fg%2F11gvfrmvp5?entry=ttu',
      pairedWith: null
    },
    {
      name: 'Flohmarkt am Boxhagener Platz',
      district: 'Friedrichshain',
      scale: 'Medium Scale • Neighborhood Gem',
      time: 'Sundays • 10:00 – 18:00',
      description: 'Surrounded by some of the best brunch cafes in Berlin. Excellent for second-hand books, retro furniture, mid-century lamps, vintage paintings, and local art prints.',
      vibe: 'Hip, relaxed, foodie-friendly',
      transit: 'U5 Frankfurter Tor or S-Ostkreuz',
      badge: 'Local Favorite',
      mapQuery: 'Flohmarkt am Boxhagener Platz, 10245 Berlin',
      mapUrl: null,
      pairedWith: 'RAW-Gelände Flea Market (only 8-10 min walk away! Visit both together for the ultimate Friedrichshain Sunday crawl)'
    },
    {
      name: 'Flohmarkt auf dem RAW-Gelände',
      district: 'Friedrichshain (Warschauer Str.)',
      scale: 'Industrial Creative • Cultural Hub',
      time: 'Sundays • 09:00 – 17:00',
      description: 'Set inside the historic post-industrial railway workshops filled with graffiti murals, skate halls, and craft beer spots. Heavy focus on vintage denim, upcycled leather jackets, indie jewelry, and artisanal crafts.',
      vibe: 'Alternative, gritty urban, lively street music',
      transit: 'S/U Warschauer Straße (3 min walk)',
      badge: 'Urban Culture Hub',
      mapQuery: 'Flohmarkt auf dem RAW-Gelände, Revaler Str. 99, 10245 Berlin',
      mapUrl: 'https://www.google.com/maps/place/RAW-Gel%C3%A4nde/@52.5065496,13.4503799,17z/data=!4m10!1m2!2m1!1sFlohmarkt+auf+dem+RAW-Gel%C3%A4nde,+Revaler+Str.+99,+10245+Berlin!3m6!1s0x47a84fec1e954c79:0xb60c1d2c7d0cde87!8m2!3d52.5065496!4d13.4551435!15sCkNGbG9obWFya3QgYXVmIGRlbSBSQVctR2VsYWVuZGUsIFJldmFsZXIgU3RyLiA5OSwgMTAyNDUgQmVybGluWjgiNmZsb2htYXJrdCBhdWYgZGVtIHJhdyBnZWxhZW5kZSByZXZhbGVyIHN0ciA5OSAxMDI0NSBiZXJsaW6SAQ9jdWx0dXJhbF9jZW50ZXKaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVTm5haTFMYTBwUkVBRTgBAB-yAQ9jdWx0dXJhbF9jZW50ZXI!16s%2Fg%2F122r4c1k?entry=ttu',
      pairedWith: 'Boxhagener Platz (Walk up Simon-Dach-Straße for cafes and explore Boxi in the same afternoon)'
    },
    {
      name: 'Nowkoelln Flowmarkt',
      district: 'Neukölln (Maybachufer)',
      scale: 'Waterfront Market • Bi-Weekly',
      time: 'Every 2nd Sunday • 10:00 – 17:30',
      description: 'Set right along the Landwehrkanal with swans gliding by. Features upcycled fashion, independent Berlin designers, live acoustic musicians, and artisanal street food stalls.',
      vibe: 'Alternative, artistic, canalside chill',
      transit: 'U8 Schönleinstr. or U7 Hermannplatz',
      badge: 'Canalside Vibe',
      mapQuery: 'Nowkoelln Flowmarkt, Maybachufer, 12047 Berlin',
      pairedWith: null
    },
    {
      name: 'Antikmarkt am Arkonaplatz',
      district: 'Mitte',
      scale: 'Boutique Scale • Curated',
      time: 'Sundays • 10:00 – 16:00',
      description: 'Charming leafy square shaded by linden trees. Known for curated 1960s and 1970s interior design objects, vintage analog cameras, Bauhaus lamps, and classic vinyl.',
      vibe: 'Sophisticated, quiet, design-oriented',
      transit: 'U8 Bernauer Str. or Tram M1',
      badge: 'Design & Retro',
      mapQuery: 'Antikmarkt am Arkonaplatz, 10435 Berlin',
      pairedWith: null
    }
  ];

  // Extended swimming lakes reachable by BVG public transit (7 total)
  const lakes = [
    {
      name: 'Schlachtensee',
      borough: 'Steglitz-Zehlendorf',
      waterQuality: 'Crystal Clear (Grade A+)',
      transit: 'S1 Schlachtensee (Direct 1 min walk)',
      travelTimeAlex: '34 min from Alexanderplatz',
      description: 'One of the cleanest, deepest, and most accessible swimming lakes in Berlin. Step right off the S1 train and you are immediately on the forest shoreline with secluded bathing coves.',
      tip: 'Grab a cold Radler or pretzel at the historic Fischerhütte beer garden right on the eastern shore.',
      mapQuery: 'Schlachtensee, 14129 Berlin'
    },
    {
      name: 'Krumme Lanke',
      borough: 'Steglitz-Zehlendorf',
      waterQuality: 'Pristine Forest Water',
      transit: 'U3 Krumme Lanke + 10 min walk through Grunewald',
      travelTimeAlex: '38 min from Alexanderplatz',
      description: 'Narrow, serpentine lake enveloped by the dense Grunewald forest. Quieter than Schlachtensee, featuring sandy pockets and wooden swimming docks nestled in nature.',
      tip: 'Popular with students and peaceful sunbathers; great 2.5 km running trail around the water.',
      mapQuery: 'Krumme Lanke, 14169 Berlin'
    },
    {
      name: 'Müggelsee (Großer Müggelsee)',
      borough: 'Treptow-Köpenick',
      waterQuality: 'Vast Open Waters',
      transit: 'S3 Friedrichshagen + Tram 60 / 61',
      travelTimeAlex: '42 min from Alexanderplatz',
      description: 'Berlin’s largest lake. Features massive sandy shores (Strandbad Rahnsdorf), solar boat rentals, stand-up paddleboarding, and traditional fish smokehouses.',
      tip: 'Rent a motor-free electric boat or kayak to explore the peaceful canals of "Neu-Venedig" (New Venice).',
      mapQuery: 'Großer Müggelsee, Berlin'
    },
    {
      name: 'Plötzensee',
      borough: 'Mitte (Wedding)',
      waterQuality: 'Good / Urban Oasis',
      transit: 'U9 Amrumer Str. or Tram M13 / 50',
      travelTimeAlex: '22 min from Alexanderplatz',
      description: 'A genuine inner-city swimming lake nestled in Wedding’s Volkspark Rehberge. Features an organized lido (Strandbad Plötzensee) with sandy beach areas and volleyball courts.',
      tip: 'Perfect for a refreshing post-work dip if you live in Wedding, Moabit, or Mitte.',
      mapQuery: 'Strandbad Plötzensee, Nordufer 26, 13351 Berlin'
    },
    {
      name: 'Wannsee (Strandbad Wannsee)',
      borough: 'Steglitz-Zehlendorf',
      waterQuality: 'Iconic Broad Beach',
      transit: 'S1 or S7 Nikolassee + 10 min walk',
      travelTimeAlex: '36 min from Alexanderplatz',
      description: 'Europe’s largest inland open-air lido on a body of water. Famous for its kilometer-long white Baltic sand beach, protected 1920s Bauhaus architecture, and classic wicker beach chairs (Strandkörbe).',
      tip: 'Visit on sunny weekdays to enjoy the historic beach chairs without weekend peak crowds.',
      mapQuery: 'Strandbad Wannsee, Wannseebadweg 25, 14129 Berlin'
    },
    {
      name: 'Weißensee',
      borough: 'Pankow',
      waterQuality: 'Charming Park Lagoon',
      transit: 'Tram M4 to Weißer See (Direct from Alex)',
      travelTimeAlex: '16 min from Alexanderplatz',
      description: 'Peaceful circular lake located right in Pankow. Boasts a soft sandy beach (Strandbad Weißensee) with a palm-tree cocktail bar, paddle boat rentals, and a picturesque fountain.',
      tip: 'Fastest lake access from Alexanderplatz and Prenzlauer Berg (just a 16-minute tram ride on the M4).',
      mapQuery: 'Strandbad Weißensee, Uferpromenade am Weißen See, 13088 Berlin'
    },
    {
      name: 'Tegeler See',
      borough: 'Reinickendorf',
      waterQuality: 'Archipelago & Steamer Docks',
      transit: 'U6 Alt-Tegel (5 min walk to Greenwichpromenade)',
      travelTimeAlex: '28 min from Alexanderplatz',
      description: 'Berlin’s second-largest lake, dotted with seven scenic islands. The Greenwichpromenade offers lakeside ice cream parlors, steamer cruises, and access to Strandbad Tegelsee.',
      tip: 'Walk across the historic red iron bridge (Humboldtsteg) into the quiet forest paths of Tegeler Forst.',
      mapQuery: 'Tegeler See, 13507 Berlin'
    }
  ];

  // Open-air cinemas are loaded from src/data/berlin_open_air_cinemas.json (shared with automated link healthcheck)

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#15151D] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-10 h-10 rounded-xl bg-bvg-yellow flex items-center justify-center text-bvg-dark font-black text-lg shadow-lg shadow-bvg-yellow/10">
                <Sparkles className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-black text-white tracking-tight">
                Activities &amp; Culture Guide
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>100% Public Transit Accessible (BVG)</span>
            </span>
          </div>
        </div>

        {/* Category Pills - Zero-scroll wrapped compact grid on mobile, proportional single row on tablet/desktop */}
        <div className="pt-4 sm:pt-5 border-t border-white/10 mt-4 sm:mt-5">
          <div className="flex flex-wrap md:flex-nowrap gap-1.5 xl:gap-2 p-1.5 sm:p-2 rounded-xl border-2 border-white/20 bg-white/[0.03]">
            {categories.map((c) => {
              const isActive = activeCategory === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`flex-auto inline-flex items-center justify-center text-center px-2 sm:px-2.5 xl:px-3.5 py-2 sm:py-3 rounded-lg text-[11px] sm:text-[13px] xl:text-sm font-extrabold transition-metro cursor-pointer min-h-[38px] sm:min-h-[50px] border leading-tight sm:whitespace-nowrap ${getSubTabButtonClass(c, isActive)}`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION 0: MUSEUMS (Top 16 Curated with Dual Action Buttons) */}
      {activeCategory === 'museums' && (
        <div className="space-y-5">
          <div className="flex flex-col gap-3.5 border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2.5">
              <span className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <Landmark className="w-5 h-5" />
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">Top 16 Berlin Museums &amp; Direct Access</h3>
            </div>

            {/* Subcategory Filter Pills - Zero-scroll wrapped fit on mobile, single row on desktop */}
            <div className="flex flex-wrap lg:flex-nowrap gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-xl border-2 border-bvg-yellow/55 bg-bvg-yellow/[0.03] w-full lg:w-auto self-start">
              {museumSubcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedMuseumSubcategory(sub.id)}
                  className={`flex-auto lg:flex-none px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-sm font-bold transition-metro cursor-pointer whitespace-nowrap min-h-[36px] sm:min-h-[44px] ${
                    selectedMuseumSubcategory === sub.id
                      ? 'bg-amber-400 text-black shadow-md'
                      : 'bg-white/5 text-gray-200 hover:bg-white/15 hover:text-white border border-white/10'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </div>

          {/* 16 Museums Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMuseums.map((m) => (
              <div
                key={m.id}
                className="bg-[#141520] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-amber-400/50 hover:shadow-xl hover:shadow-amber-500/5 transition-all group relative"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/30">
                      {m.categoryLabel}
                    </span>
                    <span className="text-[11px] font-medium text-gray-400 flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-bvg-yellow" />
                      <span>{m.district}</span>
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                    {m.name}
                  </h4>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {m.highlight}
                  </p>

                  <div className="flex items-center space-x-2 text-[11px] text-gray-400 bg-black/40 p-2 rounded-xl border border-white/5">
                    <Ticket className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span className="truncate">{m.ticketInfo}</span>
                  </div>
                </div>

                {/* Dual Action Buttons: Left = Official Ticket, Right = Google Maps Directions */}
                <div className="pt-4 mt-4 border-t border-white/5 grid grid-cols-2 gap-2">
                  <a
                    href={m.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 py-2 px-2.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 text-amber-300 hover:text-amber-200 text-xs font-bold transition-all cursor-pointer text-center"
                    title="Official museum ticket reservation & admission"
                  >
                    <Ticket className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{m.isFree ? 'Free Info' : 'Buy Tickets'}</span>
                    <ExternalLink className="w-3 h-3 opacity-70 flex-shrink-0" />
                  </a>

                  <a
                    href={m.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 py-2 px-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-all shadow-md cursor-pointer text-center"
                    title="Open exact address & navigation in Google Maps"
                  >
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">Directions</span>
                    <ExternalLink className="w-3 h-3 ml-0.5 opacity-70 flex-shrink-0" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 1: SUNDAY FLEA MARKETS */}
      {activeCategory === 'flea_markets' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {fleaMarkets.map((m, idx) => (
              <div
                key={idx}
                className="bg-[#15151D] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-bvg-yellow/40 transition-metro space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-lg bg-bvg-yellow/10 text-bvg-yellow border border-bvg-yellow/20">
                      {m.badge}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">
                      {m.district}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-bvg-yellow transition-colors">
                      {m.name}
                    </h3>
                    <div className="flex items-center space-x-3 text-xs text-gray-400 mt-1">
                      <span className="flex items-center space-x-1 text-emerald-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{m.time}</span>
                      </span>
                      <span>•</span>
                      <span className="text-gray-300">{m.scale}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {m.description}
                  </p>

                  {/* Pair Recommendation Box */}
                  {m.pairedWith && (
                    <div className="bg-bvg-yellow/10 border border-bvg-yellow/30 rounded-xl p-2.5 text-xs text-bvg-yellow flex items-start space-x-2">
                      <Layers className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong className="block text-[11px] uppercase tracking-wider">Double Sunday Hack:</strong>
                        <span className="text-[11px] text-gray-200 leading-tight">{m.pairedWith}</span>
                      </div>
                    </div>
                  )}

                  <div className="bg-bvg-dark/80 rounded-xl p-3 border border-white/5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-gray-400">Vibe:</span>
                      <span className="text-white font-medium">{m.vibe}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-gray-400">BVG Transit:</span>
                      <span className="text-bvg-yellow font-medium">{m.transit}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5">
                  <a
                    href={m.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 py-2 px-4 rounded-xl bg-bvg-gray/60 hover:bg-bvg-yellow hover:text-bvg-dark text-gray-200 text-xs font-bold transition-metro"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Open Exact Location on Google Maps</span>
                    <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: SWIMMING LAKES (BADESEEN) */}
      {activeCategory === 'lakes' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {lakes.map((l, idx) => (
              <div
                key={idx}
                className="bg-[#15151D] border border-cyan-500/20 rounded-2xl p-5 flex flex-col justify-between hover:border-cyan-400/50 transition-metro space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center space-x-1">
                      <Waves className="w-3 h-3" />
                      <span>{l.waterQuality}</span>
                    </span>
                    <span className="text-xs text-gray-400 font-mono">
                      {l.borough}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {l.name}
                    </h3>
                    <div className="text-xs text-cyan-300 mt-0.5 font-medium flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{l.travelTimeAlex}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {l.description}
                  </p>

                  <div className="bg-bvg-dark/80 rounded-xl p-3 border border-white/5 text-xs space-y-1">
                    <span className="text-[10px] uppercase font-bold text-cyan-400 block">
                      Transit & Shore Tip:
                    </span>
                    <p className="text-[11px] text-gray-300">
                      {l.tip}
                    </p>
                    <div className="text-[10px] text-gray-400 pt-1 border-t border-white/5">
                      <strong>Line:</strong> {l.transit}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 py-2 px-4 rounded-xl bg-bvg-gray/60 hover:bg-cyan-500 hover:text-bvg-dark text-gray-200 text-xs font-bold transition-metro"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Navigate to Shore via Transit</span>
                    <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: OPEN AIR CINEMAS (FREILUFTKINO) */}
      {activeCategory === 'cinemas' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {openAirCinemas.map((c, idx) => (
              <div
                key={idx}
                className="bg-[#15151D] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-bvg-yellow/40 transition-metro space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-xl bg-bvg-yellow/10 border border-bvg-yellow/20 flex items-center justify-center text-bvg-yellow">
                    <Film className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {c.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {c.location}
                    </p>
                  </div>

                  <div className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 inline-block">
                    {c.format}
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {c.atmosphere}
                  </p>

                  <div className="text-[11px] text-gray-400 pt-1 border-t border-white/5">
                    <strong>Highlight:</strong> {c.highlight}
                  </div>
                </div>

                {/* Dual Action Buttons: Official Website + Google Maps Location */}
                <div className="pt-3 border-t border-white/5 grid grid-cols-2 gap-2">
                  <a
                    href={c.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-bvg-yellow hover:bg-yellow-300 text-bvg-dark text-xs font-extrabold transition-metro shadow-sm cursor-pointer min-h-[44px]"
                    title="Open official cinema website & showtimes"
                  >
                    <Globe className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Website</span>
                    <ExternalLink className="w-3 h-3 opacity-80 flex-shrink-0" />
                  </a>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-bvg-gray/70 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-metro cursor-pointer min-h-[44px] text-center"
                    title="Open cinema location in Google Maps"
                  >
                    <MapPin className="w-3.5 h-3.5 text-bvg-yellow flex-shrink-0" />
                    <span className="truncate">Google Maps Location</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: CLUBS & TECHNO CULTURE */}
      {activeCategory === 'clubs' && (
        <div className="bg-[#15151D] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-3 border-b border-white/10 pb-4">
            <span className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Music className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-black text-white">
                Berlin Clubs &amp; Techno Culture
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-bvg-dark/70 border border-white/5 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-bold uppercase text-purple-400 flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>Strict Photography Ban</span>
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Stickers are placed over phone cameras at the door (e.g. Berghain, KitKat, Tresor, Sisyphos). Never take photos or videos inside. What happens inside stays inside to protect everyone's freedom and privacy.
              </p>
            </div>

            <div className="bg-bvg-dark/70 border border-white/5 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-bold uppercase text-bvg-yellow flex items-center space-x-1.5">
                <Compass className="w-4 h-4" />
                <span>Door Etiquette & Vibe</span>
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Arrive in small groups (1-2 people). Know which DJ is playing. Avoid being loud or visibly drunk in the queue. Dress authentically to yourself rather than wearing a "costume." If rejected, accept it politely without arguing.
              </p>
            </div>

            <div className="bg-bvg-dark/70 border border-white/5 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-bold uppercase text-emerald-400 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Awareness Teams & Consent</span>
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Venues have active Awareness Teams wearing visible vests. Zero tolerance for harassment, racism, homophobia, or non-consensual touch. If you or someone around you feels unsafe, notify staff immediately.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-purple-950/60 via-[#1E1533] to-fuchsia-950/50 border-2 border-purple-400/40 shadow-2xl shadow-purple-950/40 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4 flex-1">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                  Easiest way to check events and lineups
                </p>
              </div>
              <div className="hidden lg:flex items-center flex-shrink-0 ml-auto pl-2" aria-hidden="true">
                <div className="w-14 xl:w-20 h-1.5 rounded-full bg-gradient-to-r from-purple-400 via-fuchsia-400 to-bvg-yellow" />
                <ArrowRight className="w-9 h-9 -ml-2 text-bvg-yellow stroke-[3] animate-pulse" />
              </div>
            </div>

            <a
              href="https://ra.co/events/de/berlin"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center space-x-3 text-lg sm:text-2xl font-black px-8 sm:px-10 py-4 sm:py-5 min-h-[64px] sm:min-h-[72px] rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-500 hover:from-purple-500 hover:to-fuchsia-500 text-white border-2 border-purple-200/50 shadow-xl shadow-purple-600/40 hover:shadow-fuchsia-500/50 hover:scale-[1.03] active:scale-[0.99] transition-metro whitespace-nowrap flex-shrink-0"
            >
              <span>RA Guide Berlin</span>
              <ExternalLink className="w-6 h-6 flex-shrink-0" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
