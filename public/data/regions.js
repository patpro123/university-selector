// Broad region grouping on top of the per-country data — shared by the browser app AND
// API handlers that need to compute a region for a newly added custom university.
export const REGION_ORDER = ['UK', 'US', 'Europe', 'Asia', 'Australia', 'Other'];

export const REGION_LABELS = {
  UK: 'United Kingdom',
  US: 'United States',
  Europe: 'Europe',
  Asia: 'Asia',
  Australia: 'Australia / Oceania',
  Other: 'Other',
};

const COUNTRY_TO_REGION = {
  'United Kingdom': 'UK',
  'United States': 'US',
  Germany: 'Europe',
  Netherlands: 'Europe',
  Belgium: 'Europe',
  Austria: 'Europe',
  France: 'Europe',
  Switzerland: 'Europe',
  Italy: 'Europe',
  Spain: 'Europe',
  Denmark: 'Europe',
  Finland: 'Europe',
  Norway: 'Europe',
  Sweden: 'Europe',
  Ireland: 'Europe',
  Russia: 'Europe',
  'South Korea': 'Asia',
  Taiwan: 'Asia',
  China: 'Asia',
  Singapore: 'Asia',
  'Hong Kong': 'Asia',
  Japan: 'Asia',
  Australia: 'Australia',
  'New Zealand': 'Australia',
};

export function regionFor(country) {
  return COUNTRY_TO_REGION[country] || 'Other';
}
