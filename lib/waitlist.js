// The waitlist rules. `sql` is a tagged-template query function, so tests can use another Postgres.
export const TABLE = `CREATE TABLE IF NOT EXISTS waitlist (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  promise TEXT NOT NULL DEFAULT '',
  quit_reason TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
)`;
const clean = (v, max) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);

export async function count(sql) { return Number((await sql`SELECT count(*) AS n FROM waitlist`)[0].n); }

export async function join(sql, d) {
  if (d.website) return { status: 200, body: { ok: true } }; // hidden field: only bots fill it
  const email = clean(d.email, 200).toLowerCase(), promise = clean(d.promise, 60), reason = clean(d.criticism, 2000);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 400, body: { ok: false, error: 'email' } };
  // The same email again updates its row, and empty answers never erase earlier ones.
  const had = await sql`UPDATE waitlist SET promise = COALESCE(NULLIF(${promise}, ''), promise), quit_reason = COALESCE(NULLIF(${reason}, ''), quit_reason) WHERE email = ${email} RETURNING id`;
  const row = had[0] ?? (await sql`INSERT INTO waitlist (email, promise, quit_reason) VALUES (${email}, ${promise}, ${reason}) ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email RETURNING id`)[0];
  const n = (await sql`SELECT count(*) AS total, count(*) FILTER (WHERE id <= ${row.id}) AS place FROM waitlist`)[0];
  return { status: 200, body: { ok: true, count: Number(n.total), place: Number(n.place) } };
}
