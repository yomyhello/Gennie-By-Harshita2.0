import React, { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import { storageService } from '../../../services/storageService';
import { FileText, Plus, Search, Trash2, Pin, Save } from 'lucide-react';

export const NotesModuleView = () => {
  const { tickets, activeTicketId, addToast } = useApp();
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [activeNote, setActiveNote] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [linkedTicketId, setLinkedTicketId] = useState(activeTicketId || '');

  const loadNotes = async () => {
    const list = await storageService.getItems('notes');
    if (list.length === 0) {
      const sample = {
        id: 'note-1',
        title: 'ICICI Payment Gateway Reconciliation SOP',
        ticketId: '84920',
        content: 'Contact Finance Desk Lead Rahul (Ext 404). Always verify 12-digit UTR before initiating refund.',
        isPinned: true,
        createdAt: new Date().toISOString()
      };
      await storageService.saveItem('notes', sample);
      setNotes([sample]);
      setActiveNote(sample);
      setTitle(sample.title);
      setContent(sample.content);
      setLinkedTicketId(sample.ticketId);
    } else {
      setNotes(list);
      setActiveNote(list[0]);
      setTitle(list[0].title);
      setContent(list[0].content);
      setLinkedTicketId(list[0].ticketId || '');
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleCreateNew = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'New Internal Note',
      ticketId: activeTicketId || '',
      content: '',
      isPinned: false,
      createdAt: new Date().toISOString()
    };
    setActiveNote(newNote);
    setTitle(newNote.title);
    setContent('');
    setLinkedTicketId(newNote.ticketId);
  };

  const handleSave = async () => {
    if (!title.trim()) return;
    const item = {
      id: activeNote?.id || Date.now().toString(),
      title,
      content,
      ticketId: linkedTicketId,
      isPinned: activeNote?.isPinned || false,
      createdAt: activeNote?.createdAt || new Date().toISOString()
    };
    await storageService.saveItem('notes', item);
    await loadNotes();
    addToast('Note saved to IndexedDB', 'success');
  };

  const handleDelete = async (id) => {
    await storageService.deleteItem('notes', id);
    await loadNotes();
    addToast('Note deleted', 'info');
  };

  const filteredNotes = notes.filter(n =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 68px)', overflow: 'hidden' }}>
      
      {/* Sidebar List */}
      <div style={{ width: '320px', background: 'var(--bg-secondary)', borderRight: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Internal Notes</h2>
            <button onClick={handleCreateNew} className="btn btn-primary btn-sm">
              <Plus size={14} /> New
            </button>
          </div>

          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} />
            <input
              className="input-field"
              style={{ fontSize: '0.8rem', paddingLeft: '30px' }}
              placeholder="Search notes..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredNotes.map(n => {
            const isSel = activeNote?.id === n.id;
            return (
              <div
                key={n.id}
                onClick={() => {
                  setActiveNote(n);
                  setTitle(n.title);
                  setContent(n.content);
                  setLinkedTicketId(n.ticketId || '');
                }}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  border: isSel ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)',
                  background: isSel ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{n.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {n.content || 'Empty note...'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editor Body */}
      <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <input
            className="input-field"
            style={{ fontSize: '1.25rem', fontWeight: 800, border: 'none', background: 'transparent' }}
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Note Title..."
          />

          <div style={{ display: 'flex', gap: '8px' }}>
            {activeNote && (
              <button onClick={() => handleDelete(activeNote.id)} className="btn btn-secondary btn-sm" style={{ color: 'var(--accent-rose)' }}>
                <Trash2 size={14} /> Delete
              </button>
            )}
            <button onClick={handleSave} className="btn btn-primary btn-sm">
              <Save size={14} /> Save Note
            </button>
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>Linked Ticket</label>
          <select className="select-field" style={{ fontSize: '0.8rem', width: '260px' }} value={linkedTicketId} onChange={e => setLinkedTicketId(e.target.value)}>
            <option value="">No Ticket Linked</option>
            {tickets.map(t => (
              <option key={t.id} value={t.id}>#{t.id} - {t.customerName}</option>
            ))}
          </select>
        </div>

        <textarea
          className="textarea-field"
          style={{ flex: 1, fontSize: '0.92rem', lineHeight: 1.6, fontFamily: 'var(--font-mono)' }}
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Type note content..."
        />
      </div>

    </div>
  );
};
