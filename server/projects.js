
import { env } from 'cloudflare:workers';
import { Router } from 'express';
import { requireAdmin } from './auth.js';
import { lookup } from './lookup.js';

const CATEGORIES = ['emotes', 'osu', 'art', 'video'];
const MAX_TITLE_LENGTH = 200;

export const projects = Router();

function validId(id) {
    return /^\d+$/.test(id) && Number(id) > 0;
}

function validLink(link) {
    if (typeof link !== 'string') {
        return false;
    }

    try {
        const url = new URL(link);
        return url.protocol === 'https:';
    } catch {
        return false;
    }
}

// Get all projects (public)
projects.get('/', async (req, res, next) => {
    try {
        const { results } = await env.DB.prepare(
            `SELECT id, title, category, type, thumbnail, full_url AS full, href
             FROM projects ORDER BY created_at DESC, id DESC`
        ).all();

        res.json(results);
    } catch (err) {
        next(err);
    }
});

// Add project (admin only)
projects.post('/', requireAdmin, async (req, res, next) => {
    const { link, category } = req.body ?? {};

    if (!validLink(link) || !CATEGORIES.includes(category)) {
        return res.status(400).json({
            error: 'A valid HTTPS link and category are required'
        });
    }

    let piece;

    try {
        piece = await lookup(link);
    } catch (err) {
        console.error('Project lookup failed:', err);
        return res.status(400).json({
            error: "Couldn't read that link"
        });
    }

    if (
        !piece ||
        typeof piece.title !== 'string' ||
        !piece.title.trim() ||
        piece.title.trim().length > MAX_TITLE_LENGTH ||
        !piece.type ||
        !piece.href
    ) {
        return res.status(400).json({
            error: 'The linked content returned invalid project information'
        });
    }

    try {
        const { meta } = await env.DB.prepare(
            `INSERT INTO projects (title, category, type, thumbnail, full_url, href)
             VALUES (?, ?, ?, ?, ?, ?)`
        ).bind(
            piece.title.trim(),
            category,
            piece.type,
            piece.thumbnail,
            piece.full,
            piece.href
        ).run();

        res.status(201).json({
            id: meta.last_row_id,
            category,
            ...piece,
            title: piece.title.trim()
        });
    } catch (err) {
        if (err.message?.includes('UNIQUE')) {
            return res.status(409).json({
                error: 'That piece is already added'
            });
        }

        next(err);
    }
});

// Edit project (admin only)
projects.patch('/:id', requireAdmin, async (req, res, next) => {
    const { id } = req.params;

    if (!validId(id)) {
        return res.status(400).json({ error: 'Invalid project ID' });
    }

    const title = typeof req.body?.title === 'string'
        ? req.body.title.trim()
        : '';

    const { category } = req.body ?? {};

    if (
        !title ||
        title.length > MAX_TITLE_LENGTH ||
        !CATEGORIES.includes(category)
    ) {
        return res.status(400).json({
            error: 'A valid title and category are required'
        });
    }

    try {
        const { meta } = await env.DB.prepare(
            'UPDATE projects SET title = ?, category = ? WHERE id = ?'
        ).bind(title, category, id).run();

        res.sendStatus(meta.changes ? 204 : 404);
    } catch (err) {
        next(err);
    }
});

// Delete project (admin only)
projects.delete('/:id', requireAdmin, async (req, res, next) => {
    const { id } = req.params;

    if (!validId(id)) {
        return res.status(400).json({ error: 'Invalid project ID' });
    }

    try {
        const { meta } = await env.DB.prepare(
            'DELETE FROM projects WHERE id = ?'
        ).bind(id).run();

        res.sendStatus(meta.changes ? 204 : 404);
    } catch (err) {
        next(err);
    }
});
