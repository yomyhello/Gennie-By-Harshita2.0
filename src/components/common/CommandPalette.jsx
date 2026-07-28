import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Ticket, Mail, Globe, BookOpen, Settings, Zap, ArrowRight, X } from 'lucide-react';

export const CommandPalette = () => {
  const { isCommandPaletteOpen, setIsCommandPaletteOpen, tickets, setActiveTicketId, setActiveTab } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const filteredTickets = tickets.filter(t => 
    t.id.toLowerCase().includes(query.toLowerCase()) ||
    t.subject.toLowerCase().includes(query.toLowerCase()) ||
    t.customerName.toLowerCase().includes(query.toLowerCase())
  );

  const quickNav = [
    { label: 'Go to Ticket Workspace', tab: 'tickets', icon: Ticket },
    { label: 'Generate AI Email', tab: 'email-gen', icon: Mail },
    { label: 'Open Time Zone Converter', tab: 'timezones', icon: Globe },
    { label: 'Search Knowledge Base', tab: 'kb', icon: BookOpen },
    { label: 'Open Platform Settings', tab: 'settings', icon: Settings },
  ];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(8px)',
      zIndex: 999,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '100px'
    }} onClick={() => setIsCommandPaletteOpen(false)}>
      
      <div 
        onClick={e => e.stopPropagation()}
        className="animate-fade-in card-glass"
        style={{
          width: '640px',
          maxHeight: '480px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-glow)',
          background: 'var(--bg-secondary)'
        }}
      >
        {/* Search Header Input */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <Search size={20} color="var(--accent-primary)" />
          <input
            autoFocus
            type="text"
            placeholder="Type ticket ID, customer name, or command..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '1.05rem',
              color: 'var(--text-primary)',
              flex: 1,
              fontFamily: 'var(--font-main)'
            }}
          />
          <button 
            onClick={() => setIsCommandPaletteOpen(false)}
            style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Results Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Quick Actions */}
          {!query && (
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
                Quick Navigation & Tools
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {quickNav.map(item => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.tab}
                      onClick={() => {
                        setActiveTab(item.tab);
                        setIsCommandPaletteOpen(false);
                      }}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        background: 'var(--bg-tertiary)',
                        fontSize: '0.875rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Icon size={16} color="var(--accent-primary)" />
                        <span>{item.label}</span>
                      </div>
                      <ArrowRight size={14} color="var(--text-muted)" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tickets Results */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Matching Tickets ({filteredTickets.length})
            </div>
            {filteredTickets.length === 0 ? (
              <div style={{ padding: '16px', textOverflow: 'ellipsis', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                No tickets match "{query}"
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {filteredTickets.map(t => (
                  <div
                    key={t.id}
                    onClick={() => {
                      setActiveTicketId(t.id);
                      setActiveTab('tickets');
                      setIsCommandPaletteOpen(false);
                    }}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-light)',
                      background: 'var(--bg-glass)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--accent-primary)' }}>
                        #{t.id} - {t.customerName}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.subject}</div>
                    </div>
                    <span className={`badge badge-${t.status.toLowerCase().replace(' ', '-')}`}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
