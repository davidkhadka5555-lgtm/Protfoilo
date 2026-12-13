import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/backend/db';
import Experience from '@/lib/backend/models/Experience';
import { experienceSchema } from '@/lib/backend/validation';
import { requireAuth, unauthorized } from '@/lib/backend/auth/helper';
import { readJson } from '@/lib/backend/api/request';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDatabase();
    const experiences = await Experience.find({}).sort({ order: 1, startDate: -1 }).lean();
    return NextResponse.json(experiences);
  } catch (error) {
    console.error('Request failed:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await requireAuth();
  if (!session) return unauthorized();

  const parsed = await readJson(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.body;

  try {
    await connectToDatabase();
    const result = experienceSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const experience = await Experience.create(result.data);
    return NextResponse.json(experience, { status: 201 });
  } catch (error) {
    console.error('Request failed:', error);
    const message = error instanceof Error ? error.message : 'Failed';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
