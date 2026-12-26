-- One row per person, one row per day. The phone is always first; the server keeps a safe copy.
-- No names, emails or voice recordings are stored.
CREATE TABLE IF NOT EXISTS people (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key_hash text NOT NULL UNIQUE,              -- sha-256 of the secret kept on the phone
  setup jsonb NOT NULL DEFAULT '{}',          -- places, week, targets, language, saved sessions
  setup_at timestamptz NOT NULL DEFAULT 'epoch',
  brain jsonb NOT NULL DEFAULT '{}',          -- what Buddy has learned about this person
  brain_at timestamptz NOT NULL DEFAULT 'epoch',
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (pg_column_size(setup) < 200000), CHECK (pg_column_size(brain) < 400000)
);
CREATE TABLE IF NOT EXISTS days (
  person uuid NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  day date NOT NULL,
  data jsonb NOT NULL,                        -- the same day record as public/js/data/store.js: sets, food, water, steps
  changed_at timestamptz NOT NULL,            -- when the phone changed it. The newer one wins.
  PRIMARY KEY (person, day),
  CHECK (pg_column_size(data) < 60000)
);
CREATE INDEX IF NOT EXISTS days_changed ON days (person, changed_at);
-- Move a log to a new phone with a short code that works once
CREATE TABLE IF NOT EXISTS links (
  code_hash text PRIMARY KEY,
  person uuid NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
-- Limits that hold across all servers
CREATE TABLE IF NOT EXISTS hits (
  who text NOT NULL, slot timestamptz NOT NULL, n int NOT NULL DEFAULT 1,
  PRIMARY KEY (who, slot)
);
