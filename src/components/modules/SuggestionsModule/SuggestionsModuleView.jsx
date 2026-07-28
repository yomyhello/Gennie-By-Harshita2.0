import React, { useState } from 'react';
import { MessageSquarePlus, Send, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const SuggestionsModuleView = () => {
  const { addToast } = useApp();
  const [category, setCategory] = useState('Feature Request');
  const [ideaText, setIdeaText] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  const [submissions, setSubmissions] = useState([
    { id: 'sub-1', category: 'Feature Request', text: 'Add automatic UTR verification link generator for fee payment tickets.', author: 'Anonymous Agent', status: 'Under Review' },
    { id: 'sub-2', category: 'Pain Point', text: 'Freshdesk DOM changes occasionally break button selector on custom portals.', author: 'Harshita', status: 'In Progress' }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ideaText.trim()) return;

    const newSub = {
      id: `sub-${Date.now()}`,
      category,
      text: ideaText.trim(),
      author: isAnonymous ? 'Anonymous Agent' : 'Harshita',
      status: 'Submitted'
    };

    setSubmissions([newSub, ...submissions]);
    setIdeaText('');
    addToast('Feedback submitted to Management!', 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <MessageSquarePlus size={28} color="var(--accent-primary)" />
          <span>Suggestions & Product Feedback Desk</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Submit ideas, feature requests, pain points, or platform improvements directly to management.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Feedback Category
            </label>
            <select className="select-field" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="Feature Request">Feature Request</option>
              <option value="Idea">Productivity Idea</option>
              <option value="Pain Point">SLA / Process Pain Point</option>
              <option value="UI UX">UI / UX Improvement</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Suggestion / Pain Point Description
            </label>
            <textarea
              className="textarea-field"
              style={{ height: '140px' }}
              value={ideaText}
              onChange={e => setIdeaText(e.target.value)}
              placeholder="Describe your idea or pain point..."
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              id="anon"
              checked={isAnonymous}
              onChange={e => setIsAnonymous(e.target.checked)}
            />
            <label htmlFor="anon" style={{ fontSize: '0.82rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
              Submit anonymously (Hide my agent name)
            </label>
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: '12px' }}>
            <Send size={16} /> Submit Suggestion
          </button>
        </form>

        {/* Feedback Feed */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
            Recent Submissions & Status
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '340px' }}>
            {submissions.map(sub => (
              <div key={sub.id} style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="badge badge-open">{sub.category}</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{sub.status}</span>
                </div>
                <div style={{ color: 'var(--text-primary)', marginTop: '4px', lineHeight: 1.4 }}>{sub.text}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '6px' }}>By: {sub.author}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
