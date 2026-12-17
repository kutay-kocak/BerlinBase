// CityBase Multi-City Registry — Standardized Global Schema v1.0
// Designed for lightweight <30 MB scaling across Europe, Americas, and Asia.

import { CITY_SCHEMA_VERSION, CURRENCIES } from '../utils/cityConfig';

export const APP_IDENTITY = {
  storeTitle: 'CityBase — Travel & City Guide',
  packageId: 'app.citybase.guide',
  schemaVersion: CITY_SCHEMA_VERSION,
};

// Standardized main module tabs shared across every CityBase city guide
export const STANDARD_CITY_TABS = [
  { id: 'explore', label: 'Explore & Vibe', iconName: 'Compass', lineColor: 'yellow' },
  { id: 'apps', label: 'Apps & Life Hacks', iconName: 'Smartphone', lineColor: 'cyan' },
  { id: 'map', label: 'Map & Price Analytics', iconName: 'MapPin', lineColor: 'emerald' },
  { id: 'planner', label: 'Plan Your Travel', iconName: 'Calendar', lineColor: 'orange' },
];

export const ACTIVE_CITIES = [
  {
    id: 'berlin',
    schemaVersion: CITY_SCHEMA_VERSION,
    brandName: 'BerlinBase',
    cityName: 'Berlin',
    country: 'Germany',
    region: 'Europe',
    flag: '🇩🇪',
    status: 'live',
    locale: 'de-DE',
    currency: CURRENCIES.EUR,
    accentColor: '#F0D722',
    tagline: '22 Districts • Trap-Free Rent Map • 30-Category Travel Planner',
    mapConfig: {
      center: [52.52, 13.405],
      zoom: 11,
    },
    transitPass: {
      name: 'DB Deutschlandticket',
      provider: 'DB Official',
      getMonthlyPrice: (year = new Date().getFullYear()) => (year >= 2026 ? 63 : year === 2025 ? 58 : 49),
      notePrefix: 'Auto-indexed from Deutsche Bahn',
    },
    livingCostDefaults: {
      defaultNetIncome: 2500,
      minIncome: 1200,
      maxIncome: 6500,
      step: 100,
      presets: [1500, 2800, 4500],
      fixedUtilitiesCost: 135,
      diningCosts: {
        budget: 280,
        balanced: 420,
        foodie: 620,
      },
    },
    roomCategories: ['WG Room', '1-Room Studio (1+0)', '1-Bedroom Flat (1+1 / 1+2)'],
    tabs: STANDARD_CITY_TABS,
    dataSources: {
      analytics: 'berlinbase_master_analytics.json',
      museums: 'berlin_museums.json',
      cinemas: 'berlin_open_air_cinemas.json',
      geo: 'districtGeoData.js',
    },
  },
];

export const UPCOMING_CITIES = [
  {
    id: 'amsterdam',
    schemaVersion: CITY_SCHEMA_VERSION,
    brandName: 'AmsterdamBase',
    cityName: 'Amsterdam',
    country: 'Netherlands',
    region: 'Europe',
    flag: '🇳🇱',
    currency: CURRENCIES.EUR,
    accentClass: 'text-sky-400 border-sky-400/35 bg-sky-500/10',
    preview: 'Canal belt vs. Noord rents, OV-chipkaart costs, museums & bike routes',
  },
  {
    id: 'barcelona',
    schemaVersion: CITY_SCHEMA_VERSION,
    brandName: 'BarcelonaBase',
    cityName: 'Barcelona',
    country: 'Spain',
    region: 'Europe',
    flag: '🇪🇸',
    currency: CURRENCIES.EUR,
    accentClass: 'text-amber-400 border-amber-400/35 bg-amber-500/10',
    preview: 'Eixample & Gràcia living budgets, NIE/empadronamiento tips & beach itineraries',
  },
  {
    id: 'munich',
    schemaVersion: CITY_SCHEMA_VERSION,
    brandName: 'MunichBase',
    cityName: 'Munich',
    country: 'Germany',
    region: 'Europe',
    flag: '🇩🇪',
    currency: CURRENCIES.EUR,
    accentClass: 'text-blue-400 border-blue-400/35 bg-blue-500/10',
    preview: 'MVV transit zones, WG rent reality, Isar spots & Alps day trips',
  },
  {
    id: 'vienna',
    schemaVersion: CITY_SCHEMA_VERSION,
    brandName: 'ViennaBase',
    cityName: 'Vienna',
    country: 'Austria',
    region: 'Europe',
    flag: '🇦🇹',
    currency: CURRENCIES.EUR,
    accentClass: 'text-rose-400 border-rose-400/35 bg-rose-500/10',
    preview: '€365 annual transit pass, district rent map, Meldezettel & coffeehouse routes',
  },
  {
    id: 'prague',
    schemaVersion: CITY_SCHEMA_VERSION,
    brandName: 'PragueBase',
    cityName: 'Prague',
    country: 'Czechia',
    region: 'Europe',
    flag: '🇨🇿',
    currency: CURRENCIES.CZK,
    accentClass: 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10',
    preview: 'Vinohrady vs. Karlín living costs, tram hubs, viewpoints & local food',
  },
  {
    id: 'lisbon',
    schemaVersion: CITY_SCHEMA_VERSION,
    brandName: 'LisbonBase',
    cityName: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    flag: '🇵🇹',
    currency: CURRENCIES.EUR,
    accentClass: 'text-teal-400 border-teal-400/35 bg-teal-500/10',
    preview: 'NIF setup guide, Alfama to Príncipe Real rents, Tram 28 & coastal day trips',
  },
];

export function getActiveCityConfig(cityId = 'berlin') {
  return ACTIVE_CITIES.find((c) => c.id === cityId) || ACTIVE_CITIES[0];
}
