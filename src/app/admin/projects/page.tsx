'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, ExternalLink, Github, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Project {
  _id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  tags: string[];
  category: string;
  metrics: { label: string; value: string }[];
  links: { demo?: string; github?: string };
  featured: boolean;
  order: number;
}

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    longDescription: '',
    image: '',
    tags: '',
    category: 'fullstack',
    metrics: [{ label: '', value: '' }],
    links: { demo: '', github: '', caseStudy: '' },
    featured: false,
    order: 0,
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      setProjects(data);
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
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };

    try {
      const url = editingProject
        ? `/api/projects/${editingProject._id}`
        : '/api/projects';
      const method = editingProject ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      setShowForm(false);
      setEditingProject(null);
      resetForm();
      fetchProjects();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      fetchProjects();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setForm({
      title: project.title,
      description: project.description,
      longDescription: '',
      image: project.image || '',
      tags: project.tags.join(', '),
      category: project.category,
      metrics: project.metrics.length ? project.metrics : [{ label: '', value: '' }],
      links: { demo: project.links?.demo || '', github: project.links?.github || '', caseStudy: '' },
      featured: project.featured,
      order: project.order,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({
      title: '',
      description: '',
      longDescription: '',
      image: '',
      tags: '',
      category: 'fullstack',
      metrics: [{ label: '', value: '' }],
      links: { demo: '', github: '', caseStudy: '' },
      featured: false,
      order: 0,
    });
  };

  const categoryColors: Record<string, string> = {
    fullstack: 'bg-cyan-500/20 text-cyan-400',
    backend: 'bg-purple-500/20 text-purple-400',
    'ai-ml': 'bg-pink-500/20 text-pink-400',
    opensource: 'bg-emerald-500/20 text-emerald-400',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-zinc-400 mt-1">Manage your portfolio projects</p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setEditingProject(null);
            setShowForm(true);
          }}
          className="bg-gradient-to-r from-cyan-500 to-purple-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="glass-panel p-6 mb-8"
        >
          <h2 className="text-lg font-semibold mb-4">
            {editingProject ? 'Edit Project' : 'New Project'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                >
                  <option value="fullstack">Full-Stack</option>
                  <option value="backend">Backend</option>
                  <option value="ai-ml">AI/ML</option>
                  <option value="opensource">Open Source</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50 h-20"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">Tags (comma separated)</label>
              <input
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                placeholder="React, Node.js, PostgreSQL"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Demo URL</label>
                <input
                  value={form.links.demo}
                  onChange={(e) =>
                    setForm({ ...form, links: { ...form.links, demo: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">GitHub URL</label>
                <input
                  value={form.links.github}
                  onChange={(e) =>
                    setForm({ ...form, links: { ...form.links, github: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 rounded bg-zinc-900 border-zinc-800"
                />
                <span className="text-sm text-zinc-400">Featured</span>
              </label>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                  className="w-20 px-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="bg-cyan-500 hover:bg-cyan-600">
                {editingProject ? 'Update' : 'Create'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false);
                  setEditingProject(null);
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
      ) : projects.length === 0 ? (
        <div className="text-center py-12 text-zinc-500">No projects yet. Add one!</div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-4 flex items-center gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{project.title}</h3>
                  {project.featured && (
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  )}
                  <span className={`px-2 py-0.5 rounded-full text-xs ${categoryColors[project.category] || ''}`}>
                    {project.category}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 line-clamp-1">{project.description}</p>
                <div className="flex gap-1 mt-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {project.links?.demo && (
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="p-2 text-zinc-400 hover:text-cyan-400">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.links?.github && (
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="p-2 text-zinc-400 hover:text-cyan-400">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                <button onClick={() => handleEdit(project)} className="p-2 text-zinc-400 hover:text-white">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(project._id)} className="p-2 text-zinc-400 hover:text-red-400">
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
