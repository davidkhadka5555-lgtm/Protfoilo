import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/backend/db';
import Experience from '@/lib/backend/models/Experience';
import { experienceSchema } from '@/lib/backend/validation';
import { requireAuth, unauthorized } from '@/lib/backend/auth/helper';
import { invalidIdResponse, readJson } from '@/lib/backend/api/request';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const badId = invalidIdResponse(params.id);
  if (badId) return badId;

  try {
    await connectToDatabase();
    const experience = await Experience.findById(params.id).lean();
    if (!experience) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json(experience);
  } catch (error) {
    console.error('Request failed:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAuth();
  if (!session) return unauthorized();
  const badId = invalidIdResponse(params.id);
  if (badId) return badId;

  const parsed = await readJson(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.body;

  try {
    await connectToDatabase();
    const result = experienceSchema.partial().safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const experience = await Experience.findByIdAndUpdate(params.id, result.data, {
      new: true,
      runValidators: true,
    }).lean();

    if (!experience) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json(experience);
  } catch (error) {
    console.error('Request failed:', error);
    const message = error instanceof Error ? error.message : 'Failed';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await requireAuth();
  if (!session) return unauthorized();
  const badId = invalidIdResponse(params.id);
  if (badId) return badId;

  try {
    await connectToDatabase();
    const experience = await Experience.findByIdAndDelete(params.id);
    if (!experience) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Request failed:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
