-- Migration number: 0003 	 2026-12-21T14:55:50.306Z
-- Columns Better Auth needs on the existing users table
ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN image TEXT;
ALTER TABLE users ADD COLUMN updated_at TEXT NOT NULL DEFAULT '1970-01-01T00:00:00.000Z';
UPDATE users SET updated_at = created_at;
CREATE UNIQUE INDEX idx_users_email ON users(email);

-- Login sessions (one row per logged-in browser)
CREATE TABLE session (
  id          TEXT PRIMARY KEY,
  userId      TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token       TEXT NOT NULL UNIQUE,
  expiresAt   TEXT NOT NULL,
  ipAddress   TEXT,
  userAgent   TEXT,
  createdAt   TEXT NOT NULL,
  updatedAt   TEXT NOT NULL
);

-- Login methods (the password hash lives here)
CREATE TABLE account (
  id                    TEXT PRIMARY KEY,
  userId                TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  accountId             TEXT NOT NULL,
  providerId            TEXT NOT NULL,
  password              TEXT,
  accessToken           TEXT,
  refreshToken          TEXT,
  idToken               TEXT,
  accessTokenExpiresAt  TEXT,
  refreshTokenExpiresAt TEXT,
  scope                 TEXT,
  createdAt             TEXT NOT NULL,
  updatedAt             TEXT NOT NULL
);

-- Temporary codes, e.g. password reset links
CREATE TABLE verification (
  id          TEXT PRIMARY KEY,
  identifier  TEXT NOT NULL,
  value       TEXT NOT NULL,
  expiresAt   TEXT NOT NULL,
  createdAt   TEXT NOT NULL,
  updatedAt   TEXT NOT NULL
);

CREATE INDEX idx_session_userId ON session(userId);
CREATE INDEX idx_account_userId ON account(userId);
CREATE INDEX idx_verification_identifier ON verification(identifier);