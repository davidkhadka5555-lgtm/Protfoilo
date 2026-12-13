import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/backend/db';
import ContactSubmission from '@/lib/backend/models/ContactSubmission';
import { checkRateLimit, getRateLimitHeaders } from '@/lib/backend/api/rate-limit';
import { getClientIp, readJson } from '@/lib/backend/api/request';
import { sendContactEmail } from '@/lib/backend/api/send-email';
import { contactSchema } from '@/lib/backend/validation';
import { requireAuth, unauthorized } from '@/lib/backend/auth/helper';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const rateLimit = checkRateLimit(`contact:${ip}`, 5, 3600000);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests.' },
      { status: 429, headers: getRateLimitHeaders(rateLimit) }
    );
  }

  const parsed = await readJson(request);
  if (!parsed.ok) return parsed.response;

  const result = contactSchema.safeParse(parsed.body);
  if (!result.success) {
    return NextResponse.json(
      { error: 'Invalid input', details: result.error.flatten() },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    await ContactSubmission.create({ ...result.data, ipAddress: ip });
  } catch (error) {
    console.error('Contact submission could not be saved:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }

  // The message is already stored, so an email failure is logged but does not
  // fail the request: the visitor's message is not lost.
  try {
    await sendContactEmail(result.data);
  } catch (emailError) {
    console.error('Contact email notification failed (submission was saved):', emailError);
  }

  return NextResponse.json(
    { success: true, message: 'Message received' },
    { headers: getRateLimitHeaders(rateLimit) }
  );
}

export async function GET() {
  const session = await requireAuth();
  if (!session) return unauthorized();

  try {
    await connectToDatabase();
    const submissions = await ContactSubmission.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json(submissions);
  } catch (error) {
    console.error('Failed to load contact submissions:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
