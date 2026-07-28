import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast = () => {
  const { toasts } = useApp();

  if (!toasts.length) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      maxWidth: '380px',
      pointerEvents: 'none'
    }}>
      {toasts.map((toast) => (
        <div key={toast.id} className="animate-fade-in" style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          background: 'var(--bg-glass-card)',
          backdropFilter: 'blur(16px)',
          borderLeft: `4px solid ${
            toast.type === 'success' ? 'var(--accent-emerald)' :
            toast.type === 'error' ? 'var(--accent-rose)' : 'var(--accent-primary)'
          }`,
          borderRadius: 'var(--radius-sm)',
          boxShadow: 'var(--shadow-lg)',
          color: 'var(--text-primary)',
          fontSize: '0.875rem',
          fontWeight: 500
        }}>
          {toast.type === 'success' && <CheckCircle2 size={18} color="var(--accent-emerald)" />}
          {toast.type === 'error' && <AlertCircle size={18} color="var(--accent-rose)" />}
          {toast.type === 'info' && <Info size={18} color="var(--accent-primary)" />}
          <div style={{ flex: 1 }}>{toast.message}</div>
        </div>
      ))}
    </div>
  );
};
