// Seed the `details` table with curated starter data. Usage: `node db/seed.mjs`
// Idempotent: re-running upserts the same rows (seed rows keep last_refreshed = null
// so the UI flags them "starter data — verify at source" until a human edits them).
import { neon } from '@neondatabase/serverless';
import { slugify } from '../public/data/slug.js';
import { SEED as rows } from '../public/data/seed-details.js';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Add it to your environment first.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

let n = 0;
for (const r of rows) {
  const slug = slugify(r.name);
  await sql`
    insert into details (university_slug, area, ug_courses, entry_requirements,
                         english_test, tuition_intl, duration, source_url,
                         last_refreshed, is_edited)
    values (${slug}, ${r.area}, ${JSON.stringify(r.ug_courses || [])},
            ${r.entry_requirements || ''}, ${r.english_test || ''}, ${r.tuition_intl || ''},
            ${r.duration || ''}, ${r.source_url || ''}, null, false)
    on conflict (university_slug, area) do update set
      ug_courses = excluded.ug_courses,
      entry_requirements = excluded.entry_requirements,
      english_test = excluded.english_test,
      tuition_intl = excluded.tuition_intl,
      duration = excluded.duration,
      source_url = excluded.source_url,
      updated_at = now()
    where details.is_edited = false`; // never clobber human edits
  n++;
  console.log(`✓ ${slug} · ${r.area}`);
}
console.log(`Seeded/updated ${n} rows (human-edited rows left untouched).`);
