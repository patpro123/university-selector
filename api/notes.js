import { sql } from '../lib/db.js';
import { requireAuth, readBody } from '../lib/auth.js';

// PUT /api/notes — save the free-text note for one university (shared across areas).
// Body: { university_slug, note_text }
export default async function handler(req, res) {
  if (req.method !== 'PUT') {
    res.setHeader('Allow', 'PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!requireAuth(req, res)) return;

  const { university_slug, note_text } = readBody(req);
  if (!university_slug) {
    return res.status(400).json({ error: 'Missing university_slug.' });
  }
  const text = typeof note_text === 'string' ? note_text : '';

  try {
    await sql`
      insert into notes (university_slug, note_text)
      values (${university_slug}, ${text})
      on conflict (university_slug)
      do update set note_text = excluded.note_text, updated_at = now()`;
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('PUT /api/notes failed:', err);
    return res.status(500).json({ error: 'Could not save note.' });
  }
}
