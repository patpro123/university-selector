// Curated STARTER cost-of-living baseline — one approximate annual figure per country
// (rent + food + transport + misc, moderate student budget, in the country's own
// currency). Country-level granularity is coarse (London > a small US college town)
// but gives every university a usable starting number; edit per-university once real
// figures are known. Same "curated + editable, verify at source" pattern as tuition.
export const COL_BASELINE_BY_COUNTRY = {
  'United States': { min: 14000, max: 22000, currency: 'USD' },
  'United Kingdom': { min: 11000, max: 16000, currency: 'GBP' },
  Germany: { min: 9000, max: 12000, currency: 'EUR' },
  Netherlands: { min: 10000, max: 13000, currency: 'EUR' },
  Canada: { min: 12000, max: 16000, currency: 'CAD' },
  Singapore: { min: 12000, max: 16000, currency: 'SGD' },
  Belgium: { min: 9000, max: 11000, currency: 'EUR' },
  Austria: { min: 9000, max: 11000, currency: 'EUR' },
  France: { min: 9000, max: 12000, currency: 'EUR' },
  China: { min: 40000, max: 60000, currency: 'CNY' },
  Australia: { min: 18000, max: 22000, currency: 'AUD' },
  Mexico: { min: 80000, max: 120000, currency: 'MXN' },
  'Hong Kong': { min: 80000, max: 110000, currency: 'HKD' },
  Argentina: { min: 3000000, max: 5000000, currency: 'ARS' },
  Chile: { min: 5000000, max: 7000000, currency: 'CLP' },
  Japan: { min: 1200000, max: 1600000, currency: 'JPY' },
  'New Zealand': { min: 15000, max: 18000, currency: 'NZD' },
  Switzerland: { min: 18000, max: 22000, currency: 'CHF' },
  // Added for the top-80 expansion — rough placeholders, verify per city before relying on them.
  Italy: { min: 9000, max: 12000, currency: 'EUR' },
  Spain: { min: 8500, max: 11000, currency: 'EUR' },
  Ireland: { min: 12000, max: 16000, currency: 'EUR' },
  Finland: { min: 9000, max: 11000, currency: 'EUR' },
  Denmark: { min: 85000, max: 110000, currency: 'DKK' },
  Norway: { min: 130000, max: 170000, currency: 'NOK' },
  Sweden: { min: 90000, max: 120000, currency: 'SEK' },
  Russia: { min: 350000, max: 600000, currency: 'RUB' },
  'South Korea': { min: 12000000, max: 18000000, currency: 'KRW' },
  Taiwan: { min: 200000, max: 300000, currency: 'TWD' },
  Brazil: { min: 30000, max: 48000, currency: 'BRL' },
  Colombia: { min: 25000000, max: 40000000, currency: 'COP' },
};
