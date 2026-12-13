import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/backend/db';
import Skill from '@/lib/backend/models/Skill';
import { skillSchema } from '@/lib/backend/validation';
import { requireAuth, unauthorized } from '@/lib/backend/auth/helper';
import { readJson } from '@/lib/backend/api/request';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const filter: Record<string, string> = {};
    if (category) filter.category = category;

    const skills = await Skill.find(filter).sort({ order: 1, name: 1 }).lean();
    return NextResponse.json(skills);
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
    const result = skillSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const skill = await Skill.create(result.data);
    return NextResponse.json(skill, { status: 201 });
  } catch (error) {
    console.error('Request failed:', error);
    const message = error instanceof Error ? error.message : 'Failed';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
