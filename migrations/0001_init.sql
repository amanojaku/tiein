-- Migration number: 0001 	 2026-12-11T15:04:25.927Z
-- Locations (states)
CREATE TABLE locations (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  location   TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Users (id is the Supabase auth user id, a UUID stored as text)
CREATE TABLE users (
  id         TEXT PRIMARY KEY,
  email      TEXT NOT NULL,
  username   TEXT NOT NULL,
  state      INTEGER REFERENCES locations(id),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE posts (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  author     TEXT NOT NULL REFERENCES users(id),
  title      TEXT NOT NULL,
  slug       TEXT NOT NULL,
  content    TEXT,
  category   TEXT,
  image      TEXT,
  date       TEXT NOT NULL,
  time       TEXT NOT NULL,
  state      INTEGER NOT NULL REFERENCES locations(id),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE comments (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  post       INTEGER NOT NULL REFERENCES posts(id),
  author     TEXT NOT NULL REFERENCES users(id),
  parent     INTEGER REFERENCES comments(id),
  content    TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE loops (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  post       INTEGER REFERENCES posts(id),
  user_id    TEXT REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE ties (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  post       INTEGER REFERENCES posts(id),
  user_id    TEXT REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Indexes for the columns the app looks things up by
CREATE INDEX idx_posts_author    ON posts(author);
CREATE INDEX idx_posts_state     ON posts(state);
CREATE INDEX idx_comments_post   ON comments(post);
CREATE INDEX idx_comments_parent ON comments(parent);
CREATE INDEX idx_loops_post      ON loops(post);
CREATE INDEX idx_loops_user      ON loops(user_id);
CREATE INDEX idx_ties_post       ON ties(post);
CREATE INDEX idx_ties_user       ON ties(user_id);
