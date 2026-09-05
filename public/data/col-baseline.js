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
};
