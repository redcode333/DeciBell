import test from 'node:test';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { TABLE, count, join } from '../lib/waitlist.js';
import { GET, POST } from '../api/waitlist.js';

const pg = new PGlite(), sql = async (s, ...v) => (await pg.query(s.reduce((a, b, i) => a + '$' + i + b), v)).rows;

test('sign-ups', async () => {
  await pg.exec(TABLE); await pg.exec(TABLE);
  assert.equal(await count(sql), 0);
  assert.deepEqual((await join(sql, { email: ' Asha@Example.com ', promise: 'my best shape' })).body, { ok: true, count: 1, place: 1 });
  assert.deepEqual((await join(sql, { email: 'ravi@example.com' })).body, { ok: true, count: 2, place: 2 });
  assert.deepEqual((await join(sql, { email: 'asha@example.com', criticism: "it's boring'); DROP TABLE waitlist;--" })).body, { ok: true, count: 2, place: 1 });
  const [a] = await sql`SELECT * FROM waitlist WHERE email = ${'asha@example.com'}`;
  assert.equal(a.promise, 'my best shape'); assert.match(a.quit_reason, /DROP TABLE/);
  for (let i = 0; i < 5; i++) await join(sql, { email: 'ravi@example.com' });
  assert.equal((await join(sql, { email: 'meera@example.com' })).body.place, 3);
  assert.equal((await join(sql, { email: 'nope' })).status, 400);
  await join(sql, { email: 'bot@example.com', website: 'x' }); assert.equal(await count(sql), 3);
  const both = await Promise.all([1, 2].map(() => join(sql, { email: 'same@example.com' }))); assert.deepEqual(both.map(r => r.body.count), [4, 4]);
});

test('bad requests', async () => {
  delete process.env.DATABASE_URL; const post = (body, h = {}) => POST(new Request('https://decibell.test/api/waitlist', { method: 'POST', body, headers: { host: 'decibell.test', ...h } }));
  assert.equal((await post('{')).status, 400); assert.equal((await post('null')).status, 400); assert.equal((await post('x'.repeat(6000))).status, 413);
  assert.equal((await post('{}', { origin: 'https://evil.test' })).status, 403); assert.equal((await post('{"email":"a@b.co"}', { origin: 'https://decibell.test' })).status, 500); assert.equal((await GET()).status, 500);
});
