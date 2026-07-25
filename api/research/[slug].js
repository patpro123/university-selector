import { sql } from '../../lib/db.js';
import { requireAuth, readBody } from '../../lib/auth.js';

// GET /api/research/:slug — the deep research workspace for one university (open).
// PUT /api/research/:slug — save it (passphrase required).
export default async function handler(req, res) {
  const { slug } = req.query;
  if (!slug) return res.status(400).json({ error: 'Missing slug.' });

  if (req.method === 'GET') {
    try {
      const rows = await sql`
        select university_slug, course_requirement, profile_requirement,
               type_of_asks, research_log, updated_at
        from research where university_slug = ${slug}`;
      return res.status(200).json({ research: rows[0] || null });
    } catch (err) {
      console.error('GET /api/research failed:', err);
      return res.status(500).json({ error: 'Could not load research.' });
    }
  }

  if (req.method === 'PUT') {
    if (!requireAuth(req, res)) return;
    const body = readBody(req);
    const str = (v) => (typeof v === 'string' ? v : '');
    try {
      await sql`
        insert into research (university_slug, course_requirement, profile_requirement,
                              type_of_asks, research_log)
        values (${slug}, ${str(body.course_requirement)}, ${str(body.profile_requirement)},
                ${str(body.type_of_asks)}, ${str(body.research_log)})
        on conflict (university_slug) do update set
          course_requirement = excluded.course_requirement,
          profile_requirement = excluded.profile_requirement,
          type_of_asks = excluded.type_of_asks,
          research_log = excluded.research_log,
          updated_at = now()`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('PUT /api/research failed:', err);
      return res.status(500).json({ error: 'Could not save research.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT');
  return res.status(405).json({ error: 'Method not allowed' });
}
