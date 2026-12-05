import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Recipient address is read from environment variables and never exposed to client responses.
const RECIPIENT_EMAIL = (process.env.WISH_RECIPIENT_EMAIL || '').trim();

// Simple in-memory sliding-window rate limiter per client IP
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(clientKey) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(clientKey, recent);
  return false;
}

interface WishRequestRecord {
  id: string;
  message: string;
  language: 'en' | 'ar';
  createdAt: string;
  transport: 'smtp' | 'resend' | 'queued';
}

const queuedWishRequests: WishRequestRecord[] = [];

async function dispatchWishEmail(message: string, language: 'en' | 'ar'): Promise<'smtp' | 'resend' | 'queued'> {
  const subject = 'ScenToU — New Fragrance Wish Request';
  const plainBody = [
    'New request from ScenToU ("اطلب الآن ما تتمناه"):',
    '',
    message,
    '',
    `Language: ${language}`,
    `Submitted At: ${new Date().toISOString()}`,
  ].join('\n');

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT) || 587;
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || smtpUser,
      to: RECIPIENT_EMAIL,
      subject,
      text: plainBody,
    });

    return 'smtp';
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM?.trim() || 'ScenToU <onboarding@resend.dev>',
        to: [RECIPIENT_EMAIL],
        subject,
        text: plainBody,
      }),
    });

    if (!response.ok) {
      throw new Error(`Mail provider error (${response.status})`);
    }

    return 'resend';
  }

  // Fallback queue when outbound mail credentials are not yet configured in environment
  return 'queued';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/$/, '') ||
      `${req.protocol}://${req.get('host') || `localhost:${PORT}`}`;
    const lastMod = new Date().toISOString().split('T')[0];

    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
  });

  app.post('/api/wish-order', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please wait a moment.' });
      return;
    }

    const rawMessage = req.body?.message;
    const rawLanguage = req.body?.language;

    if (typeof rawMessage !== 'string') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const sanitizedMessage = rawMessage.replace(/\r\n/g, '\n').trim();
    if (sanitizedMessage.length < 2 || sanitizedMessage.length > 2000) {
      res.status(400).json({ ok: false, error: 'Message must be between 2 and 2000 characters.' });
      return;
    }

    const language: 'en' | 'ar' = rawLanguage === 'ar' ? 'ar' : 'en';

    try {
      const transport = await dispatchWishEmail(sanitizedMessage, language);
      if (queuedWishRequests.length >= 100) {
        queuedWishRequests.shift();
      }
      queuedWishRequests.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        message: sanitizedMessage,
        language,
        createdAt: new Date().toISOString(),
        transport,
      });

      // Never return recipient address or internal transport details to the browser
      res.status(200).json({ ok: true });
    } catch {
      res.status(502).json({ ok: false, error: 'Failed to submit request.' });
    }
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ScenToU server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
