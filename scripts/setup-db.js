// Creates the waitlist table. Safe to run again: it never deletes anything.
import { neon } from '@neondatabase/serverless';
import { TABLE, count } from '../lib/waitlist.js';
if (!process.env.DATABASE_URL) { console.error('DATABASE_URL is missing. Run: vercel env pull .env.local'); process.exit(1); }
const sql = neon(process.env.DATABASE_URL);
await sql.query(TABLE);
console.log(`The waitlist table is ready. Sign-ups so far: ${await count(sql)}`);
