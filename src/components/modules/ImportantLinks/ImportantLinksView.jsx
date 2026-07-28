import React, { useState } from 'react';
import { DEFAULT_LINKS } from '../../../data/defaultLinks';
import { Bookmark, ExternalLink, Plus, Trash2, Pin } from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const ImportantLinksView = () => {
  const { addToast } = useApp();
  const [links, setLinks] = useState(DEFAULT_LINKS);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Portals');

  const handleAddLink = (e) => {
    e.preventDefault();
    if (!title || !url) return;
    const newLink = {
      id: `link-${Date.now()}`,
      title,
      url,
      category,
      isPinned: false
    };
    setLinks([...links, newLink]);
    setTitle('');
    setUrl('');
    addToast('Bookmark saved!', 'success');
  };

  const handleDelete = (id) => {
    setLinks(links.filter(l => l.id !== id));
    addToast('Bookmark deleted', 'info');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Bookmark size={28} color="var(--accent-primary)" />
          <span>Important Links & Portals Manager</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Quick launcher for Freshdesk, CRM, Zoom meetings, Google Meet, and internal training docs.
        </p>
      </div>

      {/* Add Link Form */}
      <form onSubmit={handleAddLink} className="card-glass" style={{ padding: '16px', display: 'flex', gap: '12px', alignItems: 'end' }}>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Link Title</label>
          <input className="input-field" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Razorpay Merchant Desk" />
        </div>

        <div style={{ flex: 1.5 }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>URL</label>
          <input className="input-field" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." />
        </div>

        <div style={{ width: '160px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Category</label>
          <select className="select-field" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="CRM & Portal">CRM & Portal</option>
            <option value="Meetings">Meetings</option>
            <option value="Training">Training</option>
            <option value="Portals">Portals</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary" style={{ height: '42px' }}>
          <Plus size={16} /> Add Link
        </button>
      </form>

      {/* Links Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {links.map(l => (
          <div key={l.id} className="card-glass" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span className="badge badge-open">{l.category}</span>
              <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-primary)', marginTop: '4px' }}>{l.title}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>{l.url}</div>
            </div>

            <div style={{ display: 'flex', gap: '6px' }}>
              <a href={l.url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" style={{ padding: '6px' }}>
                <ExternalLink size={14} />
              </a>
              <button onClick={() => handleDelete(l.id)} className="btn btn-ghost btn-sm" style={{ padding: '6px', color: 'var(--accent-rose)' }}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
