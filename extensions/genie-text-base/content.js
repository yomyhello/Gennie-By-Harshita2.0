// Genie Text Base Slash Command Content Script (Manifest V3)

console.log('🧞 Genie Text Base Slash Expander Active.');

const SNIPPETS = {
  '/credit': 'Dear Parent,\nYour payment has been successfully credited and verified. Thank you!\nHarshita | Support',
  '/greet': 'Dear Parent,\nThank you for contacting Genie Support. How may I assist you today?',
  '/apology': 'Dear Parent,\nWe sincerely apologize for the inconvenience caused. Our team is actively resolving this on high priority.',
  '/close': 'Dear Parent,\nAs this issue has now been resolved, we will be closing this ticket. Have a wonderful day ahead!',
  '/zoom': 'Please join your live batch meeting using this link: https://us02web.zoom.us/j/9876543210',
  '/signature': 'Best regards,\nHarshita\nSenior Customer Support Lead | Genie Care Team'
};

document.addEventListener('input', (e) => {
  const target = e.target;
  if (!target || !(target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;

  let val = target.value || target.innerText || '';

  for (const [trigger, replacement] of Object.entries(SNIPPETS)) {
    if (val.includes(trigger)) {
      const newVal = val.replace(trigger, replacement);
      if (target.value !== undefined) {
        target.value = newVal;
      } else {
        target.innerText = newVal;
      }
      
      // Dispatch input event to notify framework (React/Angular/Vue)
      target.dispatchEvent(new Event('input', { bubbles: true }));
      target.dispatchEvent(new Event('change', { bubbles: true }));
      break;
    }
  }
}, true);
