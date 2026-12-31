
const VGEN_USER = 'lela';
const REQUEST_TIMEOUT = 10000;

export async function lookupVgen(link) {
    let url;

    try {
        url = new URL(link);
    } catch {
        throw new Error('Invalid VGen link');
    }

    const id =
        url.searchParams.get('showcase') ??
        url.pathname.match(
            /\/portfolio\/(?:.*\/)?([0-9a-f-]{36})\/?$/i
        )?.[1];

    if (
        url.protocol !== 'https:' ||
        url.hostname !== 'vgen.co' ||
        url.port ||
        !id ||
        !/^[0-9a-f-]{36}$/i.test(id)
    ) {
        throw new Error('Not a valid VGen portfolio link');
    }

    const page =
        `https://vgen.co/${VGEN_USER}/portfolio?showcase=${encodeURIComponent(id)}`;

    const res = await fetch(page, {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT)
    });

    if (!res.ok) {
        throw new Error(`VGen returned ${res.status}`);
    }

    const html = await res.text();

    const json = html.match(
        /<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s
    )?.[1];

    if (!json) {
        throw new Error('Could not read VGen page data');
    }

    let data;

    try {
        data = JSON.parse(json);
    } catch {
        throw new Error('Invalid VGen page data');
    }

    const piece = data.props?.pageProps?.linkedShowcase;
    const item = piece?.showcaseItems?.[0];

    if (piece?.showcaseID !== id || !item) {
        throw new Error('Piece not found on that page');
    }

    let assetUrl;

    try {
        assetUrl = new URL(item.url);
    } catch {
        throw new Error('Invalid VGen asset URL');
    }

    if (assetUrl.protocol !== 'https:') {
        throw new Error('Invalid VGen asset URL');
    }

    return {
        title: piece.title,
        type:
            item.type === 'VIDEO' ||
            assetUrl.pathname.toLowerCase().endsWith('.webm')
                ? 'video'
                : 'image',
        thumbnail: assetUrl.href,
        full: assetUrl.href,
        href: `https://vgen.co/portfolio/${id}`,
    };
}
