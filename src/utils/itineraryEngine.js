import { DISTRICT_CLUSTERS, BERLIN_EVENTS } from '../data/itinerary/itineraryCatalog.js';
import { parseTravelPreferences } from './preferenceMatcher.js';

const SOBER_EVENING_SPOTS = {
  mitte: {
    name: 'Tadshikische Teestube & Spree Promenade',
    area: 'Mitte (Oranienburger Str.)',
    price: '€€',
    note: 'Alcohol-free historic tea salon with samovar brews, followed by an evening walk along the Spree',
    mapQuery: 'Tadshikische Teestube Berlin',
    indoor: true
  },
  kreuzberg: {
    name: 'Companion Tea & Landwehr Canal Sunset Walk',
    area: 'Kreuzberg (Maybachufer)',
    price: '€€',
    note: 'Direct-trade artisanal tea bar and cheesecake stop paired with a scenic canal stroll',
    mapQuery: 'Companion Coffee Berlin',
    indoor: true
  },
  friedrichshain: {
    name: 'Holzmarkt 25 Riverside Terrace & Artisan Bakery',
    area: 'Friedrichshain (Spree Waterfront)',
    price: '€',
    note: 'Creative wooden riverside village offering craft sodas, specialty teas, and Spree sunset views',
    mapQuery: 'Holzmarkt 25 Berlin',
    indoor: true
  },
  prenzlauer_berg: {
    name: 'Kollwitzplatz Artisan Gelato & Water Tower Walk',
    area: 'Prenzlauer Berg',
    price: '€',
    note: 'Relaxed alcohol-free evening around historic Wasserturm and leafy Kollwitzkiez cafés',
    mapQuery: 'Kollwitzplatz Berlin',
    indoor: true
  }
};

const ARCHITECTURE_HIGHLIGHTS = {
  mitte: {
    name: 'Neue Nationalgalerie (Mies van der Rohe — Bauhaus Icon)',
    area: 'Mitte / Kulturforum',
    mapQuery: 'Neue Nationalgalerie Berlin',
    detail: 'Bauhaus & modernist glass-and-steel architectural icon designed by Ludwig Mies van der Rohe.'
  },
  kreuzberg: {
    name: 'Jewish Museum Berlin (Daniel Libeskind Architecture)',
    area: 'Kreuzberg',
    mapQuery: 'Jewish Museum Berlin',
    detail: 'Iconic zinc-clad deconstructivist architecture featuring the dramatic Memory Void & Garden of Exile.'
  },
  friedrichshain: {
    name: 'Karl-Marx-Allee & Kino International (Post-War Modernism)',
    area: 'Friedrichshain',
    mapQuery: 'Karl Marx Allee Berlin',
    detail: 'Monumental 1950s–60s architectural boulevard blending classicist and mid-century modernist facades.'
  },
  prenzlauer_berg: {
    name: 'Kulturbrauerei Historic Brick Brewery Architecture',
    area: 'Prenzlauer Berg',
    mapQuery: 'Kulturbrauerei Berlin',
    detail: 'Preserved 19th-century red-brick industrial architecture transformed into cultural courtyards.'
  }
};

// Real Berlin specialty venues injected for targeted user preferences (30-category engine)
const TARGETED_VENUES = {
  vintage_thrift: {
    mitte: { name: 'Humana Vintage & Picknweight (Mitte)', area: 'Mitte (Alte Schönhauser Str.)', price: '€€', detail: 'Curated vintage kilo shops & iconic multi-floor Berlin thrift treasure hunting.', mapQuery: 'Picknweight Mitte Berlin' },
    kreuzberg: { name: 'Colors Kleidermarkt & Nowkoelln Vintage', area: 'Kreuzberg (Bergmannstr.)', price: '€', detail: 'Classic Kreuzberg vintage clothing loft & Bergmannkiez second-hand boutiques.', mapQuery: 'Bergmannstraße Vintage Berlin' },
    friedrichshain: { name: 'Humana Flagship (Frankfurter Tor) & RAW Flea Market', area: 'Friedrichshain', price: '€', detail: 'Europe’s largest 5-story vintage department store paired with RAW/Boxi flea market stroll.', mapQuery: 'Humana Frankfurter Tor Berlin' },
    prenzlauer_berg: { name: 'Mauerpark Flea Market & Arkonaplatz Antiques', area: 'Prenzlauer Berg', price: '€', detail: 'Berlin’s legendary vintage, mid-century lamps & analog flea market corridor.', mapQuery: 'Mauerpark Flohmarkt Berlin' }
  },
  vinyl_records: {
    mitte: { name: 'Dussmann Vinyl Dept & Melting Point Records', area: 'Mitte', price: '€€', detail: 'Massive vinyl cellar plus curated electronic & funk second-hand crates.', mapQuery: 'Dussmann das KulturKaufhaus Berlin' },
    kreuzberg: { name: 'Hard Wax & Space Hall Records', area: 'Kreuzberg', price: '€€', detail: 'World-famous Berlin techno/dub vinyl institution & legendary 2-floor record store.', mapQuery: 'Hard Wax Berlin' },
    friedrichshain: { name: 'Bikini Waxx & Boxhagener Vinyl Stalls', area: 'Friedrichshain', price: '€€', detail: 'Dig for rare house, techno, jazz & indie pressings around Boxhagener Platz.', mapQuery: 'Boxhagener Platz Berlin' },
    prenzlauer_berg: { name: 'Oye Records (Oderberger Str.)', area: 'Prenzlauer Berg', price: '€€', detail: 'Beloved independent Berlin record shop known for house, disco, hip-hop & rare grooves.', mapQuery: 'Oye Records Berlin' }
  },
  jazz_live_music: {
    mitte: { name: 'b-flat Acoustic Music & Jazz Club', area: 'Mitte (Dircksenstr.)', price: '€€', detail: 'Berlin’s iconic live jazz club hosting nightly quartets, acoustic sets & jam sessions.', mapQuery: 'b-flat Jazz Club Berlin' },
    kreuzberg: { name: 'Yorckschlösschen Live Jazz & Blues', area: 'Kreuzberg (Yorckstr.)', price: '€€', detail: 'Historic wooden jazz pub & beer garden famous for live swing, jazz & blues nights.', mapQuery: 'Yorckschlösschen Berlin' },
    friedrichshain: { name: 'Kantine am Berghain / Urban Spree Live Stage', area: 'Friedrichshain', price: '€€', detail: 'Intimate post-industrial live concerts, indie gigs & experimental live sets.', mapQuery: 'Urban Spree Berlin' },
    prenzlauer_berg: { name: 'Donau115 / Kulturbrauerei Live Sessions', area: 'Prenzlauer Berg', price: '€€', detail: 'Cozy neighborhood live music & acoustic sessions inside historic brick halls.', mapQuery: 'Kulturbrauerei Berlin' }
  },
  wellness_spa: {
    mitte: { name: 'Vabali Spa Berlin (Balinese Thermal Retreat)', area: 'Mitte (Near Hauptbahnhof)', price: '€€€', detail: 'Serene Balinese-inspired sauna village, heated outdoor pools & silent relaxation decks.', mapQuery: 'Vabali Spa Berlin' },
    kreuzberg: { name: 'Liquidrom Thermal Bath & Underwater Music Dome', area: 'Kreuzberg (Möckernstr.)', price: '€€€', detail: 'Iconic dark concrete dome with warm saltwater pool, ambient underwater music & saunas.', mapQuery: 'Liquidrom Berlin' },
    neukoelln: { name: 'Stadtbad Neukölln (Historic Neo-Classical Thermal Bath)', area: 'Neukölln (Ganghoferstr.)', price: '€€', detail: 'Grand 1914 Roman-style mosaic swimming halls, Finnish sauna & tranquil steam rooms.', mapQuery: 'Stadtbad Neukölln Berlin' }
  },
  food_markets_street: {
    mitte: { name: 'Arminiusmarkthalle (Historic Food Hall)', area: 'Mitte (Moabit)', price: '€€', detail: '1891 market hall packed with global street food kitchens, craft beer & fresh produce.', mapQuery: 'Arminiusmarkthalle Berlin' },
    kreuzberg: { name: 'Markthalle Neun (Berlin’s Iconic Food Hall)', area: 'Kreuzberg (Eisenbahnstr.)', price: '€€', detail: 'Artisan bakeries, handmade pasta, local cheese & legendary Street Food Thursday.', mapQuery: 'Markthalle Neun Berlin' },
    bergmannkiez: { name: 'Marheineke Markthalle (Bergmannkiez)', area: 'Kreuzberg (Marheinekeplatz)', price: '€€', detail: 'Beloved local market hall with Mediterranean tapas, organic bakeries & fresh pasta.', mapQuery: 'Marheineke Markthalle Berlin' }
  },
  asian_global_dining: {
    mitte: { name: 'Cocolo Ramen (Gipsstraße) & Wen Cheng Noodles', area: 'Mitte', price: '€€', detail: 'Authentic hand-pulled Biang Biang noodles & cult-favorite tonkotsu/veggie ramen.', mapQuery: 'Cocolo Ramen Mitte Berlin' },
    kreuzberg: { name: 'Cocolo Ramen X-Berg & Umami Vietnamese', area: 'Kreuzberg', price: '€€', detail: 'Steaming canal-side ramen bowls, fresh pho & fragrant Vietnamese small plates.', mapQuery: 'Cocolo Ramen Kreuzberg Berlin' },
    friedrichshain: { name: 'Chay Village (Vegan Asian) & 1990 Vegan Living', area: 'Friedrichshain (Boxhagener)', price: '€€', detail: 'Berlin’s signature Vietnamese vegan tapas, dumplings & aromatic pho bowls.', mapQuery: '1990 Vegan Living Berlin' },
    prenzlauer_berg: { name: 'Wen Cheng Hand-Pulled Noodles (Schönhauser Allee)', area: 'Prenzlauer Berg', price: '€€', detail: 'Cult-famous chili oil hand-pulled noodles with crispy tofu or braised beef.', mapQuery: 'Wen Cheng Schönhauser Allee Berlin' }
  },
  wine_rooftop_bars: {
    mitte: { name: 'Monkey Bar / Ora Natural Wine', area: 'Mitte / Tiergarten', price: '€€€', detail: 'Panoramic city skyline rooftop drinks or candlelit historic pharmacy wine bar.', mapQuery: 'Monkey Bar Berlin' },
    kreuzberg: { name: 'JAJA Naked Wine & Klunkerkranich Rooftop', area: 'Kreuzberg / Neukölln', price: '€€', detail: 'Natural French/German wines & Berlin’s legendary parking-deck sunset rooftop garden.', mapQuery: 'Klunkerkranich Berlin' }
  },
  bookshops_coworking: {
    mitte: { name: 'Dussmann das KulturKaufhaus & St. Oberholz', area: 'Mitte', price: '€', detail: '5-floor legendary Berlin bookstore (open late) & Berlin’s original laptop-friendly café.', mapQuery: 'Dussmann das KulturKaufhaus Berlin' },
    kreuzberg: { name: 'Shakespeare & Sons (Books & Fresh Bagels)', area: 'Friedrichshain / Kreuzberg', price: '€', detail: 'Cozy English-language indie bookshop paired with freshly baked Montreal bagels & coffee.', mapQuery: 'Shakespeare and Sons Berlin' }
  },
  queer_lgbtq: {
    mitte: { name: 'Schwules Museum (Queer History & Art)', area: 'Tiergarten / Mitte', price: '€', detail: 'One of the world’s largest museums dedicated to LGBTQ+ history, art & Berlin club heritage.', mapQuery: 'Schwules Museum Berlin' },
    kreuzberg: { name: 'SO36 & Oranienstraße Queer Kiez Walk', area: 'Kreuzberg', price: '€', detail: 'Iconic queer-welcoming cultural hub, indie bookshops & historic community bars.', mapQuery: 'SO36 Berlin' }
  },
  opera_classical: {
    mitte: { name: 'Berliner Philharmonie & Konzerthaus Gendarmenmarkt', area: 'Mitte / Kulturforum', price: '€€', detail: 'World-acclaimed symphony acoustics & grand neoclassical concert hall.', mapQuery: 'Berliner Philharmonie Berlin' },
    unter_den_linden: { name: 'Staatsoper Unter den Linden', area: 'Mitte (Bebelplatz)', price: '€€€', detail: 'Historic 1742 royal opera house hosting world-class opera & classical recitals.', mapQuery: 'Staatsoper Unter den Linden Berlin' },
    charlottenburg: { name: 'Deutsche Oper Berlin', area: 'Charlottenburg', price: '€€', detail: 'Berlin’s largest opera house celebrated for dramatic Wagner, Verdi & modern productions.', mapQuery: 'Deutsche Oper Berlin' }
  },
  boutique_shopping: {
    mitte: { name: 'Hackescher Höfe & Alte Schönhauser Concept Stores', area: 'Mitte', price: '€€', detail: '8 interconnected Art Nouveau courtyards filled with Berlin indie fashion & design studios.', mapQuery: 'Hackescher Höfe Berlin' },
    prenzlauer_berg: { name: 'Oderberger & Kastanienallee Local Design Boutiques', area: 'Prenzlauer Berg', price: '€€', detail: 'Leafy cobblestone streets packed with independent Berlin clothing, ceramics & print shops.', mapQuery: 'Oderberger Straße Berlin' }
  }
};

// Day Start Time presets: default Normal runs cleanly from 09:30 to 20:00
export const DAY_START_PRESETS = {
  early: { id: 'early', label: 'Early', rangeLabel: '08:30 – 19:00', startMin: 8 * 60 + 30, endMin: 19 * 60 },
  normal: { id: 'normal', label: 'Normal', rangeLabel: '09:30 – 20:00', startMin: 9 * 60 + 30, endMin: 20 * 60 },
  late: { id: 'late', label: 'Late', rangeLabel: '11:00 – 21:30', startMin: 11 * 60, endMin: 21 * 60 + 30 }
};

function formatMinutes12h(totalMins) {
  const normalized = ((Math.round(totalMins / 15) * 15) % (24 * 60) + (24 * 60)) % (24 * 60);
  const h24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${suffix}`;
}

/**
 * Evenly distributes daytime/evening stops between the preset start & end times (default 09:30 - 20:00).
 * Late-night club stops remain at 11:45 PM.
 */
function applyTimeWindowToStops(stops, presetId = 'normal') {
  const preset = DAY_START_PRESETS[presetId] || DAY_START_PRESETS.normal;
  const daytimeIndices = [];
  stops.forEach((s, idx) => {
    if (s.categoryKey !== 'clubs') daytimeIndices.push(idx);
  });

  const count = daytimeIndices.length;
  if (count === 0) return stops;

  return stops.map((stop, idx) => {
    if (stop.categoryKey === 'clubs') {
      return { ...stop, time: '11:45 PM' };
    }
    const pos = daytimeIndices.indexOf(idx);
    const assignedMin = count === 1
      ? preset.startMin
      : preset.startMin + ((preset.endMin - preset.startMin) * pos) / (count - 1);
    return {
      ...stop,
      time: formatMinutes12h(assignedMin)
    };
  });
}

function normalizeVenueKey(name = '') {
  return name
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Picks a unique venue not already present in usedVenueKeys across all days/concepts
 */
function pickUniqueVenue(primaryPool = [], fallbackPools = [], usedVenueKeys = new Set(), preferredIdx = 0) {
  const tryPool = (pool, startIdx = 0) => {
    if (!pool || pool.length === 0) return null;
    for (let offset = 0; offset < pool.length; offset++) {
      const idx = (startIdx + offset) % pool.length;
      const item = pool[idx];
      if (!item || !item.name) continue;
      const key = normalizeVenueKey(item.name);
      if (!usedVenueKeys.has(key)) {
        usedVenueKeys.add(key);
        return { item, idx };
      }
    }
    return null;
  };

  const fromPrimary = tryPool(primaryPool, preferredIdx);
  if (fromPrimary) return fromPrimary;

  for (const fb of fallbackPools) {
    const fromFb = tryPool(fb, 0);
    if (fromFb) return fromFb;
  }

  // Last-resort fallback if every single catalog item across Berlin is exhausted (e.g. 10-day trip)
  if (primaryPool.length > 0) {
    const idx = preferredIdx % primaryPool.length;
    return { item: primaryPool[idx], idx };
  }
  return null;
}

/**
 * Deterministic Itinerary Generation Engine
 * Groups activities strictly by geographic district clusters to minimize transit time,
 * prevents duplicate venues/museums across every concept & day, spreads special interests
 * into open days, and defaults to a clean 09:30 - 20:00 daily schedule.
 */
export function generateItineraryPlan({
  dayCount,
  startDate,
  endDate,
  tempo,
  clubGenre,
  budgetTier,
  selectedActivities,
  priorityOrder = [],
  museumType,
  museumsPerDay,
  isRainMode,
  activeBerlinEvents,
  selectedChips = [],
  customDetails = '',
  districtClusters = DISTRICT_CLUSTERS
}) {
  const { flags, appliedBadges } = parseTravelPreferences(selectedChips, customDetails);

  // Determine cluster order (boost Friedrichshain/Kreuzberg first for Street Art, Vintage or Vinyl)
  const clusterKeys = (flags.streetArt || flags.vintageThrift || flags.vinylRecords)
    ? ['friedrichshain', 'kreuzberg', 'mitte', 'prenzlauer_berg']
    : ['mitte', 'kreuzberg', 'friedrichshain', 'prenzlauer_berg'];

  // Top 2 user-prioritized active categories get guaranteed inclusion
  const activePriority = priorityOrder.filter(k => selectedActivities[k]);
  const topPriorities = new Set(activePriority.slice(0, 2));

  // Build balanced queue of venue-injecting special preferences so they spread across
  // less-crowded days instead of overloading a single busy day (e.g. 3 museums/day)
  const specialSlotsQueue = [];
  if (flags.vintageThrift) specialSlotsQueue.push({ key: 'vintage_thrift', slot: 'midday', type: '🛍️ Vintage Shops & Flea Markets' });
  if (flags.vinylRecords) specialSlotsQueue.push({ key: 'vinyl_records', slot: 'midday', type: '💿 Vinyl & Record Digging' });
  if (flags.wellnessSpa) specialSlotsQueue.push({ key: 'wellness_spa', slot: 'midday', type: '🧖 Spa, Sauna & Thermal Wellness' });
  if (flags.queerLgbtq) specialSlotsQueue.push({ key: 'queer_lgbtq', slot: 'midday', type: '🏳️‍🌈 Queer & LGBTQ+ Culture' });
  if (flags.operaClassical) specialSlotsQueue.push({ key: 'opera_classical', slot: 'midday', type: '🎻 Classical Music & Stage Landmark' });
  if (flags.bookshopsCoworking) specialSlotsQueue.push({ key: 'bookshops_coworking', slot: 'midday', type: '📚 Indie Bookshop & Reading Stop' });
  if (flags.boutiqueShopping) specialSlotsQueue.push({ key: 'boutique_shopping', slot: 'midday', type: '✨ Local Boutiques & Concept Stores' });
  if (flags.architecture) specialSlotsQueue.push({ key: 'architecture', slot: 'midday', type: '🏛️ Bauhaus & Landmark Architecture' });
  if (flags.foodMarketsStreet) specialSlotsQueue.push({ key: 'food_markets_street', slot: 'lunch', type: '🧺 Iconic Berlin Food Hall & Market' });
  if (flags.asianGlobalDining) specialSlotsQueue.push({ key: 'asian_global_dining', slot: 'lunch', type: '🍜 Ramen, Pho & Asian Street Food' });
  if (flags.jazzLiveMusic) specialSlotsQueue.push({ key: 'jazz_live_music', slot: 'evening', type: '🎷 Live Jazz & Acoustic Evening' });
  if (flags.wineRooftopBars && !flags.alcoholFree) specialSlotsQueue.push({ key: 'wine_rooftop_bars', slot: 'evening', type: '🍷 Natural Wine & Rooftop Sunset' });

  // Pre-compute each day's museum load:
  // When user asks for 2-3 museums/day on a multi-day trip, alternate museum-heavy days with lighter open days
  // so searched specialty keywords naturally land on the open days instead of overloading packed museum days.
  const dayHasMuseum = Array.from({ length: dayCount }, (_, idx) =>
    Boolean(
      selectedActivities.museums && (
        idx % 2 === 0 ||
        tempo === 'efficient' ||
        (topPriorities.has('museums') && museumsPerDay === 1 && specialSlotsQueue.length === 0) ||
        (flags.familyKids && museumsPerDay === 1)
      )
    )
  );
  const dayBaseLoad = dayHasMuseum.map((hasMus) => (hasMus ? museumsPerDay * 2 : 0));
  const assignedSpecialsByDay = Array.from({ length: dayCount }, () => []);

  // Distribute each requested special preference to the day with the most free room
  // (respecting heavy museum days so e.g. 3 museums + 3 special stops never pile on Day 1)
  specialSlotsQueue.forEach((spec) => {
    let bestDayIdx = 0;
    let bestScore = Infinity;
    for (let dIdx = 0; dIdx < dayCount; dIdx++) {
      const currentAssigned = assignedSpecialsByDay[dIdx];
      const alreadyHasSameSlot = currentAssigned.some((s) => s.slot === spec.slot);
      // Heavy penalty for putting 2 specials on same slot or stacking on heavy museum days
      const score = dayBaseLoad[dIdx] + currentAssigned.length * 4 + (alreadyHasSameSlot ? 8 : 0);
      if (score < bestScore) {
        bestScore = score;
        bestDayIdx = dIdx;
      }
    }
    // Cap per-day special stops if day is already very packed with 3 museums (on multi-day trips)
    const maxSpecialsForDay = dayCount > 1 && dayHasMuseum[bestDayIdx] && museumsPerDay >= 3 ? 1 : 2;
    if (assignedSpecialsByDay[bestDayIdx].length < maxSpecialsForDay || dayCount === 1) {
      assignedSpecialsByDay[bestDayIdx].push(spec);
    } else {
      // Find any other lighter day with capacity
      const altDay = assignedSpecialsByDay.findIndex((arr, idx) => idx !== bestDayIdx && arr.length < 2);
      if (altDay >= 0) assignedSpecialsByDay[altDay].push(spec);
    }
  });

  const days = [];
  const usedVenueKeys = new Set();

  // Pre-build cross-district fallback pools per category so no venue or museum ever repeats
  const allClustersList = clusterKeys.map((k) => districtClusters[k]).filter(Boolean);
  const allCafesPool = allClustersList.flatMap((c) => c.cafes || []);
  const allCafesSplurgePool = allClustersList.flatMap((c) => c.cafes_splurge || []);
  const allDonerPool = allClustersList.flatMap((c) => c.doner || []);
  const allSplurgeDiningPool = allClustersList.flatMap((c) => c.splurge_dining || []);
  const allColdWarPool = allClustersList.flatMap((c) => c.cold_war || []);
  const allBeerGardensPool = allClustersList.flatMap((c) => c.beer_gardens || []);
  const allSplurgeBarsPool = allClustersList.flatMap((c) => c.splurge_bars || []);
  const allBoatToursPool = allClustersList.flatMap((c) => c.boat_tours || []);
  const allMuseumsByType = (type) => allClustersList.flatMap((c) => c.museums?.[type] || []);
  const allMuseumsAny = allClustersList.flatMap((c) => [
    ...(c.museums?.general || []),
    ...(c.museums?.art || []),
    ...(c.museums?.history || [])
  ]);

  for (let i = 0; i < dayCount; i++) {
    const dayNum = i + 1;
    const clusterKey = clusterKeys[i % clusterKeys.length];
    const cluster = districtClusters[clusterKey];
    const dayStops = [];
    const daySpecials = assignedSpecialsByDay[i] || [];
    const middaySpecial = daySpecials.find((s) => s.slot === 'midday') || null;
    const lunchSpecial = daySpecials.find((s) => s.slot === 'lunch') || null;
    const eveningSpecial = daySpecials.find((s) => s.slot === 'evening') || null;

    // Helper to pick preferred starting index based on hiddenGems preference
    const pickIdx = (poolLength, preferredIdx = 0) => {
      if (poolLength <= 1) return 0;
      if (flags.hiddenGems && preferredIdx === 0) return Math.min(poolLength - 1, 1);
      return preferredIdx % poolLength;
    };

    // 1. Specialty Café (Unique across entire trip)
    if (selectedActivities.cafes) {
      const useSplurgeCafe = (budgetTier === 'splurge' || flags.romantic) && cluster.cafes_splurge?.length > 0;
      const cafePool = useSplurgeCafe ? cluster.cafes_splurge : cluster.cafes;
      const picked = pickUniqueVenue(
        cafePool,
        useSplurgeCafe ? [allCafesSplurgePool, cluster.cafes, allCafesPool] : [allCafesPool],
        usedVenueKeys,
        pickIdx(cafePool.length, 0)
      );
      if (picked) {
        const { item: cafe, idx: cIdx } = picked;
        let cafeDetail = cafe.specialty;
        if (flags.vegan) cafeDetail += ' • 🌱 100% Vegan-friendly: ask for oat/soy milk & vegan pastries.';
        else if (flags.vegetarian) cafeDetail += ' • 🥗 Vegetarian-friendly breakfast & bakery options.';
        if (flags.glutenFree) cafeDetail += ' • 🌾 Ask staff for gluten-free bakery options.';
        if (flags.bakeryBrunch) cafeDetail += ' • 🥐 Top artisan bakery & weekend brunch highlight.';
        if (flags.gelatoDessert) cafeDetail += ' • 🍨 Pair with nearby artisanal gelato, matcha or cheesecake.';
        if (flags.bookshopsCoworking) cafeDetail += ' • 📚 Great laptop-friendly / reading spot near indie bookshops.';
        if (flags.petFriendly) cafeDetail += ' • 🐶 Dog-friendly terrace / welcoming outdoor tables.';
        if (flags.photography) cafeDetail += ' • 📸 Great morning natural light for interior photos.';

        dayStops.push({
          categoryKey: useSplurgeCafe ? 'cafes_splurge' : 'cafes',
          clusterKey,
          currentAltIdx: cIdx,
          time: '09:30 AM',
          type: useSplurgeCafe ? '✨ Botanical / Chic Specialty Café' : '☕ Specialty Coffee & Breakfast',
          title: cafe.name,
          rating: cafe.rating,
          price: cafe.price,
          location: cafe.area,
          detail: cafeDetail,
          mapsQuery: cafe.mapQuery,
          isIndoor: cafe.indoor
        });
      }
    }

    // 2. Museums / Balanced Midday Specialty Stop (Strictly unique venues & museums across all days)
    const includeMuseumToday = dayHasMuseum[i];
    const injectMiddaySpecial = Boolean(middaySpecial);

    if (injectMiddaySpecial && (!includeMuseumToday || museumsPerDay === 1)) {
      const specKey = middaySpecial.key;
      const poolMap = specKey === 'architecture' ? ARCHITECTURE_HIGHLIGHTS : TARGETED_VENUES[specKey];
      if (poolMap) {
        const preferred = poolMap[clusterKey] ? [poolMap[clusterKey]] : [];
        const allSpecialList = Object.values(poolMap);
        const picked = pickUniqueVenue(preferred, [allSpecialList], usedVenueKeys, 0);
        if (picked) {
          const v = picked.item;
          dayStops.push({
            categoryKey: 'museums',
            targetedPoolKey: specKey,
            clusterKey,
            currentAltIdx: Math.max(0, allSpecialList.findIndex(x => x.name === v.name)),
            time: '11:00 AM',
            type: middaySpecial.type,
            title: v.name,
            price: v.price || '€',
            location: v.area,
            detail: v.detail + (specKey === 'architecture' && flags.photography ? ' • 📸 Prime geometric architecture photography spot.' : ''),
            mapsQuery: v.mapQuery,
            isIndoor: true
          });
        }
      }
    } else if (includeMuseumToday) {
      const primaryMuseumPool = cluster.museums[museumType] || cluster.museums.general || [];
      const sameDistrictOtherMuseums = [
        ...(cluster.museums.general || []),
        ...(cluster.museums.art || []),
        ...(cluster.museums.history || [])
      ];
      const museumSlots = Math.min(museumsPerDay, 3);
      for (let mIdx = 0; mIdx < museumSlots; mIdx++) {
        let startIdx = pickIdx(primaryMuseumPool.length, mIdx);
        if (flags.familyKids && mIdx === 0) {
          const famIdx = primaryMuseumPool.findIndex(m => /futurium|technik|computerspiele|planetarium/i.test(m.name));
          if (famIdx >= 0) startIdx = famIdx;
        }
        if (flags.budgetFree && mIdx === 0) {
          const freeIdx = primaryMuseumPool.findIndex(m => /futurium|topography|east side|mauer/i.test(m.name));
          if (freeIdx >= 0) startIdx = freeIdx;
        }
        const pickedMus = pickUniqueVenue(
          primaryMuseumPool,
          [sameDistrictOtherMuseums, allMuseumsByType(museumType), allMuseumsAny],
          usedVenueKeys,
          startIdx
        );
        if (!pickedMus) continue;
        const mus = pickedMus.item;
        let musDetail = 'Allow ~1.5 to 2 hours. Advance online reservation recommended.';
        if (flags.accessibility) musDetail += ' • ♿ Step-free elevator & wheelchair access available.';
        if (flags.budgetFree && /futurium|topography|east side/i.test(mus.name)) {
          musDetail = '💸 Free admission landmark! ' + musDetail;
        }
        const museumTimes = ['11:00 AM', '02:45 PM', '04:45 PM'];
        dayStops.push({
          categoryKey: 'museums',
          clusterKey,
          currentAltIdx: pickedMus.idx,
          time: museumTimes[mIdx] || '02:45 PM',
          type: `🏛️ ${museumType === 'art' ? 'Art Gallery' : museumType === 'history' ? 'Cold War / History Museum' : 'Cultural Landmark'}`,
          title: mus.name,
          location: mus.area,
          detail: musDetail,
          mapsQuery: mus.mapQuery,
          isIndoor: mus.indoor !== false
        });
      }
      if (injectMiddaySpecial && museumSlots < 3) {
        const specKey = middaySpecial.key;
        const poolMap = specKey === 'architecture' ? ARCHITECTURE_HIGHLIGHTS : TARGETED_VENUES[specKey];
        if (poolMap) {
          const allSpecialList = Object.values(poolMap);
          const picked = pickUniqueVenue(poolMap[clusterKey] ? [poolMap[clusterKey]] : [], [allSpecialList], usedVenueKeys, 0);
          if (picked) {
            const v = picked.item;
            dayStops.push({
              categoryKey: 'museums',
              targetedPoolKey: specKey,
              clusterKey,
              currentAltIdx: Math.max(0, allSpecialList.findIndex(x => x.name === v.name)),
              time: '04:30 PM',
              type: middaySpecial.type,
              title: v.name,
              price: v.price || '€',
              location: v.area,
              detail: v.detail,
              mapsQuery: v.mapQuery,
              isIndoor: true
            });
          }
        }
      }
    }

    // 3. Lunch (Unique across entire trip)
    if (selectedActivities.doner) {
      if (lunchSpecial && TARGETED_VENUES[lunchSpecial.key]) {
        const lMap = TARGETED_VENUES[lunchSpecial.key];
        const lList = Object.values(lMap);
        const picked = pickUniqueVenue(lMap[clusterKey] ? [lMap[clusterKey]] : [], [lList], usedVenueKeys, 0);
        if (picked) {
          const lObj = picked.item;
          dayStops.push({
            categoryKey: 'doner',
            targetedPoolKey: lunchSpecial.key,
            clusterKey,
            currentAltIdx: Math.max(0, lList.findIndex(x => x.name === lObj.name)),
            time: '01:30 PM',
            type: lunchSpecial.type,
            title: lObj.name,
            price: lObj.price,
            location: lObj.area,
            detail: lObj.detail,
            mapsQuery: lObj.mapQuery,
            isIndoor: true
          });
        }
      } else if (budgetTier === 'splurge' && cluster.splurge_dining?.length > 0 && !flags.budgetFree) {
        let dIdx = pickIdx(cluster.splurge_dining.length, 0);
        if (flags.vegetarianVegan) {
          const vegIdx = cluster.splurge_dining.findIndex(item => /vegetarian|cookies cream|michelberger|farm-to-table/i.test(`${item.name} ${item.note}`));
          if (vegIdx >= 0) dIdx = vegIdx;
        } else if (flags.romantic) {
          const romIdx = cluster.splurge_dining.findIndex(item => /katz orange|romantic|hallesches|gugelhof/i.test(`${item.name} ${item.note}`));
          if (romIdx >= 0) dIdx = romIdx;
        }
        const pickedDining = pickUniqueVenue(cluster.splurge_dining, [allSplurgeDiningPool], usedVenueKeys, dIdx);
        if (pickedDining) {
          const dining = pickedDining.item;
          let diningNote = dining.note;
          if (flags.vegetarianVegan) diningNote = `🥗 Vegetarian/Vegan Priority: ${diningNote}`;
          if (flags.halal) diningNote = `🕌 Halal/Veggie-Safe Selection: Ask for vegetarian or seafood tasting menu. ${diningNote}`;
          if (flags.glutenFree) diningNote += ' • Gluten-free tasting adjustments available on request.';

          dayStops.push({
            categoryKey: 'splurge_dining',
            clusterKey,
            currentAltIdx: pickedDining.idx,
            time: '01:30 PM',
            type: flags.vegetarianVegan ? '🥗 Vegetarian Gourmet Lunch' : '🍽️ Splurge Gourmet Lunch / Bistro',
            title: dining.name,
            price: dining.price,
            location: dining.area,
            detail: diningNote,
            mapsQuery: dining.mapQuery,
            isIndoor: dining.indoor
          });
        }
      } else {
        let dIdx = pickIdx(cluster.doner.length, 0);
        if (flags.vegetarianVegan) {
          const vegDonerIdx = cluster.doner.findIndex(item => /gemüse|veggie|vegetables/i.test(`${item.name} ${item.note}`));
          if (vegDonerIdx >= 0) dIdx = vegDonerIdx;
        }
        const pickedDon = pickUniqueVenue(cluster.doner, [allDonerPool], usedVenueKeys, dIdx);
        if (pickedDon) {
          const don = pickedDon.item;
          let detailText = don.note;
          if (isRainMode && don.indoor === false && don.rainAlt) {
            detailText = `☔ Rain Contingency Active: Swapped to covered dining (${don.rainAlt}). Original: ${don.note}`;
          }
          if (flags.vegetarianVegan) {
            detailText = `🥗 Vegetarian/Vegan Pick: Order grilled Gemüse / falafel & halloumi (or vegan sauce) option. ${detailText}`;
          }
          if (flags.halal) {
            detailText = `🕌 Halal-Friendly Street Food: Verified halal poultry/veggie options. ${detailText}`;
          }
          if (flags.glutenFree) {
            detailText += ' • 🌾 Tip: Ask for a Döner Box / salad plate without bread.';
          }
          if (flags.petFriendly) {
            detailText += ' • 🐶 Outdoor casual seating available for dogs.';
          }

          dayStops.push({
            categoryKey: 'doner',
            clusterKey,
            currentAltIdx: pickedDon.idx,
            time: '01:30 PM',
            type: flags.vegetarianVegan ? '🥗 Veggie-Friendly Berlin Street Food' : '🥙 Iconic Street Food Lunch',
            title: isRainMode && don.rainAlt ? `${don.name} (${don.rainAlt})` : don.name,
            price: don.price,
            location: don.area,
            detail: detailText,
            mapsQuery: don.mapQuery,
            isIndoor: isRainMode || don.indoor
          });
        }
      }
    }

    // 4. Cold War / Memorial or Boat Tour (Unique across entire trip)
    const preferBoatFirst = selectedActivities.boat_tours && cluster.boat_tours?.length > 0 && (
      !selectedActivities.cold_war ||
      topPriorities.has('boat_tours') ||
      (flags.romantic && i % 2 === 0) ||
      (flags.natureParks && i % 2 === 1)
    );

    if (preferBoatFirst) {
      const pickedBoat = pickUniqueVenue(cluster.boat_tours, [allBoatToursPool], usedVenueKeys, 0);
      if (pickedBoat) {
        const boat = pickedBoat.item;
        dayStops.push({
          categoryKey: 'boat_tours',
          clusterKey,
          currentAltIdx: pickedBoat.idx,
          time: '04:00 PM',
          type: flags.romantic ? '💑 Scenic Romantic River Cruise' : '🚢 Scenic Spree River Cruise',
          title: boat.name,
          location: boat.area,
          detail: boat.note + (flags.photography ? ' • 📸 Top-deck golden hour skyline shots.' : ''),
          mapsQuery: boat.mapQuery,
          isIndoor: true
        });
      }
    } else if (selectedActivities.cold_war && cluster.cold_war?.length > 0) {
      let cwIdx = pickIdx(cluster.cold_war.length, 0);
      if (flags.streetArt) {
        const artIdx = cluster.cold_war.findIndex(c => /east side|mauerpark|graffiti/i.test(`${c.name} ${c.note}`));
        if (artIdx >= 0) cwIdx = artIdx;
      }
      const pickedCw = pickUniqueVenue(cluster.cold_war, [allColdWarPool], usedVenueKeys, cwIdx);
      if (pickedCw) {
        const cw = pickedCw.item;
        let cwTitle = cw.name;
        let cwDetail = cw.note;

        if (isRainMode && !cw.indoor && cw.rainAlt) {
          cwTitle = `${cw.rainAlt} (Indoor Memorial)`;
          cwDetail = `☔ Rain Mode Active: Visiting indoor exhibition rather than uncovered outdoor strip. ${cw.note}`;
        }
        if (flags.photography) {
          cwDetail += ' • 📸 Iconic golden-hour backdrop along the preserved Berlin Wall.';
        }
        if (flags.streetArt) {
          cwDetail += ' • 🎨 Prime Berlin mural & graffiti corridor.';
        }
        if (flags.ww2ColdWar) {
          cwDetail += ' • 🧱 Deep WW2 & Cold War historical focus.';
        }
        if (flags.indieCinema) {
          cwDetail += ' • 🎬 Check evening OmU indie or Freiluftkino open-air screenings nearby.';
        }
        if (flags.petFriendly) {
          cwDetail += ' • 🐶 Open-air walkable path — great with dogs.';
        }

        dayStops.push({
          categoryKey: 'cold_war',
          clusterKey,
          currentAltIdx: pickedCw.idx,
          time: '04:00 PM',
          type: flags.streetArt ? '🎨 Street Art & Historic Wall' : '🧱 Cold War & Memorial Site',
          title: cwTitle,
          location: cw.area,
          detail: cwDetail,
          mapsQuery: isRainMode && cw.rainAlt ? `${cw.rainAlt} Berlin` : cw.mapQuery,
          isIndoor: isRainMode || cw.indoor
        });
      }
    }

    // 5. Evening Stop (Unique across entire trip)
    if (selectedActivities.beer_gardens && (tempo !== 'chill' || i % 2 === 0 || topPriorities.has('beer_gardens') || Boolean(eveningSpecial))) {
      if (flags.alcoholFree) {
        const sList = Object.values(SOBER_EVENING_SPOTS);
        const pickedSober = pickUniqueVenue(
          SOBER_EVENING_SPOTS[clusterKey] ? [SOBER_EVENING_SPOTS[clusterKey]] : [],
          [sList],
          usedVenueKeys,
          0
        );
        if (pickedSober) {
          const soberSpot = pickedSober.item;
          dayStops.push({
            categoryKey: 'cafes',
            targetedPoolKey: 'sober_evening',
            clusterKey,
            currentAltIdx: Math.max(0, sList.findIndex(x => x.name === soberSpot.name)),
            time: '06:00 PM',
            type: '🍵 Alcohol-Free Evening & Sunset Chill',
            title: soberSpot.name,
            price: soberSpot.price,
            location: soberSpot.area,
            detail: `🚫 Alcohol-Free Preference Applied: Replaced bar/beer garden with ${soberSpot.note}`,
            mapsQuery: soberSpot.mapQuery,
            isIndoor: soberSpot.indoor
          });
        }
      } else if (eveningSpecial && TARGETED_VENUES[eveningSpecial.key]) {
        const evMap = TARGETED_VENUES[eveningSpecial.key];
        const evList = Object.values(evMap);
        const pickedEv = pickUniqueVenue(evMap[clusterKey] ? [evMap[clusterKey]] : [], [evList], usedVenueKeys, 0);
        if (pickedEv) {
          const evObj = pickedEv.item;
          dayStops.push({
            categoryKey: eveningSpecial.key === 'wine_rooftop_bars' ? 'splurge_bars' : 'beer_gardens',
            targetedPoolKey: eveningSpecial.key,
            clusterKey,
            currentAltIdx: Math.max(0, evList.findIndex(x => x.name === evObj.name)),
            time: eveningSpecial.key === 'jazz_live_music' ? '07:30 PM' : '06:30 PM',
            type: eveningSpecial.type,
            title: evObj.name,
            price: evObj.price,
            location: evObj.area,
            detail: evObj.detail,
            mapsQuery: evObj.mapQuery,
            isIndoor: true
          });
        }
      } else if (budgetTier === 'splurge' && cluster.splurge_bars?.length > 0 && !flags.budgetFree) {
        const pickedBar = pickUniqueVenue(cluster.splurge_bars, [allSplurgeBarsPool], usedVenueKeys, pickIdx(cluster.splurge_bars.length, 0));
        if (pickedBar) {
          const bar = pickedBar.item;
          dayStops.push({
            categoryKey: 'splurge_bars',
            clusterKey,
            currentAltIdx: pickedBar.idx,
            time: '06:00 PM',
            type: '🍸 High-End Speakeasy & Cocktails',
            title: bar.name,
            price: bar.price,
            location: bar.area,
            detail: bar.note,
            mapsQuery: bar.mapQuery,
            isIndoor: bar.indoor
          });
        }
      } else if (cluster.beer_gardens?.length > 0) {
        const pickedBg = pickUniqueVenue(cluster.beer_gardens, [allBeerGardensPool], usedVenueKeys, pickIdx(cluster.beer_gardens.length, 0));
        if (pickedBg) {
          const bg = pickedBg.item;
          let bgTitle = bg.name;
          let bgDetail = bg.note;

          if (isRainMode && !bg.indoor && bg.rainAlt) {
            bgTitle = `${bg.rainAlt} (Heated Indoor)`;
            bgDetail = `☔ Rain Contingency: Swapped to cozy covered taproom/vaults. ${bg.note}`;
          }
          if (flags.petFriendly) {
            bgDetail += ' • 🐶 Dog-friendly beer garden & patio.';
          }

          dayStops.push({
            categoryKey: 'beer_gardens',
            clusterKey,
            currentAltIdx: pickedBg.idx,
            time: '06:00 PM',
            type: isRainMode ? '🍺 Craft Beer & Covered Vault Chill' : '🍺 Craft Beer & Garden Chill',
            title: bgTitle,
            price: bg.price,
            location: bg.area,
            detail: bgDetail,
            mapsQuery: isRainMode && bg.rainAlt ? `${bg.rainAlt} Berlin` : bg.mapQuery,
            isIndoor: isRainMode || bg.indoor
          });
        }
      }
    }

    // 6. Club Nightlife (Unique across entire trip; skipped if Family/Kids mode is active)
    if (selectedActivities.clubs && !flags.familyKids && (i === dayCount - 1 || i === 1 || topPriorities.has('clubs'))) {
      const clubsForGenre = cluster.clubs[clubGenre] || cluster.clubs.house;
      const allClubsForGenre = allClustersList.flatMap((c) => c.clubs?.[clubGenre] || c.clubs?.house || []);
      const pickedClub = pickUniqueVenue(clubsForGenre, [allClubsForGenre], usedVenueKeys, 0);
      if (pickedClub) {
        const mainClub = pickedClub.item;
        const backupClub = clubsForGenre.find((c) => c.name !== mainClub.name) || clubsForGenre[0];

        dayStops.push({
          categoryKey: 'clubs',
          clusterKey,
          currentAltIdx: pickedClub.idx,
          time: '11:45 PM',
          type: '🪩 Berlin Nightlife & Club Experience',
          title: mainClub.name,
          location: mainClub.area,
          detail: `${mainClub.note}. Backup B-Plan: ${backupClub.name} (${backupClub.area}).`,
          mapsQuery: `${mainClub.name} Berlin`,
          doorWarning: 'Strict door policy: arrive sober, in group of 1-2, know the DJ lineup.',
          isIndoor: true
        });
      }
    }

    // Sort chronologically first, then map cleanly onto the default 09:30 AM – 08:00 PM (20:00) window
    const toMinutes = (tStr = '12:00 PM') => {
      const [hm, mod] = tStr.split(' ');
      let [h, m] = hm.split(':').map(Number);
      if (mod === 'PM' && h !== 12) h += 12;
      if (mod === 'AM' && h === 12) h = 0;
      return h * 60 + (m || 0);
    };
    dayStops.sort((a, b) => toMinutes(a.time) - toMinutes(b.time));
    const scheduledStops = applyTimeWindowToStops(dayStops, 'normal');

    // Attach stable unique IDs for smooth drag-and-drop stop reordering
    const indexedStops = scheduledStops.map((stop, sIdx) => ({
      ...stop,
      id: `d${dayNum}-s${sIdx}-${stop.categoryKey || 'spot'}-${Math.random().toString(36).slice(2, 6)}`
    }));

    // Google Maps Route URL
    const mapsStops = indexedStops.map(s => encodeURIComponent(s.mapsQuery)).join('/');
    const googleMapsRouteUrl = `https://www.google.com/maps/dir/${mapsStops}`;

    // Google Maps Multi-Place Search List URL
    const googleMapsListUrl = `https://www.google.com/maps/search/${encodeURIComponent(cluster.zoneName + ' ' + indexedStops.map(s => s.title.split(' (')[0]).join(' '))}`;

    days.push({
      dayNumber: dayNum,
      title: `Berlin Day ${dayNum} Trip: ${cluster.zoneName}`,
      zone: cluster.zoneName,
      focus: cluster.focus,
      startTimePreset: 'normal',
      stops: indexedStops,
      mapsRouteUrl: googleMapsRouteUrl,
      mapsListUrl: googleMapsListUrl
    });
  }

  const safeStartDate = startDate || new Date();
  const safeEndDate = endDate || safeStartDate;

  return {
    dayCount,
    startDate: safeStartDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    endDate: safeEndDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    days,
    events: activeBerlinEvents,
    isRainMode,
    budgetTier,
    appliedPreferences: appliedBadges,
    customDetails: (customDetails || '').trim()
  };
}

/**
 * Update a single day's start/end time window (Early 08:30-19:00 | Normal 09:30-20:00 | Late 11:00-21:30)
 */
export function updateDayStartTime({ prevPlan, dayIdx, presetId }) {
  if (!prevPlan || !prevPlan.days[dayIdx]) return prevPlan;
  const newDays = [...prevPlan.days];
  const targetDay = { ...newDays[dayIdx] };
  targetDay.startTimePreset = presetId;
  targetDay.stops = applyTimeWindowToStops(targetDay.stops, presetId);
  newDays[dayIdx] = targetDay;
  return {
    ...prevPlan,
    days: newDays
  };
}

/**
 * Swap two adjacent days (up/down) and cleanly renumber Day titles
 */
export function swapItineraryDays({ prevPlan, dayIdx, direction }) {
  if (!prevPlan || !prevPlan.days) return prevPlan;
  const targetIdx = direction === 'up' ? dayIdx - 1 : dayIdx + 1;
  if (targetIdx < 0 || targetIdx >= prevPlan.days.length) return prevPlan;

  const newDays = [...prevPlan.days];
  const temp = newDays[dayIdx];
  newDays[dayIdx] = newDays[targetIdx];
  newDays[targetIdx] = temp;

  const renumbered = newDays.map((day, idx) => ({
    ...day,
    dayNumber: idx + 1,
    title: `Berlin Day ${idx + 1} Trip: ${day.zone}`
  }));

  return {
    ...prevPlan,
    days: renumbered
  };
}

/**
 * Reorder stops within a single day via drag-and-drop while keeping time slots strictly fixed
 */
export function reorderDayStops({ prevPlan, dayIdx, reorderedStops }) {
  if (!prevPlan || !prevPlan.days[dayIdx]) return prevPlan;

  const newDays = [...prevPlan.days];
  const targetDay = { ...newDays[dayIdx] };
  const fixedTimes = targetDay.stops.map((s) => s.time);

  // Assign each stop the fixed time slot of its new position
  const updatedStops = reorderedStops.map((stop, idx) => ({
    ...stop,
    time: fixedTimes[idx] || stop.time
  }));

  targetDay.stops = updatedStops;
  const mapsStops = updatedStops.map(s => encodeURIComponent(s.mapsQuery)).join('/');
  targetDay.mapsRouteUrl = `https://www.google.com/maps/dir/${mapsStops}`;
  targetDay.mapsListUrl = `https://www.google.com/maps/search/${encodeURIComponent(targetDay.zone + ' ' + updatedStops.map(s => s.title.split(' (')[0]).join(' '))}`;

  newDays[dayIdx] = targetDay;
  return {
    ...prevPlan,
    days: newDays
  };
}

/**
 * Substitute single stop:
 * - mode === 'same': cycles within the same concept/preference pool
 * - mode === 'different': switches to a completely different concept/category in the same district
 */
export function substituteItineraryStop({
  prevPlan,
  dayIdx,
  stopIdx,
  museumType,
  clubGenre,
  mode = 'same',
  districtClusters = DISTRICT_CLUSTERS
}) {
  if (!prevPlan) return prevPlan;

  const newDays = [...prevPlan.days];
  const targetDay = { ...newDays[dayIdx] };
  const newStops = [...targetDay.stops];
  const currentStop = newStops[stopIdx];

  const activePrefIds = new Set((prevPlan.appliedPreferences || []).map(p => p.id));
  const cluster = districtClusters[currentStop.clusterKey];
  if (!cluster) return prevPlan;

  // MODE 2: DIFFERENT CONCEPT — pick a different category in the same district (not currently used if possible)
  if (mode === 'different') {
    const existingTitles = new Set(newStops.map((s) => s.title));
    const conceptCandidates = [
      {
        categoryKey: 'cafes',
        targetedPoolKey: null,
        type: '☕ Specialty Coffee & Café',
        items: cluster.cafes || []
      },
      {
        categoryKey: 'museums',
        targetedPoolKey: null,
        type: '🏛️ Cultural Landmark & Museum',
        items: cluster.museums?.[museumType] || cluster.museums?.general || []
      },
      {
        categoryKey: 'doner',
        targetedPoolKey: null,
        type: '🥙 Berlin Street Food Stop',
        items: cluster.doner || []
      },
      {
        categoryKey: 'cold_war',
        targetedPoolKey: null,
        type: '🧱 Historic Wall & Heritage Site',
        items: cluster.cold_war || []
      },
      {
        categoryKey: 'boat_tours',
        targetedPoolKey: null,
        type: '🚢 Scenic Spree River Cruise',
        items: cluster.boat_tours || []
      },
      ...(activePrefIds.has('alcohol_free')
        ? [{
            categoryKey: 'cafes',
            targetedPoolKey: 'sober_evening',
            type: '🍵 Alcohol-Free Chill & Tea Spot',
            items: Object.values(SOBER_EVENING_SPOTS)
          }]
        : [{
            categoryKey: 'beer_gardens',
            targetedPoolKey: null,
            type: '🍺 Craft Beer & Garden Chill',
            items: cluster.beer_gardens || []
          }]),
      {
        categoryKey: 'museums',
        targetedPoolKey: 'vintage_thrift',
        type: '🛍️ Vintage & Flea Market',
        items: Object.values(TARGETED_VENUES.vintage_thrift)
      },
      {
        categoryKey: 'museums',
        targetedPoolKey: 'bookshops_coworking',
        type: '📚 Indie Bookshop & Café',
        items: Object.values(TARGETED_VENUES.bookshops_coworking)
      },
      {
        categoryKey: 'doner',
        targetedPoolKey: 'asian_global_dining',
        type: '🍜 Ramen & Asian Street Food',
        items: Object.values(TARGETED_VENUES.asian_global_dining)
      }
    ].filter((c) => c.items.length > 0);

    // Rotate starting after the current concept so consecutive clicks cycle smoothly across distinct concepts
    const currentConceptIdx = conceptCandidates.findIndex(
      (c) => (currentStop.targetedPoolKey ? c.targetedPoolKey === currentStop.targetedPoolKey : c.categoryKey === currentStop.categoryKey && !c.targetedPoolKey)
    );
    const orderedCandidates = [
      ...conceptCandidates.slice(currentConceptIdx + 1),
      ...conceptCandidates.slice(0, Math.max(0, currentConceptIdx))
    ];

    let chosenCandidate = null;
    let chosenItem = null;
    let chosenItemIdx = 0;

    for (const cand of orderedCandidates) {
      const freshIdx = cand.items.findIndex((item) => !existingTitles.has(item.name));
      if (freshIdx >= 0) {
        chosenCandidate = cand;
        chosenItem = cand.items[freshIdx];
        chosenItemIdx = freshIdx;
        break;
      }
    }

    if (!chosenCandidate && orderedCandidates.length > 0) {
      chosenCandidate = orderedCandidates[0];
      chosenItem = chosenCandidate.items[0];
      chosenItemIdx = 0;
    }

    if (!chosenItem) return prevPlan;

    let diffDetail = chosenItem.detail || chosenItem.specialty || chosenItem.note || 'Curated Berlin highlight in this neighborhood.';
    if (chosenCandidate.categoryKey === 'doner' && (activePrefIds.has('vegan') || activePrefIds.has('vegetarian'))) {
      diffDetail = `🥗 Vegetarian/Vegan Pick: ${diffDetail}`;
    }

    newStops[stopIdx] = {
      ...currentStop,
      categoryKey: chosenCandidate.categoryKey,
      targetedPoolKey: chosenCandidate.targetedPoolKey,
      currentAltIdx: chosenItemIdx,
      type: chosenCandidate.type,
      title: chosenItem.name,
      rating: chosenItem.rating || null,
      price: chosenItem.price || currentStop.price || '€€',
      location: chosenItem.area,
      detail: diffDetail,
      mapsQuery: chosenItem.mapQuery || `${chosenItem.name} Berlin`,
      doorWarning: null
    };
  } else {
    // MODE 1: SAME CONCEPT — cycle within the same preference/category pool (skipping venues already in the plan)
    const allOtherTitles = new Set(
      prevPlan.days.flatMap((d, dI) =>
        d.stops
          .filter((_, sI) => !(dI === dayIdx && sI === stopIdx))
          .map((s) => normalizeVenueKey(s.title))
      )
    );
    const currentKey = normalizeVenueKey(currentStop.title);

    let pool = [];
    if (currentStop.targetedPoolKey === 'sober_evening') {
      pool = Object.values(SOBER_EVENING_SPOTS);
    } else if (currentStop.targetedPoolKey === 'architecture') {
      pool = Object.values(ARCHITECTURE_HIGHLIGHTS);
    } else if (currentStop.targetedPoolKey && TARGETED_VENUES[currentStop.targetedPoolKey]) {
      pool = Object.values(TARGETED_VENUES[currentStop.targetedPoolKey]);
    } else {
      if (currentStop.categoryKey === 'museums') {
        const primary = cluster.museums[museumType] || cluster.museums.general || [];
        const extras = [
          ...(cluster.museums.general || []),
          ...(cluster.museums.art || []),
          ...(cluster.museums.history || [])
        ];
        const seen = new Set();
        pool = [...primary, ...extras].filter((m) => {
          const k = normalizeVenueKey(m.name);
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
      } else if (currentStop.categoryKey === 'clubs') {
        pool = cluster.clubs[clubGenre] || cluster.clubs.house;
      } else {
        pool = cluster[currentStop.categoryKey] || [];
      }
    }

    if (pool.length <= 1) return prevPlan;

    let nextIdx = -1;
    for (let step = 1; step <= pool.length; step++) {
      const candIdx = (currentStop.currentAltIdx + step) % pool.length;
      const candKey = normalizeVenueKey(pool[candIdx].name);
      if (candKey !== currentKey && !allOtherTitles.has(candKey)) {
        nextIdx = candIdx;
        break;
      }
    }
    if (nextIdx === -1) {
      nextIdx = (currentStop.currentAltIdx + 1) % pool.length;
    }
    const nextItem = pool[nextIdx];

    let nextDetail = nextItem.detail || nextItem.specialty || nextItem.note || currentStop.detail;
    if (currentStop.targetedPoolKey === 'sober_evening') {
      nextDetail = `🚫 Alcohol-Free Preference Applied: Replaced bar/beer garden with ${nextItem.note}`;
    } else if (!currentStop.targetedPoolKey) {
      if (currentStop.categoryKey === 'doner' || currentStop.categoryKey === 'splurge_dining') {
        if (activePrefIds.has('vegan') || activePrefIds.has('vegetarian')) {
          nextDetail = `🥗 Vegetarian/Vegan Pick: Ask for grilled veggie / falafel or plant-based option. ${nextDetail}`;
        }
        if (activePrefIds.has('halal')) {
          nextDetail = `🕌 Halal-Friendly: ${nextDetail}`;
        }
        if (activePrefIds.has('gluten_free')) {
          nextDetail += ' • 🌾 Gluten-free option available on request.';
        }
      } else if (currentStop.categoryKey === 'cafes' || currentStop.categoryKey === 'cafes_splurge') {
        if (activePrefIds.has('vegan')) nextDetail += ' • 🌱 Ask for oat/soy milk & vegan pastries.';
        if (activePrefIds.has('gluten_free')) nextDetail += ' • 🌾 Ask for gluten-free bakery options.';
      }
    }

    newStops[stopIdx] = {
      ...currentStop,
      currentAltIdx: nextIdx,
      title: nextItem.name,
      rating: nextItem.rating || null,
      price: nextItem.price || currentStop.price,
      location: nextItem.area,
      detail: nextDetail,
      mapsQuery: nextItem.mapQuery || `${nextItem.name} Berlin`
    };
  }

  targetDay.stops = newStops;

  const mapsStops = newStops.map(s => encodeURIComponent(s.mapsQuery)).join('/');
  targetDay.mapsRouteUrl = `https://www.google.com/maps/dir/${mapsStops}`;
  targetDay.mapsListUrl = `https://www.google.com/maps/search/${encodeURIComponent(targetDay.zone + ' ' + newStops.map(s => s.title.split(' (')[0]).join(' '))}`;

  newDays[dayIdx] = targetDay;

  return {
    ...prevPlan,
    days: newDays
  };
}

/**
 * Export plan as iCalendar (.ics) file
 */
export function exportItineraryToICS({ generatedPlan, startDate }) {
  if (!generatedPlan) return;

  let icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BerlinBase//Smart Itinerary Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:BerlinBase Trip Itinerary',
    'X-WR-TIMEZONE:Europe/Berlin'
  ];

  const curYear = startDate.getFullYear();
  const curMonth = startDate.getMonth();
  const curDate = startDate.getDate();

  generatedPlan.days.forEach((day, dIdx) => {
    const eventDate = new Date(curYear, curMonth, curDate + dIdx);
    const yyyy = eventDate.getFullYear();
    const mm = String(eventDate.getMonth() + 1).padStart(2, '0');
    const dd = String(eventDate.getDate()).padStart(2, '0');

    day.stops.forEach((stop, sIdx) => {
      let [timeStr, modifier] = stop.time.split(' ');
      let [hours, minutes] = timeStr.split(':');
      if (modifier === 'PM' && hours !== '12') hours = String(parseInt(hours, 10) + 12);
      if (modifier === 'AM' && hours === '12') hours = '00';
      hours = hours.padStart(2, '0');
      minutes = minutes.padStart(2, '0');

      const dtStart = `${yyyy}${mm}${dd}T${hours}${minutes}00`;
      const endHours = String((parseInt(hours, 10) + 2) % 24).padStart(2, '0');
      const dtEnd = `${yyyy}${mm}${dd}T${endHours}${minutes}00`;

      icsContent.push('BEGIN:VEVENT');
      icsContent.push(`UID:berlinbase-${dIdx}-${sIdx}-${Date.now()}@berlinbase.de`);
      icsContent.push(`SUMMARY:Day ${day.dayNumber}: ${stop.title}`);
      icsContent.push(`DESCRIPTION:${stop.type} - ${stop.detail.replace(/\n/g, ' ')}`);
      icsContent.push(`LOCATION:${stop.location}, Berlin`);
      icsContent.push(`DTSTART:${dtStart}`);
      icsContent.push(`DTEND:${dtEnd}`);
      icsContent.push('STATUS:CONFIRMED');
      icsContent.push('END:VEVENT');
    });
  });

  icsContent.push('END:VCALENDAR');

  const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `BerlinBase_Trip_${generatedPlan.dayCount}Days.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Open printable PDF dossier in new window
 */
export function exportItineraryToPDF({ generatedPlan }) {
  if (!generatedPlan) return;

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to export printable PDF.');
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>BerlinBase - ${generatedPlan.dayCount} Day Berlin Itinerary</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #111; line-height: 1.4; padding: 24px; }
        .header { border-bottom: 3px solid #F0D722; padding-bottom: 12px; margin-bottom: 20px; }
        h1 { margin: 0; font-size: 24px; color: #111; }
        .meta { color: #555; font-size: 13px; margin-top: 4px; }
        .badge { display: inline-block; background: #F0D722; color: #111; padding: 2px 8px; font-weight: bold; border-radius: 4px; font-size: 11px; margin-right: 6px; }
        .day-card { border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin-bottom: 20px; page-break-inside: avoid; }
        .day-title { font-size: 16px; font-weight: bold; color: #1a1a24; border-bottom: 1px solid #eee; padding-bottom: 6px; margin-bottom: 12px; }
        .stop { display: flex; margin-bottom: 10px; font-size: 13px; }
        .time { width: 80px; font-weight: bold; color: #444; }
        .stop-content { flex: 1; }
        .stop-name { font-weight: bold; color: #000; }
        .stop-detail { color: #666; font-size: 12px; margin-top: 2px; }
        .footer { font-size: 11px; color: #888; text-align: center; border-top: 1px solid #eee; padding-top: 12px; margin-top: 30px; }
        @media print {
          body { padding: 0; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🧭 BerlinBase Smart Trip Itinerary (${generatedPlan.dayCount} Days)</h1>
        <div class="meta">
          Dates: <strong>${generatedPlan.dayCount === 1 ? generatedPlan.startDate : `${generatedPlan.startDate} – ${generatedPlan.endDate}`}</strong> | 
          Mode: ${generatedPlan.isRainMode ? '☔ Rain Contingency Active' : '☀️ Standard Weather'} | 
          Tier: ${generatedPlan.budgetTier === 'splurge' ? '✨ Luxury & Michelin Splurge' : '💶 Authentic Local Value'}
        </div>
      </div>

      ${generatedPlan.days.map(d => `
        <div class="day-card">
          <div class="day-title">Day ${d.dayNumber}: ${d.title}</div>
          <div style="font-size: 12px; color: #555; margin-bottom: 12px;">Zone focus: ${d.focus}</div>
          ${d.stops.map(s => `
            <div class="stop">
              <div class="time">${s.time}</div>
              <div class="stop-content">
                <div class="stop-name">
                  ${s.title} ${s.rating ? `<span style="color:#d97706;">(★ ${s.rating})</span>` : ''} ${s.price ? `<span style="color:#059669;">[${s.price}]</span>` : ''}
                </div>
                <div class="stop-detail">${s.type} • ${s.detail} (Area: ${s.location})</div>
              </div>
            </div>
          `).join('')}
        </div>
      `).join('')}

      <div class="footer">
        Generated with BerlinBase AI Travel Engine • Offline Printable PDF Copy
      </div>

      <script>
        window.onload = function() { window.print(); }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}
