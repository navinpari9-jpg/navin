import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
}

export default function handler(_req: IncomingMessage, res: VercelResponse) {
  res.status(200).json({
    ok: true,
    runtime: 'vercel-serverless',
    emailConfigured: Boolean(
      process.env.WEB3FORMS_ACCESS_KEY?.trim() || process.env.RESEND_API_KEY?.trim()
    ),
  });
}
