import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { StickyNotesPanel } from './components/common/StickyNotesPanel';
import { CommandPalette } from './components/common/CommandPalette';
import { FloatingAssistant } from './components/common/FloatingAssistant';
import { Toast } from './components/common/Toast';

import { DashboardView } from './components/modules/Dashboard/DashboardView';
import { TicketWorkspaceView } from './components/modules/TicketWorkspace/TicketWorkspaceView';
import { AIToolsView } from './components/modules/AITools/AIToolsView';
import { EmailGeneratorView } from './components/modules/EmailGenerator/EmailGeneratorView';
import { WhatsAppGeneratorView } from './components/modules/WhatsAppGenerator/WhatsAppGeneratorView';
import { CallScriptView } from './components/modules/CallScriptGenerator/CallScriptView';
import { EscalationHelperView } from './components/modules/EscalationHelper/EscalationHelperView';
import { ReviewRequestView } from './components/modules/ReviewRequest/ReviewRequestView';
import { TimeZoneConverterView } from './components/modules/TimeZoneConverter/TimeZoneConverterView';
import { NotesModuleView } from './components/modules/NotesModule/NotesModuleView';
import { TemplatesModuleView } from './components/modules/TemplatesModule/TemplatesModuleView';
import { KnowledgeBaseView } from './components/modules/KnowledgeBase/KnowledgeBaseView';
import { HistoryModuleView } from './components/modules/HistoryModule/HistoryModuleView';
import { AnalyticsModuleView } from './components/modules/AnalyticsModule/AnalyticsModuleView';
import { ExtensionsModuleView } from './components/modules/ExtensionsModule/ExtensionsModuleView';
import { ImportantLinksView } from './components/modules/ImportantLinks/ImportantLinksView';
import { CalendarModuleView } from './components/modules/CalendarModule/CalendarModuleView';
import { SuggestionsModuleView } from './components/modules/SuggestionsModule/SuggestionsModuleView';
import { SettingsModuleView } from './components/modules/SettingsModule/SettingsModuleView';

const MainLayout = () => {
  const { activeTab } = useApp();
  const [showStickyNotes, setShowStickyNotes] = useState(true);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'tickets': return <TicketWorkspaceView />;
      case 'ai-tools': return <AIToolsView />;
      case 'email-gen': return <EmailGeneratorView />;
      case 'whatsapp-gen': return <WhatsAppGeneratorView />;
      case 'call-script': return <CallScriptView />;
      case 'escalation': return <EscalationHelperView />;
      case 'review-req': return <ReviewRequestView />;
      case 'timezones': return <TimeZoneConverterView />;
      case 'notes': return <NotesModuleView />;
      case 'templates': return <TemplatesModuleView />;
      case 'kb': return <KnowledgeBaseView />;
      case 'history': return <HistoryModuleView />;
      case 'analytics': return <AnalyticsModuleView />;
      case 'extensions': return <ExtensionsModuleView />;
      case 'links': return <ImportantLinksView />;
      case 'calendar': return <CalendarModuleView />;
      case 'suggestions': return <SuggestionsModuleView />;
      case 'settings': return <SettingsModuleView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Left Navigation Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header 
          onToggleStickyNotes={() => setShowStickyNotes(!showStickyNotes)}
          showStickyNotes={showStickyNotes}
        />

        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          <main style={{ flex: 1, overflowY: 'auto', minWidth: 0 }}>
            {renderActiveView()}
          </main>

          {/* Right Sticky Notes Panel */}
          {showStickyNotes && (
            <StickyNotesPanel onClose={() => setShowStickyNotes(false)} />
          )}
        </div>
      </div>

      {/* Global Utilities */}
      <CommandPalette />
      <FloatingAssistant />
      <Toast />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
