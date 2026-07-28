import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { aiService } from '../../../services/aiService';
import { MessageSquare, Sparkles, Copy, Save } from 'lucide-react';

export const WhatsAppGeneratorView = () => {
  const { tickets, activeTicketId, incrementAIUsage, addToast } = useApp();

  const [selectedTicketId, setSelectedTicketId] = useState(activeTicketId);
  const [tone, setTone] = useState('Friendly');
  const [length, setLength] = useState('Medium');
  const [situation, setSituation] = useState('Payment verification & batch activation');

  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const msg = await aiService.generateWhatsApp({
        ticket: activeTicket,
        tone,
        length,
        situation
      });
      setOutput(msg);
      incrementAIUsage();
      addToast('WhatsApp message generated!', 'success');
    } catch (e) {
      addToast('Error generating message', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    addToast('Copied WhatsApp message!', 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <MessageSquare size={28} color="#10b981" />
          <span>AI WhatsApp Response Generator</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Create mobile-formatted WhatsApp text messages with emojis and clear structure.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Select Ticket
            </label>
            <select className="select-field" value={selectedTicketId} onChange={e => setSelectedTicketId(e.target.value)}>
              {tickets.map(t => (
                <option key={t.id} value={t.id}>#{t.id} - {t.customerName}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Message Tone
              </label>
              <select className="select-field" value={tone} onChange={e => setTone(e.target.value)}>
                <option value="Friendly">Friendly & Warm</option>
                <option value="Reminder">Payment / Class Reminder</option>
                <option value="Payment">Payment Confirmation</option>
                <option value="Meeting">Meeting Join Alert</option>
                <option value="Follow-up">Status Follow-up</option>
                <option value="Issue Resolution">Issue Resolution</option>
                <option value="Support Update">Support Update</option>
                <option value="Review Request">Review Request</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                Length
              </label>
              <select className="select-field" value={length} onChange={e => setLength(e.target.value)}>
                <option value="Short">Short (1-2 sentences)</option>
                <option value="Medium">Medium (3-4 sentences)</option>
                <option value="Long">Long (Detailed instructions)</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Situation Details
            </label>
            <input className="input-field" value={situation} onChange={e => setSituation(e.target.value)} />
          </div>

          <button onClick={handleGenerate} disabled={isGenerating} className="btn btn-primary" style={{ padding: '12px', background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}>
            <Sparkles size={18} />
            <span>{isGenerating ? 'Drafting Message...' : 'Generate WhatsApp Text'}</span>
          </button>
        </div>

        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>WhatsApp Output</div>
            {output && (
              <button onClick={handleCopy} className="btn btn-primary btn-sm">
                <Copy size={14} /> Copy Message
              </button>
            )}
          </div>

          <textarea
            className="textarea-field"
            style={{ flex: 1, minHeight: '300px', fontSize: '0.9rem', lineHeight: 1.6, background: 'var(--bg-tertiary)' }}
            value={output}
            onChange={e => setOutput(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
