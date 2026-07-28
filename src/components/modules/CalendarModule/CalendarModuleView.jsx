import React, { useState } from 'react';
import { Calendar as CalendarIcon, Plus, Video, UserCheck, Clock } from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const CalendarModuleView = () => {
  const { addToast } = useApp();
  const [events, setEvents] = useState([
    { id: 'ev-1', title: 'Daily Support Team Huddle', date: '2026-07-28', time: '09:15 AM - 09:30 AM', category: 'Team Meeting', link: 'https://zoom.us/j/1234567890', agent: 'Harshita' },
    { id: 'ev-2', title: '1-on-1 SLA Review with Manager Rahul', date: '2026-07-28', time: '02:00 PM - 02:30 PM', category: '1-on-1', link: 'https://meet.google.com/gen-support-room', agent: 'Harshita' },
    { id: 'ev-3', title: 'Grade 11 Physics Curriculum Briefing', date: '2026-07-29', time: '11:00 AM - 12:00 PM', category: 'Training', link: 'https://zoom.us/j/9876543210', agent: 'Academic Lead' }
  ]);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-07-28');
  const [time, setTime] = useState('04:00 PM - 04:30 PM');
  const [category, setCategory] = useState('Meetings');
  const [link, setLink] = useState('');

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!title) return;
    const newEv = {
      id: `ev-${Date.now()}`,
      title,
      date,
      time,
      category,
      link: link || 'https://zoom.us',
      agent: 'Harshita'
    };
    setEvents([...events, newEv]);
    setTitle('');
    addToast('Calendar Event Scheduled!', 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CalendarIcon size={28} color="var(--accent-primary)" />
          <span>Calendar & Support Schedule</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Schedule team huddles, 1-on-1 mentoring sessions, and training events.
        </p>
      </div>

      {/* Add Event Form */}
      <form onSubmit={handleAddEvent} className="card-glass" style={{ padding: '16px', display: 'flex', gap: '12px', alignItems: 'end' }}>
        <div style={{ flex: 1.5 }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Meeting Title</label>
          <input className="input-field" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Operations Briefing" />
        </div>

        <div>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Date</label>
          <input type="date" className="input-field" value={date} onChange={e => setDate(e.target.value)} />
        </div>

        <div>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Time Window</label>
          <input className="input-field" value={time} onChange={e => setTime(e.target.value)} placeholder="03:00 PM - 03:30 PM" />
        </div>

        <button type="submit" className="btn btn-primary" style={{ height: '42px' }}>
          <Plus size={16} /> Schedule Meeting
        </button>
      </form>

      {/* Schedule Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {events.map(ev => (
          <div key={ev.id} className="card-glass" style={{ padding: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ padding: '10px 14px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-primary)' }}>DATE</div>
                <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{ev.date}</div>
              </div>

              <div>
                <span className="badge badge-in-progress">{ev.category}</span>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)', marginTop: '2px' }}>{ev.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={12} /> {ev.time} • Assigned: {ev.agent}
                </div>
              </div>
            </div>

            <a href={ev.link} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" style={{ gap: '6px' }}>
              <Video size={14} /> Join Meeting
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
