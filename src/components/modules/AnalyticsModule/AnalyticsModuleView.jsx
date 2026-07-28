import React from 'react';
import { useApp } from '../../../context/AppContext';
import { BarChart3, TrendingUp, Clock, Sparkles, Award, Zap } from 'lucide-react';

export const AnalyticsModuleView = () => {
  const { stats, tickets } = useApp();

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BarChart3 size={28} color="var(--accent-primary)" />
          <span>Productivity & AI Analytics</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Detailed statistics on resolution SLA, AI Copilot impact, time saved, and category distribution.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
        <div className="card-glass" style={{ padding: '18px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>TOTAL TICKETS PROCESSED</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '6px', color: 'var(--accent-primary)' }}>580</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>+24% vs last month</div>
        </div>

        <div className="card-glass" style={{ padding: '18px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>AVG HANDLING TIME (AHT)</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '6px', color: 'var(--accent-teal)' }}>18.4 Min</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>⚡ Reduced from 32 Min</div>
        </div>

        <div className="card-glass" style={{ padding: '18px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>AI COPILOT ADOPTION</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '6px', color: 'var(--accent-secondary)' }}>94.2%</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>Generators & Analyzer</div>
        </div>

        <div className="card-glass" style={{ padding: '18px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>ESTIMATED TIME SAVED</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '6px', color: '#f59e0b' }}>{stats.timeSavedMinutes} Mins</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>Saved this shift</div>
        </div>
      </div>

      {/* Visual Analytics Chart */}
      <div className="card-glass" style={{ padding: '24px' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '18px', color: 'var(--text-primary)' }}>
          Monthly Handling Time Trend (Minutes per Ticket)
        </h2>

        <div style={{ height: '220px', display: 'flex', alignItems: 'flex-end', gap: '30px', padding: '16px 30px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
          {[
            { month: 'Jan', time: 34 },
            { month: 'Feb', time: 31 },
            { month: 'Mar', time: 29 },
            { month: 'Apr', time: 26 },
            { month: 'May', time: 22 },
            { month: 'Jun', time: 19 },
            { month: 'Jul (Genie AI)', time: 14 }
          ].map((bar, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{bar.time}m</span>
              <div style={{
                width: '100%',
                height: `${(bar.time / 40) * 140}px`,
                background: i === 6 ? 'linear-gradient(180deg, var(--accent-primary), var(--accent-secondary))' : 'var(--accent-teal)',
                borderRadius: '8px 8px 0 0'
              }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{bar.month}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
