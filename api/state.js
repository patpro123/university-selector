import { sql } from '../lib/db.js';

// GET /api/state — everything the frontend needs in one round-trip.
// Reads are open (no passphrase required).
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const [picks, notes, details, research, livingCosts, fundingRows, scholarships, customUniversities] = await Promise.all([
      sql`select university_slug, subject, category from picks`,
      sql`select university_slug, note_text from notes where note_text <> ''`,
      sql`select university_slug, area, ug_courses, entry_requirements, english_test,
                 tuition_intl, tuition_min_local, tuition_max_local, tuition_currency,
                 tuition_includes_living, duration, source_url, last_refreshed, is_edited
          from details`,
      sql`select university_slug, course_requirement, profile_requirement,
                 type_of_asks, research_log from research`,
      sql`select university_slug, annual_min_local, annual_max_local, currency, is_edited
          from living_costs`,
      sql`select scholarship_grant, family_savings, education_loan, other_funding
          from funding where id = 'family'`,
      sql`select university_slug, items, is_edited from scholarships`,
      sql`select university_slug, name, country, region, flag, website, subjects from custom_universities`,
    ]);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      picks, notes, details, research,
      living_costs: livingCosts,
      funding: fundingRows[0] || null,
      scholarships,
      custom_universities: customUniversities,
    });
  } catch (err) {
    console.error('GET /api/state failed:', err);
    return res.status(500).json({ error: 'Could not load saved data.' });
  }
}
