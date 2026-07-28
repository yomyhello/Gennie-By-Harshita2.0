import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { extensionBridge } from '../services/extensionBridge';
import { INITIAL_TICKETS } from '../data/sampleTickets';
import { INITIAL_TEMPLATES } from '../data/sampleTemplates';
import { INITIAL_KB_ARTICLES } from '../data/sampleKB';
import { DEFAULT_SNIPPETS } from '../data/sampleSnippets';
import { DEFAULT_LINKS } from '../data/defaultLinks';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation & View
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Agent Details
  const [agentName, setAgentName] = useState('Harshita');

  // Tickets State
  const [tickets, setTickets] = useState(() => {
    return storageService.getLocal('tickets', INITIAL_TICKETS);
  });
  const [activeTicketId, setActiveTicketId] = useState(() => {
    const saved = storageService.getLocal('activeTicketId');
    return saved || INITIAL_TICKETS[0].id;
  });

  // Sticky Notes & Admin Features
  const [shiftTimings, setShiftTimings] = useState(() => {
    return storageService.getLocal('shiftTimings', {
      shiftName: 'General Morning Shift',
      startTime: '09:00 AM IST',
      endTime: '06:00 PM IST',
      breakTime: '01:00 PM - 01:45 PM IST',
      supervisor: 'Ananya Deshmukh (Lead)'
    });
  });

  const [announcements, setAnnouncements] = useState(() => {
    return storageService.getLocal('announcements', [
      { id: 'ann-1', author: 'Manager Rahul', text: '🚀 High SLA Priority: Please prioritize Grade 11 Physics payment reconciliation tickets today.', date: 'Today 09:15 AM' },
      { id: 'ann-2', author: 'Tech Team Lead', text: '⚙️ iOS App v4.2.1 hotfix update will roll out at 7 PM IST.', date: 'Yesterday' }
    ]);
  });

  const [personalNotes, setPersonalNotes] = useState(() => {
    return storageService.getLocal('personalNotes', '• Remember to check BlueDart tracking for Kabir Singh (TK-84923).\n• Follow up on ICICI payment logs with Finance Lead.');
  });

  // Productivity Metrics
  const [stats, setStats] = useState(() => {
    return storageService.getLocal('productivityStats', {
      aiUsageToday: 14,
      timeSavedMinutes: 110,
      dailyGoalTickets: 25,
      completedToday: 18
    });
  });

  // Toast System
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Command Palette & Global Modals
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    storageService.setLocal('tickets', tickets);
  }, [tickets]);

  useEffect(() => {
    storageService.setLocal('activeTicketId', activeTicketId);
  }, [activeTicketId]);

  useEffect(() => {
    storageService.setLocal('shiftTimings', shiftTimings);
  }, [shiftTimings]);

  useEffect(() => {
    storageService.setLocal('announcements', announcements);
  }, [announcements]);

  useEffect(() => {
    storageService.setLocal('personalNotes', personalNotes);
  }, [personalNotes]);

  useEffect(() => {
    storageService.setLocal('productivityStats', stats);
  }, [stats]);

  // Extension Ticket Stream Listener
  useEffect(() => {
    const unsubscribe = extensionBridge.subscribe((incomingTicket) => {
      if (!incomingTicket || !incomingTicket.subject) return;

      const formattedId = incomingTicket.id ? `TK-${incomingTicket.id}` : `TK-${Math.floor(10000 + Math.random() * 90000)}`;

      const newTicket = {
        id: formattedId,
        subject: incomingTicket.subject || 'Incoming Freshdesk Ticket',
        customerName: incomingTicket.customerName || 'Valued Parent',
        email: incomingTicket.email || 'customer@freshdesk.com',
        phone: incomingTicket.phone || '+91 98765 00000',
        studentName: incomingTicket.studentName || 'Student Concern',
        category: incomingTicket.category || 'General Support',
        status: incomingTicket.status || 'Open',
        priority: incomingTicket.priority || 'High',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        updatedAt: 'Just Now',
        description: incomingTicket.description || 'No description provided.',
        attachments: incomingTicket.attachments || [],
        history: [{ sender: incomingTicket.customerName || 'Customer', text: 'Transferred via Freshdesk Genie Extension.', date: 'Just Now' }],
        internalNotes: [],
        isPinned: true,
        isFavorite: true
      };

      setTickets(prev => {
        const exists = prev.find(t => t.id === newTicket.id || t.subject === newTicket.subject);
        if (exists) return prev;
        return [newTicket, ...prev];
      });

      setActiveTicketId(newTicket.id);
      setActiveTab('tickets');
      addToast(`✨ Freshdesk Ticket #${newTicket.id} received successfully from extension!`, 'success');
    });

    return () => unsubscribe();
  }, []);

  // Helper Methods
  const getActiveTicket = () => {
    return tickets.find(t => t.id === activeTicketId) || tickets[0];
  };

  const togglePinTicket = (id) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, isPinned: !t.isPinned } : t));
  };

  const toggleFavoriteTicket = (id) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, isFavorite: !t.isFavorite } : t));
  };

  const updateTicketStatus = (id, newStatus) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: newStatus, updatedAt: 'Just now' } : t));
    addToast(`Ticket #${id} status updated to ${newStatus}`, 'success');
  };

  const incrementAIUsage = () => {
    setStats(prev => ({
      ...prev,
      aiUsageToday: prev.aiUsageToday + 1,
      timeSavedMinutes: prev.timeSavedMinutes + 12
    }));
  };

  return (
    <AppContext.Provider value={{
      activeTab, setActiveTab,
      agentName, setAgentName,
      tickets, setTickets,
      activeTicketId, setActiveTicketId, getActiveTicket,
      togglePinTicket, toggleFavoriteTicket, updateTicketStatus,
      shiftTimings, setShiftTimings,
      announcements, setAnnouncements,
      personalNotes, setPersonalNotes,
      stats, setStats, incrementAIUsage,
      toasts, addToast,
      isCommandPaletteOpen, setIsCommandPaletteOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
