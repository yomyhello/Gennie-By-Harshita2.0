import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { aiService } from '../../../services/aiService';
import { PhoneCall, Sparkles, Copy } from 'lucide-react';

export const CallScriptView = () => {
  const { tickets, activeTicketId, incrementAIUsage, addToast } = useApp();
  const [selectedTicketId, setSelectedTicketId] = useState(activeTicketId);
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const script = await aiService.generateCallScript({ ticket: activeTicket });
      setOutput(script);
      incrementAIUsage();
      addToast('Call Script generated with 6 sections!', 'success');
    } catch (e) {
      addToast('Error generating script', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    addToast('Copied Call Script!', 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <PhoneCall size={28} color="#f59e0b" />
          <span>AI Phone Call Script Generator</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Structured 6-part telephone dialog script for parent callbacks and issue confirmation.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Select Ticket for Call
            </label>
            <select className="select-field" value={selectedTicketId} onChange={e => setSelectedTicketId(e.target.value)}>
              {tickets.map(t => (
                <option key={t.id} value={t.id}>#{t.id} - {t.customerName} ({t.subject})</option>
              ))}
            </select>
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '12px', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <strong>Includes 6 Standard Sections:</strong>
            <ul style={{ paddingLeft: '18px', marginTop: '6px' }}>
              <li>1. Greeting</li>
              <li>2. Issue Confirmation</li>
              <li>3. Empathy Statement</li>
              <li>4. Solution & Explanation</li>
              <li>5. Next Steps & Verification</li>
              <li>6. Professional Closing</li>
            </ul>
          </div>

          <button onClick={handleGenerate} disabled={isGenerating} className="btn btn-primary" style={{ padding: '12px', background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
            <Sparkles size={18} />
            <span>{isGenerating ? 'Building Script...' : 'Generate 6-Part Call Script'}</span>
          </button>
        </div>

        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>Call Script Output</div>
            {output && (
              <button onClick={handleCopy} className="btn btn-primary btn-sm">
                <Copy size={14} /> Copy Call Script
              </button>
            )}
          </div>

          <textarea
            className="textarea-field"
            style={{ flex: 1, minHeight: '340px', fontSize: '0.9rem', lineHeight: 1.6, background: 'var(--bg-tertiary)', fontFamily: 'var(--font-mono)' }}
            value={output}
            onChange={e => setOutput(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
