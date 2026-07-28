document.getElementById('sendBtn').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        if (typeof sendTicketToGenie === 'function') {
          sendTicketToGenie();
        } else {
          alert('🧞 Genie Ticket Sender: Please open a Freshdesk ticket page to extract data.');
        }
      }
    });
  }
});
