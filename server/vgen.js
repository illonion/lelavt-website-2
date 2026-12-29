const VGEN_USER = 'lela';

export async function lookupVgen(link) {
    const url = new URL(link);
    const id = url.searchParams.get('showcase') ?? url.pathname.match(/\/portfolio\/(?:.*\/)?([0-9a-f-]{36})\/?$/i)?.[1];
    if (url.protocol !== 'https:' || url.hostname !== 'vgen.co' || !id) {
        throw new Error('Not a VGen portfolio link');
    }

    const page = `https://vgen.co/${VGEN_USER}/portfolio?showcase=${encodeURIComponent(id)}`;
    const res = await fetch(page);
    if (!res.ok) throw new Error(`VGen returned ${res.status}`);

    const json = (await res.text()).match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)?.[1];
    const piece = json && JSON.parse(json).props.pageProps.linkedShowcase;
    const item = piece?.showcaseItems?.[0];
    if (piece?.showcaseID !== id || !item) throw new Error('Piece not found on that page');

    const suffix = item.url.includes('/verified/') ? '-showcase-thumbnail' : '-thumbnail';
    const guess = item.url.replace(/(\.\w+)$/, `${suffix}$1`);
    const found = await fetch(guess, { method: 'HEAD' });

    return {
        title: piece.title,
        type: item.type === 'VIDEO' || item.url.endsWith('.webm') ? 'video' : 'image',
        thumbnail: found.ok ? guess : item.url,
        full: item.url,
        href: `https://vgen.co/portfolio/${id}`,
    };
}