-- Migration number: 0002 	 2026-12-19T16:30:58.576Z
CREATE UNIQUE INDEX idx_users_username ON users(username);
