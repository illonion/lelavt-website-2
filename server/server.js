import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieSession from 'cookie-session';
import { auth } from './auth.js';
import { projects } from './projects.js';
import helmet from 'helmet';
import morgan from 'morgan';

const app = express();
const PORT = process.env.PORT || 5000;

// Helmet and morgan
app.use(helmet());
app.use(morgan('dev'));

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use(cookieSession({
    name: 'session',
    keys: [process.env.SESSION_SECRET],
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
}));
app.use('/api/auth', auth);
app.use('/api/projects', projects);

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});

// Catch-all for undefined API routes
app.use('/api/:param', (req, res) => {
    res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

// Global error handling middleware (place after all routes)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        error: err.message || 'Internal Server Error',
    });
});