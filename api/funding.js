import { sql } from '../lib/db.js';
import { requireAuth, readBody } from '../lib/auth.js';

// GET /api/funding — the single shared family funding profile (open reads).
// PUT /api/funding — save it (passphrase required).
export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const rows = await sql`
        select scholarship_grant, family_savings, education_loan, other_funding
        from funding where id = 'family'`;
      return res.status(200).json({ funding: rows[0] || null });
    } catch (err) {
      console.error('GET /api/funding failed:', err);
      return res.status(500).json({ error: 'Could not load funding.' });
    }
  }

  if (req.method === 'PUT') {
    if (!requireAuth(req, res)) return;
    const body = readBody(req);
    const num = (v) => (v === '' || v === null || v === undefined || isNaN(Number(v)) ? 0 : Number(v));
    try {
      await sql`
        insert into funding (id, scholarship_grant, family_savings, education_loan, other_funding)
        values ('family', ${num(body.scholarship_grant)}, ${num(body.family_savings)},
                ${num(body.education_loan)}, ${num(body.other_funding)})
        on conflict (id) do update set
          scholarship_grant = excluded.scholarship_grant,
          family_savings = excluded.family_savings,
          education_loan = excluded.education_loan,
          other_funding = excluded.other_funding,
          updated_at = now()`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('PUT /api/funding failed:', err);
      return res.status(500).json({ error: 'Could not save funding.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT');
  return res.status(405).json({ error: 'Method not allowed' });
}
