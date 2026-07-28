import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, Ticket, Bot, Mail, MessageSquare, PhoneCall, 
  AlertTriangle, Star, Globe, FileText, LayoutTemplate, BookOpen, 
  History, BarChart3, Chrome, Bookmark, Calendar, MessageSquarePlus, Settings
} from 'lucide-react';

export const Sidebar = () => {
  const { activeTab, setActiveTab } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tickets', label: 'Ticket Workspace', icon: Ticket, badge: 'Main' },
    { id: 'ai-tools', label: 'AI Tools Workspace', icon: Bot },
    { id: 'email-gen', label: 'Email Generator', icon: Mail },
    { id: 'whatsapp-gen', label: 'WhatsApp Generator', icon: MessageSquare },
    { id: 'call-script', label: 'Call Script Generator', icon: PhoneCall },
    { id: 'escalation', label: 'Escalation Helper', icon: AlertTriangle },
    { id: 'review-req', label: 'Review Request', icon: Star },
    { id: 'timezones', label: 'Time Zone Converter', icon: Globe },
    { id: 'notes', label: 'Notes Module', icon: FileText },
    { id: 'templates', label: 'Templates', icon: LayoutTemplate },
    { id: 'kb', label: 'Knowledge Base', icon: BookOpen },
    { id: 'history', label: 'Audit History', icon: History },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'extensions', label: 'Chrome Extensions', icon: Chrome },
    { id: 'links', label: 'Important Links', icon: Bookmark },
    { id: 'calendar', label: 'Calendar Schedule', icon: Calendar },
    { id: 'suggestions', label: 'Suggestions / Ideas', icon: MessageSquarePlus },
    { id: 'settings', label: 'Settings & Config', icon: Settings },
  ];

  return (
    <aside style={{
      width: '260px',
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border-light)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      zIndex: 90,
      userSelect: 'none'
    }}>
      {/* Brand Logo & Title */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '1px solid var(--border-light)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.4rem',
          boxShadow: 'var(--shadow-glow)'
        }}>
          🧞
        </div>
        <div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
            Genie <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-primary)', textTransform: 'uppercase' }}>by Harshita</span>
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Freshdesk Support AI OS</div>
        </div>
      </div>

      {/* Navigation List */}
      <nav style={{
        flex: 1,
        overflowY: 'auto',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
      }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '9px 14px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: isActive ? 'linear-gradient(90deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.08))' : 'transparent',
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 700 : 500,
                fontSize: '0.875rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all var(--transition-fast)',
                borderLeft: isActive ? '3px solid var(--accent-primary)' : '3px solid transparent'
              }}
            >
              <Icon size={18} color={isActive ? 'var(--accent-primary)' : 'var(--text-muted)'} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--accent-primary)',
                  color: '#fff'
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Profile */}
      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid var(--border-light)',
        background: 'var(--bg-tertiary)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #14b8a6, #6366f1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 800,
          fontSize: '0.9rem'
        }}>
          H
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Harshita</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            Senior Support Specialist
          </div>
        </div>
      </div>
    </aside>
  );
};
