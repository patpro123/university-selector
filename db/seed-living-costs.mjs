// Seed the `living_costs` table from the per-country baseline. Usage: `node db/seed-living-costs.mjs`
// Idempotent, and never clobbers a human edit (same pattern as db/seed.mjs).
import { neon } from '@neondatabase/serverless';
import { slugify } from '../public/data/slug.js';
import { AH_THE, AH_QS, PSY_QS, PSY_THE, MED_QS } from '../public/data/rankings.js';
import { COL_BASELINE_BY_COUNTRY } from '../public/data/col-baseline.js';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Add it to your environment first.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

// slug -> country, deduped across every ranking table.
const byCountry = new Map();
for (const ds of [AH_THE, AH_QS, PSY_QS, PSY_THE, MED_QS]) {
  for (const r of ds) {
    const slug = slugify(r[1]);
    if (!byCountry.has(slug)) byCountry.set(slug, r[2]);
  }
}

let n = 0;
let skipped = 0;
for (const [slug, country] of byCountry) {
  const baseline = COL_BASELINE_BY_COUNTRY[country];
  if (!baseline) {
    skipped++;
    continue;
  }
  await sql`
    insert into living_costs (university_slug, annual_min_local, annual_max_local, currency)
    values (${slug}, ${baseline.min}, ${baseline.max}, ${baseline.currency})
    on conflict (university_slug) do update set
      annual_min_local = excluded.annual_min_local,
      annual_max_local = excluded.annual_max_local,
      currency = excluded.currency,
      updated_at = now()
    where living_costs.is_edited = false`; // never clobber human edits
  n++;
}
console.log(`Seeded/updated ${n} rows (${skipped} skipped — no country baseline). Human-edited rows left untouched.`);
