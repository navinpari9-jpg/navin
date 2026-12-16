import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const PORT = 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'contact-messages.json');

// Sliding window rate limiter: max 5 contact submissions per 10 minutes per IP
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function persistToLocalStore(record: ContactSubmission): Promise<void> {
  if (!MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });

  let existing: ContactSubmission[] = [];
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as ContactSubmission[];
    }
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code !== 'ENOENT') {
      throw err;
    }
  }

  existing.push(record);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      storageMode: 'server-file',
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({
          ok: false,
          error: 'Too many messages sent recently. Please wait a few minutes and try again.',
        });
        return;
      }

      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        res.status(400).json({ ok: false, error: 'Invalid request payload.' });
        return;
      }

      // Honeypot field check
      if (typeof body.website === 'string' && body.website.trim().length > 0) {
        res.status(400).json({ ok: false, error: 'Submission rejected.' });
        return;
      }

      const name = sanitizeText(body.name, 100);
      const email = sanitizeText(body.email, 160).toLowerCase();
      const subject = sanitizeText(body.subject, 160);
      const message = sanitizeText(body.message, 2500);

      const fieldErrors: Record<string, string> = {};
      if (name.length < 2) {
        fieldErrors.name = 'Please enter your name (at least 2 characters).';
      }
      if (!EMAIL_PATTERN.test(email)) {
        fieldErrors.email = 'Please enter a valid email address.';
      }
      if (subject.length < 3) {
        fieldErrors.subject = 'Please add a short subject (at least 3 characters).';
      }
      if (message.length < 10) {
        fieldErrors.message = 'Please write a message of at least 10 characters.';
      }

      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          ok: false,
          error: 'Please review the highlighted fields and try again.',
          fieldErrors,
        });
        return;
      }

      const referenceId = `NK-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      const createdAt = new Date().toISOString();

      await persistToLocalStore({
        id: referenceId,
        name,
        email,
        subject,
        message,
        createdAt,
      });

      res.status(201).json({
        ok: true,
        referenceId,
        storage: 'local',
        receivedAt: createdAt,
        message: 'Your message has been received and saved by the server. Navin will reply soon.',
      });
    } catch (err: unknown) {
      console.error('Contact submission failed:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({
        ok: false,
        error: 'Unable to save your message right now. You can also email navinzoro3108@gmail.com directly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NK Portfolio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err: unknown) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
