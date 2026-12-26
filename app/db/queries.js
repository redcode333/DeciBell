// Every database query in one place. `sql` is a tagged template: Neon in production, PGlite in tests.
import { createHash } from 'node:crypto';
export const hash = s => createHash('sha256').update(String(s)).digest('hex');
export const person = async (sql, key) => (await sql`INSERT INTO people (key_hash) VALUES (${hash(key)}) ON CONFLICT (key_hash) DO UPDATE SET key_hash = EXCLUDED.key_hash RETURNING id`)[0].id;
// Saves a day only if the phone's copy is newer
export const putDay = (sql, id, day, data, at) => sql`INSERT INTO days (person, day, data, changed_at) VALUES (${id}, ${day}, ${JSON.stringify(data)}::jsonb, LEAST(${at}::timestamptz, now())) ON CONFLICT (person, day) DO UPDATE SET data = EXCLUDED.data, changed_at = EXCLUDED.changed_at WHERE days.changed_at < EXCLUDED.changed_at`;
export const daysSince = (sql, id, at) => sql`SELECT to_char(day, 'YYYY-MM-DD') AS day, data, changed_at FROM days WHERE person = ${id} AND changed_at > ${at}::timestamptz ORDER BY changed_at LIMIT 800`;
export const putSetup = (sql, id, v, at) => sql`UPDATE people SET setup = ${JSON.stringify(v)}::jsonb, setup_at = LEAST(${at}::timestamptz, now()) WHERE id = ${id} AND setup_at < LEAST(${at}::timestamptz, now())`;
export const putBrain = (sql, id, v, at) => sql`UPDATE people SET brain = ${JSON.stringify(v)}::jsonb, brain_at = LEAST(${at}::timestamptz, now()) WHERE id = ${id} AND brain_at < LEAST(${at}::timestamptz, now())`;
export const me = async (sql, id) => (await sql`SELECT setup, setup_at, brain, brain_at FROM people WHERE id = ${id}`)[0];
export const makeLink = async (sql, id, code) => { await sql`DELETE FROM links WHERE person = ${id} OR expires_at < now()`; await sql`INSERT INTO links (code_hash, person, expires_at) VALUES (${hash(code)}, ${id}, now() + interval '10 minutes')`; };
// The new phone brings its own key. The code is used up in the same step.
export const useLink = async (sql, code, key) => { const r = await sql`DELETE FROM links WHERE code_hash = ${hash(code)} AND expires_at > now() RETURNING person`; if (!r[0]) return null; await sql`DELETE FROM people WHERE key_hash = ${hash(key)} AND id <> ${r[0].person}`; await sql`UPDATE people SET key_hash = ${hash(key)} WHERE id = ${r[0].person}`; return r[0].person; };
export const forget = (sql, id) => sql`DELETE FROM people WHERE id = ${id}`;
export const hit = async (sql, who, max) => { const r = await sql`INSERT INTO hits (who, slot) VALUES (${hash(who)}, date_trunc('hour', now())) ON CONFLICT (who, slot) DO UPDATE SET n = hits.n + 1 RETURNING n`; return r[0].n <= max; };
