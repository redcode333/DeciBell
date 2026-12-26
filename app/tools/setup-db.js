import fs from 'node:fs'; import { neon } from '@neondatabase/serverless';
if (!process.env.DATABASE_URL) { console.error('DATABASE_URL is missing in .env.local'); process.exit(1); }
const sql = neon(process.env.DATABASE_URL), text = fs.readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8').replace(/--.*$/gm, '');
for (const q of text.split(';').map(s => s.trim()).filter(Boolean)) await sql.query(q); console.log('Database is ready');
