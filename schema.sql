CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('emotes','osu','art','video')),
    type TEXT NOT NULL CHECK (type IN ('image','video','youtube')),
    thumbnail TEXT NOT NULL,
    full_url TEXT,
    href TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);