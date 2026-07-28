import React from 'react';
import { useApp } from '../../../context/AppContext';
import { 
  CheckCircle2, Clock, Flame, AlertCircle, Ticket, Sparkles, TrendingUp, 
  Mail, MessageSquare, PhoneCall, LayoutTemplate, ArrowRight, Zap, Target, Award
} from 'lucide-react';

export const DashboardView = () => {
  const { agentName, tickets, activeTicketId, setActiveTicketId, setActiveTab, stats } = useApp();

  const total = tickets.length;
  const open = tickets.filter(t => t.status === 'Open').length;
  const inProgress = tickets.filter(t => t.status === 'In Progress').length;
  const pending = tickets.filter(t => t.status === 'Waiting').length;
  const escalated = tickets.filter(t => t.status === 'Escalated').length;
  const resolved = tickets.filter(t => t.status === 'Resolved').length;
  const closed = tickets.filter(t => t.status === 'Closed').length;
  const completed = resolved + closed;

  const currentActive = tickets.find(t => t.id === activeTicketId) || tickets[0];
  const pinnedTickets = tickets.filter(t => t.isPinned);

  // Motivational Quotes Pool
  const quote = "Excellence in customer support is not an act, but a habit. Every ticket resolved with empathy builds lifelong trust.";

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Banner Card */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.15) 50%, rgba(20, 184, 166, 0.15) 100%)',
        border: '1px solid var(--border-glass)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ maxWidth: '65%' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Productivity Copilot Active
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '4px 0 8px 0', color: 'var(--text-primary)' }}>
            Welcome Back, {agentName}! 🚀
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.5 }}>
            "{quote}"
          </p>
        </div>

        {/* Quick Active Ticket Target */}
        {currentActive && (
          <div style={{
            background: 'var(--bg-glass-card)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 20px',
            minWidth: '280px'
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Flame size={14} color="#f59e0b" /> CURRENT ACTIVE TICKET
            </div>
            <div style={{ fontWeight: 800, fontSize: '1rem', marginTop: '4px', color: 'var(--text-primary)' }}>
              #{currentActive.id}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '240px' }}>
              {currentActive.subject}
            </div>
            <button
              onClick={() => setActiveTab('tickets')}
              className="btn btn-primary btn-sm"
              style={{ marginTop: '10px', width: '100%', fontSize: '0.78rem' }}
            >
              Continue Ticket Resolution <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* 15 DASHBOARD METRIC CARDS GRID */}
      <div>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: 'var(--text-primary)' }}>
          Support Overview & Real-Time Performance
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
          gap: '16px'
        }}>
          {/* Card 1: Total Tickets */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Total Tickets</span>
              <Ticket size={18} color="var(--accent-primary)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--text-primary)' }}>{total}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>All categories</div>
          </div>

          {/* Card 2: Completed */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Completed</span>
              <CheckCircle2 size={18} color="var(--accent-emerald)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-emerald)' }}>{completed}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Resolved + Closed</div>
          </div>

          {/* Card 3: Pending / Waiting */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Pending / Waiting</span>
              <Clock size={18} color="var(--accent-amber)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-amber)' }}>{pending}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Awaiting info</div>
          </div>

          {/* Card 4: Escalated */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Escalated</span>
              <AlertCircle size={18} color="var(--accent-rose)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-rose)' }}>{escalated}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--accent-rose)', marginTop: '4px' }}>Requires Tech/Ops</div>
          </div>

          {/* Card 5: Open */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Open</span>
              <Ticket size={18} color="#3b82f6" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: '#3b82f6' }}>{open}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Active queue</div>
          </div>

          {/* Card 6: Resolved */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Resolved</span>
              <CheckCircle2 size={18} color="#10b981" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: '#10b981' }}>{resolved}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Ready for close</div>
          </div>

          {/* Card 7: Closed */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Closed</span>
              <CheckCircle2 size={18} color="#64748b" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: '#64748b' }}>{closed}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Verified closed</div>
          </div>

          {/* Card 8: Avg Resolution Time */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Avg Resolution Time</span>
              <Clock size={18} color="var(--accent-teal)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-teal)' }}>18.4 min</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>⚡ 34% faster via AI</div>
          </div>

          {/* Card 9: Productivity Score */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Productivity Score</span>
              <Award size={18} color="var(--accent-secondary)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-secondary)' }}>96.5%</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>Top Tier Agent</div>
          </div>

          {/* Card 10: Today's Goal */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Today's Goal</span>
              <Target size={18} color="var(--accent-primary)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--text-primary)' }}>
              {stats.completedToday} / {stats.dailyGoalTickets}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>72% completed</div>
          </div>

          {/* Card 11: Weekly Progress */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Weekly Progress</span>
              <TrendingUp size={18} color="var(--accent-emerald)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-emerald)' }}>142 Tickets</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>+18% vs last week</div>
          </div>

          {/* Card 12: Monthly Progress */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Monthly Progress</span>
              <TrendingUp size={18} color="var(--accent-primary)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-primary)' }}>580 Tickets</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Monthly Target 600</div>
          </div>

          {/* Card 13: AI Usage Today */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>AI Usage Today</span>
              <Sparkles size={18} color="var(--accent-primary)" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: 'var(--accent-primary)' }}>{stats.aiUsageToday} Calls</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Generators & Analyzer</div>
          </div>

          {/* Card 14: Time Saved using AI */}
          <div className="card-glass" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>Time Saved using AI</span>
              <Zap size={18} color="#f59e0b" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px', color: '#f59e0b' }}>{stats.timeSavedMinutes} Mins</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)', marginTop: '4px' }}>~1.8 Hours saved</div>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS BAR */}
      <div>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '14px', color: 'var(--text-primary)' }}>
          Quick Copilot Generators & Actions
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
          <button onClick={() => setActiveTab('tickets')} className="btn btn-secondary card-glass-interactive" style={{ padding: '14px', justifyContent: 'flex-start', gap: '10px' }}>
            <Ticket size={18} color="var(--accent-primary)" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Ticket Workspace</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Analyze & Reply</div>
            </div>
          </button>

          <button onClick={() => setActiveTab('email-gen')} className="btn btn-secondary card-glass-interactive" style={{ padding: '14px', justifyContent: 'flex-start', gap: '10px' }}>
            <Mail size={18} color="var(--accent-teal)" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Generate Email</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Custom tone email</div>
            </div>
          </button>

          <button onClick={() => setActiveTab('whatsapp-gen')} className="btn btn-secondary card-glass-interactive" style={{ padding: '14px', justifyContent: 'flex-start', gap: '10px' }}>
            <MessageSquare size={18} color="#10b981" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Generate WhatsApp</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Short text replies</div>
            </div>
          </button>

          <button onClick={() => setActiveTab('call-script')} className="btn btn-secondary card-glass-interactive" style={{ padding: '14px', justifyContent: 'flex-start', gap: '10px' }}>
            <PhoneCall size={18} color="#f59e0b" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Call Script</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Phone dialog script</div>
            </div>
          </button>

          <button onClick={() => setActiveTab('templates')} className="btn btn-secondary card-glass-interactive" style={{ padding: '14px', justifyContent: 'flex-start', gap: '10px' }}>
            <LayoutTemplate size={18} color="var(--accent-secondary)" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Templates Manager</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Saved snippets</div>
            </div>
          </button>
        </div>
      </div>

      {/* CHARTS & RECENT TICKETS SPLIT */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Visual Charts Card */}
        <div className="card-glass" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '16px', color: 'var(--text-primary)' }}>
            Weekly Ticket Resolution Trends & Category Breakdown
          </h3>
          
          {/* Custom SVG Visual Chart */}
          <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', gap: '24px', padding: '10px 20px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            {[
              { day: 'Mon', count: 42, color: 'var(--accent-primary)' },
              { day: 'Tue', count: 58, color: 'var(--accent-primary)' },
              { day: 'Wed', count: 65, color: 'var(--accent-primary)' },
              { day: 'Thu', count: 48, color: 'var(--accent-primary)' },
              { day: 'Fri', count: 72, color: 'var(--accent-secondary)' },
              { day: 'Sat', count: 35, color: 'var(--accent-teal)' },
              { day: 'Sun', count: 28, color: 'var(--accent-teal)' },
            ].map((bar, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{bar.count}</span>
                <div style={{
                  width: '100%',
                  height: `${(bar.count / 80) * 120}px`,
                  background: bar.color,
                  borderRadius: '6px 6px 0 0',
                  transition: 'height 0.4s ease'
                }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pinned & Favorite Tickets Widget */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Ticket size={16} color="var(--accent-primary)" />
            <span>Pinned Tickets ({pinnedTickets.length})</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {pinnedTickets.map(t => (
              <div
                key={t.id}
                onClick={() => {
                  setActiveTicketId(t.id);
                  setActiveTab('tickets');
                }}
                style={{
                  padding: '10px 12px',
                  background: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-primary)' }}>#{t.id}</span>
                  <span className={`badge badge-${t.status.toLowerCase().replace(' ', '-')}`}>{t.status}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-primary)', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {t.subject}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Customer: {t.customerName}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
