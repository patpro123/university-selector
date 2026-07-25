import { sql } from '../lib/db.js';

// GET /api/state — everything the frontend needs in one round-trip.
// Reads are open (no passphrase required).
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const [picks, notes, details, research] = await Promise.all([
      sql`select university_slug, subject, category from picks`,
      sql`select university_slug, note_text from notes where note_text <> ''`,
      sql`select university_slug, area, ug_courses, entry_requirements, english_test,
                 tuition_intl, duration, source_url, last_refreshed, is_edited
          from details`,
      sql`select university_slug, course_requirement, profile_requirement,
                 type_of_asks, research_log from research`,
    ]);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ picks, notes, details, research });
  } catch (err) {
    console.error('GET /api/state failed:', err);
    return res.status(500).json({ error: 'Could not load saved data.' });
  }
}
