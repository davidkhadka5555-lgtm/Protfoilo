import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/backend/db';
import PageView from '@/lib/backend/models/PageView';
import ContactSubmission from '@/lib/backend/models/ContactSubmission';
import { requireAuth, unauthorized } from '@/lib/backend/auth/helper';

export const dynamic = 'force-dynamic';

// Page views are read here for the admin analytics page. The public POST
// endpoint that recorded them was removed: nothing on the site called it, and
// it let anyone write unvalidated records to the database.

export async function GET() {
  const session = await requireAuth();
  if (!session) return unauthorized();

  try {
    await connectToDatabase();

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const [
      totalViews,
      viewsLast30Days,
      viewsLast7Days,
      viewsLast24Hours,
      uniquePaths,
      viewsByDay,
      viewsByDevice,
      topPages,
      recentContacts,
      totalContacts,
      newContacts,
    ] = await Promise.all([
      PageView.countDocuments(),
      PageView.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      PageView.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
      PageView.countDocuments({ createdAt: { $gte: twentyFourHoursAgo } }),
      PageView.distinct('path').then((paths) => paths.length),
      PageView.aggregate([
        { $match: { createdAt: { $gte: thirtyDaysAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      PageView.aggregate([
        { $match: { createdAt: { $gte: thirtyDaysAgo } } },
        { $group: { _id: '$device', count: { $sum: 1 } } },
      ]),
      PageView.aggregate([
        { $match: { createdAt: { $gte: thirtyDaysAgo } } },
        { $group: { _id: '$path', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      ContactSubmission.find({}).sort({ createdAt: -1 }).limit(10).lean(),
      ContactSubmission.countDocuments(),
      ContactSubmission.countDocuments({ status: 'new' }),
    ]);

    return NextResponse.json({
      overview: {
        totalViews,
        viewsLast30Days,
        viewsLast7Days,
        viewsLast24Hours,
        uniquePaths,
        totalContacts,
        newContacts,
      },
      viewsByDay,
      viewsByDevice,
      topPages,
      recentContacts,
    });
  } catch (error) {
    console.error('Failed to load analytics:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
