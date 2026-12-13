import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/backend/db';
import ContactSubmission from '@/lib/backend/models/ContactSubmission';
import { contactStatusSchema } from '@/lib/backend/validation';
import { requireAuth, unauthorized } from '@/lib/backend/auth/helper';
import { invalidIdResponse, readJson } from '@/lib/backend/api/request';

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
    const result = contactStatusSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid status', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const submission = await ContactSubmission.findByIdAndUpdate(
      params.id,
      { status: result.data.status },
      { new: true }
    ).lean();

    if (!submission) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json(submission);
  } catch (error) {
    console.error('Request failed:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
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
    const submission = await ContactSubmission.findByIdAndDelete(params.id);
    if (!submission) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Request failed:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
