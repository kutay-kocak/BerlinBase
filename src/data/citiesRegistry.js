// CityBase Multi-City Registry (designed for lightweight <30 MB multi-city scaling)

export const ACTIVE_CITIES = [
  {
    id: 'berlin',
    brandName: 'BerlinBase',
    cityName: 'Berlin',
    country: 'Germany',
    flag: '🇩🇪',
    status: 'live',
    accentColor: '#F0D722',
    tagline: '22 Districts • Trap-Free Rent Map • 30-Category Travel Planner',
    highlights: [
      '22 Core & Outer Districts',
      '16 Museums + 6 Open-Air Cinemas',
      'Living Cost & DB Ticket Simulator',
      'Smart 1–10 Day Route Planner'
    ]
  }
];

export const UPCOMING_CITIES = [
  {
    id: 'amsterdam',
    brandName: 'AmsterdamBase',
    cityName: 'Amsterdam',
    country: 'Netherlands',
    flag: '🇳🇱',
    accentClass: 'text-sky-400 border-sky-400/35 bg-sky-500/10',
    barClass: 'bg-sky-400',
    baseVotes: 142,
    preview: 'Canal belt vs. Noord rents, OV-chipkaart costs, museums & bike routes'
  },
  {
    id: 'barcelona',
    brandName: 'BarcelonaBase',
    cityName: 'Barcelona',
    country: 'Spain',
    flag: '🇪🇸',
    accentClass: 'text-amber-400 border-amber-400/35 bg-amber-500/10',
    barClass: 'bg-amber-400',
    baseVotes: 131,
    preview: 'Eixample & Gràcia living budgets, NIE/empadronamiento tips & beach itineraries'
  },
  {
    id: 'munich',
    brandName: 'MunichBase',
    cityName: 'Munich',
    country: 'Germany',
    flag: '🇩🇪',
    accentClass: 'text-blue-400 border-blue-400/35 bg-blue-500/10',
    barClass: 'bg-blue-400',
    baseVotes: 118,
    preview: 'MVV transit zones, WG rent reality, Isar spots & Alps day trips'
  },
  {
    id: 'vienna',
    brandName: 'ViennaBase',
    cityName: 'Vienna',
    country: 'Austria',
    flag: '🇦🇹',
    accentClass: 'text-rose-400 border-rose-400/35 bg-rose-500/10',
    barClass: 'bg-rose-400',
    baseVotes: 104,
    preview: '€365 annual transit pass, district rent map, Meldezettel & coffeehouse routes'
  },
  {
    id: 'prague',
    brandName: 'PragueBase',
    cityName: 'Prague',
    country: 'Czechia',
    flag: '🇨🇿',
    accentClass: 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10',
    barClass: 'bg-emerald-400',
    baseVotes: 96,
    preview: 'Vinohrady vs. Karlín living costs, tram hubs, viewpoints & local food'
  },
  {
    id: 'lisbon',
    brandName: 'LisbonBase',
    cityName: 'Lisbon',
    country: 'Portugal',
    flag: '🇵🇹',
    accentClass: 'text-teal-400 border-teal-400/35 bg-teal-500/10',
    barClass: 'bg-teal-400',
    baseVotes: 89,
    preview: 'NIF setup guide, Alfama to Príncipe Real rents, Tram 28 & coastal day trips'
  }
];
