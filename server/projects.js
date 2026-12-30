import { Router } from 'express';
import { pool } from './db.js';
import { requireAdmin } from './auth.js';
import { lookup } from './lookup.js';

const CATEGORIES = ['emotes', 'osu', 'art', 'video'];

export const projects = Router();

projects.get('/', async (req, res) => {
    const [rows] = await pool.query(
        `SELECT id, title, category, type, thumbnail, full_url AS full, href
         FROM projects ORDER BY created_at DESC`
    );
    res.json(rows);
});

projects.post('/', requireAdmin, async (req, res) => {
    const { link, category } = req.body ?? {};
    if (!link || !CATEGORIES.includes(category)) {
        return res.status(400).json({ error: 'A link and category are required' });
    }

    let piece;
    try {
        piece = await lookup(link);
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: "Couldn't read that link" });
    }

    try {
        const [result] = await pool.execute(
            `INSERT INTO projects (title, category, type, thumbnail, full_url, href)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [piece.title, category, piece.type, piece.thumbnail, piece.full, piece.href]
        );
        res.status(201).json({ id: result.insertId, category, ...piece });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'That piece is already added' });
        }
        throw err;
    }
});

projects.delete('/:id', requireAdmin, async (req, res) => {
    const [result] = await pool.execute('DELETE FROM projects WHERE id = ?', [req.params.id]);
    res.sendStatus(result.affectedRows ? 204 : 404);
});

projects.patch('/:id', requireAdmin, async (req, res) => {
    const title = String(req.body?.title ?? '').trim();
    const { category } = req.body ?? {};

    if (!title || title.length > 255 || !CATEGORIES.includes(category)) {
        return res.status(400).json({ error: 'A title and category are required' });
    }

    const [result] = await pool.execute(
        'UPDATE projects SET title = ?, category = ? WHERE id = ?',
        [title, category, req.params.id]
    );
    res.sendStatus(result.affectedRows ? 204 : 404);
});