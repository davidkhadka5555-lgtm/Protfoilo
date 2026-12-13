import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/backend/db';
import Project from '@/lib/backend/models/Project';
import Experience from '@/lib/backend/models/Experience';
import Skill from '@/lib/backend/models/Skill';
import ContactSubmission from '@/lib/backend/models/ContactSubmission';
import PageView from '@/lib/backend/models/PageView';
import { requireAuth, unauthorized } from '@/lib/backend/auth/helper';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = await requireAuth();
  if (!session) return unauthorized();

  try {
    await connectToDatabase();

    const [projects, experiences, skills, contacts, recentViews] = await Promise.all([
      Project.countDocuments(),
      Experience.countDocuments(),
      Skill.countDocuments(),
      ContactSubmission.countDocuments(),
      PageView.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      }),
    ]);

    return NextResponse.json({
      counts: { projects, experiences, skills, contacts, recentViews },
    });
  } catch (error) {
    console.error('Request failed:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
