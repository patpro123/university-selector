import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  // Fail fast so a misconfigured deploy is obvious rather than silently 500-ing later.
  console.warn('DATABASE_URL is not set — database calls will fail.');
}

// Neon's HTTP driver is ideal for serverless: no pooling/connection lifecycle to manage.
// `sql` is a tagged-template function that safely parameterises interpolated values.
export const sql = neon(process.env.DATABASE_URL);
