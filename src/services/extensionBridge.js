// Extension Bridge Service for Freshdesk Chrome Extension

class ExtensionBridge {
  constructor() {
    this.listeners = [];
    this.channel = null;
    this.initBridge();
  }

  initBridge() {
    // 1. BroadcastChannel API for multi-tab / extension communication
    if ('BroadcastChannel' in window) {
      try {
        this.channel = new BroadcastChannel('genie-extension-bridge');
        this.channel.onmessage = (event) => {
          if (event.data && event.data.type === 'GENIE_FRESHDESK_TICKET') {
            this.notifyListeners(event.data.ticket);
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel initialization failed:', e);
      }
    }

    // 2. Window PostMessage listener
    window.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'GENIE_FRESHDESK_TICKET') {
        this.notifyListeners(event.data.ticket);
      }
    });

    // 3. LocalStorage StorageEvent fallback
    window.addEventListener('storage', (event) => {
      if (event.key === 'genie_incoming_freshdesk_ticket' && event.newValue) {
        try {
          const ticket = JSON.parse(event.newValue);
          this.notifyListeners(ticket);
        } catch (e) {
          console.error('Error parsing incoming extension ticket:', e);
        }
      }
    });

    // Check if there is already a pending ticket in localStorage on boot
    const pending = localStorage.getItem('genie_incoming_freshdesk_ticket');
    if (pending) {
      setTimeout(() => {
        try {
          const ticket = JSON.parse(pending);
          this.notifyListeners(ticket);
        } catch (e) {}
      }, 1000);
    }
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  notifyListeners(ticketData) {
    console.log('Received fresh ticket from Freshdesk Extension:', ticketData);
    this.listeners.forEach(cb => cb(ticketData));
  }

  sendToWebapp(ticketData) {
    const payload = {
      type: 'GENIE_FRESHDESK_TICKET',
      ticket: ticketData,
      timestamp: Date.now()
    };

    if (this.channel) {
      this.channel.postMessage(payload);
    }
    window.postMessage(payload, '*');
    localStorage.setItem('genie_incoming_freshdesk_ticket', JSON.stringify(ticketData));
  }
}

export const extensionBridge = new ExtensionBridge();
