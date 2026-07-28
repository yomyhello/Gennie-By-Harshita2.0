import React, { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import { useTheme } from '../../../context/ThemeContext';
import { storageService } from '../../../services/storageService';
import { Settings, Save, Download, Upload, Moon, Sun, Key, Shield, FileSpreadsheet } from 'lucide-react';

export const SettingsModuleView = () => {
  const { addToast } = useApp();
  const { theme, toggleTheme } = useTheme();

  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [aiProvider, setAiProvider] = useState('gemini');
  const [defaultSalutation, setDefaultSalutation] = useState('Dear Parent');
  const [emailSignature, setEmailSignature] = useState('Best regards,\nHarshita\nSenior Customer Support Lead | Genie Care Team');
  const [whatsappSignature, setWhatsappSignature] = useState('Harshita | Genie Support Care ✨');

  useEffect(() => {
    const saved = storageService.getLocal('settings', {});
    if (saved.geminiApiKey) setGeminiApiKey(saved.geminiApiKey);
    if (saved.aiProvider) setAiProvider(saved.aiProvider);
    if (saved.defaultSalutation) setDefaultSalutation(saved.defaultSalutation);
    if (saved.emailSignature) setEmailSignature(saved.emailSignature);
    if (saved.whatsappSignature) setWhatsappSignature(saved.whatsappSignature);
  }, []);

  const handleSaveSettings = () => {
    storageService.setLocal('settings', {
      geminiApiKey,
      aiProvider,
      defaultSalutation,
      emailSignature,
      whatsappSignature
    });
    addToast('Platform settings saved successfully!', 'success');
  };

  const handleExportJSON = async () => {
    const jsonStr = await storageService.exportAllData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `genie-support-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    addToast('Exported full database backup!', 'success');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      const ok = await storageService.importData(event.target.result);
      if (ok) {
        addToast('Data backup restored successfully! Reloading...', 'success');
        setTimeout(() => window.location.reload(), 1500);
      } else {
        addToast('Failed to parse backup JSON file.', 'error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Settings size={28} color="var(--accent-primary)" />
            <span>Platform Settings & Data Management</span>
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Configure Gemini AI keys, default salutations, signatures, themes, and offline data backups.
          </p>
        </div>

        <button onClick={handleSaveSettings} className="btn btn-primary">
          <Save size={16} /> Save Settings
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Left Settings Panel */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Key size={18} color="var(--accent-primary)" />
            <span>AI Provider & API Configuration</span>
          </h2>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Active AI Model Provider
            </label>
            <select className="select-field" value={aiProvider} onChange={e => setAiProvider(e.target.value)}>
              <option value="gemini">Google Gemini 1.5 Flash (Default)</option>
              <option value="gemini-2.5">Google Gemini 2.5 Flash (Lightning Speed)</option>
              <option value="openai">OpenAI ChatGPT (GPT-4o)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Google Gemini API Key (Optional)
            </label>
            <input
              type="password"
              className="input-field"
              value={geminiApiKey}
              onChange={e => setGeminiApiKey(e.target.value)}
              placeholder="AIzaSy... (Leave empty to use built-in offline engine)"
            />
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Your API key is stored securely in browser LocalStorage only and never sent to third party servers.
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Default Customer Address Rule
            </label>
            <input
              className="input-field"
              value={defaultSalutation}
              onChange={e => setDefaultSalutation(e.target.value)}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Agent Email Signature
            </label>
            <textarea
              className="textarea-field"
              style={{ height: '80px' }}
              value={emailSignature}
              onChange={e => setEmailSignature(e.target.value)}
            />
          </div>
        </div>

        {/* Right Settings Panel (Data Backup & Shortcuts) */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileSpreadsheet size={18} color="var(--accent-teal)" />
            <span>Data Backup & Keyboard Shortcuts</span>
          </h2>

          <div style={{ padding: '16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>IndexedDB Data Export & Restore</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Export all your notes, history, templates, and settings to a JSON file for local backup or migration.
            </div>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
              <button onClick={handleExportJSON} className="btn btn-secondary btn-sm">
                <Download size={14} /> Export Backup JSON
              </button>

              <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                <Upload size={14} /> Import Backup JSON
                <input type="file" accept=".json" onChange={handleImportJSON} style={{ display: 'none' }} />
              </label>
            </div>
          </div>

          <div style={{ padding: '16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
              Keyboard Shortcuts Cheatsheet
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Global Command Palette</span>
                <kbd style={{ fontWeight: 700 }}>Ctrl + K</kbd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Slash Command Expander</span>
                <kbd style={{ fontWeight: 700 }}>/credit, /greet</kbd>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Close Active Modal</span>
                <kbd style={{ fontWeight: 700 }}>ESC</kbd>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
