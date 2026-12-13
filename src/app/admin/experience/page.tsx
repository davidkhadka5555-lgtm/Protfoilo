'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Experience {
  _id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  order: number;
}

export default function AdminExperience() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [form, setForm] = useState({
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    location: '',
    description: '',
    achievements: '',
    technologies: '',
    order: 0,
  });

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const res = await fetch('/api/experience');
      const data = await res.json();
      setExperiences(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      ...form,
      achievements: form.achievements.split('\n').filter(Boolean),
      technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
    };

    try {
      const url = editingExp
        ? `/api/experience/${editingExp._id}`
        : '/api/experience';
      const method = editingExp ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      setShowForm(false);
      setEditingExp(null);
      resetForm();
      fetchExperiences();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this experience?')) return;
    try {
      await fetch(`/api/experience/${id}`, { method: 'DELETE' });
      fetchExperiences();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEdit = (exp: Experience) => {
    setEditingExp(exp);
    setForm({
      company: exp.company,
      role: exp.role,
      startDate: exp.startDate,
      endDate: exp.endDate || '',
      location: exp.location,
      description: exp.description,
      achievements: exp.achievements.join('\n'),
      technologies: exp.technologies.join(', '),
      order: exp.order,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      location: '',
      description: '',
      achievements: '',
      technologies: '',
      order: 0,
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Experience</h1>
          <p className="text-zinc-400 mt-1">Manage your work experience</p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setEditingExp(null);
            setShowForm(true);
          }}
          className="bg-gradient-to-r from-cyan-500 to-purple-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Experience
        </Button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass-panel p-6 mb-8"
        >
          <h2 className="text-lg font-semibold mb-4">
            {editingExp ? 'Edit Experience' : 'New Experience'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Company</label>
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Role</label>
                <input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Start Date</label>
                <input
                  type="month"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">End Date (empty = present)</label>
                <input
                  type="month"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Location</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50 h-20"
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">
                Achievements (one per line)
              </label>
              <textarea
                value={form.achievements}
                onChange={(e) => setForm({ ...form, achievements: e.target.value })}
                className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50 h-32"
                placeholder="Led team of 5 engineers&#10;Reduced latency by 40%&#10;Shipped to 1M users"
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">
                Technologies (comma separated)
              </label>
              <input
                value={form.technologies}
                onChange={(e) => setForm({ ...form, technologies: e.target.value })}
                className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                placeholder="React, Node.js, PostgreSQL"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="bg-cyan-500 hover:bg-cyan-600">
                {editingExp ? 'Update' : 'Create'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setEditingExp(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </motion.div>
      )}

      {loading ? (
        <div className="text-center py-12 text-zinc-500">Loading...</div>
      ) : experiences.length === 0 ? (
        <div className="text-center py-12 text-zinc-500">No experiences yet.</div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <motion.div
              key={exp._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-4 flex items-center gap-4"
            >
              <div className="flex-1">
                <h3 className="font-semibold">{exp.role}</h3>
                <p className="text-sm text-cyan-400">{exp.company}</p>
                <p className="text-xs text-zinc-500 mt-1">
                  {exp.startDate} - {exp.endDate || 'Present'} | {exp.location}
                </p>
                <div className="flex gap-1 mt-2 flex-wrap">
                  {exp.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="px-2 py-0.5 text-xs bg-zinc-800/50 text-zinc-400 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => handleEdit(exp)} className="p-2 text-zinc-400 hover:text-white">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(exp._id)} className="p-2 text-zinc-400 hover:text-red-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
