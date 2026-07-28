import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, Megaphone, StickyNote, Lock, Plus, Trash2, Edit3, Save, ShieldAlert } from 'lucide-react';

export const StickyNotesPanel = ({ onClose }) => {
  const { shiftTimings, setShiftTimings, announcements, setAnnouncements, personalNotes, setPersonalNotes, addToast } = useApp();
  
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isEditingShift, setIsEditingShift] = useState(false);
  const [tempShift, setTempShift] = useState({ ...shiftTimings });

  const [newAnnouncementText, setNewAnnouncementText] = useState('');
  const [isManagerPosting, setIsManagerPosting] = useState(false);

  // Admin Shift Timing Save
  const handleSaveShift = () => {
    if (!isAdminMode) {
      addToast('🔒 Permission Denied: Only Admins can modify Shift Timings!', 'error');
      return;
    }
    setShiftTimings(tempShift);
    setIsEditingShift(false);
    addToast('Admin Shift Timings updated successfully.', 'success');
  };

  // Manager Announcement Add
  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnnouncementText.trim()) return;
    const newAnn = {
      id: `ann-${Date.now()}`,
      author: 'Manager Rahul',
      text: newAnnouncementText.trim(),
      date: 'Just Now'
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    setNewAnnouncementText('');
    setIsManagerPosting(false);
    addToast('Announcement posted for support agents.', 'success');
  };

  const handleDeleteAnnouncement = (id) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    addToast('Announcement deleted.', 'info');
  };

  return (
    <aside style={{
      width: '320px',
      background: 'var(--bg-secondary)',
      borderLeft: '1px solid var(--border-light)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      position: 'relative',
      zIndex: 80,
      overflowY: 'auto'
    }}>
      {/* Panel Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--border-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--bg-tertiary)'
      }}>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <StickyNote size={18} color="var(--accent-primary)" />
          <span>Sticky Notes & Info</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => {
              setIsAdminMode(!isAdminMode);
              addToast(isAdminMode ? 'Switched to Agent Mode' : '🔓 Admin Mode Unlocked (Shift editing enabled)', 'info');
            }}
            className="btn btn-ghost btn-sm"
            style={{ fontSize: '0.7rem', gap: '4px' }}
            title="Toggle Admin Role Simulation"
          >
            <Lock size={12} color={isAdminMode ? 'var(--accent-emerald)' : 'var(--text-muted)'} />
            <span>{isAdminMode ? 'Admin Mode' : 'Agent Mode'}</span>
          </button>
        </div>
      </div>

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* SECTION 1: SHIFT TIMINGS (PINNED & READ-ONLY FOR AGENTS) */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(20, 184, 166, 0.08))',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          padding: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} />
              <span>Shift Timings (Pinned)</span>
            </div>
            
            {isAdminMode ? (
              isEditingShift ? (
                <button onClick={handleSaveShift} className="btn btn-primary btn-sm" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                  <Save size={12} /> Save
                </button>
              ) : (
                <button onClick={() => setIsEditingShift(true)} className="btn btn-secondary btn-sm" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                  <Edit3 size={12} /> Edit
                </button>
              )
            ) : (
              <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '2px 6px', background: 'var(--bg-tertiary)', borderRadius: '4px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Lock size={10} /> Admin Only
              </span>
            )}
          </div>

          {isEditingShift && isAdminMode ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                className="input-field"
                style={{ fontSize: '0.8rem', padding: '6px 8px' }}
                value={tempShift.shiftName}
                onChange={e => setTempShift({ ...tempShift, shiftName: e.target.value })}
                placeholder="Shift Name"
              />
              <div style={{ display: 'flex', gap: '6px' }}>
                <input
                  className="input-field"
                  style={{ fontSize: '0.8rem', padding: '6px 8px' }}
                  value={tempShift.startTime}
                  onChange={e => setTempShift({ ...tempShift, startTime: e.target.value })}
                  placeholder="Start Time"
                />
                <input
                  className="input-field"
                  style={{ fontSize: '0.8rem', padding: '6px 8px' }}
                  value={tempShift.endTime}
                  onChange={e => setTempShift({ ...tempShift, endTime: e.target.value })}
                  placeholder="End Time"
                />
              </div>
              <input
                className="input-field"
                style={{ fontSize: '0.8rem', padding: '6px 8px' }}
                value={tempShift.breakTime}
                onChange={e => setTempShift({ ...tempShift, breakTime: e.target.value })}
                placeholder="Break Window"
              />
            </div>
          ) : (
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{shiftTimings.shiftName}</div>
              <div>🕒 Hours: <strong>{shiftTimings.startTime}</strong> - <strong>{shiftTimings.endTime}</strong></div>
              <div>🥪 Lunch Break: {shiftTimings.breakTime}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Lead: {shiftTimings.supervisor}</div>
            </div>
          )}
        </div>

        {/* SECTION 2: ANNOUNCEMENTS (MANAGER EDITABLE / AGENT READ-ONLY) */}
        <div style={{
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          padding: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Megaphone size={16} />
              <span>Announcements</span>
            </div>
            <button
              onClick={() => setIsManagerPosting(!isManagerPosting)}
              className="btn btn-ghost btn-sm"
              style={{ fontSize: '0.7rem', padding: '2px 8px' }}
            >
              <Plus size={12} /> Post
            </button>
          </div>

          {isManagerPosting && (
            <form onSubmit={handleAddAnnouncement} style={{ marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <textarea
                className="textarea-field"
                style={{ fontSize: '0.8rem', height: '60px', padding: '6px 8px' }}
                placeholder="Type manager announcement..."
                value={newAnnouncementText}
                onChange={e => setNewAnnouncementText(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-end', fontSize: '0.75rem', padding: '4px 10px' }}>
                Post Broadcast
              </button>
            </form>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '220px', overflowY: 'auto' }}>
            {announcements.map((ann) => (
              <div key={ann.id} style={{
                padding: '10px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-light)',
                fontSize: '0.78rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{ann.author}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{ann.date}</span>
                    <button onClick={() => handleDeleteAnnouncement(ann.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.4 }}>{ann.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: PERSONAL SCRATCHPAD NOTES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <StickyNote size={16} color="var(--accent-teal)" />
            <span>Agent Quick Scratchpad</span>
          </div>
          <textarea
            className="textarea-field"
            style={{
              height: '140px',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-mono)',
              lineHeight: 1.5,
              background: 'var(--bg-secondary)',
              resize: 'vertical'
            }}
            value={personalNotes}
            onChange={e => setPersonalNotes(e.target.value)}
            placeholder="Type quick reminders, UTR numbers, or case notes here..."
          />
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textAlign: 'right' }}>Auto-saved to IndexedDB</div>
        </div>

      </div>
    </aside>
  );
};
