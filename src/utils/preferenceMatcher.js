/**
 * Travel Preference & Keyword Matcher Engine (30 Targeted Categories)
 * Supports 220+ real Berlin & European city-traveler keywords, clickable smart chips,
 * and keyboard-navigable live autocomplete suggestions.
 */

export const SMART_PREFERENCE_CHIPS = [
  { id: 'vegan', emoji: '🌱', label: 'Vegan' },
  { id: 'vegetarian', emoji: '🥗', label: 'Vegetarian' },
  { id: 'alcohol_free', emoji: '🚫', label: 'Alcohol-Free' },
  { id: 'bauhaus_architecture', emoji: '🏛️', label: 'Bauhaus & Architecture' },
  { id: 'vintage_thrift', emoji: '🛍️', label: 'Vintage & Flea Markets' },
  { id: 'street_art', emoji: '🎨', label: 'Street Art & Murals' },
  { id: 'romantic', emoji: '💑', label: 'Romantic / Partner' },
  { id: 'family_kids', emoji: '👨‍👩‍👧', label: 'Family & Kids' },
  { id: 'hidden_gems', emoji: '💎', label: 'Hidden Gems' },
  { id: 'photography', emoji: '📸', label: 'Photo Spots' },
  { id: 'halal', emoji: '🕌', label: 'Halal-Friendly' },
  { id: 'budget_free', emoji: '💸', label: 'Free / Budget' }
];

// 30 distinct, non-overlapping preference categories for high-precision itinerary customization
export const PREFERENCE_RULES = [
  {
    id: 'vegan',
    emoji: '🌱',
    label: 'Vegan Only',
    effectSummary: 'Selects 100% plant-based / vegan-friendly dining & oat-milk cafés',
    keywords: ['vegan', 'plant-based', 'plant based', 'dairy-free', 'dairy free', 'lactose-free', 'lactose free', 'oat milk', 'seitan', 'tofu']
  },
  {
    id: 'vegetarian',
    emoji: '🥗',
    label: 'Vegetarian',
    effectSummary: 'Prioritizes vegetarian dining (Cookies Cream, Gemüse/Falafel spots)',
    keywords: ['vegetarian', 'veggie', 'meatless', 'meat-free', 'no meat', 'herbivore', 'falafel', 'veggie kebab']
  },
  {
    id: 'halal',
    emoji: '🕌',
    label: 'Halal-Friendly',
    effectSummary: 'Selects halal/veggie-safe street eats & replaces alcohol venues',
    keywords: ['halal', 'no pork', 'pork-free', 'pork free', 'muslim', 'muslim-friendly', 'helal', 'kosher']
  },
  {
    id: 'gluten_free',
    emoji: '🌾',
    label: 'Gluten-Free',
    effectSummary: 'Adds celiac-safe & gluten-free dining guidance across stops',
    keywords: ['gluten-free', 'gluten free', 'celiac', 'coeliac', 'no gluten', 'allergies', 'allergy']
  },
  {
    id: 'alcohol_free',
    emoji: '🚫',
    label: 'Alcohol-Free',
    effectSummary: 'Replaces beer gardens & bars with tea salons & scenic sober walks',
    keywords: ['no alcohol', 'alcohol-free', 'alcohol free', 'sober', 'non-alcoholic', 'non alcoholic', 'mocktail', 'mocktails', 'zero proof', 'no beer', 'no bars', 'no drinking', 'dry', 'tea lover', 'alkolsüz']
  },
  {
    id: 'bauhaus_architecture',
    emoji: '🏛️',
    label: 'Bauhaus & Architecture',
    effectSummary: 'Swaps landmarks to Neue Nationalgalerie, Libeskind & Karl-Marx-Allee',
    keywords: ['bauhaus', 'architecture', 'architectural', 'brutalist', 'brutalism', 'modernist', 'modernism', 'mies van der rohe', 'libeskind', 'design', 'industrial', 'altbau', 'ddr architecture', 'soviet', 'urbanism', 'interior design', 'minimalist']
  },
  {
    id: 'vintage_thrift',
    emoji: '🛍️',
    label: 'Vintage & Flea Markets',
    effectSummary: 'Adds Humana Vintage, RAW/Boxhagener & Mauerpark flea market stops',
    keywords: ['vintage', 'vintage shops', 'thrift', 'second-hand', 'secondhand', 'flea market', 'flea markets', 'flohmarkt', 'antique', 'antiques', 'retro', 'upcycled']
  },
  {
    id: 'vinyl_records',
    emoji: '💿',
    label: 'Vinyl & Record Stores',
    effectSummary: 'Adds iconic Berlin record stores (Hard Wax, Space Hall, Oye Records)',
    keywords: ['vinyl', 'records', 'record store', 'record stores', 'digging', 'crate digging', 'turntable', 'lps']
  },
  {
    id: 'street_art',
    emoji: '🎨',
    label: 'Street Art & Murals',
    effectSummary: 'Highlights East Side Gallery, Urban Nation & Haus Schwarzenberg murals',
    keywords: ['street art', 'graffiti', 'mural', 'murals', 'urban art', 'underground art', 'artsy', 'indie', 'punk', 'alternative']
  },
  {
    id: 'romantic',
    emoji: '💑',
    label: 'Romantic / Partner',
    effectSummary: 'Picks botanical cafés, Spree sunset cruises & cozy courtyard dining',
    keywords: ['romantic', 'couple', 'partner', 'honeymoon', 'anniversary', 'date', 'date night', 'cozy', 'intimate', 'candlelight', 'girlfriend', 'boyfriend', 'wife', 'husband', 'sunset']
  },
  {
    id: 'family_kids',
    emoji: '👨‍👩‍👧',
    label: 'Family & Kids',
    effectSummary: 'Skips clubs & prioritizes Futurium, Technikmuseum & Planetarium',
    keywords: ['family', 'kids', 'kid-friendly', 'children', 'child-friendly', 'toddler', 'stroller', 'baby', 'family-friendly', 'playground', 'planetarium', 'parents', 'teens']
  },
  {
    id: 'photography',
    emoji: '📸',
    label: 'Photography & Views',
    effectSummary: 'Adds scenic viewpoints & golden-hour / analog camera tips',
    keywords: ['photography', 'photo', 'photos', 'instagram', 'instagrammable', 'aesthetic', 'viewpoint', 'panoramic', 'skyline', 'rooftop', 'golden hour', 'camera', 'analog', 'film photo']
  },
  {
    id: 'hidden_gems',
    emoji: '💎',
    label: 'Hidden Gems & Local',
    effectSummary: 'Swaps crowded tourist #1 picks for authentic local Kiez favorites',
    keywords: ['hidden gems', 'hidden gem', 'off the beaten path', 'offbeat', 'non-touristy', 'not touristy', 'local', 'locals', 'authentic', 'secret', 'less crowded', 'quiet', 'peaceful', 'neighborhood', 'kiez']
  },
  {
    id: 'nature_parks',
    emoji: '🌿',
    label: 'Parks, Lakes & Canals',
    effectSummary: 'Prioritizes Landwehrkanal, Tempelhofer Feld & Spree waterfronts',
    keywords: ['nature', 'park', 'parks', 'lake', 'lakes', 'waterfront', 'canal', 'river', 'green', 'cycling', 'bike', 'walking', 'walkable', 'outdoor', 'garden', 'botanical']
  },
  {
    id: 'budget_free',
    emoji: '💸',
    label: 'Free & Budget Gems',
    effectSummary: 'Prioritizes free-admission landmarks (Futurium, Topography) & street value',
    keywords: ['free', 'budget', 'cheap', 'student', 'backpacker', 'affordable', 'low-cost', 'low cost', 'free entry', 'no entry fee', 'solo', 'solo traveler']
  },
  {
    id: 'accessibility',
    emoji: '♿',
    label: 'Step-Free / Accessible',
    effectSummary: 'Adds wheelchair-accessible routes & elevator access guidance',
    keywords: ['accessible', 'wheelchair', 'step-free', 'step free', 'mobility', 'easy walking', 'senior']
  },
  {
    id: 'jazz_live_music',
    emoji: '🎷',
    label: 'Jazz & Live Music',
    effectSummary: 'Adds iconic live jazz & acoustic venues (B-Flat, Yorckschlösschen, Zig Zag)',
    keywords: ['jazz', 'live music', 'concert', 'concerts', 'acoustic', 'jam session', 'blues', 'soul', 'gig']
  },
  {
    id: 'opera_classical',
    emoji: '🎻',
    label: 'Opera, Classical & Theater',
    effectSummary: 'Highlights Berliner Philharmonie, Staatsoper & stage culture',
    keywords: ['opera', 'classical', 'classical music', 'philharmonie', 'symphony', 'ballet', 'theater', 'theatre', 'cabaret', 'comedy', 'stand-up']
  },
  {
    id: 'indie_cinema',
    emoji: '🎬',
    label: 'Indie & Open-Air Cinema',
    effectSummary: 'Includes historic OmU indie & summer open-air cinemas (Kino Central, Yorck)',
    keywords: ['cinema', 'film', 'movies', 'freiluftkino', 'open-air cinema', 'indie cinema', 'arthouse']
  },
  {
    id: 'bakery_brunch',
    emoji: '🥐',
    label: 'Bakeries & Brunch',
    effectSummary: 'Features Zeit für Brot, Distrikt Coffee, Silo & Anna Blume brunch stops',
    keywords: ['bakery', 'bakeries', 'pastry', 'pastries', 'croissant', 'sourdough', 'brunch', 'breakfast', 'cinnamon roll', 'bäckerei']
  },
  {
    id: 'gelato_dessert',
    emoji: '🍨',
    label: 'Gelato, Cake & Matcha',
    effectSummary: 'Highlights Five Elephant cheesecake, Hokey Pokey gelato & Kame matcha',
    keywords: ['matcha', 'ice cream', 'gelato', 'dessert', 'desserts', 'cake', 'cheesecake', 'chocolate', 'sweets', 'tiramisu']
  },
  {
    id: 'bookshops_coworking',
    emoji: '📚',
    label: 'Bookshops & Laptop Cafés',
    effectSummary: 'Adds Dussmann KulturKaufhaus, Shakespeare & Sons & St. Oberholz',
    keywords: ['bookshop', 'bookshops', 'bookstore', 'books', 'reading', 'library', 'coworking', 'laptop-friendly', 'wifi cafe', 'work-friendly', 'remote work']
  },
  {
    id: 'wellness_spa',
    emoji: '🧖',
    label: 'Spa, Sauna & Wellness',
    effectSummary: 'Adds Vabali Spa / Liquidrom thermal retreat & slow-travel rest slot',
    keywords: ['spa', 'sauna', 'wellness', 'vabali', 'liquidrom', 'thermal bath', 'hammam', 'relaxing', 'slow travel', 'massage']
  },
  {
    id: 'food_markets_street',
    emoji: '🧺',
    label: 'Food Halls & Street Markets',
    effectSummary: 'Adds Markthalle Neun, Boxhagener market & classic Currywurst stops',
    keywords: ['farmers market', 'food market', 'markthalle', 'food hall', 'currywurst', 'street food', 'market hall']
  },
  {
    id: 'boutique_shopping',
    emoji: '✨',
    label: 'Boutiques & Concept Stores',
    effectSummary: 'Adds Hackescher Höfe, Bikini Berlin & Oderberger Str. local designers',
    keywords: ['shopping', 'boutique', 'boutiques', 'concept store', 'local designers', 'fashion', 'mall', 'kurfürstendamm']
  },
  {
    id: 'wine_rooftop_bars',
    emoji: '🍷',
    label: 'Natural Wine & Rooftop Bars',
    effectSummary: 'Swaps evening stop to Klunkerkranich Rooftop, JAJA Wine or Monkey Bar',
    keywords: ['wine', 'wine bar', 'natural wine', 'rooftop bar', 'craft beer', 'beer tasting', 'cocktail bar', 'speakeasy']
  },
  {
    id: 'ww2_cold_war',
    emoji: '🧱',
    label: 'WW2 & Cold War History',
    effectSummary: 'Prioritizes Topography of Terror, Stasi Museum, Tränenpalast & Wall sites',
    keywords: ['ww2', 'world war 2', 'world war ii', 'cold war', 'berlin wall', 'stasi', 'prussian', 'palace', 'castle', 'bunker', 'ddr', 'christmas market']
  },
  {
    id: 'queer_lgbtq',
    emoji: '🏳️‍🌈',
    label: 'Queer & LGBTQ+ Berlin',
    effectSummary: 'Highlights Schwules Museum, SO36 & iconic queer-friendly Kiez culture',
    keywords: ['queer', 'lgbtq', 'lgbt', 'gay', 'gay-friendly', 'pride', 'csd', 'drag']
  },
  {
    id: 'pet_friendly',
    emoji: '🐶',
    label: 'Dog & Pet-Friendly',
    effectSummary: 'Prioritizes outdoor terraces, parks & pet-welcoming cafés/gardens',
    keywords: ['dog-friendly', 'dog friendly', 'pet-friendly', 'pet friendly', 'dogs', 'puppy', 'pets']
  },
  {
    id: 'asian_global_dining',
    emoji: '🍜',
    label: 'Ramen, Pho & Asian Dining',
    effectSummary: 'Swaps lunch to Cocolo Ramen, Wen Cheng Noodles or Madame Ngo',
    keywords: ['ramen', 'vietnamese', 'pho', 'asian food', 'asian', 'dumplings', 'noodles', 'sushi', 'korean', 'thai', 'turkish food', 'kebab', 'pizza', 'fine dining', 'michelin']
  }
];

/**
 * Parses both clicked smart chips and free-text preferences into structured flags & display badges
 */
export function parseTravelPreferences(selectedChips = [], customText = '') {
  const normalizedText = (customText || '').toLowerCase().trim();
  const activeSet = new Set(selectedChips);
  const matchedKeywordsByRule = {};

  PREFERENCE_RULES.forEach((rule) => {
    const matched = [];
    if (normalizedText) {
      rule.keywords.forEach((kw) => {
        // Prevent hyphenated compounds like "gluten-free" or "alcohol-free" from matching standalone "free"
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = kw === 'free'
          ? new RegExp(`(^|[\\s,;])free([\\s,;!.?]|$)`, 'i')
          : new RegExp(`(^|[^a-zA-Z0-9])${escaped}([^a-zA-Z0-9]|$)`, 'i');
        if (regex.test(normalizedText)) {
          matched.push(kw);
        }
      });
    }
    if (matched.length > 0) {
      activeSet.add(rule.id);
      matchedKeywordsByRule[rule.id] = matched;
    }
  });

  // Halal implies alcohol-free evening stops
  if (activeSet.has('halal')) {
    activeSet.add('alcohol_free');
  }

  const appliedBadges = PREFERENCE_RULES.filter((r) => activeSet.has(r.id)).map((r) => ({
    id: r.id,
    emoji: r.emoji,
    label: r.label,
    effectSummary: r.effectSummary,
    matchedKeywords: matchedKeywordsByRule[r.id] || []
  }));

  const flags = {
    vegan: activeSet.has('vegan'),
    vegetarian: activeSet.has('vegetarian'),
    vegetarianVegan: activeSet.has('vegan') || activeSet.has('vegetarian'),
    halal: activeSet.has('halal'),
    glutenFree: activeSet.has('gluten_free'),
    alcoholFree: activeSet.has('alcohol_free'),
    architecture: activeSet.has('bauhaus_architecture'),
    vintageThrift: activeSet.has('vintage_thrift'),
    vinylRecords: activeSet.has('vinyl_records'),
    streetArt: activeSet.has('street_art'),
    romantic: activeSet.has('romantic'),
    familyKids: activeSet.has('family_kids'),
    photography: activeSet.has('photography'),
    hiddenGems: activeSet.has('hidden_gems'),
    natureParks: activeSet.has('nature_parks'),
    budgetFree: activeSet.has('budget_free'),
    accessibility: activeSet.has('accessibility'),
    jazzLiveMusic: activeSet.has('jazz_live_music'),
    operaClassical: activeSet.has('opera_classical'),
    indieCinema: activeSet.has('indie_cinema'),
    bakeryBrunch: activeSet.has('bakery_brunch'),
    gelatoDessert: activeSet.has('gelato_dessert'),
    bookshopsCoworking: activeSet.has('bookshops_coworking'),
    wellnessSpa: activeSet.has('wellness_spa'),
    foodMarketsStreet: activeSet.has('food_markets_street'),
    boutiqueShopping: activeSet.has('boutique_shopping'),
    wineRooftopBars: activeSet.has('wine_rooftop_bars'),
    ww2ColdWar: activeSet.has('ww2_cold_war'),
    queerLgbtq: activeSet.has('queer_lgbtq'),
    petFriendly: activeSet.has('pet_friendly'),
    asianGlobalDining: activeSet.has('asian_global_dining')
  };

  return {
    flags,
    appliedBadges,
    rawText: customText.trim()
  };
}

/**
 * Curated user-friendly autocomplete phrases mapped cleanly to the 30 targeted rules
 */
export const AUTOCOMPLETE_PHRASES = [
  { text: 'Vintage Shops', ruleId: 'vintage_thrift', emoji: '🛍️', category: 'Vintage & Flea Markets' },
  { text: 'Sunday Flea Markets (Flohmarkt)', ruleId: 'vintage_thrift', emoji: '🧺', category: 'Vintage & Flea Markets' },
  { text: 'Thrift & Second-Hand Stores', ruleId: 'vintage_thrift', emoji: '🧥', category: 'Vintage & Flea Markets' },
  { text: 'Vinyl & Record Stores', ruleId: 'vinyl_records', emoji: '💿', category: 'Vinyl & Record Stores' },
  { text: 'Street Art & Graffiti Murals', ruleId: 'street_art', emoji: '🎨', category: 'Street Art & Murals' },
  { text: 'Vegan Food Only', ruleId: 'vegan', emoji: '🌱', category: 'Vegan Only' },
  { text: 'Plant-Based & Oat Milk Cafés', ruleId: 'vegan', emoji: '☕', category: 'Vegan Only' },
  { text: 'Vegetarian Only', ruleId: 'vegetarian', emoji: '🥗', category: 'Vegetarian' },
  { text: 'Falafel & Veggie Kebab', ruleId: 'vegetarian', emoji: '🥙', category: 'Vegetarian' },
  { text: 'Halal-Friendly Dining', ruleId: 'halal', emoji: '🕌', category: 'Halal-Friendly' },
  { text: 'Gluten-Free / Celiac Safe', ruleId: 'gluten_free', emoji: '🌾', category: 'Gluten-Free' },
  { text: 'No Alcohol / Alcohol-Free', ruleId: 'alcohol_free', emoji: '🚫', category: 'Alcohol-Free' },
  { text: 'Sober Evening & Tea Bars', ruleId: 'alcohol_free', emoji: '🍵', category: 'Alcohol-Free' },
  { text: 'Bauhaus Architecture', ruleId: 'bauhaus_architecture', emoji: '🏛️', category: 'Bauhaus & Architecture' },
  { text: 'Brutalist & Modernist Buildings', ruleId: 'bauhaus_architecture', emoji: '🏗️', category: 'Bauhaus & Architecture' },
  { text: 'Daniel Libeskind & Mies van der Rohe', ruleId: 'bauhaus_architecture', emoji: '📐', category: 'Bauhaus & Architecture' },
  { text: 'Romantic Sunset & Cozy Dinner', ruleId: 'romantic', emoji: '💑', category: 'Romantic / Partner' },
  { text: 'Family & Kid-Friendly Museums', ruleId: 'family_kids', emoji: '👨‍👩‍👧', category: 'Family & Kids' },
  { text: 'Photography & Golden Hour Views', ruleId: 'photography', emoji: '📸', category: 'Photography & Views' },
  { text: 'Analog Film Photography Spots', ruleId: 'photography', emoji: '🎞️', category: 'Photography & Views' },
  { text: 'Hidden Gems (Off the Beaten Path)', ruleId: 'hidden_gems', emoji: '💎', category: 'Hidden Gems & Local' },
  { text: 'Parks, Lakes & Canal Walks', ruleId: 'nature_parks', emoji: '🌿', category: 'Parks, Lakes & Canals' },
  { text: 'Free Entry & Student Budget', ruleId: 'budget_free', emoji: '💸', category: 'Free & Budget Gems' },
  { text: 'Wheelchair / Step-Free Access', ruleId: 'accessibility', emoji: '♿', category: 'Step-Free / Accessible' },
  { text: 'Jazz & Live Music Bars', ruleId: 'jazz_live_music', emoji: '🎷', category: 'Jazz & Live Music' },
  { text: 'Opera, Classical & Philharmonie', ruleId: 'opera_classical', emoji: '🎻', category: 'Opera, Classical & Theater' },
  { text: 'Indie & Open-Air Cinema', ruleId: 'indie_cinema', emoji: '🎬', category: 'Indie & Open-Air Cinema' },
  { text: 'Artisan Bakeries & Brunch', ruleId: 'bakery_brunch', emoji: '🥐', category: 'Bakeries & Brunch' },
  { text: 'Matcha, Gelato & Cheesecake', ruleId: 'gelato_dessert', emoji: '🍨', category: 'Gelato, Cake & Matcha' },
  { text: 'Bookshops & Laptop-Friendly Cafés', ruleId: 'bookshops_coworking', emoji: '📚', category: 'Bookshops & Laptop Cafés' },
  { text: 'Spa, Sauna & Wellness (Vabali)', ruleId: 'wellness_spa', emoji: '🧖', category: 'Spa, Sauna & Wellness' },
  { text: 'Markthalle & Local Food Markets', ruleId: 'food_markets_street', emoji: '🧺', category: 'Food Halls & Street Markets' },
  { text: 'Boutique Shopping & Concept Stores', ruleId: 'boutique_shopping', emoji: '✨', category: 'Boutiques & Concept Stores' },
  { text: 'Natural Wine & Rooftop Bars', ruleId: 'wine_rooftop_bars', emoji: '🍷', category: 'Natural Wine & Rooftop Bars' },
  { text: 'WW2 & Cold War History', ruleId: 'ww2_cold_war', emoji: '🧱', category: 'WW2 & Cold War History' },
  { text: 'Queer & LGBTQ+ Friendly Berlin', ruleId: 'queer_lgbtq', emoji: '🏳️‍🌈', category: 'Queer & LGBTQ+ Berlin' },
  { text: 'Dog & Pet-Friendly Spots', ruleId: 'pet_friendly', emoji: '🐶', category: 'Dog & Pet-Friendly' },
  { text: 'Ramen, Pho & Asian Street Food', ruleId: 'asian_global_dining', emoji: '🍜', category: 'Ramen, Pho & Asian Dining' }
];

/**
 * Returns top matching clickable suggestions for the user's current typed token
 */
export function getKeywordSuggestions(inputText = '', limit = 6) {
  const parts = inputText.split(',');
  const currentFragment = (parts[parts.length - 1] || '').trim().toLowerCase();
  if (currentFragment.length < 2) return [];

  const alreadyUsed = new Set(
    parts
      .slice(0, -1)
      .map((p) => p.trim().toLowerCase())
      .filter(Boolean)
  );

  const scored = [];
  const seenText = new Set();

  // 1. Score curated rich phrases first
  AUTOCOMPLETE_PHRASES.forEach((item) => {
    const lower = item.text.toLowerCase();
    if (alreadyUsed.has(lower)) return;
    const words = lower.split(/[\s/&()-]+/);
    let score = 0;
    if (lower.startsWith(currentFragment)) score = 100;
    else if (words.some((w) => w.startsWith(currentFragment))) score = 80;
    else if (lower.includes(currentFragment)) score = 50;

    if (score > 0) {
      seenText.add(lower);
      scored.push({ ...item, score });
    }
  });

  // 2. Also match across all 220+ rule keywords so any typed keyword surfaces cleanly
  PREFERENCE_RULES.forEach((rule) => {
    rule.keywords.forEach((kw) => {
      const lowerKw = kw.toLowerCase();
      if (seenText.has(lowerKw) || alreadyUsed.has(lowerKw)) return;
      let score = 0;
      if (lowerKw.startsWith(currentFragment)) score = 70;
      else if (lowerKw.includes(currentFragment)) score = 35;

      if (score > 0) {
        seenText.add(lowerKw);
        const formatted = kw
          .split(' ')
          .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
          .join(' ');
        scored.push({
          text: formatted,
          ruleId: rule.id,
          emoji: rule.emoji,
          category: rule.label,
          score
        });
      }
    });
  });

  return scored
    .sort((a, b) => b.score - a.score || a.text.length - b.text.length)
    .slice(0, limit);
}
