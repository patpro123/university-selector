import { sql } from '../../lib/db.js';
import { requireAuth, readBody } from '../../lib/auth.js';

// GET /api/scholarships/:slug — fetch one university's scholarship list (open).
// PUT /api/scholarships/:slug — save edits to it (passphrase required).
export default async function handler(req, res) {
  const { slug } = req.query;
  if (!slug) {
    return res.status(400).json({ error: 'Invalid slug.' });
  }

  if (req.method === 'GET') {
    try {
      const rows = await sql`
        select university_slug, items, is_edited
        from scholarships where university_slug = ${slug}`;
      return res.status(200).json({ scholarships: rows[0] || null });
    } catch (err) {
      console.error('GET /api/scholarships failed:', err);
      return res.status(500).json({ error: 'Could not load scholarships.' });
    }
  }

  if (req.method === 'PUT') {
    if (!requireAuth(req, res)) return;
    const body = readBody(req);
    const items = Array.isArray(body.items) ? body.items : [];
    try {
      await sql`
        insert into scholarships (university_slug, items, is_edited)
        values (${slug}, ${JSON.stringify(items)}, true)
        on conflict (university_slug) do update set
          items = excluded.items,
          is_edited = true,
          updated_at = now()`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('PUT /api/scholarships failed:', err);
      return res.status(500).json({ error: 'Could not save scholarships.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT');
  return res.status(405).json({ error: 'Method not allowed' });
}
