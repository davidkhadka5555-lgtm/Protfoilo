'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  Users,
  Globe,
  Clock,
  TrendingUp,
  Smartphone,
  Monitor,
  Tablet,
} from 'lucide-react';

interface AnalyticsData {
  overview: {
    totalViews: number;
    viewsLast30Days: number;
    viewsLast7Days: number;
    viewsLast24Hours: number;
    uniquePaths: number;
    totalContacts: number;
    newContacts: number;
  };
  viewsByDay: { _id: string; count: number }[];
  viewsByDevice: { _id: string; count: number }[];
  topPages: { _id: string; count: number }[];
}

const deviceIcons: Record<string, any> = {
  desktop: Monitor,
  mobile: Smartphone,
  tablet: Tablet,
};

export default function AdminAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics');
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-zinc-500">Loading analytics...</div>;
  }

  if (!data) {
    return <div className="text-center py-12 text-zinc-500">Failed to load analytics.</div>;
  }

  const maxViews = Math.max(...data.viewsByDay.map((d) => d.count), 1);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-zinc-400 mt-1">Track visitor engagement</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: 'Total Views',
            value: data.overview.totalViews,
            icon: Eye,
            color: 'text-cyan-400',
            bg: 'bg-cyan-500/10',
          },
          {
            label: 'Views (30d)',
            value: data.overview.viewsLast30Days,
            icon: TrendingUp,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10',
          },
          {
            label: 'Views (7d)',
            value: data.overview.viewsLast7Days,
            icon: Clock,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
          },
          {
            label: 'Views (24h)',
            value: data.overview.viewsLast24Hours,
            icon: Globe,
            color: 'text-orange-400',
            bg: 'bg-orange-500/10',
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-4"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value.toLocaleString()}</p>
                <p className="text-zinc-500 text-sm">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-panel p-6">
          <h2 className="text-lg font-semibold mb-4">Views Over Time (30d)</h2>
          <div className="h-48 flex items-end gap-1">
            {data.viewsByDay.map((day) => (
              <div
                key={day._id}
                className="flex-1 bg-gradient-to-t from-cyan-500 to-purple-500 rounded-t"
                style={{
                  height: `${(day.count / maxViews) * 100}%`,
                  minHeight: '4px',
                }}
                title={`${day._id}: ${day.count} views`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-zinc-500">
            <span>30 days ago</span>
            <span>Today</span>
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-lg font-semibold mb-4">Device Breakdown</h2>
          <div className="space-y-4">
            {data.viewsByDevice.map((device) => {
              const total = data.viewsByDevice.reduce((acc, d) => acc + d.count, 0);
              const percentage = total > 0 ? (device.count / total) * 100 : 0;
              const Icon = deviceIcons[device._id] || Monitor;

              return (
                <div key={device._id}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-zinc-400" />
                      <span className="text-sm capitalize">{device._id}</span>
                    </div>
                    <span className="text-sm text-zinc-400">
                      {device.count.toLocaleString()} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="glass-panel p-6">
        <h2 className="text-lg font-semibold mb-4">Top Pages</h2>
        <div className="space-y-2">
          {data.topPages.map((page, i) => {
            const maxCount = data.topPages[0]?.count || 1;
            const percentage = (page.count / maxCount) * 100;

            return (
              <div key={page._id} className="flex items-center gap-4">
                <span className="text-zinc-500 text-sm w-6">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-mono">{page._id}</span>
                    <span className="text-sm text-zinc-400">{page.count.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-500/50 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
