// Genie Freshdesk Ticket Sender Background Service Worker (Manifest V3)

chrome.runtime.onInstalled.addListener(() => {
  console.log('🧞 Genie Freshdesk Extension Installed (Manifest V3)');
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GENIE_FRESHDESK_TICKET') {
    chrome.storage.local.set({ lastExtractedTicket: message.ticket }, () => {
      console.log('Ticket saved to extension storage:', message.ticket.id);
    });
  }
});
