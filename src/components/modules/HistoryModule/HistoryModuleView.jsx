import React, { useState, useEffect } from 'react';
import { storageService } from '../../../services/storageService';
import { History, Search, Trash2, Copy, FileText, Calendar } from 'lucide-react';

export const HistoryModuleView = () => {
  const [historyItems, setHistoryItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const loadHistory = async () => {
    const list = await storageService.getItems('history');
    setHistoryItems(list);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleClearHistory = async () => {
    for (const item of historyItems) {
      await storageService.deleteItem('history', item.id);
    }
    setHistoryItems([]);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  const filtered = historyItems.filter(h =>
    h.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.content?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <History size={28} color="var(--accent-primary)" />
            <span>Audit History & Output Log</span>
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Complete audit trail of AI generated emails, WhatsApp texts, call scripts, escalations, and searches.
          </p>
        </div>

        {historyItems.length > 0 && (
          <button onClick={handleClearHistory} className="btn btn-secondary btn-sm" style={{ color: 'var(--accent-rose)' }}>
            <Trash2 size={14} /> Clear Log
          </button>
        )}
      </div>

      <div className="card-glass" style={{ padding: '14px', position: 'relative' }}>
        <Search size={16} style={{ position: 'absolute', left: '24px', top: '22px', color: 'var(--text-muted)' }} />
        <input
          className="input-field"
          style={{ paddingLeft: '36px' }}
          placeholder="Filter audit history logs..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No audit log entries recorded yet.
          </div>
        ) : (
          filtered.map(item => (
            <div key={item.id} className="card-glass" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-open">{item.type}</span>
                  <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.title}</span>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {new Date(item.timestamp).toLocaleString()}
                </div>
              </div>

              <div style={{
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
                background: 'var(--bg-tertiary)',
                padding: '10px',
                borderRadius: 'var(--radius-sm)',
                lineHeight: 1.5,
                whiteSpace: 'pre-wrap',
                maxHeight: '140px',
                overflowY: 'auto'
              }}>
                {item.content}
              </div>

              <div style={{ alignSelf: 'flex-end' }}>
                <button onClick={() => handleCopy(item.content)} className="btn btn-ghost btn-sm" style={{ fontSize: '0.75rem' }}>
                  <Copy size={12} /> Copy Output
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
