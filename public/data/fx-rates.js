// Static FX reference — no live API call (same "curated, verify at source" approach as
// tuition/cost data elsewhere in this app). APPROXIMATE rates to INR — re-check before
// relying on them for a real budget decision, and bump them here when they drift.
// Rates as of ~2026-09.
export const FX_TO_INR = {
  INR: 1,
  USD: 88,
  GBP: 112,
  EUR: 96,
  SGD: 66,
  CAD: 63,
  AUD: 57,
  CHF: 103,
  JPY: 0.59,
  CNY: 12.2,
  HKD: 11.3,
  MXN: 4.6,
  NZD: 53,
  // Volatile / high-inflation currencies — treat as rough placeholders only.
  ARS: 0.09,
  CLP: 0.095,
};

// Default currency for a university's country — used to pre-fill the tuition/living
// currency picker; always editable per university.
export const CURRENCY_BY_COUNTRY = {
  'United States': 'USD',
  'United Kingdom': 'GBP',
  Germany: 'EUR',
  Netherlands: 'EUR',
  Canada: 'CAD',
  Singapore: 'SGD',
  Belgium: 'EUR',
  Austria: 'EUR',
  France: 'EUR',
  China: 'CNY',
  Australia: 'AUD',
  Mexico: 'MXN',
  'Hong Kong': 'HKD',
  Argentina: 'ARS',
  Chile: 'CLP',
  Japan: 'JPY',
  'New Zealand': 'NZD',
  Switzerland: 'CHF',
};

export const CURRENCY_OPTIONS = Object.keys(FX_TO_INR);
