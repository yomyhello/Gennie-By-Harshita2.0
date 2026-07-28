import React, { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import { storageService } from '../../../services/storageService';
import { INITIAL_KB_ARTICLES } from '../../../data/sampleKB';
import { BookOpen, Search, Plus, Pin, Eye, Edit3, Trash2, Save } from 'lucide-react';

export const KnowledgeBaseView = () => {
  const { addToast } = useApp();
  const [articles, setArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const [activeArticle, setActiveArticle] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const loadKB = async () => {
    const list = await storageService.getItems('knowledge_base');
    if (list.length === 0) {
      for (const a of INITIAL_KB_ARTICLES) {
        await storageService.saveItem('knowledge_base', a);
      }
      setArticles(INITIAL_KB_ARTICLES);
      setActiveArticle(INITIAL_KB_ARTICLES[0]);
    } else {
      setArticles(list);
      setActiveArticle(list[0]);
    }
  };

  useEffect(() => {
    loadKB();
  }, []);

  const handleSaveArticle = async () => {
    if (!activeArticle?.title) return;
    await storageService.saveItem('knowledge_base', activeArticle);
    await loadKB();
    setIsEditing(false);
    addToast('Article saved to Knowledge Base!', 'success');
  };

  const handleDeleteArticle = async (id) => {
    await storageService.deleteItem('knowledge_base', id);
    await loadKB();
    setActiveArticle(null);
    addToast('Article removed', 'info');
  };

  const filtered = articles.filter(a => {
    const catMatch = selectedCategory === 'All' || a.category === selectedCategory;
    const qMatch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                   a.summary?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                   a.content?.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && qMatch;
  });

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 68px)', overflow: 'hidden' }}>
      
      {/* Left Sidebar Articles Feed */}
      <div style={{ width: '340px', background: 'var(--bg-secondary)', borderRight: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Knowledge Base</h2>
            <button
              onClick={() => {
                const newArt = {
                  id: `kb-${Date.now()}`,
                  title: 'New SOP Article',
                  category: 'Technical',
                  summary: 'Short summary of SOP...',
                  content: '### SOP Instructions\n\n1. Step 1...',
                  isPinned: false,
                  views: 1,
                  updatedAt: new Date().toISOString().split('T')[0]
                };
                setActiveArticle(newArt);
                setIsEditing(true);
              }}
              className="btn btn-primary btn-sm"
            >
              <Plus size={14} /> New SOP
            </button>
          </div>

          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} />
            <input
              className="input-field"
              style={{ fontSize: '0.8rem', paddingLeft: '30px' }}
              placeholder="Search SOPs and articles..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filtered.map(a => {
            const isSel = activeArticle?.id === a.id;
            return (
              <div
                key={a.id}
                onClick={() => {
                  setActiveArticle(a);
                  setIsEditing(false);
                }}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  border: isSel ? '2px solid var(--accent-primary)' : '1px solid var(--border-light)',
                  background: isSel ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{a.category}</span>
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>👁️ {a.views}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '2px' }}>{a.title}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Article Viewer / Editor */}
      {activeArticle ? (
        <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {isEditing ? (
              <input
                className="input-field"
                style={{ fontSize: '1.2rem', fontWeight: 800 }}
                value={activeArticle.title}
                onChange={e => setActiveArticle({ ...activeArticle, title: e.target.value })}
              />
            ) : (
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {activeArticle.title}
              </h1>
            )}

            <div style={{ display: 'flex', gap: '8px' }}>
              {isEditing ? (
                <button onClick={handleSaveArticle} className="btn btn-primary btn-sm">
                  <Save size={14} /> Save Article
                </button>
              ) : (
                <button onClick={() => setIsEditing(true)} className="btn btn-secondary btn-sm">
                  <Edit3 size={14} /> Edit SOP
                </button>
              )}
              <button onClick={() => handleDeleteArticle(activeArticle.id)} className="btn btn-secondary btn-sm" style={{ color: 'var(--accent-rose)' }}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Category: <strong>{activeArticle.category}</strong> • Last Updated: {activeArticle.updatedAt}
          </div>

          {isEditing ? (
            <textarea
              className="textarea-field"
              style={{ flex: 1, minHeight: '380px', fontSize: '0.9rem', lineHeight: 1.6 }}
              value={activeArticle.content}
              onChange={e => setActiveArticle({ ...activeArticle, content: e.target.value })}
            />
          ) : (
            <div className="card-glass" style={{ padding: '20px', fontSize: '0.92rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
              {activeArticle.content}
            </div>
          )}
        </div>
      ) : (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          Select an SOP article from the left list.
        </div>
      )}

    </div>
  );
};
