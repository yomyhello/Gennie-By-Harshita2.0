import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { aiService } from '../../../services/aiService';
import { 
  Search, Pin, Star, Sparkles, User, Mail, Phone, Paperclip, 
  Send, Copy, AlertTriangle, ShieldCheck, CheckSquare, Clock, ArrowRight, RefreshCw, MessageSquare
} from 'lucide-react';

export const TicketWorkspaceView = () => {
  const { tickets, activeTicketId, setActiveTicketId, togglePinTicket, toggleFavoriteTicket, updateTicketStatus, incrementAIUsage, addToast } = useApp();

  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubTab, setActiveSubTab] = useState('analysis'); // 'analysis', 'reply', 'notes', 'history'

  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [replyText, setReplyText] = useState('');
  const [newInternalNote, setNewInternalNote] = useState('');

  const currentTicket = tickets.find(t => t.id === activeTicketId) || tickets[0];

  // Filtered Tickets
  const filteredTickets = tickets.filter(t => {
    const matchesStatus = filterStatus === 'All' || t.status.toLowerCase() === filterStatus.toLowerCase();
    const matchesQuery = t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  // Run One-Click AI Ticket Analysis
  const handleRunAIAnalysis = async () => {
    if (!currentTicket) return;
    setIsAnalyzing(true);
    try {
      const result = await aiService.analyzeTicket(currentTicket);
      setAiAnalysis(result);
      setReplyText(result.suggestedReply || '');
      incrementAIUsage();
      addToast(`✨ AI Ticket Analysis generated for #${currentTicket.id}!`, 'success');
    } catch (err) {
      addToast('Error generating AI analysis.', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    addToast('Copied content to clipboard!', 'success');
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newInternalNote.trim()) return;
    currentTicket.internalNotes.push({
      author: 'Agent Harshita',
      text: newInternalNote.trim(),
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setNewInternalNote('');
    addToast('Internal note saved to ticket.', 'success');
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 68px)', overflow: 'hidden' }}>
      
      {/* LEFT COLUMN: TICKET LIST SIDEBAR */}
      <div style={{
        width: '340px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-light)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Status Filters Header */}
        <div style={{ padding: '14px', borderBottom: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
            {['All', 'Open', 'In Progress', 'Waiting', 'Escalated', 'Resolved'].map(st => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  border: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: filterStatus === st ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                  color: filterStatus === st ? '#fff' : 'var(--text-secondary)',
                  whiteSpace: 'nowrap'
                }}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} />
            <input
              className="input-field"
              style={{ fontSize: '0.8rem', paddingLeft: '30px', padding: '6px 10px 6px 30px' }}
              placeholder="Search tickets by ID, parent name..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Ticket Feed List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredTickets.map(ticket => {
            const isSel = ticket.id === activeTicketId;
            return (
              <div
                key={ticket.id}
                onClick={() => {
                  setActiveTicketId(ticket.id);
                  setAiAnalysis(null); // reset analysis for new ticket
                }}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: isSel ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)',
                  background: isSel ? 'linear-gradient(90deg, rgba(99, 102, 241, 0.08), rgba(139, 92, 246, 0.04))' : 'var(--bg-glass-card)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--accent-primary)' }}>#{ticket.id}</span>
                    <button onClick={(e) => { e.stopPropagation(); togglePinTicket(ticket.id); }} style={{ border: 'none', background: 'none', cursor: 'pointer', color: ticket.isPinned ? '#f59e0b' : 'var(--text-muted)' }}>
                      <Pin size={12} fill={ticket.isPinned ? '#f59e0b' : 'none'} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); toggleFavoriteTicket(ticket.id); }} style={{ border: 'none', background: 'none', cursor: 'pointer', color: ticket.isFavorite ? '#ec4899' : 'var(--text-muted)' }}>
                      <Star size={12} fill={ticket.isFavorite ? '#ec4899' : 'none'} />
                    </button>
                  </div>
                  <span className={`badge badge-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                    {ticket.status}
                  </span>
                </div>

                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {ticket.subject}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <span>👤 {ticket.customerName}</span>
                  <span>{ticket.category}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: MAIN WORKSPACE DETAIL & AI ANALYZER */}
      {currentTicket ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', padding: '24px', gap: '20px' }}>
          
          {/* Header Action Bar */}
          <div className="card-glass" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  #{currentTicket.id}: {currentTicket.subject}
                </h1>
                <span className={`badge badge-${currentTicket.priority.toLowerCase()}`}>{currentTicket.priority} Priority</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Created: {currentTicket.createdAt} • Student: <strong>{currentTicket.studentName}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {/* Status Selector */}
              <select
                className="select-field"
                style={{ fontSize: '0.82rem', padding: '6px 12px', width: 'auto' }}
                value={currentTicket.status}
                onChange={e => updateTicketStatus(currentTicket.id, e.target.value)}
              >
                <option value="Open">Status: Open</option>
                <option value="In Progress">Status: In Progress</option>
                <option value="Waiting">Status: Waiting</option>
                <option value="Escalated">Status: Escalated</option>
                <option value="Resolved">Status: Resolved</option>
                <option value="Closed">Status: Closed</option>
              </select>

              {/* ONE-CLICK AI ANALYSIS BUTTON */}
              <button
                onClick={handleRunAIAnalysis}
                disabled={isAnalyzing}
                className="btn btn-primary pulse-active"
                style={{ fontSize: '0.85rem' }}
              >
                <Sparkles size={16} />
                <span>{isAnalyzing ? 'Analyzing Ticket...' : 'Run AI Analysis'}</span>
              </button>
            </div>
          </div>

          {/* Customer & Issue Brief Card */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
            {/* Description Box */}
            <div className="card-glass" style={{ padding: '18px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
                Original Customer Inquiry & Description
              </div>
              <div style={{
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
                background: 'var(--bg-tertiary)',
                padding: '14px',
                borderRadius: 'var(--radius-sm)'
              }}>
                {currentTicket.description}
              </div>

              {/* Attachments Placeholder */}
              {currentTicket.attachments?.length > 0 && (
                <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>Attachments:</span>
                  {currentTicket.attachments.map((att, i) => (
                    <div key={i} style={{ padding: '4px 10px', background: 'var(--bg-secondary)', borderRadius: '4px', border: '1px solid var(--border-light)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Paperclip size={12} color="var(--accent-primary)" />
                      <span>{att.name} ({att.size})</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Customer Details Card */}
            <div className="card-glass" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={16} color="var(--accent-primary)" />
                <span>Customer Information</span>
              </div>
              <div style={{ fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div><strong>Parent Name:</strong> {currentTicket.customerName}</div>
                <div><Mail size={12} /> {currentTicket.email}</div>
                <div><Phone size={12} /> {currentTicket.phone}</div>
                <div><strong>Category:</strong> {currentTicket.category}</div>
              </div>
            </div>
          </div>

          {/* AI ANALYSIS RESULTS GRID CARDS */}
          {aiAnalysis && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={20} />
                <span>Genie AI Ticket Intelligence Report</span>
              </div>

              {/* 6 Metric Badges */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px' }}>
                <div className="card-glass" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>CUSTOMER EMOTION</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--accent-rose)', marginTop: '4px' }}>{aiAnalysis.emotion}</div>
                </div>

                <div className="card-glass" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>RISK LEVEL</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: aiAnalysis.riskLevel === 'High' ? 'var(--accent-rose)' : 'var(--accent-amber)', marginTop: '4px' }}>{aiAnalysis.riskLevel}</div>
                </div>

                <div className="card-glass" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>PRIORITY</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--accent-primary)', marginTop: '4px' }}>{aiAnalysis.priority}</div>
                </div>

                <div className="card-glass" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>URGENCY</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--accent-teal)', marginTop: '4px' }}>{aiAnalysis.urgency}</div>
                </div>

                <div className="card-glass" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>REQUIRED TEAM</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>{aiAnalysis.requiredTeam}</div>
                </div>

                <div className="card-glass" style={{ padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>EST. SLA TIME</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--accent-emerald)', marginTop: '4px' }}>{aiAnalysis.estimatedResolutionTime}</div>
                </div>
              </div>

              {/* Detailed Resolution Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                
                {/* Executive Summary & Root Cause */}
                <div className="card-glass" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-primary)' }}>ISSUE SUMMARY</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '4px' }}>{aiAnalysis.summary}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-amber)' }}>ROOT CAUSE ANALYSIS</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{aiAnalysis.rootCause}</div>
                  </div>
                </div>

                {/* Checklist & Escalation Recommendation */}
                <div className="card-glass" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-teal)' }}>RECOMMENDED ACTION CHECKLIST</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                      {aiAnalysis.checklist?.map((item, idx) => (
                        <div key={idx} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <CheckSquare size={14} color="var(--accent-teal)" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-rose)' }}>ESCALATION ADVICE</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{aiAnalysis.escalationRecommendation}</div>
                  </div>
                </div>

              </div>

              {/* AI SUGGESTED REPLY (ADDRESSING DEAR PARENT) */}
              <div className="card-glass" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={18} color="var(--accent-primary)" />
                    <span>AI Suggested Reply (Addressed as "Dear Parent")</span>
                  </div>
                  <button onClick={() => handleCopy(replyText)} className="btn btn-secondary btn-sm">
                    <Copy size={14} /> Copy Reply
                  </button>
                </div>

                <textarea
                  className="textarea-field"
                  style={{ height: '180px', fontSize: '0.88rem', lineHeight: 1.6 }}
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                />
              </div>

            </div>
          )}

          {/* Internal Notes & History Section */}
          <div className="card-glass" style={{ padding: '18px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MessageSquare size={16} color="var(--accent-primary)" />
              <span>Internal Notes & Team Audit</span>
            </div>

            <form onSubmit={handleAddNote} style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
              <input
                className="input-field"
                style={{ fontSize: '0.82rem' }}
                placeholder="Add confidential internal note for agents..."
                value={newInternalNote}
                onChange={e => setNewInternalNote(e.target.value)}
              />
              <button type="submit" className="btn btn-secondary btn-sm">
                Add Note
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {currentTicket.internalNotes?.map((note, idx) => (
                <div key={idx} style={{ padding: '8px 12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{note.author} ({note.date})</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{note.text}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          Select a ticket to begin workspace resolution.
        </div>
      )}

    </div>
  );
};
