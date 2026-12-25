// GET  /api/waitlist: the live count. It never returns emails.
// POST /api/waitlist: saves a sign-up.
import { neon } from '@neondatabase/serverless';
import { count, join } from '../lib/waitlist.js';

const reply = (status, body, cache = 'no-store') => Response.json(body, { status, headers: { 'Cache-Control': cache } });
const db = () => { if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set'); return neon(process.env.DATABASE_URL); };

export async function GET() {
  try { return reply(200, { ok: true, count: await count(db()) }, 'public, s-maxage=10, stale-while-revalidate=30'); }
  catch (e) { console.error('waitlist GET failed:', e.message); return reply(500, { ok: false, error: 'server' }); }
}

export async function POST(request) {
  // Only our own page may post here.
  const from = request.headers.get('origin'), host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try { if (from && new URL(from).host !== host) return reply(403, { ok: false, error: 'origin' }); } catch { return reply(403, { ok: false, error: 'origin' }); }
  let d;
  try { const text = await request.text(); if (text.length > 5000) return reply(413, { ok: false, error: 'size' }); d = JSON.parse(text); } catch { return reply(400, { ok: false, error: 'json' }); }
  if (!d || typeof d !== 'object') return reply(400, { ok: false, error: 'json' });
  try { const r = await join(db(), d); return reply(r.status, r.body); }
  catch (e) { console.error('waitlist POST failed:', e.message); return reply(500, { ok: false, error: 'server' }); }
}
