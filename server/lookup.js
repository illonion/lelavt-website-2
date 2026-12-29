import { lookupVgen } from './vgen.js';

const YOUTUBE = ['youtu.be', 'youtube.com', 'www.youtube.com'];

export async function lookup(link) {
    const url = new URL(link);

    if (url.protocol === 'https:' && YOUTUBE.includes(url.hostname)) {
        const res = await fetch(
            `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url.href)}`
        );
        if (!res.ok) throw new Error('Video not found');
        const data = await res.json();
        return {
            title: data.title,
            type: 'youtube',
            thumbnail: data.thumbnail_url,
            full: null,
            href: url.href,
        };
    }

    return lookupVgen(link);
}