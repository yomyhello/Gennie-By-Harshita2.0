import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Chrome, Download, CheckCircle2, Copy, Terminal, ShieldCheck, Zap } from 'lucide-react';

export const ExtensionsModuleView = () => {
  const { addToast } = useApp();
  const [freshdeskExtEnabled, setFreshdeskExtEnabled] = useState(true);
  const [textBaseExtEnabled, setTextBaseExtEnabled] = useState(true);

  const freshdeskManifest = `{
  "manifest_version": 3,
  "name": "Genie Freshdesk Ticket Sender",
  "version": "1.0.0",
  "description": "Extracts active Freshdesk ticket data and streams to Genie Web App in 1-click",
  "permissions": ["activeTab", "scripting", "storage"],
  "host_permissions": ["*://*.freshdesk.com/*"],
  "content_scripts": [
    {
      "matches": ["*://*.freshdesk.com/*"],
      "js": ["content.js"]
    }
  ],
  "action": {
    "default_popup": "popup.html"
  }
}`;

  const textBaseManifest = `{
  "manifest_version": 3,
  "name": "Genie Text Base (Slash Command Expander)",
  "version": "1.0.0",
  "description": "Expands /slash commands like /credit into full support emails across browser text fields",
  "permissions": ["activeTab", "storage"],
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"]
    }
  ],
  "action": {
    "default_popup": "popup.html"
  }
}`;

  const handleCopyManifest = (code, name) => {
    navigator.clipboard.writeText(code);
    addToast(`Copied Manifest V3 JSON for ${name}!`, 'success');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Chrome size={28} color="var(--accent-primary)" />
          <span>Chrome Extensions Manager (Manifest V3)</span>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Download ready-to-load Chrome Extensions (.zip) for zero-API Freshdesk integration and text expansion on any laptop.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        {/* Extension 1: Freshdesk Ticket Sender */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={20} color="var(--accent-emerald)" />
              <span>Freshdesk Ticket Sender</span>
            </div>
            
            <button
              onClick={() => {
                setFreshdeskExtEnabled(!freshdeskExtEnabled);
                addToast(freshdeskExtEnabled ? 'Freshdesk Extension Disabled' : 'Freshdesk Extension Enabled', 'info');
              }}
              className={`btn ${freshdeskExtEnabled ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.75rem', padding: '4px 10px' }}
            >
              {freshdeskExtEnabled ? 'Status: Active' : 'Status: Disabled'}
            </button>
          </div>

          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Adds a smooth <strong>"Send to Genie"</strong> button to Freshdesk pages. Reads DOM content (subject, description, parent email) and pushes directly to Genie Web App without API fees.
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '6px' }}>INSTALLATION INSTRUCTIONS</div>
            <ol style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', paddingLeft: '18px', lineHeight: 1.6 }}>
              <li>Download <strong>freshdesk-ticket-sender-extension.zip</strong> below and extract it.</li>
              <li>Open Chrome and navigate to <code>chrome://extensions</code></li>
              <li>Enable <strong>Developer Mode</strong> toggle in top right corner.</li>
              <li>Click <strong>Load Unpacked</strong> and select the unzipped folder.</li>
            </ol>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <a
              href="/freshdesk-ticket-sender-extension.zip"
              download="freshdesk-ticket-sender-extension.zip"
              className="btn btn-primary"
              style={{ fontSize: '0.82rem', gap: '6px' }}
            >
              <Download size={16} /> Download Extension (.zip)
            </a>

            <button onClick={() => handleCopyManifest(freshdeskManifest, 'Freshdesk Sender')} className="btn btn-secondary btn-sm">
              <Copy size={14} /> Copy Manifest V3
            </button>
          </div>
        </div>

        {/* Extension 2: Genie Text Base */}
        <div className="card-glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={20} color="var(--accent-amber)" />
              <span>Genie Text Base (Slash Expander)</span>
            </div>

            <button
              onClick={() => {
                setTextBaseExtEnabled(!textBaseExtEnabled);
                addToast(textBaseExtEnabled ? 'Text Base Extension Disabled' : 'Text Base Extension Enabled', 'info');
              }}
              className={`btn ${textBaseExtEnabled ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.75rem', padding: '4px 10px' }}
            >
              {textBaseExtEnabled ? 'Status: Active' : 'Status: Disabled'}
            </button>
          </div>

          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Detects slash commands like <code>/credit</code> or <code>/greet</code> in any text input across browser tabs and replaces them with your saved templates instantly.
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '6px' }}>INSTALLATION INSTRUCTIONS</div>
            <ol style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', paddingLeft: '18px', lineHeight: 1.6 }}>
              <li>Download <strong>genie-text-base-extension.zip</strong> below and extract it.</li>
              <li>Open <code>chrome://extensions</code></li>
              <li>Ensure <strong>Developer Mode</strong> is turned ON.</li>
              <li>Click <strong>Load Unpacked</strong> and select the unzipped folder.</li>
            </ol>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <a
              href="/genie-text-base-extension.zip"
              download="genie-text-base-extension.zip"
              className="btn btn-primary"
              style={{ fontSize: '0.82rem', gap: '6px', background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
            >
              <Download size={16} /> Download Extension (.zip)
            </a>

            <button onClick={() => handleCopyManifest(textBaseManifest, 'Genie Text Base')} className="btn btn-secondary btn-sm">
              <Copy size={14} /> Copy Manifest V3
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
