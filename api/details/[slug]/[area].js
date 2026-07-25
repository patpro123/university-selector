import { sql } from '../../../lib/db.js';
import { requireAuth, readBody } from '../../../lib/auth.js';

const AREAS = new Set(['ah', 'psy', 'med']);

// GET  /api/details/:slug/:area  — fetch one drill-down card (open).
// PUT  /api/details/:slug/:area  — save edits to it (passphrase required).
export default async function handler(req, res) {
  const { slug, area } = req.query;
  if (!slug || !AREAS.has(area)) {
    return res.status(400).json({ error: 'Invalid slug or area.' });
  }

  if (req.method === 'GET') {
    try {
      const rows = await sql`
        select university_slug, area, ug_courses, entry_requirements, english_test,
               tuition_intl, duration, source_url, last_refreshed, is_edited
        from details where university_slug = ${slug} and area = ${area}`;
      return res.status(200).json({ detail: rows[0] || null });
    } catch (err) {
      console.error('GET /api/details failed:', err);
      return res.status(500).json({ error: 'Could not load details.' });
    }
  }

  if (req.method === 'PUT') {
    if (!requireAuth(req, res)) return;
    const body = readBody(req);
    const ugCourses = Array.isArray(body.ug_courses) ? body.ug_courses : [];
    const str = (v) => (typeof v === 'string' ? v : '');
    // Any human save marks the card edited and stamps last_refreshed = now.
    try {
      await sql`
        insert into details (university_slug, area, ug_courses, entry_requirements,
                             english_test, tuition_intl, duration, source_url,
                             last_refreshed, is_edited)
        values (${slug}, ${area}, ${JSON.stringify(ugCourses)}, ${str(body.entry_requirements)},
                ${str(body.english_test)}, ${str(body.tuition_intl)}, ${str(body.duration)},
                ${str(body.source_url)}, now(), true)
        on conflict (university_slug, area) do update set
          ug_courses = excluded.ug_courses,
          entry_requirements = excluded.entry_requirements,
          english_test = excluded.english_test,
          tuition_intl = excluded.tuition_intl,
          duration = excluded.duration,
          source_url = excluded.source_url,
          last_refreshed = now(),
          is_edited = true,
          updated_at = now()`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('PUT /api/details failed:', err);
      return res.status(500).json({ error: 'Could not save details.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT');
  return res.status(405).json({ error: 'Method not allowed' });
}
