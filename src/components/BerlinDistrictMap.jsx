import React, { useState } from 'react';
import { 
  MapContainer, 
  TileLayer, 
  CircleMarker, 
  Popup, 
  Tooltip,
  Polyline,
  useMap
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Train,
  Home, 
  Utensils, 
  Clock, 
  Wifi, 
  Coffee, 
  ShieldCheck, 
  Store, 
  Info,
  Navigation,
  Layers,
  Sparkles,
  CheckCircle,
  AlertTriangle,
  FileCheck,
  Compass,
  Zap,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import analyticsData from '../data/berlinbase_master_analytics.json';
import vibesData from '../data/vibes.json';

import { 
  DISTRICT_COORDINATES, 
  MAJOR_STATIONS, 
  RINGBAHN_COORDINATES, 
  NIGHT_TRANSIT_LINES, 
  DISTRICT_SCORES 
} from '../data/map/districtGeoData';
import { enrichDistrictData, getMarkerStyle } from '../utils/mapHelpers';

export default function BerlinDistrictMap() {
  // Rent Level is now the #1 primary category!
  const [selectedMetric, setSelectedMetric] = useState('rent');
  const [selectedRoomFilter, setSelectedRoomFilter] = useState('WG Room');
  const [ringFilter, setRingFilter] = useState('all'); // 'all', 'inside', 'outer'
  const [showNightTransit, setShowNightTransit] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState(null);
  const [isRestaurantExpanded, setIsRestaurantExpanded] = useState(false);

  const metricButtons = [
    { id: 'rent', label: '1. Rent Level', icon: Home },
    { id: 'transit', label: '2. Transportation & Hubs', icon: Train },
    { id: 'cuisine', label: '3. International Cuisine %', icon: Utensils },
    { id: 'fiber', label: '4. Fiber Internet', icon: Wifi },
    { id: 'coffee', label: '5. Flat White €', icon: Coffee }
  ];

  // Permanent BVG Yellow Frame styling for the 5 Map Metric buttons
  const getMetricButtonClasses = (isActive) =>
    isActive
      ? 'bg-bvg-yellow text-bvg-dark border-yellow-200 ring-2 ring-bvg-yellow/45 shadow-lg shadow-bvg-yellow/25'
      : 'bg-[#262938] text-amber-100 border-bvg-yellow/40 hover:bg-bvg-yellow/20 hover:text-white';

  const { districts_lifestyle, rentals_by_room } = analyticsData;

  // Build combined dataset mapped with coordinates, scores, vibes, and 6-Station Transit Times
  const allDistrictData = enrichDistrictData({
    districtsLifestyle: districts_lifestyle,
    rentalsByRoom: rentals_by_room,
    vibesData,
    districtCoordinates: DISTRICT_COORDINATES,
    districtScores: DISTRICT_SCORES
  });

  // Apply Zone A (Inside Ringbahn) / Zone B (Outer Ring) filter
  const districtMapData = allDistrictData.filter(d => {
    if (ringFilter === 'inside') return d.inside_ringbahn;
    if (ringFilter === 'outer') return !d.inside_ringbahn;
    return true;
  });

  // Dynamic visual styling helper with distinct 4-tier relative scales (Green, Yellow, Orange, Red)
  const getDistrictMarkerStyle = (item) => getMarkerStyle(item, selectedMetric, selectedRoomFilter, allDistrictData);

  return (
    <div className="bg-[#15151D] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Top Header & Ringbahn Zone Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-black text-white tracking-tight">
              Berlin District Map & Price Analytics
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-bvg-yellow text-bvg-dark uppercase">
              22 Districts Live
            </span>
          </div>
        </div>

        {/* Ringbahn Zone Slicer - Zero-scroll 3-col fit on mobile, single row on desktop */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 bg-bvg-gray/50 px-2.5 sm:px-3 py-1.5 rounded-xl border border-white/10 w-full lg:w-auto">
          <span className="text-[11px] sm:text-xs text-gray-300 font-semibold flex items-center space-x-1.5 whitespace-nowrap flex-shrink-0">
            <Compass className="w-3.5 h-3.5 text-bvg-yellow" />
            <span>Filter by Ring:</span>
          </span>
          <div className="grid grid-cols-3 sm:flex sm:flex-nowrap gap-1.5 w-full sm:w-auto">
            <button
              onClick={() => setRingFilter('all')}
              className={`text-[11px] sm:text-xs px-2 sm:px-2.5 py-1.5 rounded-md font-bold transition-metro whitespace-nowrap text-center cursor-pointer ${
                ringFilter === 'all'
                  ? 'bg-bvg-yellow text-bvg-dark shadow'
                  : 'bg-white/10 text-gray-200 hover:text-white'
              }`}
            >
              <span className="sm:hidden">All (22)</span>
              <span className="hidden sm:inline">All (22 Kieze)</span>
            </button>
            <button
              onClick={() => setRingFilter('inside')}
              className={`text-[11px] sm:text-xs px-2 sm:px-2.5 py-1.5 rounded-md font-bold transition-metro whitespace-nowrap text-center cursor-pointer ${
                ringFilter === 'inside'
                  ? 'bg-bvg-yellow text-bvg-dark shadow'
                  : 'bg-white/10 text-gray-200 hover:text-white'
              }`}
            >
              <span className="sm:hidden">Ring (Zone A)</span>
              <span className="hidden sm:inline">Inside Ring (Zone A)</span>
            </button>
            <button
              onClick={() => setRingFilter('outer')}
              className={`text-[11px] sm:text-xs px-2 sm:px-2.5 py-1.5 rounded-md font-bold transition-metro whitespace-nowrap text-center cursor-pointer ${
                ringFilter === 'outer'
                  ? 'bg-bvg-yellow text-bvg-dark shadow'
                  : 'bg-white/10 text-gray-200 hover:text-white'
              }`}
            >
              <span className="sm:hidden">Outer (Zone B)</span>
              <span className="hidden sm:inline">Outer Ring (Zone B)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Direct Map Controls Bar - Zero-scroll wrapped fit on mobile, single row on desktop */}
      <div className="bg-bvg-gray/40 p-2.5 sm:p-3.5 rounded-xl border border-white/10 space-y-2 sm:space-y-2.5">
        {/* 5 Master Categories */}
        <div className="flex flex-wrap md:flex-nowrap items-center gap-1.5 sm:gap-2 p-1.5 rounded-xl border-2 border-bvg-yellow/55 bg-bvg-yellow/[0.04]">
          {metricButtons.map((btn) => {
            const Icon = btn.icon;
            const isActive = selectedMetric === btn.id;
            return (
              <button
                key={btn.id}
                onClick={() => setSelectedMetric(btn.id)}
                className={`flex-auto inline-flex items-center justify-center space-x-1 sm:space-x-1.5 px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-xs lg:text-[13px] xl:text-sm font-extrabold transition-metro cursor-pointer min-h-[38px] sm:min-h-[44px] border-2 whitespace-nowrap ${getMetricButtonClasses(isActive)}`}
              >
                <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 flex-shrink-0" />
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Room Category Slicer (Synced identically with Power BI Emerald/Cyan/Fuchsia, 3-col fit on mobile, single row on desktop) */}
        {selectedMetric === 'rent' && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 pt-0.5">
            <span className="text-[11px] sm:text-xs text-gray-300 font-bold whitespace-nowrap flex-shrink-0">Room Type:</span>
            <div className="grid grid-cols-3 sm:flex sm:flex-nowrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
              {[
                {
                  id: 'WG Room',
                  label: 'WG Room',
                  shortLabel: 'WG Room',
                  active: 'bg-emerald-400 text-[#0B0C12] border-emerald-200 ring-2 ring-emerald-400/50 shadow-lg shadow-emerald-500/30',
                  inactive: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/55 hover:bg-emerald-500/35 hover:text-white'
                },
                {
                  id: '1-Room Studio (1+0)',
                  label: '1-Room Studio (1+0)',
                  shortLabel: 'Studio (1+0)',
                  active: 'bg-cyan-400 text-[#0B0C12] border-cyan-200 ring-2 ring-cyan-400/50 shadow-lg shadow-cyan-500/30',
                  inactive: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/55 hover:bg-cyan-500/35 hover:text-white'
                },
                {
                  id: '1-Bedroom Flat (1+1 / 1+2)',
                  label: '1-Bedroom Flat (1+1 / 1+2)',
                  shortLabel: '1-Bed Flat',
                  active: 'bg-fuchsia-400 text-[#0B0C12] border-fuchsia-200 ring-2 ring-fuchsia-400/50 shadow-lg shadow-fuchsia-500/30',
                  inactive: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/55 hover:bg-fuchsia-500/35 hover:text-white'
                }
              ].map((room) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoomFilter(room.id)}
                  className={`text-[11px] sm:text-sm px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-extrabold transition-metro border-2 cursor-pointer min-h-[38px] sm:min-h-[44px] text-center whitespace-nowrap ${
                    selectedRoomFilter === room.id ? room.active : room.inactive
                  }`}
                >
                  <span className="sm:hidden">{room.shortLabel}</span>
                  <span className="hidden sm:inline">{room.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Grid: Leaflet Map & Interactive District Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Leaflet Map Canvas (col-span-2) - isolate keeps map z-indices strictly below sticky header & modals */}
        <div className="lg:col-span-2 h-[560px] rounded-xl overflow-hidden border border-white/10 relative isolate z-0 shadow-inner">
          <MapContainer
            center={[52.5150, 13.4050]}
            zoom={11}
            scrollWheelZoom={true}
            className="w-full h-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* S41/S42 Ringbahn Landmark Outline */}
            <Polyline
              positions={RINGBAHN_COORDINATES}
              pathOptions={{
                color: '#E30613',
                weight: 3.5,
                dashArray: '6, 6',
                opacity: 0.85
              }}
            >
              <Tooltip sticky direction="center">
                <span className="font-bold text-xs text-red-600">S41/S42 Ringbahn (Zone A Boundary)</span>
              </Tooltip>
            </Polyline>

            {/* Night Metro Lines Overlay */}
            {showNightTransit && NIGHT_TRANSIT_LINES.map((line) => (
              <Polyline
                key={line.id}
                positions={line.coords}
                pathOptions={{
                  color: line.color,
                  weight: 4,
                  opacity: 0.9
                }}
              >
                <Tooltip sticky direction="center">
                  <span className="font-bold text-xs">{line.name}</span>
                </Tooltip>
              </Polyline>
            ))}

            {/* 6 Major Hub Station Markers */}
            {MAJOR_STATIONS.map((st) => (
              <CircleMarker
                key={st.id}
                center={st.coords}
                radius={7}
                pathOptions={{
                  fillColor: '#1e293b',
                  color: '#f59e0b',
                  weight: 3,
                  fillOpacity: 1
                }}
              >
                <Tooltip direction="top" offset={[0, -5]}>
                  <div className="text-xs font-black text-gray-900">
                    🚉 {st.name} ({st.short})
                    <div className="text-[10px] font-normal text-gray-600">{st.role}</div>
                  </div>
                </Tooltip>
              </CircleMarker>
            ))}

            {/* District Circular Markers */}
            {districtMapData.map((d) => {
              const style = getDistrictMarkerStyle(d);

              return (
                <CircleMarker
                  key={d.district_id}
                  center={d.coords}
                  radius={style.radius}
                  pathOptions={style}
                  eventHandlers={{
                    click: () => {
                      setActiveDistrict(d);
                      setIsRestaurantExpanded(false);
                      if (window.innerWidth < 1024) {
                        const el = document.getElementById('district-detail-card');
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }
                      }
                    },
                  }}
                >
                  <Tooltip permanent={false} direction="top" offset={[0, -10]}>
                    <div className="text-xs font-bold text-gray-900 min-w-[140px] py-0.5">
                      <div className="font-black text-sm text-gray-900">{d.district_name}</div>
                      <div className="text-xs font-semibold text-gray-700 mt-0.5">
                        {selectedRoomFilter === 'WG Room'
                          ? `WG Room: €${d.rent_wg}`
                          : selectedRoomFilter === '1-Room Studio (1+0)'
                          ? `Studio (1+0): €${d.rent_studio}`
                          : `1-Bed Flat: €${d.rent_flat}`}
                      </div>
                    </div>
                  </Tooltip>
                </CircleMarker>
              );
            })}
          </MapContainer>

          {/* Top-Right Floating Control: 24h Transportation Routes Button (contained inside map stacking context) */}
          <div className="absolute top-3 right-3 z-[450]">
            <button
              onClick={() => setShowNightTransit(!showNightTransit)}
              className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-metro border flex items-center space-x-1.5 shadow-xl backdrop-blur-md cursor-pointer ${
                showNightTransit
                  ? 'bg-blue-600 text-white border-blue-400 shadow-blue-500/20'
                  : 'bg-[#1A1A24]/90 text-gray-200 border-white/20 hover:text-white hover:bg-[#1A1A24] hover:border-bvg-yellow/50'
              }`}
            >
              <Train className="w-3.5 h-3.5 text-blue-400" />
              <span>{showNightTransit ? '24h Routes Active' : '24h Transportation Routes'}</span>
            </button>
          </div>

          {/* Map Overlay Quick Legend */}
          <div className="absolute bottom-3 left-3 bg-bvg-dark/95 backdrop-blur-md border border-white/10 p-2.5 rounded-lg text-xs z-[450] text-gray-200 shadow-xl">
            <div className="text-[10px] font-bold uppercase text-gray-400 mb-1 flex items-center justify-between">
              <span>{selectedMetric === 'transit' ? 'Transit Speed to Hubs' : selectedMetric === 'rent' ? '4-Tier Relative Scale (25% Quartiles)' : '4-Tier Relative Scale'}</span>
              <span className="text-[9px] text-amber-400 font-bold ml-2">
                🚉 6 Main Hubs Pinned
              </span>
            </div>
            <div className="flex items-center space-x-3 text-[11px]">
              <div className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></span>
                <span className="text-emerald-400 font-medium">
                  {selectedMetric === 'transit' ? '< 12 mins (Ultra Fast)' : selectedMetric === 'fiber' ? 'Top Speed' : selectedMetric === 'rent' ? 'Affordable (Lowest 25%)' : 'Low/Value'}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]"></span>
                <span className="text-yellow-400 font-medium">
                  {selectedMetric === 'transit' ? '14-18 mins' : selectedMetric === 'rent' ? 'Moderate (25-50%)' : 'Moderate'}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]"></span>
                <span className="text-orange-400 font-medium">
                  {selectedMetric === 'transit' ? '20-24 mins' : selectedMetric === 'rent' ? 'High (50-75%)' : 'High'}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#dc2626]"></span>
                <span className="text-red-400 font-medium">
                  {selectedMetric === 'transit' ? '25+ mins' : selectedMetric === 'rent' ? 'Premium (Top 25%)' : 'High / Premium'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* District Detail Card (Right Side) */}
        <div id="district-detail-card" className="bg-bvg-gray/40 border border-white/10 rounded-xl p-5 flex flex-col justify-between space-y-4 scroll-mt-20">
          {activeDistrict ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {activeDistrict.district_name}
                </h3>

                {/* Vibe Tags Badge Row */}
                <div className="flex flex-wrap gap-1.5 pt-2.5">
                  {activeDistrict.vibe_tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] bg-white/5 border border-white/10 text-bvg-yellow px-2 py-0.5 rounded-md font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 text-xs">
                {/* 1. TOP: Average Monthly Rent (All-in) */}
                <div className="bg-bvg-dark/80 p-3.5 rounded-xl border border-bvg-yellow/25 space-y-2">
                  <div className="font-bold text-gray-200 flex items-center justify-between">
                    <span>Average Monthly Rent (All-in)</span>
                    <Home className="w-4 h-4 text-bvg-yellow" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center pt-1 font-mono">
                    <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                      <div className="text-[10px] text-gray-400 uppercase">WG Room</div>
                      <div className="text-sm font-black text-white mt-0.5">€{activeDistrict.rent_wg}</div>
                    </div>
                    <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                      <div className="text-[10px] text-gray-400 uppercase">Studio (1+0)</div>
                      <div className="text-sm font-black text-white mt-0.5">€{activeDistrict.rent_studio}</div>
                    </div>
                    <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                      <div className="text-[10px] text-gray-400 uppercase">1-Bed Flat</div>
                      <div className="text-sm font-black text-white mt-0.5">€{activeDistrict.rent_flat}</div>
                    </div>
                  </div>
                </div>

                {/* 2. Restaurant Features (Expanded space + Show more toggle) */}
                <div className="bg-bvg-dark/80 p-3.5 rounded-xl border border-white/10 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="w-7 h-7 rounded-lg bg-bvg-yellow/15 border border-bvg-yellow/30 flex items-center justify-center flex-shrink-0">
                        <Utensils className="w-4 h-4 text-bvg-yellow" />
                      </span>
                      <div>
                        <div className="font-extrabold text-sm text-white">Restaurant Features</div>
                        <div className="text-[11px] text-gray-400">
                          %{activeDistrict.foreign_cuisine_pct} International • {activeDistrict.total_verified_restaurants || '120+'} Verified Venues
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs bg-white/5 p-3 rounded-lg border border-white/5 space-y-2 leading-relaxed">
                    <div>
                      <span className="text-gray-400 font-semibold">Primary Cuisine: </span>
                      <span className="text-bvg-yellow font-bold">{activeDistrict.primary_cuisine}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold">Famous Specialties: </span>
                      <span className={`text-white font-medium ${!isRestaurantExpanded ? 'line-clamp-2' : ''}`}>
                        {activeDistrict.famous_specialty}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold">Food &amp; Street Hotspot: </span>
                      <span className="text-amber-200 font-medium">{activeDistrict.top_street_hotspot}</span>
                    </div>

                    {isRestaurantExpanded && (
                      <div className="pt-2 mt-1 border-t border-white/10 space-y-1.5 text-[11px]">
                        {activeDistrict.secondary_cuisine && (
                          <div>
                            <span className="text-gray-400 font-semibold">Secondary Scene: </span>
                            <span className="text-gray-200">{activeDistrict.secondary_cuisine}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-gray-300 pt-0.5">
                          <span>International vs. German Mix:</span>
                          <span className="font-mono font-bold text-white">
                            {activeDistrict.foreign_cuisine_pct}% / {activeDistrict.german_cuisine_pct ?? (100 - activeDistrict.foreign_cuisine_pct)}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-gray-300">
                          <span>Avg. Flat White Price:</span>
                          <span className="font-mono font-bold text-bvg-yellow">€{activeDistrict.flat_white_price_eur.toFixed(2)}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsRestaurantExpanded(prev => !prev)}
                    className="w-full py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-bvg-yellow/40 text-[11px] font-bold text-bvg-yellow flex items-center justify-center space-x-1.5 transition-metro cursor-pointer"
                  >
                    <span>{isRestaurantExpanded ? 'Show Less Dining Details' : 'View Full Restaurant & Dining Details'}</span>
                    {isRestaurantExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* 3. Late Night Spätis (No Fiber card) */}
                <div className="bg-bvg-dark/80 p-3 rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-8 h-8 rounded-lg bg-bvg-yellow/10 border border-bvg-yellow/25 flex items-center justify-center">
                      <Store className="w-4 h-4 text-bvg-yellow" />
                    </span>
                    <div>
                      <div className="text-[11px] text-gray-400 font-semibold">Late Night Spätis</div>
                      <div className="text-base font-black text-white">{activeDistrict.spati_count} Spätis</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-white/5 text-gray-300 border border-white/10">
                    24/7 Kiez Supply
                  </span>
                </div>

                {/* 4. BOTTOM: Anmeldung Wait & Rental Competition */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-bvg-dark/80 p-3 rounded-xl border border-white/10">
                    <div className="text-[10px] text-gray-400 flex items-center justify-between">
                      <span>Anmeldung Wait</span>
                      <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-sm font-extrabold text-white mt-1">
                      ~{activeDistrict.anmeldung_weeks} Weeks
                    </div>
                    <div className="text-[10px] text-emerald-400 font-medium">
                      Ease Score: {activeDistrict.anmeldung_ease}/5
                    </div>
                  </div>

                  <div className="bg-bvg-dark/80 p-3 rounded-xl border border-white/10">
                    <div className="text-[10px] text-gray-400 flex items-center justify-between">
                      <span>Rental Competition</span>
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <div className="text-sm font-extrabold text-white mt-1">
                      {activeDistrict.hunting_difficulty} / 5
                    </div>
                    <div className="text-[10px] text-amber-400 font-medium">
                      {activeDistrict.hunting_difficulty_label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400 space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-bvg-yellow">
                <Navigation className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-sm">Select a District on the Map</h4>
              <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                Click any circle marker to view average rents, restaurant features, late-night Späti count, and Anmeldung / rental competition metrics.
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-white/5 text-[10px] text-gray-500">
            Click any district marker to inspect local rents and neighborhood profile.
          </div>
        </div>
      </div>
    </div>
  );
}
