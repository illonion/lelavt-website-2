import { httpServerHandler } from 'cloudflare:node';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieSession from 'cookie-session';
import { auth } from './auth.js';
import { projects } from './projects.js';
import { env } from 'cloudflare:workers';

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
morgan.token('path', req => req.path);
app.use(morgan(':method :path :status :res[content-length] - :response-time ms'));
app.use(express.json());
app.use(cookieSession({
    name: 'session',
    keys: [env.SESSION_SECRET],
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
}));
app.use('/api', async(req, res, next) => {
    try {
        const ip = req.get('cf-connecting-ip') || req.ip;
        const { success } = await env.API_RATE_LIMITER.limit({ key: ip });
        if (!success) {
            return res.status(429).json({
                error: 'Too many requests. Please try again later.'
            });
        }
        next();
    }
    catch (err) {
        console.error('Rate limiter error:', err);
        next();
    }
})

app.use('/api', (req, res, next) => {
    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (safeMethods.includes(req.method)) {
        return next();
    }

    const origin = req.get('Origin');

    const allowedOrigin = 'https://lelavt.zhou-lawrence-yz.workers.dev';

    if (origin !== allowedOrigin) {
        return res.status(403).json({
            error: 'Invalid request origin'
        });
    }

    next();
});

const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

app.use((req, res, next) => {
    if (safeMethods.includes(req.method)) return next();
    if (env.APP_ORIGIN && req.get('origin') === env.APP_ORIGIN) return next();
    res.status(403).json({ error: 'Invalid origin' });
});

app.use('/api/auth', auth);
app.use('/api/projects', projects);
app.use('/api/:param', (req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(3000);
export default httpServerHandler({ port: 3000 });