import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';

export const ProductivityTimer = () => {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0) {
      clearInterval(interval);
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setIsActive(false);
    setSeconds(25 * 60);
  };

  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '4px 10px',
      background: 'var(--bg-tertiary)',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-full)',
      fontSize: '0.78rem',
      fontWeight: 600
    }}>
      <Timer size={14} color="var(--accent-primary)" />
      <span style={{ fontFamily: 'var(--font-mono)', minWidth: '42px' }}>{formatTime(seconds)}</span>
      <button onClick={toggle} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}>
        {isActive ? <Pause size={12} /> : <Play size={12} />}
      </button>
      <button onClick={reset} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
        <RotateCcw size={12} />
      </button>
    </div>
  );
};
