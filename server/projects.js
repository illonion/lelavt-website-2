import { env } from 'cloudflare:workers';
import { Router } from 'express';
import { requireAdmin } from './auth.js';
import { lookup } from './lookup.js';

const CATEGORIES = ['emotes', 'osu', 'art', 'video'];
export const projects = Router();

projects.get('/', async (req, res) => {
    const { results } = await env.DB.prepare(
        `SELECT id, title, category, type, thumbnail, full_url AS full, href
         FROM projects ORDER BY created_at DESC, id DESC`
    ).all();
    res.json(results);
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
        const { meta } = await env.DB.prepare(
            `INSERT INTO projects (title, category, type, thumbnail, full_url, href)
             VALUES (?, ?, ?, ?, ?, ?)`
        ).bind(piece.title, category, piece.type, piece.thumbnail, piece.full, piece.href).run();
        res.status(201).json({ id: meta.last_row_id, category, ...piece });
    } catch (err) {
        if (err.message.includes('UNIQUE')) {
            return res.status(409).json({ error: 'That piece is already added' });
        }
        throw err;
    }
});

projects.patch('/:id', requireAdmin, async (req, res) => {
    const title = String(req.body?.title ?? '').trim();
    const { category } = req.body ?? {};
    if (!title || title.length > 255 || !CATEGORIES.includes(category)) {
        return res.status(400).json({ error: 'A title and category are required' });
    }
    const { meta } = await env.DB.prepare('UPDATE projects SET title = ?, category = ? WHERE id = ?')
        .bind(title, category, req.params.id).run();
    res.sendStatus(meta.changes ? 204 : 404);
});

projects.delete('/:id', requireAdmin, async (req, res) => {
    const { meta } = await env.DB.prepare('DELETE FROM projects WHERE id = ?')
        .bind(req.params.id).run();
    res.sendStatus(meta.changes ? 204 : 404);
});