// Seed the `scholarships` table from the curated starter data. Usage: `node db/seed-scholarships.mjs`
// Idempotent, and never clobbers a human edit (same pattern as db/seed.mjs).
import { neon } from '@neondatabase/serverless';
import { slugify } from '../public/data/slug.js';
import { SEED_SCHOLARSHIPS } from '../public/data/seed-scholarships.js';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Add it to your environment first.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

let n = 0;
for (const r of SEED_SCHOLARSHIPS) {
  const slug = slugify(r.name);
  await sql`
    insert into scholarships (university_slug, items)
    values (${slug}, ${JSON.stringify(r.items || [])})
    on conflict (university_slug) do update set
      items = excluded.items,
      updated_at = now()
    where scholarships.is_edited = false`; // never clobber human edits
  n++;
  console.log(`✓ ${slug} · ${(r.items || []).length} scholarship(s)`);
}
console.log(`Seeded/updated ${n} rows (human-edited rows left untouched).`);
