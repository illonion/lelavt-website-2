import crypto from "node:crypto";
import { Router } from "express";
import { env } from 'cloudflare:workers';

const {
    OSU_CLIENT_ID,
    OSU_CLIENT_SECRET,
    OSU_REDIRECT_URI,
    CLIENT_URL,
    ADMIN_OSU_IDS = ""
} = env;
const adminIds = new Set(ADMIN_OSU_IDS.split(",").map((id) => id.trim()).filter(Boolean));

export const auth = Router();

auth.get("/login", (req, res) => {
    req.session.state = crypto.randomBytes(16).toString("hex");
    const params = new URLSearchParams({
        client_id: OSU_CLIENT_ID,
        redirect_uri: OSU_REDIRECT_URI,
        response_type: "code",
        scope: "identify",
        state: req.session.state,
    });
    res.redirect(`https://osu.ppy.sh/oauth/authorize?${params}`)
})

auth.get("/callback", async (req, res) => {
    const home = () => {
        req.session = null;
        res.redirect(CLIENT_URL);
    };
    const { code, state } = req.query;
    if (!code || !state || state !== req.session.state) return home();

    try {
        console.log("redirect_uri:", JSON.stringify(OSU_REDIRECT_URI));
        const tokenRes = await fetch("https://osu.ppy.sh/oauth/token", {
            method: "POST",
            headers: { Accept: "application/json"},
            body: new URLSearchParams({
                client_id: OSU_CLIENT_ID,
                client_secret: OSU_CLIENT_SECRET,
                redirect_uri: OSU_REDIRECT_URI,
                grant_type: "authorization_code",
                code
            })
        })

        if (!tokenRes.ok) throw new Error(`Token request failed: ${tokenRes.status} ${await tokenRes.text()}`);
        const { access_token } = await tokenRes.json();

        const meRes = await fetch("https://osu.ppy.sh/api/v2/me", {
            headers: { Accept: "application/json", Authorization: `Bearer ${access_token}` },
        });
        if (!meRes.ok) throw new Error(`Profile request failed: ${meRes.status}`);
        const me = await meRes.json();

        if (!adminIds.has(String(me.id))) return home();

        req.session = { user: { id: me.id, username: me.username } };
        res.redirect(`${CLIENT_URL}/admin`);
    } catch (err) {
        console.error(err);
        home();
    }
})

export function requireAdmin(req, res, next) {
    const user = req.session?.user;
    if (user && adminIds.has(String(user.id))) return next();
    res.sendStatus(401);
}

auth.get("/me", requireAdmin, (req, res) => res.json(req.session.user));

auth.post("/logout", (req, res) => {
    req.session = null;
    res.sendStatus(204);
});