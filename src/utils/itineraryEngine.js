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

/**
 * Deterministic Itinerary Generation Engine
 * Groups activities strictly by geographic district clusters to minimize transit time,
 * while applying smart chips, 120+ free-text keywords, and user priority ordering.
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

  const days = [];

  for (let i = 0; i < dayCount; i++) {
    const dayNum = i + 1;
    const clusterKey = clusterKeys[i % clusterKeys.length];
    const cluster = districtClusters[clusterKey];
    const dayStops = [];

    // Helper to pick index based on hiddenGems preference
    const pickIdx = (poolLength, preferredIdx = 0) => {
      if (poolLength <= 1) return 0;
      if (flags.hiddenGems && preferredIdx === 0) return Math.min(poolLength - 1, 1);
      return preferredIdx % poolLength;
    };

    // 1. Specialty Café (Budget: Classic 4.2★+ | Splurge: Botanical/Chic Salon)
    if (selectedActivities.cafes) {
      const useSplurgeCafe = (budgetTier === 'splurge' || flags.romantic) && cluster.cafes_splurge?.length > 0;
      const cafePool = useSplurgeCafe ? cluster.cafes_splurge : cluster.cafes;
      const cIdx = pickIdx(cafePool.length, 0);
      const cafe = cafePool[cIdx];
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

    // 2. Museums / Architecture / Targeted Specialty Cultural Stop (30-category precision)
    const includeMuseumToday = selectedActivities.museums && (
      i % 2 === 0 ||
      tempo === 'efficient' ||
      topPriorities.has('museums') ||
      flags.architecture ||
      flags.familyKids ||
      flags.vintageThrift ||
      flags.vinylRecords ||
      flags.wellnessSpa ||
      flags.operaClassical ||
      flags.queerLgbtq ||
      flags.bookshopsCoworking ||
      flags.boutiqueShopping
    );
    if (includeMuseumToday) {
      if (flags.vintageThrift && TARGETED_VENUES.vintage_thrift[clusterKey]) {
        const v = TARGETED_VENUES.vintage_thrift[clusterKey];
        const vList = Object.values(TARGETED_VENUES.vintage_thrift);
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'vintage_thrift',
          clusterKey,
          currentAltIdx: Math.max(0, vList.findIndex(x => x.name === v.name)),
          time: '11:00 AM',
          type: '🛍️ Vintage Shops & Flea Markets',
          title: v.name,
          price: v.price,
          location: v.area,
          detail: v.detail,
          mapsQuery: v.mapQuery,
          isIndoor: true
        });
      } else if (flags.vinylRecords && TARGETED_VENUES.vinyl_records[clusterKey]) {
        const v = TARGETED_VENUES.vinyl_records[clusterKey];
        const vList = Object.values(TARGETED_VENUES.vinyl_records);
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'vinyl_records',
          clusterKey,
          currentAltIdx: Math.max(0, vList.findIndex(x => x.name === v.name)),
          time: '11:00 AM',
          type: '💿 Vinyl & Record Digging',
          title: v.name,
          price: v.price,
          location: v.area,
          detail: v.detail,
          mapsQuery: v.mapQuery,
          isIndoor: true
        });
      } else if (flags.wellnessSpa && (TARGETED_VENUES.wellness_spa[clusterKey] || TARGETED_VENUES.wellness_spa.mitte)) {
        const v = TARGETED_VENUES.wellness_spa[clusterKey] || TARGETED_VENUES.wellness_spa.mitte;
        const vList = Object.values(TARGETED_VENUES.wellness_spa);
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'wellness_spa',
          clusterKey,
          currentAltIdx: Math.max(0, vList.findIndex(x => x.name === v.name)),
          time: '11:00 AM',
          type: '🧖 Spa, Sauna & Thermal Wellness',
          title: v.name,
          price: v.price,
          location: v.area,
          detail: v.detail,
          mapsQuery: v.mapQuery,
          isIndoor: true
        });
      } else if (flags.queerLgbtq && (TARGETED_VENUES.queer_lgbtq[clusterKey] || TARGETED_VENUES.queer_lgbtq.mitte)) {
        const v = TARGETED_VENUES.queer_lgbtq[clusterKey] || TARGETED_VENUES.queer_lgbtq.mitte;
        const vList = Object.values(TARGETED_VENUES.queer_lgbtq);
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'queer_lgbtq',
          clusterKey,
          currentAltIdx: Math.max(0, vList.findIndex(x => x.name === v.name)),
          time: '11:00 AM',
          type: '🏳️‍🌈 Queer & LGBTQ+ Culture',
          title: v.name,
          price: v.price,
          location: v.area,
          detail: v.detail,
          mapsQuery: v.mapQuery,
          isIndoor: true
        });
      } else if (flags.operaClassical && i === 0) {
        const v = TARGETED_VENUES.opera_classical.mitte;
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'opera_classical',
          clusterKey,
          currentAltIdx: 0,
          time: '11:00 AM',
          type: '🎻 Classical Music & Stage Landmark',
          title: v.name,
          price: v.price,
          location: v.area,
          detail: v.detail,
          mapsQuery: v.mapQuery,
          isIndoor: true
        });
      } else if (flags.bookshopsCoworking && (TARGETED_VENUES.bookshops_coworking[clusterKey] || TARGETED_VENUES.bookshops_coworking.mitte)) {
        const v = TARGETED_VENUES.bookshops_coworking[clusterKey] || TARGETED_VENUES.bookshops_coworking.mitte;
        const vList = Object.values(TARGETED_VENUES.bookshops_coworking);
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'bookshops_coworking',
          clusterKey,
          currentAltIdx: Math.max(0, vList.findIndex(x => x.name === v.name)),
          time: '11:00 AM',
          type: '📚 Indie Bookshop & Reading Stop',
          title: v.name,
          price: v.price,
          location: v.area,
          detail: v.detail,
          mapsQuery: v.mapQuery,
          isIndoor: true
        });
      } else if (flags.boutiqueShopping && (TARGETED_VENUES.boutique_shopping[clusterKey] || TARGETED_VENUES.boutique_shopping.mitte)) {
        const v = TARGETED_VENUES.boutique_shopping[clusterKey] || TARGETED_VENUES.boutique_shopping.mitte;
        const vList = Object.values(TARGETED_VENUES.boutique_shopping);
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'boutique_shopping',
          clusterKey,
          currentAltIdx: Math.max(0, vList.findIndex(x => x.name === v.name)),
          time: '11:00 AM',
          type: '✨ Local Boutiques & Concept Stores',
          title: v.name,
          price: v.price,
          location: v.area,
          detail: v.detail,
          mapsQuery: v.mapQuery,
          isIndoor: true
        });
      } else if (flags.architecture && ARCHITECTURE_HIGHLIGHTS[clusterKey]) {
        const arch = ARCHITECTURE_HIGHLIGHTS[clusterKey];
        const archList = Object.values(ARCHITECTURE_HIGHLIGHTS);
        dayStops.push({
          categoryKey: 'museums',
          targetedPoolKey: 'architecture',
          clusterKey,
          currentAltIdx: Math.max(0, archList.findIndex(x => x.name === arch.name)),
          time: '11:00 AM',
          type: '🏛️ Bauhaus & Landmark Architecture',
          title: arch.name,
          location: arch.area,
          detail: arch.detail + (flags.photography ? ' • 📸 Prime geometric architecture photography spot.' : ''),
          mapsQuery: arch.mapQuery,
          isIndoor: true
        });
      } else {
        const museumPool = cluster.museums[museumType] || cluster.museums.general;
        for (let mIdx = 0; mIdx < museumsPerDay; mIdx++) {
          let chosenIdx = pickIdx(museumPool.length, mIdx);
          // Family-friendly prioritization (interactive / planetarium / tech museums)
          if (flags.familyKids && mIdx === 0) {
            const famIdx = museumPool.findIndex(m => /futurium|technik|computerspiele|planetarium/i.test(m.name));
            if (famIdx >= 0) chosenIdx = famIdx;
          }
          // Free/budget prioritization
          if (flags.budgetFree && mIdx === 0) {
            const freeIdx = museumPool.findIndex(m => /futurium|topography|east side|mauer/i.test(m.name));
            if (freeIdx >= 0) chosenIdx = freeIdx;
          }
          const mus = museumPool[chosenIdx % museumPool.length];
          let musDetail = 'Allow ~1.5 to 2 hours. Advance online reservation recommended.';
          if (flags.accessibility) musDetail += ' • ♿ Step-free elevator & wheelchair access available.';
          if (flags.budgetFree && /futurium|topography|east side/i.test(mus.name)) {
            musDetail = '💸 Free admission landmark! ' + musDetail;
          }
          dayStops.push({
            categoryKey: 'museums',
            clusterKey,
            currentAltIdx: chosenIdx % museumPool.length,
            time: mIdx === 0 ? '11:00 AM' : '02:45 PM',
            type: `🏛️ ${museumType === 'art' ? 'Art Gallery' : museumType === 'history' ? 'Cold War / History Museum' : 'Cultural Landmark'}`,
            title: mus.name,
            location: mus.area,
            detail: musDetail,
            mapsQuery: mus.mapQuery,
            isIndoor: mus.indoor !== false
          });
        }
      }
    }

    // 3. Lunch (Respects Food Markets, Asian Dining, Vegetarian/Vegan, Halal, Gluten-Free & Budget/Splurge)
    if (selectedActivities.doner) {
      if (flags.foodMarketsStreet && (TARGETED_VENUES.food_markets_street[clusterKey] || TARGETED_VENUES.food_markets_street.kreuzberg)) {
        const fm = TARGETED_VENUES.food_markets_street[clusterKey] || TARGETED_VENUES.food_markets_street.kreuzberg;
        const fmList = Object.values(TARGETED_VENUES.food_markets_street);
        dayStops.push({
          categoryKey: 'doner',
          targetedPoolKey: 'food_markets_street',
          clusterKey,
          currentAltIdx: Math.max(0, fmList.findIndex(x => x.name === fm.name)),
          time: '01:30 PM',
          type: '🧺 Iconic Berlin Food Hall & Market',
          title: fm.name,
          price: fm.price,
          location: fm.area,
          detail: fm.detail,
          mapsQuery: fm.mapQuery,
          isIndoor: true
        });
      } else if (flags.asianGlobalDining && TARGETED_VENUES.asian_global_dining[clusterKey]) {
        const asian = TARGETED_VENUES.asian_global_dining[clusterKey];
        const aList = Object.values(TARGETED_VENUES.asian_global_dining);
        dayStops.push({
          categoryKey: 'doner',
          targetedPoolKey: 'asian_global_dining',
          clusterKey,
          currentAltIdx: Math.max(0, aList.findIndex(x => x.name === asian.name)),
          time: '01:30 PM',
          type: '🍜 Ramen, Pho & Asian Street Food',
          title: asian.name,
          price: asian.price,
          location: asian.area,
          detail: asian.detail,
          mapsQuery: asian.mapQuery,
          isIndoor: true
        });
      } else if (budgetTier === 'splurge' && cluster.splurge_dining?.length > 0 && !flags.budgetFree) {
        let dIdx = pickIdx(cluster.splurge_dining.length, 0);
        if (flags.vegetarianVegan) {
          const vegIdx = cluster.splurge_dining.findIndex(item => /vegetarian|cookies cream|michelberger|farm-to-table/i.test(`${item.name} ${item.note}`));
          if (vegIdx >= 0) dIdx = vegIdx;
        } else if (flags.romantic) {
          const romIdx = cluster.splurge_dining.findIndex(item => /katz orange|romantic|hallesches|gugelhof/i.test(`${item.name} ${item.note}`));
          if (romIdx >= 0) dIdx = romIdx;
        }
        const dining = cluster.splurge_dining[dIdx];
        let diningNote = dining.note;
        if (flags.vegetarianVegan) diningNote = `🥗 Vegetarian/Vegan Priority: ${diningNote}`;
        if (flags.halal) diningNote = `🕌 Halal/Veggie-Safe Selection: Ask for vegetarian or seafood tasting menu. ${diningNote}`;
        if (flags.glutenFree) diningNote += ' • Gluten-free tasting adjustments available on request.';

        dayStops.push({
          categoryKey: 'splurge_dining',
          clusterKey,
          currentAltIdx: dIdx,
          time: '01:30 PM',
          type: flags.vegetarianVegan ? '🥗 Vegetarian Gourmet Lunch' : '🍽️ Splurge Gourmet Lunch / Bistro',
          title: dining.name,
          price: dining.price,
          location: dining.area,
          detail: diningNote,
          mapsQuery: dining.mapQuery,
          isIndoor: dining.indoor
        });
      } else {
        let dIdx = pickIdx(cluster.doner.length, 0);
        if (flags.vegetarianVegan) {
          const vegDonerIdx = cluster.doner.findIndex(item => /gemüse|veggie|vegetables/i.test(`${item.name} ${item.note}`));
          if (vegDonerIdx >= 0) dIdx = vegDonerIdx;
        }
        const don = cluster.doner[dIdx];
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
          currentAltIdx: dIdx,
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

    // 4. Cold War / Memorial or Boat Tour (honors user priority order + nature/romantic/streetArt preferences)
    const preferBoatFirst = selectedActivities.boat_tours && cluster.boat_tours?.length > 0 && (
      !selectedActivities.cold_war ||
      topPriorities.has('boat_tours') ||
      (flags.romantic && i % 2 === 0) ||
      (flags.natureParks && i % 2 === 1)
    );

    if (preferBoatFirst) {
      const boat = cluster.boat_tours[0];
      dayStops.push({
        categoryKey: 'boat_tours',
        clusterKey,
        currentAltIdx: 0,
        time: '04:00 PM',
        type: flags.romantic ? '💑 Scenic Romantic River Cruise' : '🚢 Scenic Spree River Cruise',
        title: boat.name,
        location: boat.area,
        detail: boat.note + (flags.photography ? ' • 📸 Top-deck golden hour skyline shots.' : ''),
        mapsQuery: boat.mapQuery,
        isIndoor: true
      });
    } else if (selectedActivities.cold_war && cluster.cold_war?.length > 0) {
      let cwIdx = pickIdx(cluster.cold_war.length, 0);
      if (flags.streetArt) {
        const artIdx = cluster.cold_war.findIndex(c => /east side|mauerpark|graffiti/i.test(`${c.name} ${c.note}`));
        if (artIdx >= 0) cwIdx = artIdx;
      }
      const cw = cluster.cold_war[cwIdx];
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
        currentAltIdx: cwIdx,
        time: '04:00 PM',
        type: flags.streetArt ? '🎨 Street Art & Historic Wall' : '🧱 Cold War & Memorial Site',
        title: cwTitle,
        location: cw.area,
        detail: cwDetail,
        mapsQuery: isRainMode && cw.rainAlt ? `${cw.rainAlt} Berlin` : cw.mapQuery,
        isIndoor: isRainMode || cw.indoor
      });
    }

    // 5. Evening Stop: Alcohol-Free, Jazz Live Music, Wine/Rooftop Bar, OR Beer Garden / Speakeasy
    if (selectedActivities.beer_gardens && (tempo !== 'chill' || i % 2 === 0 || topPriorities.has('beer_gardens') || flags.jazzLiveMusic || flags.wineRooftopBars)) {
      if (flags.alcoholFree) {
        const soberSpot = SOBER_EVENING_SPOTS[clusterKey] || SOBER_EVENING_SPOTS.mitte;
        const sList = Object.values(SOBER_EVENING_SPOTS);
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
      } else if (flags.jazzLiveMusic && TARGETED_VENUES.jazz_live_music[clusterKey]) {
        const jazz = TARGETED_VENUES.jazz_live_music[clusterKey];
        const jList = Object.values(TARGETED_VENUES.jazz_live_music);
        dayStops.push({
          categoryKey: 'beer_gardens',
          targetedPoolKey: 'jazz_live_music',
          clusterKey,
          currentAltIdx: Math.max(0, jList.findIndex(x => x.name === jazz.name)),
          time: '07:30 PM',
          type: '🎷 Live Jazz & Acoustic Evening',
          title: jazz.name,
          price: jazz.price,
          location: jazz.area,
          detail: jazz.detail,
          mapsQuery: jazz.mapQuery,
          isIndoor: true
        });
      } else if (flags.wineRooftopBars && (TARGETED_VENUES.wine_rooftop_bars[clusterKey] || TARGETED_VENUES.wine_rooftop_bars.kreuzberg)) {
        const wine = TARGETED_VENUES.wine_rooftop_bars[clusterKey] || TARGETED_VENUES.wine_rooftop_bars.kreuzberg;
        const wList = Object.values(TARGETED_VENUES.wine_rooftop_bars);
        dayStops.push({
          categoryKey: 'splurge_bars',
          targetedPoolKey: 'wine_rooftop_bars',
          clusterKey,
          currentAltIdx: Math.max(0, wList.findIndex(x => x.name === wine.name)),
          time: '06:30 PM',
          type: '🍷 Natural Wine & Rooftop Sunset',
          title: wine.name,
          price: wine.price,
          location: wine.area,
          detail: wine.detail,
          mapsQuery: wine.mapQuery,
          isIndoor: true
        });
      } else if (budgetTier === 'splurge' && cluster.splurge_bars?.length > 0 && !flags.budgetFree) {
        const bIdx = pickIdx(cluster.splurge_bars.length, 0);
        const bar = cluster.splurge_bars[bIdx];
        dayStops.push({
          categoryKey: 'splurge_bars',
          clusterKey,
          currentAltIdx: bIdx,
          time: '06:00 PM',
          type: '🍸 High-End Speakeasy & Cocktails',
          title: bar.name,
          price: bar.price,
          location: bar.area,
          detail: bar.note,
          mapsQuery: bar.mapQuery,
          isIndoor: bar.indoor
        });
      } else if (cluster.beer_gardens?.length > 0) {
        const bgIdx = pickIdx(cluster.beer_gardens.length, 0);
        const bg = cluster.beer_gardens[bgIdx];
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
          currentAltIdx: bgIdx,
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

    // 6. Club Nightlife (skipped if Family/Kids mode is active)
    if (selectedActivities.clubs && !flags.familyKids && (i === dayCount - 1 || i === 1 || topPriorities.has('clubs'))) {
      const clubsForGenre = cluster.clubs[clubGenre] || cluster.clubs.house;
      const mainClub = clubsForGenre[0];
      const backupClub = clubsForGenre[1] || clubsForGenre[0];

      dayStops.push({
        categoryKey: 'clubs',
        clusterKey,
        currentAltIdx: 0,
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

    // Google Maps Route URL
    const mapsStops = dayStops.map(s => encodeURIComponent(s.mapsQuery)).join('/');
    const googleMapsRouteUrl = `https://www.google.com/maps/dir/${mapsStops}`;

    // Google Maps Multi-Place Search List URL
    const googleMapsListUrl = `https://www.google.com/maps/search/${encodeURIComponent(cluster.zoneName + ' ' + dayStops.map(s => s.title.split(' (')[0]).join(' '))}`;

    days.push({
      dayNumber: dayNum,
      title: `Berlin Day ${dayNum} Trip: ${cluster.zoneName}`,
      zone: cluster.zoneName,
      focus: cluster.focus,
      stops: dayStops,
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
 * Substitute single stop with next curated venue while strictly preserving active user preferences
 */
export function substituteItineraryStop({
  prevPlan,
  dayIdx,
  stopIdx,
  museumType,
  clubGenre,
  districtClusters = DISTRICT_CLUSTERS
}) {
  if (!prevPlan) return prevPlan;

  const newDays = [...prevPlan.days];
  const targetDay = { ...newDays[dayIdx] };
  const newStops = [...targetDay.stops];
  const currentStop = newStops[stopIdx];

  const activePrefIds = new Set((prevPlan.appliedPreferences || []).map(p => p.id));

  let pool = [];
  if (currentStop.targetedPoolKey === 'sober_evening') {
    pool = Object.values(SOBER_EVENING_SPOTS);
  } else if (currentStop.targetedPoolKey === 'architecture') {
    pool = Object.values(ARCHITECTURE_HIGHLIGHTS);
  } else if (currentStop.targetedPoolKey && TARGETED_VENUES[currentStop.targetedPoolKey]) {
    pool = Object.values(TARGETED_VENUES[currentStop.targetedPoolKey]);
  } else {
    const cluster = districtClusters[currentStop.clusterKey];
    if (!cluster) return prevPlan;

    if (currentStop.categoryKey === 'museums') {
      pool = cluster.museums[museumType] || cluster.museums.general;
    } else if (currentStop.categoryKey === 'clubs') {
      pool = cluster.clubs[clubGenre] || cluster.clubs.house;
    } else {
      pool = cluster[currentStop.categoryKey] || [];
    }
  }

  if (pool.length <= 1) return prevPlan;

  const nextIdx = (currentStop.currentAltIdx + 1) % pool.length;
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
