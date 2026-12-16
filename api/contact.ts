import type { VercelRequest, VercelResponse } from '@vercel/node';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  _honey?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipBuckets = new Map<string, number[]>();

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string, now = Date.now()): boolean {
  const timestamps = ipBuckets.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  return false;
}

function formatBueaTimestamp(date = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Douala',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export function buildWiseWapNotificationText(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  return [
    '*NEW PORTFOLIO INQUIRY — BESONG WISDOM*',
    '',
    `*From:* ${input.name}`,
    `*Email:* ${input.email}`,
    `*Subject:* ${input.subject}`,
    `*Time (Buea WAT):* ${formatBueaTimestamp()}`,
    '',
    '*Message:*',
    input.message,
  ].join('\n');
}

export async function processContactRequest(
  req: VercelRequest,
  res: VercelResponse,
  fetchImpl: typeof fetch = fetch,
  env: Record<string, string | undefined> = process.env
) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Method not allowed. Use POST.',
    });
  }

  const body = (typeof req.body === 'string'
    ? (() => {
        try {
          return JSON.parse(req.body) as ContactPayload;
        } catch {
          return {};
        }
      })()
    : req.body ?? {}) as ContactPayload;

  // Honeypot spam trap
  const honeypot =
    (typeof body.website === 'string' ? body.website : '') ||
    (typeof body._honey === 'string' ? body._honey : '');
  if (honeypot.trim().length > 0) {
    return res.status(400).json({
      ok: false,
      code: 'SPAM_REJECTED',
      error: 'Submission blocked by spam protection.',
    });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: 'Please enter your name (2–120 characters).',
    });
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: 'Please provide a valid email address.',
    });
  }

  if (subject.length < 3 || subject.length > 160) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: 'Please add a subject (3–160 characters).',
    });
  }

  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: 'Please enter a message (10–4,000 characters).',
    });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many messages sent recently. Please wait a few minutes or chat directly on WhatsApp.',
    });
  }

  const apiKey = env.WISEWAP_API_KEY?.trim() ?? '';
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      code: 'NOT_CONFIGURED',
      error:
        'WiseWap server API key is not configured yet. Add WISEWAP_API_KEY in Vercel Environment Variables.',
    });
  }

  const sessionId = (env.WISEWAP_SESSION_ID?.trim() || 'main').replace(/^\/+|\/+$/g, '');
  const rawRecipient = env.WISEWAP_NOTIFY_PHONE?.trim() || '237671657357';
  const jid = rawRecipient.includes('@')
    ? rawRecipient
    : `${rawRecipient.replace(/\D/g, '')}@s.whatsapp.net`;
  const baseUrl = (env.WISEWAP_API_BASE_URL?.trim() || 'https://wisewap.xyz').replace(/\/+$/, '');

  const endpoint = `${baseUrl}/api/messages/${encodeURIComponent(sessionId)}/${jid}/send`;
  const text = buildWiseWapNotificationText({ name, email, subject, message });

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15_000);

  try {
    const upstream = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        message: { text },
      }),
    });

    const upstreamData = (await upstream.json().catch(() => null)) as
      | { status?: boolean; message?: string; error?: string }
      | null;
    const upstreamDetail =
      typeof upstreamData?.message === 'string'
        ? upstreamData.message
        : typeof upstreamData?.error === 'string'
          ? upstreamData.error
          : '';

    if (upstream.ok) {
      return res.status(200).json({
        ok: true,
        delivered: true,
        channel: 'whatsapp',
        message: 'Delivered to Besong via WiseWap WhatsApp.',
      });
    }

    if (upstream.status === 401 || upstream.status === 403) {
      return res.status(502).json({
        ok: false,
        code: 'AUTH_ERROR',
        error:
          'WiseWap API authentication failed. Please email engineerbesong@gmail.com or chat directly on WhatsApp.',
      });
    }

    if (upstream.status === 503) {
      return res.status(503).json({
        ok: false,
        code: 'SESSION_OFFLINE',
        error:
          upstreamDetail ||
          'WhatsApp session is currently offline. Please email engineerbesong@gmail.com or chat directly on WhatsApp.',
      });
    }

    return res.status(502).json({
      ok: false,
      code: 'UPSTREAM_ERROR',
      error: `Unable to deliver via WiseWap right now (HTTP ${upstream.status}${
        upstreamDetail ? `: ${upstreamDetail}` : ''
      }). Please email engineerbesong@gmail.com or chat directly on WhatsApp.`,
    });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return res.status(504).json({
        ok: false,
        code: 'TIMEOUT',
        error:
          'WiseWap delivery timed out. Please email engineerbesong@gmail.com or chat directly on WhatsApp.',
      });
    }
    return res.status(502).json({
      ok: false,
      code: 'NETWORK_ERROR',
      error:
        'Network error reaching WiseWap. Please email engineerbesong@gmail.com or chat directly on WhatsApp.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  return processContactRequest(req, res);
}
