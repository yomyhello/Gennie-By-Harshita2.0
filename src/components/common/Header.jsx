import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { getISTGreeting, getFormattedISTTime, getFormattedISTDate } from '../../services/timezoneService';
import { Search, Sun, Moon, Command, Sparkles, Clock, Ticket, ShieldCheck } from 'lucide-react';

export const Header = ({ onToggleStickyNotes, showStickyNotes }) => {
  const { agentName, getActiveTicket, setIsCommandPaletteOpen, stats } = useApp();
  const { theme, toggleTheme } = useTheme();
  const [istTime, setIstTime] = useState(getFormattedISTTime());
  const [istDate, setIstDate] = useState(getFormattedISTDate());

  const activeTicket = getActiveTicket();

  useEffect(() => {
    const timer = setInterval(() => {
      setIstTime(getFormattedISTTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header style={{
      height: '68px',
      background: 'var(--bg-glass-card)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-light)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Left Greeting & IST Clock */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {getISTGreeting()}, {agentName} 👋
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={12} />
            <span>IST: <strong>{istTime}</strong></span>
            <span>•</span>
            <span>{istDate}</span>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 10px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.75rem',
          color: 'var(--accent-emerald)',
          fontWeight: 600
        }}>
          <ShieldCheck size={14} />
          <span>Freshdesk Extension Active</span>
        </div>
      </div>

      {/* Center Command Palette Bar */}
      <div 
        onClick={() => setIsCommandPaletteOpen(true)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '8px 16px',
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-full)',
          width: '340px',
          cursor: 'pointer',
          color: 'var(--text-muted)',
          fontSize: '0.85rem',
          transition: 'border-color var(--transition-fast)'
        }}
      >
        <Search size={16} />
        <span style={{ flex: 1 }}>Search tickets, tools, snippets...</span>
        <kbd style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2px',
          padding: '2px 6px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-light)',
          borderRadius: '4px',
          fontSize: '0.7rem',
          fontWeight: 700
        }}>
          <Command size={10} /> K
        </kbd>
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Active Ticket Quick Chip */}
        {activeTicket && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem'
          }}>
            <Ticket size={14} color="var(--accent-primary)" />
            <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>#{activeTicket.id}</span>
            <span style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-secondary)' }}>
              {activeTicket.subject}
            </span>
          </div>
        )}

        {/* AI Usage Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15))',
          border: '1px solid var(--border-glass)',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.8rem',
          fontWeight: 700,
          color: 'var(--accent-primary)'
        }}>
          <Sparkles size={14} />
          <span>{stats.aiUsageToday} AI Uses</span>
        </div>

        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme} 
          className="btn btn-ghost" 
          title="Toggle Theme Mode"
          style={{ width: '38px', height: '38px', borderRadius: '50%', padding: 0 }}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} color="#f59e0b" />}
        </button>

        {/* Sticky Notes Toggle */}
        <button
          onClick={onToggleStickyNotes}
          className={`btn ${showStickyNotes ? 'btn-primary' : 'btn-secondary'}`}
          style={{ fontSize: '0.8rem', padding: '6px 12px' }}
        >
          Sticky Notes
        </button>
      </div>
    </header>
  );
};
