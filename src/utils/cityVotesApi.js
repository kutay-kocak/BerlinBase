// Centralized Anonymous City Voting Client for CityBase Hub
// Priority:
// 1. Supabase REST API (when VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are configured)
// 2. Formspree Endpoint (when VITE_FORMSPREE_VOTE_URL is configured)
// 3. FormSubmit AJAX fallback (active immediately using existing creator inbox, max 1 vote per city per browser)

const SENT_VOTES_STORAGE_KEY = 'citybase_sent_city_votes_v1';
const DEFAULT_FORMSUBMIT_URL = 'https://formsubmit.co/ajax/kutay1kocak@gmail.com';

function getSentCityVotes() {
  try {
    const raw = localStorage.getItem(SENT_VOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function markCityVoteSent(cityId) {
  try {
    const sent = getSentCityVotes();
    if (!sent.includes(cityId)) {
      localStorage.setItem(SENT_VOTES_STORAGE_KEY, JSON.stringify([...sent, cityId]));
    }
  } catch {
    // Ignore storage errors in restricted WebViews
  }
}

export function getVotingBackendMode() {
  if (import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY) {
    return 'supabase';
  }
  if (import.meta.env.VITE_FORMSPREE_VOTE_URL) {
    return 'formspree';
  }
  return 'formsubmit';
}

/**
 * Submit a real anonymous city vote to the configured centralized backend.
 * Guarantees at most one network dispatch per city per browser to prevent duplicates/spam.
 */
export async function submitCityVote(city) {
  if (!city || !city.id) return { ok: false, skipped: true };

  // Avoid sending duplicate network requests if this browser already transmitted a vote for this city
  const alreadySent = getSentCityVotes();
  if (alreadySent.includes(city.id)) {
    return { ok: true, alreadyRecorded: true, mode: getVotingBackendMode() };
  }

  const mode = getVotingBackendMode();
  const payload = {
    city_id: city.id,
    city_name: city.cityName,
    brand_name: city.brandName,
    country: city.country,
    region: city.region || 'Europe',
    source: window.Capacitor?.isNativePlatform?.() ? 'android_app' : 'web',
    voted_at: new Date().toISOString(),
  };

  try {
    if (mode === 'supabase') {
      // Normalize URL so both "https://<ref>.supabase.co" and "https://<ref>.supabase.co/rest/v1/" work identically
      const supabaseBaseUrl = import.meta.env.VITE_SUPABASE_URL
        .trim()
        .replace(/\/+$/, '')
        .replace(/\/rest\/v1$/i, '');
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY.trim();
      const headers = {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Prefer: 'return=minimal',
      };
      // Legacy JWT anon keys (eyJ...) support Authorization Bearer; new sb_publishable_ keys authenticate via apikey header
      if (anonKey.startsWith('eyJ')) {
        headers.Authorization = `Bearer ${anonKey}`;
      }
      const res = await fetch(`${supabaseBaseUrl}/rest/v1/city_votes`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Supabase vote error: ${res.status}`);
      markCityVoteSent(city.id);
      return { ok: true, mode };
    }

    if (mode === 'formspree') {
      const res = await fetch(import.meta.env.VITE_FORMSPREE_VOTE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `CityBase Next City Vote: ${city.cityName}`,
          ...payload,
        }),
      });
      if (!res.ok) throw new Error(`Formspree vote error: ${res.status}`);
      markCityVoteSent(city.id);
      return { ok: true, mode };
    }

    // Default active collector: FormSubmit AJAX (zero-config, works immediately)
    const res = await fetch(DEFAULT_FORMSUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `CityBase Next City Vote: ${city.cityName} (${city.brandName})`,
        _template: 'table',
        _captcha: 'false',
        ...payload,
      }),
    });
    if (!res.ok) throw new Error(`FormSubmit vote error: ${res.status}`);
    markCityVoteSent(city.id);
    return { ok: true, mode };
  } catch (err) {
    console.warn('City vote remote sync deferred (saved locally):', err);
    return { ok: false, error: err.message, mode };
  }
}
