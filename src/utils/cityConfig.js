// Standardized Multi-City Configuration & Currency Utilities for CityBase
// Supports global expansion (Europe, Americas, Asia) with per-city currency and schema rules.

export const CITY_SCHEMA_VERSION = '1.0';

export const CURRENCIES = {
  EUR: { code: 'EUR', symbol: '€', position: 'prefix', decimals: 0, rateFromEur: 1 },
  USD: { code: 'USD', symbol: '$', position: 'prefix', decimals: 0, rateFromEur: 1.09 },
  GBP: { code: 'GBP', symbol: '£', position: 'prefix', decimals: 0, rateFromEur: 0.85 },
  CZK: { code: 'CZK', symbol: 'Kč', position: 'suffix', decimals: 0, rateFromEur: 25.2 },
  JPY: { code: 'JPY', symbol: '¥', position: 'prefix', decimals: 0, rateFromEur: 165 },
};

/**
 * Resolve a currency config object from a currency code or object.
 */
export function resolveCurrency(currencyOrCode = 'EUR') {
  if (typeof currencyOrCode === 'string') {
    return CURRENCIES[currencyOrCode] || CURRENCIES.EUR;
  }
  return { ...CURRENCIES.EUR, ...currencyOrCode };
}

/**
 * Convert an amount between two currencies using EUR as the base pivot.
 */
export function convertCurrency(amount, fromCode = 'EUR', toCode = 'EUR') {
  if (!Number.isFinite(amount)) return 0;
  if (fromCode === toCode) return amount;
  const from = resolveCurrency(fromCode);
  const to = resolveCurrency(toCode);
  const amountInEur = amount / (from.rateFromEur || 1);
  return amountInEur * (to.rateFromEur || 1);
}

/**
 * Format a numeric amount according to a city's currency config.
 * Supports signed values (+€1,200 / -€200) and compact thousands (€1.2k).
 */
export function formatCurrency(amount, currencyOrCode = 'EUR', options = {}) {
  const { signed = false, compact = false, decimals } = options;
  const cur = resolveCurrency(currencyOrCode);
  const absVal = Math.abs(Number(amount) || 0);
  const signPrefix = amount < 0 ? '-' : signed && amount > 0 ? '+' : '';

  let formattedNumber;
  if (compact && absVal >= 1000) {
    const kVal = absVal / 1000;
    formattedNumber = `${Number.isInteger(kVal) ? kVal : kVal.toFixed(1)}k`;
  } else {
    const dec = typeof decimals === 'number' ? decimals : cur.decimals;
    formattedNumber = Math.round(absVal).toLocaleString('en-US', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    });
  }

  if (cur.position === 'suffix') {
    return `${signPrefix}${formattedNumber} ${cur.symbol}`;
  }
  return `${signPrefix}${cur.symbol}${formattedNumber}`;
}

/**
 * Detect whether CityBase is running inside the native mobile app wrapper (Capacitor)
 * or previewed via ?mode=app query param.
 */
export function isMobileAppEnvironment() {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'app') return true;
    return Boolean(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  } catch {
    return false;
  }
}
