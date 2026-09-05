import { sql } from '../../lib/db.js';
import { requireAuth, readBody } from '../../lib/auth.js';

// GET /api/living-costs/:slug — fetch one university's cost-of-living estimate (open).
// PUT /api/living-costs/:slug — save edits to it (passphrase required).
export default async function handler(req, res) {
  const { slug } = req.query;
  if (!slug) {
    return res.status(400).json({ error: 'Invalid slug.' });
  }

  if (req.method === 'GET') {
    try {
      const rows = await sql`
        select university_slug, annual_min_local, annual_max_local, currency, is_edited
        from living_costs where university_slug = ${slug}`;
      return res.status(200).json({ cost: rows[0] || null });
    } catch (err) {
      console.error('GET /api/living-costs failed:', err);
      return res.status(500).json({ error: 'Could not load cost of living.' });
    }
  }

  if (req.method === 'PUT') {
    if (!requireAuth(req, res)) return;
    const body = readBody(req);
    const num = (v) => (v === '' || v === null || v === undefined || isNaN(Number(v)) ? 0 : Number(v));
    const currency = typeof body.currency === 'string' && body.currency.trim() ? body.currency.trim() : 'USD';
    try {
      await sql`
        insert into living_costs (university_slug, annual_min_local, annual_max_local, currency, is_edited)
        values (${slug}, ${num(body.annual_min_local)}, ${num(body.annual_max_local)}, ${currency}, true)
        on conflict (university_slug) do update set
          annual_min_local = excluded.annual_min_local,
          annual_max_local = excluded.annual_max_local,
          currency = excluded.currency,
          is_edited = true,
          updated_at = now()`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('PUT /api/living-costs failed:', err);
      return res.status(500).json({ error: 'Could not save cost of living.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT');
  return res.status(405).json({ error: 'Method not allowed' });
}
