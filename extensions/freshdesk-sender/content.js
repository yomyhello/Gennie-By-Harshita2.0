// Genie Freshdesk Ticket Sender Content Script (Manifest V3)

console.log('🧞 Genie Freshdesk Ticket Sender Content Script Loaded.');

// Broadcast Channel for instant web app sync
let genieChannel = null;
try {
  genieChannel = new BroadcastChannel('genie-extension-bridge');
} catch (e) {}

// Scrape Freshdesk Page DOM for Ticket Information
function extractFreshdeskTicketData() {
  const url = window.location.href;
  const matchId = url.match(/\/tickets\/(\d+)/);
  const ticketId = matchId ? matchId[1] : Math.floor(10000 + Math.random() * 90000).toString();

  // Scrape Subject
  let subject = '';
  const subjElem = document.querySelector('.ticket-subject, [data-test-id="ticket-subject"], h1.subject, .ticket-header-title');
  if (subjElem) subject = subjElem.innerText.trim();
  else subject = document.title.replace(' : Freshdesk', '').trim() || 'Freshdesk Support Ticket';

  // Scrape Customer Name & Email
  let customerName = 'Valued Parent';
  let email = 'customer@freshdesk.com';
  const reqNameElem = document.querySelector('.requester-name, [data-test-id="requester-name"], .user-name');
  if (reqNameElem) customerName = reqNameElem.innerText.trim();
  
  const emailElem = document.querySelector('.requester-email, [data-test-id="requester-email"], .user-email');
  if (emailElem) email = emailElem.innerText.trim();

  // Scrape Priority & Category
  let priority = 'High';
  const prioElem = document.querySelector('.priority-name, [data-test-id="priority-name"]');
  if (prioElem) priority = prioElem.innerText.trim();

  let category = 'Fee & Payment';
  const catElem = document.querySelector('.ticket-type, [data-test-id="type-name"]');
  if (catElem) category = catElem.innerText.trim();

  // Scrape Description
  let description = '';
  const descElem = document.querySelector('.ticket-description, .conversation-body, [data-test-id="ticket-description"]');
  if (descElem) description = descElem.innerText.trim();
  else description = `Ticket #${ticketId} extracted from Freshdesk URL ${url}. Need prompt resolution.`;

  return {
    id: ticketId,
    subject: subject,
    customerName: customerName,
    email: email,
    phone: '+91 98765 43210',
    studentName: 'Student Concern',
    category: category,
    status: 'Open',
    priority: priority,
    description: description,
    attachments: [],
    extractedAt: new Date().toISOString()
  };
}

// Transfer ticket to Genie Web App
function sendTicketToGenie() {
  const ticket = extractFreshdeskTicketData();
  
  // 1. BroadcastChannel API
  if (genieChannel) {
    genieChannel.postMessage({ type: 'GENIE_FRESHDESK_TICKET', ticket });
  }

  // 2. PostMessage API
  window.postMessage({ type: 'GENIE_FRESHDESK_TICKET', ticket }, '*');

  // 3. LocalStorage Fallback Bridge
  try {
    localStorage.setItem('genie_incoming_freshdesk_ticket', JSON.stringify(ticket));
  } catch (e) {}

  // 4. Chrome Extension runtime storage
  if (chrome?.runtime?.sendMessage) {
    chrome.runtime.sendMessage({ type: 'GENIE_FRESHDESK_TICKET', ticket });
  }

  // Show Floating Confirmation Toast in Freshdesk DOM
  showGenieToast(`✨ Ticket #${ticket.id} transferred to Genie Web App!`);
}

// Toast Notification Widget in Freshdesk DOM
function showGenieToast(msg) {
  let toast = document.getElementById('genie-extension-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'genie-extension-toast';
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 999999;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: #ffffff;
      padding: 12px 20px;
      border-radius: 12px;
      font-family: system-ui, sans-serif;
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(99, 102, 241, 0.4);
      transition: all 0.3s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.innerText = msg;
  toast.style.opacity = '1';
  setTimeout(() => {
    toast.style.opacity = '0';
  }, 3500);
}

// Inject Floating "Send to Genie 🧞" Button into page
function injectSendToGenieButton() {
  if (document.getElementById('genie-send-btn')) return;

  const btn = document.createElement('button');
  btn.id = 'genie-send-btn';
  btn.innerHTML = '🧞 Send to Genie';
  btn.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 99999;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #ffffff;
    border: none;
    border-radius: 30px;
    padding: 12px 22px;
    font-family: system-ui, sans-serif;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
    transition: transform 0.2s ease;
  `;

  btn.onmouseover = () => btn.style.transform = 'scale(1.06)';
  btn.onmouseout = () => btn.style.transform = 'scale(1)';
  btn.onclick = sendTicketToGenie;

  document.body.appendChild(btn);
}

// Auto Inject when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectSendToGenieButton);
} else {
  injectSendToGenieButton();
}
