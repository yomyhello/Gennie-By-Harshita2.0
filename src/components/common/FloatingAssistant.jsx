import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService } from '../../services/aiService';
import { Bot, X, Send, Sparkles, Copy, Minimize2 } from 'lucide-react';

export const FloatingAssistant = () => {
  const { getActiveTicket, incrementAIUsage, addToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'genie', text: 'Hi Harshita! 🧞 I am your Genie Copilot. Ask me anything about tickets, SOPs, or drafting replies.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setIsLoading(true);

    const activeTicket = getActiveTicket();
    const systemInstruction = `You are Genie AI Copilot assisting Customer Support Agent Harshita. 
Active Ticket Context: #${activeTicket?.id || 'N/A'} - ${activeTicket?.subject || 'None'}.
Always address customers as Dear Parent if drafting replies. Provide concise, helpful support guidance.`;

    try {
      const response = await aiService.generateText({ prompt: userText, systemInstruction });
      setMessages(prev => [...prev, { sender: 'genie', text: response }]);
      incrementAIUsage();
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'genie', text: 'Sorry, I encountered an issue processing that. Please try again!' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    addToast('Copied assistant reply to clipboard!', 'success');
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="pulse-active"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 990,
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          color: '#fff',
          border: 'none',
          boxShadow: 'var(--shadow-glow)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        title="Open Floating Genie AI Assistant"
      >
        <Bot size={28} />
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 990,
      width: '380px',
      height: '520px',
      background: 'var(--bg-glass-card)',
      backdropFilter: 'blur(16px)',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 16px',
        background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.9rem' }}>
          <Sparkles size={18} />
          <span>Genie Floating AI Copilot</span>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          style={{ border: 'none', background: 'none', color: '#fff', cursor: 'pointer' }}
        >
          <Minimize2 size={18} />
        </button>
      </div>

      {/* Messages Feed */}
      <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {messages.map((m, idx) => (
          <div key={idx} style={{
            alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '85%',
            padding: '10px 14px',
            borderRadius: '14px',
            fontSize: '0.85rem',
            background: m.sender === 'user' ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
            color: m.sender === 'user' ? '#fff' : 'var(--text-primary)',
            position: 'relative'
          }}>
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.4 }}>{m.text}</div>
            {m.sender === 'genie' && (
              <button
                onClick={() => handleCopy(m.text)}
                style={{
                  marginTop: '6px',
                  border: 'none',
                  background: 'none',
                  color: 'var(--accent-primary)',
                  fontSize: '0.7rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Copy size={10} /> Copy
              </button>
            )}
          </div>
        ))}
        {isLoading && (
          <div style={{ alignSelf: 'flex-start', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Genie is thinking... ✨
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} style={{ padding: '10px', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '8px' }}>
        <input
          className="input-field"
          style={{ fontSize: '0.85rem', padding: '8px 12px' }}
          placeholder="Ask Genie AI..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" style={{ padding: '8px 12px' }}>
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};
