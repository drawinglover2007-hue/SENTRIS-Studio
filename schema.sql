-- Bootstrap a new database. No user records or credentials are included.
CREATE TABLE IF NOT EXISTS sentris_accounts (
 subject text PRIMARY KEY, email text NOT NULL,
 google_subject text UNIQUE, password_hash text, recovery_hash text,
 profiles jsonb NOT NULL DEFAULT '[]'::jsonb,
 token_hash text UNIQUE, recording jsonb, updated timestamptz
);
CREATE UNIQUE INDEX IF NOT EXISTS sentris_email ON sentris_accounts(lower(email));
CREATE TABLE IF NOT EXISTS sentris_sessions (
 token text PRIMARY KEY, subject text NOT NULL REFERENCES sentris_accounts(subject) ON DELETE CASCADE,
 expires timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS sentris_limits (
 bucket text PRIMARY KEY, attempts integer NOT NULL, until_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sentris_sessions_subject ON sentris_sessions(subject);
CREATE INDEX IF NOT EXISTS sentris_sessions_expires ON sentris_sessions(expires);
CREATE INDEX IF NOT EXISTS sentris_limits_until_at ON sentris_limits(until_at);
