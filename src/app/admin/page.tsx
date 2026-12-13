'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderKanban,
  Briefcase,
  Code2,
  Mail,
  Eye,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';

interface DashboardData {
  counts: {
    projects: number;
    experiences: number;
    skills: number;
    contacts: number;
    recentViews: number;
  };
}

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then((res) => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const stats = data
    ? [
        {
          label: 'Projects',
          value: data.counts.projects,
          icon: FolderKanban,
          href: '/admin/projects',
          color: 'text-cyan-400',
          bg: 'bg-cyan-500/10',
        },
        {
          label: 'Experience',
          value: data.counts.experiences,
          icon: Briefcase,
          href: '/admin/experience',
          color: 'text-purple-400',
          bg: 'bg-purple-500/10',
        },
        {
          label: 'Skills',
          value: data.counts.skills,
          icon: Code2,
          href: '/admin',
          color: 'text-emerald-400',
          bg: 'bg-emerald-500/10',
        },
        {
          label: 'Contacts',
          value: data.counts.contacts,
          icon: Mail,
          href: '/admin/contacts',
          color: 'text-orange-400',
          bg: 'bg-orange-500/10',
        },
        {
          label: 'Views (7d)',
          value: data.counts.recentViews,
          icon: Eye,
          href: '/admin/analytics',
          color: 'text-pink-400',
          bg: 'bg-pink-500/10',
        },
      ]
    : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-zinc-400 mt-1">
          Welcome back, {session?.user?.name || 'Admin'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={stat.href} className="block glass-card group">
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
              </div>
              <div className="mt-4">
                <p className="text-3xl font-bold">
                  {data ? stat.value : '...'}
                </p>
                <p className="text-zinc-500 text-sm mt-1">{stat.label}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href="/admin/projects"
              className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
            >
              <FolderKanban className="w-5 h-5 text-cyan-400" />
              <span>Manage Projects</span>
            </Link>
            <Link
              href="/admin/experience"
              className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
            >
              <Briefcase className="w-5 h-5 text-purple-400" />
              <span>Manage Experience</span>
            </Link>
            <Link
              href="/admin/contacts"
              className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
            >
              <Mail className="w-5 h-5 text-orange-400" />
              <span>View Contact Messages</span>
            </Link>
            <Link
              href="/admin/analytics"
              className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
            >
              <Eye className="w-5 h-5 text-pink-400" />
              <span>View Analytics</span>
            </Link>
          </div>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-lg font-semibold mb-4">System Info</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-400">Framework</span>
              <span>Next.js 14</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Database</span>
              <span>MongoDB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Auth</span>
              <span>NextAuth.js</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Deployment</span>
              <span>Vercel</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
