// Apply db/schema.sql to the Neon database. Usage: `node db/migrate.mjs`
// Requires DATABASE_URL in the environment (e.g. `vercel env pull` or a local .env).
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { neon } from '@neondatabase/serverless';

const __dirname = dirname(fileURLToPath(import.meta.url));

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Add it to your environment first.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const schema = await readFile(join(__dirname, 'schema.sql'), 'utf8');

// Neon's HTTP driver runs one statement per call. Strip `--` comment lines first,
// then split on `;`, so a leading comment can't swallow the first CREATE TABLE.
const statements = schema
  .split('\n')
  .filter((line) => !line.trim().startsWith('--'))
  .join('\n')
  .split(';')
  .map((s) => s.trim())
  .filter(Boolean);

// The installed http driver is tagged-template only; run a raw string via a raw-tagged call.
const runRaw = (text) => sql(Object.assign([text], { raw: [text] }));

for (const stmt of statements) {
  await runRaw(stmt);
  console.log('✓', stmt.split('\n')[0].slice(0, 60), '…');
}
console.log(`Applied ${statements.length} statements.`);
