import { sql } from '../lib/db.js';
import { requireAuth, readBody } from '../lib/auth.js';

const SUBJECTS = new Set(['ah', 'psy', 'med']);
const CATEGORIES = new Set(['dream', 'reach', 'backup']);

// PUT /api/picks — set or clear a D/R/B mark for one (university, subject).
// Body: { university_slug, subject, category }  — category null/"" clears the pick.
export default async function handler(req, res) {
  if (req.method !== 'PUT') {
    res.setHeader('Allow', 'PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAuth(req, res)) return;

  const { university_slug, subject, category } = readBody(req);
  if (!university_slug || !SUBJECTS.has(subject)) {
    return res.status(400).json({ error: 'Invalid university_slug or subject.' });
  }

  try {
    if (!category) {
      await sql`delete from picks where university_slug = ${university_slug} and subject = ${subject}`;
      return res.status(200).json({ cleared: true });
    }
    if (!CATEGORIES.has(category)) {
      return res.status(400).json({ error: 'Invalid category.' });
    }
    await sql`
      insert into picks (university_slug, subject, category)
      values (${university_slug}, ${subject}, ${category})
      on conflict (university_slug, subject)
      do update set category = excluded.category, updated_at = now()`;
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('PUT /api/picks failed:', err);
    return res.status(500).json({ error: 'Could not save pick.' });
  }
}
