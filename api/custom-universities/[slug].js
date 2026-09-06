import { sql } from '../../lib/db.js';
import { requireAuth, readBody } from '../../lib/auth.js';
import { regionFor } from '../../public/data/regions.js';

const SUBJECTS = new Set(['ah', 'psy', 'med']);

// PUT    /api/custom-universities/:slug — edit a custom university (passphrase required).
// DELETE /api/custom-universities/:slug — remove it and all its saved data (passphrase required).
export default async function handler(req, res) {
  const { slug } = req.query;
  if (!slug) return res.status(400).json({ error: 'Invalid slug.' });
  if (!requireAuth(req, res)) return;

  if (req.method === 'PUT') {
    const body = readBody(req);
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const country = typeof body.country === 'string' ? body.country.trim() : '';
    const website = typeof body.website === 'string' ? body.website.trim() : '';
    const subjects = Array.isArray(body.subjects) ? body.subjects.filter((s) => SUBJECTS.has(s)) : [];
    const flag = typeof body.flag === 'string' ? body.flag.trim() : '';
    if (!name || !country || !subjects.length) {
      return res.status(400).json({ error: 'Name, country and at least one subject are required.' });
    }
    const region = regionFor(country);
    try {
      const rows = await sql`
        update custom_universities set
          name = ${name}, country = ${country}, region = ${region},
          flag = ${flag}, website = ${website}, subjects = ${JSON.stringify(subjects)},
          updated_at = now()
        where university_slug = ${slug}
        returning university_slug, name, country, region, flag, website, subjects`;
      if (!rows.length) return res.status(404).json({ error: 'University not found.' });
      return res.status(200).json({ university: rows[0] });
    } catch (err) {
      console.error('PUT /api/custom-universities failed:', err);
      return res.status(500).json({ error: 'Could not save changes.' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      // Clean up every table keyed by this slug, then the university row itself.
      await sql`delete from details where university_slug = ${slug}`;
      await sql`delete from living_costs where university_slug = ${slug}`;
      await sql`delete from scholarships where university_slug = ${slug}`;
      await sql`delete from research where university_slug = ${slug}`;
      await sql`delete from notes where university_slug = ${slug}`;
      await sql`delete from picks where university_slug = ${slug}`;
      const rows = await sql`delete from custom_universities where university_slug = ${slug} returning university_slug`;
      if (!rows.length) return res.status(404).json({ error: 'University not found.' });
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('DELETE /api/custom-universities failed:', err);
      return res.status(500).json({ error: 'Could not delete university.' });
    }
  }

  res.setHeader('Allow', 'PUT, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
