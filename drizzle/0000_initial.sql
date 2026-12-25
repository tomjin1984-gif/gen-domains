CREATE TABLE favorites (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, domain TEXT NOT NULL, score INTEGER NOT NULL, notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now')), UNIQUE(user_id, domain));
--> statement-breakpoint
CREATE INDEX favorites_user_idx ON favorites(user_id, created_at);
--> statement-breakpoint
CREATE TABLE history (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, kind TEXT NOT NULL, input TEXT NOT NULL, result TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')));
--> statement-breakpoint
CREATE INDEX history_user_idx ON history(user_id, created_at);
--> statement-breakpoint
CREATE TABLE usage (user_id TEXT NOT NULL, day TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(user_id, day));
