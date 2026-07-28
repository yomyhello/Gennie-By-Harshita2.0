import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { aiService } from '../../../services/aiService';
import { Star, Sparkles, Copy, Check } from 'lucide-react';

export const ReviewRequestView = () => {
  const { tickets, activeTicketId, incrementAIUsage, addToast } = useApp();

  const [customerName, setCustomerName] = useState('Priya Sharma');
  const [ticketNumber, setTicketNumber] = useState('84920');
  const [platforms, setPlatforms] = useState(['Google', 'Trustpilot']);
  
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const platformLinks = {
    Google: 'https://g.page/r/genie-support/review',
    Facebook: 'https://facebook.com/geniesupport/reviews',
    Trustpilot: 'https://trustpilot.com/evaluate/genie.app'
  };

  const togglePlatform = (p) => {
    if (platforms.includes(p)) {
      setPlatforms(platforms.filter(item => item !== p));
    } else {
      setPlatforms([...platforms, p]);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const res = await aiService.generateReviewRequest({
        customerName,
        ticketNumber,
        platforms,
        platformLinks
      });
      setOutput(res);
      incrementAIUsage();
      addToast('Review Request generated!', 'success');
    } catch (e) {
      addToast('Error generating request', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    addToast('Copied Review Request!', 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Star size={28} color="#f59e0b" fill="#f59e0b" />
          <span>Review Request Module</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Request feedback and 5-star ratings on Google, Facebook, or Trustpilot after ticket resolution.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Customer / Parent Name
            </label>
            <input className="input-field" value={customerName} onChange={e => setCustomerName(e.target.value)} />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Resolved Ticket Number
            </label>
            <input className="input-field" value={ticketNumber} onChange={e => setTicketNumber(e.target.value)} />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Select Target Review Platforms
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {['Google', 'Facebook', 'Trustpilot'].map(p => {
                const isSel = platforms.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePlatform(p)}
                    className={`btn ${isSel ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ fontSize: '0.8rem', padding: '6px 12px' }}
                  >
                    {isSel && <Check size={14} />} {p}
                  </button>
                );
              })}
            </div>
          </div>

          <button onClick={handleGenerate} disabled={isGenerating} className="btn btn-primary" style={{ padding: '12px', background: 'linear-gradient(135deg, #f59e0b, #ec4899)' }}>
            <Sparkles size={18} />
            <span>{isGenerating ? 'Building Request...' : 'Generate Review Request'}</span>
          </button>
        </div>

        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>Review Request Output</div>
            {output && (
              <button onClick={handleCopy} className="btn btn-primary btn-sm">
                <Copy size={14} /> Copy Request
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
