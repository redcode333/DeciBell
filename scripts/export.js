// Saves everyone on the waitlist to waitlist.csv, which git ignores.
import { writeFileSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';
if (!process.env.DATABASE_URL) { console.error('DATABASE_URL is missing. Run: vercel env pull .env.local'); process.exit(1); }
const rows = await neon(process.env.DATABASE_URL)`SELECT email, promise, quit_reason, created_at FROM waitlist ORDER BY id`;
// A leading = + - @ would run as a formula in Excel, so it gets a quote in front.
const cell = v => { let s = v instanceof Date ? v.toISOString() : String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
writeFileSync('waitlist.csv', '\ufeff' + [['email', 'promise', 'quit_reason', 'joined_at'], ...rows.map(r => [r.email, r.promise, r.quit_reason, r.created_at])].map(r => r.map(cell).join(',')).join('\r\n'));
console.log(`Saved ${rows.length} sign-ups to waitlist.csv`);
