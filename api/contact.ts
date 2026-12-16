import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RECIPIENT_EMAIL = 'navinzoro3108@gmail.com';

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

async function readJsonBody(req: VercelRequest): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      const parsed: unknown = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as string);
    totalBytes += buf.length;
    if (totalBytes > 16384) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }

  if (chunks.length === 0) return null;
  try {
    const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  try {
    const body = await readJsonBody(req);
    if (!body) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Honeypot bot check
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
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    const resendKey = process.env.RESEND_API_KEY?.trim();

    if (web3FormsKey) {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[Portfolio ${referenceId}] ${subject}`,
          from_name: name,
          email,
          message,
        }),
      });
      if (!response.ok) {
        throw new Error('WEB3FORMS_FAILED');
      }
      res.status(201).json({
        ok: true,
        referenceId,
        storage: 'email',
        message: 'Your message has been delivered to Navin via email.',
      });
      return;
    }

    if (resendKey) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'NK Portfolio <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `[Portfolio ${referenceId}] ${subject}`,
          text: `From: ${name} <${email}>\nReference: ${referenceId}\n\n${message}`,
        }),
      });
      if (!response.ok) {
        throw new Error('RESEND_FAILED');
      }
      res.status(201).json({
        ok: true,
        referenceId,
        storage: 'email',
        message: 'Your message has been delivered to Navin via email.',
      });
      return;
    }

    // No email forwarding provider configured on Vercel: do not fake delivery
    res.status(503).json({
      ok: false,
      needsDirectEmail: true,
      error:
        'Direct form email delivery is not configured on this deployment yet. Click "Send via Email App" below or email navinzoro3108@gmail.com directly.',
    });
  } catch (err: unknown) {
    const code = err instanceof Error ? err.message : '';
    if (code === 'PAYLOAD_TOO_LARGE') {
      res.status(413).json({ ok: false, error: 'Message payload is too large.' });
      return;
    }
    res.status(500).json({
      ok: false,
      needsDirectEmail: true,
      error:
        'Unable to send right now. Use "Send via Email App" below or write to navinzoro3108@gmail.com.',
    });
  }
}
