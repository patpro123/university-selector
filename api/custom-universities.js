import { sql } from '../lib/db.js';
import { requireAuth, readBody } from '../lib/auth.js';
import { slugify } from '../public/data/slug.js';
import { regionFor } from '../public/data/regions.js';

const SUBJECTS = new Set(['ah', 'psy', 'med']);

// POST /api/custom-universities — add a university not in the curated rankings
// (passphrase required). Listing happens via /api/state.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAuth(req, res)) return;

  const body = readBody(req);
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const country = typeof body.country === 'string' ? body.country.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';
  const subjects = Array.isArray(body.subjects) ? body.subjects.filter((s) => SUBJECTS.has(s)) : [];
  const flag = typeof body.flag === 'string' ? body.flag.trim() : '';

  if (!name || !country || !subjects.length) {
    return res.status(400).json({ error: 'Name, country and at least one subject are required.' });
  }
  const slug = slugify(name);
  if (!slug) return res.status(400).json({ error: 'Could not derive a slug from that name.' });
  const region = regionFor(country);

  try {
    const rows = await sql`
      insert into custom_universities (university_slug, name, country, region, flag, website, subjects)
      values (${slug}, ${name}, ${country}, ${region}, ${flag}, ${website}, ${JSON.stringify(subjects)})
      on conflict (university_slug) do nothing
      returning university_slug, name, country, region, flag, website, subjects`;
    if (!rows.length) {
      return res.status(409).json({ error: 'A university with that name already exists.' });
    }
    return res.status(200).json({ university: rows[0] });
  } catch (err) {
    console.error('POST /api/custom-universities failed:', err);
    return res.status(500).json({ error: 'Could not add university.' });
  }
}
