import { isValidObjectId } from 'mongoose';
import { NextResponse } from 'next/server';

type HeaderSource = { get(name: string): string | null };

/**
 * Best-effort client IP for rate limiting. Vercel sets x-real-ip to the
 * connecting client; x-forwarded-for can carry a chain, so only its first
 * entry is used.
 */
export function getClientIp(headers: HeaderSource): string {
  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || 'unknown';
}

/** Parses a JSON body, answering 400 instead of throwing on malformed input. */
export async function readJson(
  request: Request
): Promise<{ ok: true; body: unknown } | { ok: false; response: NextResponse }> {
  try {
    return { ok: true, body: await request.json() };
  } catch {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Request body must be valid JSON' }, { status: 400 }),
    };
  }
}

/** Rejects ids that are not MongoDB ObjectIds before they reach a query. */
export function invalidIdResponse(id: string): NextResponse | null {
  return isValidObjectId(id) ? null : NextResponse.json({ error: 'Not found' }, { status: 404 });
}
