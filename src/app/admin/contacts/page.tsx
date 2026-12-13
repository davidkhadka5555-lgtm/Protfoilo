'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check, Archive, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Contact {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  createdAt: string;
}

const statusColors: Record<string, string> = {
  new: 'bg-cyan-500/20 text-cyan-400',
  read: 'bg-zinc-500/20 text-zinc-400',
  replied: 'bg-emerald-500/20 text-emerald-400',
  archived: 'bg-orange-500/20 text-orange-400',
};

const subjectLabels: Record<string, string> = {
  opportunity: 'Job Opportunity',
  collaboration: 'Collaboration',
  general: 'General',
};

export default function AdminContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      setContacts(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/contact/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchContacts();
      if (selectedContact?._id === id) {
        setSelectedContact({ ...selectedContact, status: status as any });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this submission?')) return;
    try {
      await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      fetchContacts();
      if (selectedContact?._id === id) {
        setSelectedContact(null);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Contacts</h1>
        <p className="text-zinc-400 mt-1">Manage contact form submissions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
          {loading ? (
            <div className="text-center py-12 text-zinc-500">Loading...</div>
          ) : contacts.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">No submissions yet.</div>
          ) : (
            contacts.map((contact) => (
              <motion.div
                key={contact._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => {
                  setSelectedContact(contact);
                  if (contact.status === 'new') updateStatus(contact._id, 'read');
                }}
                className={`glass-card p-4 cursor-pointer transition-all ${
                  selectedContact?._id === contact._id
                    ? 'border-cyan-500/50'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{contact.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[contact.status]}`}>
                    {contact.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 truncate">{contact.email}</p>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
                  {subjectLabels[contact.subject] || contact.subject}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  {new Date(contact.createdAt).toLocaleDateString()}
                </p>
              </motion.div>
            ))
          )}
        </div>

        <div className="lg:col-span-2">
          {selectedContact ? (
            <div className="glass-panel p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">{selectedContact.name}</h2>
                  <a
                    href={`mailto:${selectedContact.email}`}
                    className="text-cyan-400 text-sm hover:underline"
                  >
                    {selectedContact.email}
                  </a>
                  <p className="text-zinc-500 text-sm mt-1">
                    {new Date(selectedContact.createdAt).toLocaleString()}
                  </p>
                </div>
                <Badge className={statusColors[selectedContact.status]}>
                  {selectedContact.status}
                </Badge>
              </div>

              <div className="mb-6">
                <p className="text-sm text-zinc-400 mb-1">Subject</p>
                <p className="font-medium">
                  {subjectLabels[selectedContact.subject] || selectedContact.subject}
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-zinc-400 mb-1">Message</p>
                <div className="p-4 bg-zinc-900/50 rounded-lg whitespace-pre-wrap text-sm">
                  {selectedContact.message}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateStatus(selectedContact._id, 'replied')}
                >
                  <Check className="w-4 h-4 mr-1" />
                  Mark Replied
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateStatus(selectedContact._id, 'archived')}
                >
                  <Archive className="w-4 h-4 mr-1" />
                  Archive
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-red-400 border-red-500/30 hover:bg-red-500/10"
                  onClick={() => handleDelete(selectedContact._id)}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="ml-auto"
                  onClick={() =>
                    window.open(`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`)
                  }
                >
                  <Mail className="w-4 h-4 mr-1" />
                  Reply via Email
                </Button>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-12 text-center text-zinc-500">
              <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select a submission to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
