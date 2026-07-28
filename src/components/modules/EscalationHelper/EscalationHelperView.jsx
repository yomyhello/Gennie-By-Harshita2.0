import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { aiService } from '../../../services/aiService';
import { AlertTriangle, Sparkles, Copy, Send } from 'lucide-react';

export const EscalationHelperView = () => {
  const { tickets, activeTicketId, incrementAIUsage, addToast } = useApp();

  const [selectedTicketId, setSelectedTicketId] = useState(activeTicketId);
  const [team, setTeam] = useState('Technology');
  const [reason, setReason] = useState('Gateway verification delay exceeding 24 hour SLA limit.');
  
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const esc = await aiService.generateEscalation({ ticket: activeTicket, team, reason });
      setOutput(esc);
      incrementAIUsage();
      addToast(`Escalation package generated for ${team} team!`, 'success');
    } catch (e) {
      addToast('Error generating escalation', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    addToast('Copied escalation package!', 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertTriangle size={28} color="var(--accent-rose)" />
          <span>AI Escalation Helper</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Create internal handover messages (Slack/Teams) and formal escalation emails to specialized teams.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Select Ticket to Escalate
            </label>
            <select className="select-field" value={selectedTicketId} onChange={e => setSelectedTicketId(e.target.value)}>
              {tickets.map(t => (
                <option key={t.id} value={t.id}>#{t.id} - {t.customerName} ({t.category})</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Target Escalation Department
            </label>
            <select className="select-field" value={team} onChange={e => setTeam(e.target.value)}>
              <option value="Technology">Technology & Software Engineering</option>
              <option value="Operations">Operations & Logistics</option>
              <option value="Finance">Finance & Payment Desk</option>
              <option value="Academic">Academic Mentors Lead</option>
              <option value="Quality">Quality Audit Desk</option>
              <option value="Sales">Sales & Enrollments</option>
              <option value="Management">Executive Management</option>
              <option value="Other">Other Department</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Escalation Reason / SLA Trigger
            </label>
            <textarea
              className="textarea-field"
              style={{ height: '90px' }}
              value={reason}
              onChange={e => setReason(e.target.value)}
            />
          </div>

          <button onClick={handleGenerate} disabled={isGenerating} className="btn btn-primary" style={{ padding: '12px', background: 'linear-gradient(135deg, var(--accent-rose), #e11d48)' }}>
            <Sparkles size={18} />
            <span>{isGenerating ? 'Drafting Escalation...' : 'Generate Escalation Handover'}</span>
          </button>
        </div>

        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>Escalation Package</div>
            {output && (
              <button onClick={handleCopy} className="btn btn-primary btn-sm">
                <Copy size={14} /> Copy Handover
              </button>
            )}
          </div>

          <textarea
            className="textarea-field"
            style={{ flex: 1, minHeight: '320px', fontSize: '0.9rem', lineHeight: 1.6, background: 'var(--bg-tertiary)' }}
            value={output}
            onChange={e => setOutput(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
