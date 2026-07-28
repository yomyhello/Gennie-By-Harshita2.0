import React, { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import { storageService } from '../../../services/storageService';
import { INITIAL_TEMPLATES } from '../../../data/sampleTemplates';
import { LayoutTemplate, Search, Plus, Copy, Edit3, Trash2, Star, Save } from 'lucide-react';

export const TemplatesModuleView = () => {
  const { addToast } = useApp();
  const [templates, setTemplates] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [editingTemplate, setEditingTemplate] = useState(null);

  const loadTemplates = async () => {
    const list = await storageService.getItems('templates');
    if (list.length === 0) {
      for (const t of INITIAL_TEMPLATES) {
        await storageService.saveItem('templates', t);
      }
      setTemplates(INITIAL_TEMPLATES);
    } else {
      setTemplates(list);
    }
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  const handleCopy = (t) => {
    navigator.clipboard.writeText(t.content);
    addToast(`Template "${t.title}" copied!`, 'success');
  };

  const handleSaveTemplate = async (item) => {
    await storageService.saveItem('templates', item);
    await loadTemplates();
    setEditingTemplate(null);
    addToast('Template saved!', 'success');
  };

  const handleDeleteTemplate = async (id) => {
    await storageService.deleteItem('templates', id);
    await loadTemplates();
    addToast('Template deleted', 'info');
  };

  const filtered = templates.filter(t => {
    const catMatch = categoryFilter === 'All' || t.category === categoryFilter;
    const qMatch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                   t.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                   t.shortcut?.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && qMatch;
  });

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LayoutTemplate size={28} color="var(--accent-secondary)" />
            <span>Response Templates & Slash Snippets</span>
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Pre-built email & WhatsApp snippets integrated with Genie Text Base extension slash commands.
          </p>
        </div>

        <button
          onClick={() => setEditingTemplate({
            id: `tmpl-${Date.now()}`,
            title: 'New Response Template',
            category: 'Emails',
            shortcut: '/newcmd',
            tags: ['General'],
            content: 'Dear Parent,\n\n',
            useCount: 0,
            isFavorite: false
          })}
          className="btn btn-primary"
        >
          <Plus size={16} /> Add Template
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="card-glass" style={{ padding: '14px', display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['All', 'Emails', 'WhatsApp'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`btn ${categoryFilter === cat ? 'btn-primary' : 'btn-ghost'}`}
              style={{ fontSize: '0.8rem', padding: '4px 12px' }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
          <input
            className="input-field"
            style={{ paddingLeft: '36px', fontSize: '0.85rem' }}
            placeholder="Search templates or slash shortcut (e.g. /credit)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Templates Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
        {filtered.map(t => (
          <div key={t.id} className="card-glass" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{t.title}</div>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
                  Shortcut: {t.shortcut}
                </span>
              </div>
              <span className="badge badge-open">{t.category}</span>
            </div>

            <div style={{
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              background: 'var(--bg-tertiary)',
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              maxHeight: '120px',
              overflowY: 'auto',
              whiteSpace: 'pre-wrap'
            }}>
              {t.content}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Used {t.useCount} times</span>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button onClick={() => setEditingTemplate(t)} className="btn btn-secondary btn-sm" style={{ padding: '4px 8px' }}>
                  <Edit3 size={12} /> Edit
                </button>
                <button onClick={() => handleDeleteTemplate(t.id)} className="btn btn-secondary btn-sm" style={{ padding: '4px 8px', color: 'var(--accent-rose)' }}>
                  <Trash2 size={12} /> Delete
                </button>
                <button onClick={() => handleCopy(t)} className="btn btn-primary btn-sm" style={{ padding: '4px 10px' }}>
                  <Copy size={12} /> Copy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingTemplate && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="card-glass" style={{ width: '540px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', background: 'var(--bg-secondary)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Edit Template</h2>

            <input
              className="input-field"
              value={editingTemplate.title}
              onChange={e => setEditingTemplate({ ...editingTemplate, title: e.target.value })}
              placeholder="Template Title"
            />

            <div style={{ display: 'flex', gap: '10px' }}>
              <select
                className="select-field"
                value={editingTemplate.category}
                onChange={e => setEditingTemplate({ ...editingTemplate, category: e.target.value })}
              >
                <option value="Emails">Emails</option>
                <option value="WhatsApp">WhatsApp</option>
              </select>

              <input
                className="input-field"
                value={editingTemplate.shortcut}
                onChange={e => setEditingTemplate({ ...editingTemplate, shortcut: e.target.value })}
                placeholder="Slash command (e.g. /credit)"
              />
            </div>

            <textarea
              className="textarea-field"
              style={{ height: '180px' }}
              value={editingTemplate.content}
              onChange={e => setEditingTemplate({ ...editingTemplate, content: e.target.value })}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setEditingTemplate(null)} className="btn btn-secondary">Cancel</button>
              <button onClick={() => handleSaveTemplate(editingTemplate)} className="btn btn-primary">
                <Save size={16} /> Save Template
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
