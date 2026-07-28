import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { aiService } from '../../../services/aiService';
import { storageService } from '../../../services/storageService';
import { Mail, Sparkles, Copy, Save, RefreshCw, Ticket, Check } from 'lucide-react';

export const EmailGeneratorView = () => {
  const { tickets, activeTicketId, setActiveTicketId, incrementAIUsage, addToast } = useApp();

  const [selectedTicketId, setSelectedTicketId] = useState(activeTicketId);
  const [situation, setSituation] = useState('Payment receipt verification delay');
  const [context, setContext] = useState('Transaction UTR confirmed by bank. Portal update pending.');
  const [tone, setTone] = useState('Professional');
  
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const email = await aiService.generateEmail({
        ticket: activeTicket,
        situation,
        context,
        tone
      });
      setGeneratedEmail(email);
      incrementAIUsage();
      addToast('Professional Email generated!', 'success');
    } catch (e) {
      addToast('Error generating email.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generatedEmail) return;
    await storageService.saveItem('notes', {
      title: `Saved Email for #${activeTicket?.id}`,
      ticketId: activeTicket?.id,
      content: generatedEmail,
      createdAt: new Date().toISOString()
    });
    addToast('Email saved to Notes & History!', 'success');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedEmail);
    addToast('Email copied to clipboard!', 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Mail size={28} color="var(--accent-primary)" />
          <span>AI Email Generator</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Draft contextual, tone-adjusted emails connected directly to your active Freshdesk tickets.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Left Form */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Connect with Ticket
            </label>
            <select
              className="select-field"
              value={selectedTicketId}
              onChange={e => {
                setSelectedTicketId(e.target.value);
                setActiveTicketId(e.target.value);
              }}
            >
              {tickets.map(t => (
                <option key={t.id} value={t.id}>
                  #{t.id} - {t.customerName} ({t.subject})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Tone / Intent Category
            </label>
            <select
              className="select-field"
              value={tone}
              onChange={e => setTone(e.target.value)}
            >
              <option value="Professional">Professional & Courteous</option>
              <option value="Friendly">Friendly & Warm</option>
              <option value="Empathetic">Empathetic & Caring</option>
              <option value="Formal">Formal & Official</option>
              <option value="Urgent">Urgent Priority</option>
              <option value="Reminder">Payment / Action Reminder</option>
              <option value="Follow-up">Status Follow-up</option>
              <option value="Closing">Ticket Resolution & Closing</option>
              <option value="Escalation">Internal Escalation Notice</option>
              <option value="Refund">Refund / Pro-rata Policy</option>
              <option value="Apology">Sincere Apology</option>
              <option value="Review Request">Review Request</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Situation Summary
            </label>
            <input
              className="input-field"
              value={situation}
              onChange={e => setSituation(e.target.value)}
              placeholder="e.g. Live class stream buffering resolution"
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Additional Context / Steps Taken
            </label>
            <textarea
              className="textarea-field"
              style={{ height: '100px' }}
              value={context}
              onChange={e => setContext(e.target.value)}
              placeholder="Provide background info or instructions..."
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="btn btn-primary"
            style={{ padding: '12px' }}
          >
            <Sparkles size={18} />
            <span>{isGenerating ? 'Drafting Email...' : 'Generate Email'}</span>
          </button>
        </div>

        {/* Right Output */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
              Generated Email Output
            </div>
            {generatedEmail && (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={handleSave} className="btn btn-secondary btn-sm">
                  <Save size={14} /> Save
                </button>
                <button onClick={handleCopy} className="btn btn-primary btn-sm">
                  <Copy size={14} /> Copy Email
                </button>
              </div>
            )}
          </div>

          <textarea
            className="textarea-field"
            style={{
              flex: 1,
              minHeight: '340px',
              fontSize: '0.9rem',
              lineHeight: 1.6,
              background: 'var(--bg-tertiary)'
            }}
            value={generatedEmail}
            onChange={e => setGeneratedEmail(e.target.value)}
            placeholder="Click 'Generate Email' to build response..."
          />
        </div>

      </div>

    </div>
  );
};
