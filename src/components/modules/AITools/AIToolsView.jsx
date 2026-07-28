import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { aiService } from '../../../services/aiService';
import { Bot, Sparkles, Copy, ExternalLink, RefreshCw, Layers, Zap } from 'lucide-react';

export const AIToolsView = () => {
  const { incrementAIUsage, addToast } = useApp();
  const [activeAIProvider, setActiveAIProvider] = useState('gemini'); // 'gemini', 'gemini-2.5', 'chatgpt'
  const [prompt, setPrompt] = useState('Write a mail class is canceled');
  const [systemInstruction, setSystemInstruction] = useState('You are an expert customer success AI engineer helping support agent Harshita.');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const text = await aiService.generateText({
        prompt,
        systemInstruction,
        providerOverride: activeAIProvider
      });
      setOutput(text);
      incrementAIUsage();
      addToast(`Generated response using ${activeAIProvider.toUpperCase()}`, 'success');
    } catch (e) {
      addToast('Error communicating with AI Provider', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    addToast('Copied output to clipboard!', 'success');
  };

  const getProviderLabel = () => {
    if (activeAIProvider === 'gemini-2.5') return 'Google Gemini 2.5 Flash';
    if (activeAIProvider === 'chatgpt') return 'OpenAI ChatGPT (GPT-4o)';
    return 'Google Gemini 1.5 Flash';
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Bot size={28} color="var(--accent-primary)" />
            <span>AI Tools Workspace</span>
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Free-form custom prompting with direct access to Gemini 1.5, Gemini 2.5 Flash, and ChatGPT (GPT-4o).
          </p>
        </div>

        {/* AI Provider Selector Tabs */}
        <div style={{ display: 'flex', gap: '6px', padding: '4px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
          <button
            type="button"
            onClick={() => setActiveAIProvider('gemini')}
            className={`btn ${activeAIProvider === 'gemini' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ fontSize: '0.78rem', padding: '6px 12px' }}
          >
            ✨ Gemini 1.5
          </button>

          <button
            type="button"
            onClick={() => setActiveAIProvider('gemini-2.5')}
            className={`btn ${activeAIProvider === 'gemini-2.5' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ fontSize: '0.78rem', padding: '6px 12px', background: activeAIProvider === 'gemini-2.5' ? 'linear-gradient(135deg, #14b8a6, #6366f1)' : 'transparent' }}
          >
            ⚡ Gemini 2.5 Flash
          </button>

          <button
            type="button"
            onClick={() => setActiveAIProvider('chatgpt')}
            className={`btn ${activeAIProvider === 'chatgpt' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ fontSize: '0.78rem', padding: '6px 12px', background: activeAIProvider === 'chatgpt' ? 'linear-gradient(135deg, #10b981, #8b5cf6)' : 'transparent' }}
          >
            🤖 ChatGPT (GPT-4o)
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Left Input Configuration */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
            Custom AI Prompt Studio ({getProviderLabel()})
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              System Persona / Instruction
            </label>
            <input
              className="input-field"
              value={systemInstruction}
              onChange={e => setSystemInstruction(e.target.value)}
              placeholder="e.g. You are an expert customer success AI engineer..."
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              User Prompt / Query
            </label>
            <textarea
              className="textarea-field"
              style={{ height: '220px', fontSize: '0.9rem' }}
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Enter any custom support instruction, policy summary request, or email rewrite..."
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="btn btn-primary"
            style={{
              padding: '12px',
              background: activeAIProvider === 'gemini-2.5' 
                ? 'linear-gradient(135deg, #14b8a6, #6366f1)' 
                : activeAIProvider === 'chatgpt'
                ? 'linear-gradient(135deg, #10b981, #8b5cf6)'
                : 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))'
            }}
          >
            <Sparkles size={18} />
            <span>{isGenerating ? 'Generating Response...' : `Execute Prompt with ${getProviderLabel()}`}</span>
          </button>
        </div>

        {/* Right Output Panel */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
              AI Response Output ({getProviderLabel()})
            </div>
            {output && (
              <button onClick={handleCopy} className="btn btn-secondary btn-sm">
                <Copy size={14} /> Copy Output
              </button>
            )}
          </div>

          <div style={{
            flex: 1,
            minHeight: '340px',
            background: 'var(--bg-tertiary)',
            borderRadius: 'var(--radius-sm)',
            padding: '16px',
            fontSize: '0.9rem',
            color: 'var(--text-primary)',
            lineHeight: 1.6,
            whiteSpace: 'pre-wrap',
            overflowY: 'auto'
          }}>
            {output || <span style={{ color: 'var(--text-muted)' }}>Response from {getProviderLabel()} will appear here...</span>}
          </div>
        </div>

      </div>

    </div>
  );
};
