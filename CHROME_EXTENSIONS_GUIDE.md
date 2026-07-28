# Chrome Extensions Architecture & Manual - Genie by Harshita

This platform includes **two distinct Manifest V3 Chrome Extensions** designed for maximum agent productivity and zero-privacy risk.

---

## 1. Freshdesk Ticket Sender Extension (`extensions/freshdesk-sender`)

### How it works:
- Automatically activates when an agent opens any Freshdesk page (`*://*.freshdesk.com/*`).
- Injects a floating **"Send to Genie 🧞"** button into the bottom right corner of the page DOM.
- On click, reads visible text elements:
  - Ticket ID
  - Subject line
  - Customer Name & Email
  - Category & Priority
  - Description body
- Streams the payload to the Genie Web App via:
  1. `BroadcastChannel('genie-extension-bridge')`
  2. `window.postMessage()`
  3. LocalStorage StorageEvent bridge
- **Zero API Dependency**: Does not call Freshdesk REST APIs or require a paid Freshdesk subscription.

---

## 2. Genie Text Base Extension (`extensions/genie-text-base`)

### How it works:
- Listens to text input events across any browser text field or textarea.
- Detects slash command triggers (`/credit`, `/greet`, `/apology`, `/close`, `/zoom`, `/signature`).
- Auto-expands the short trigger into the fully formatted support text snippet.

### Pre-loaded Slash Commands:
- `/credit` → Payment Credit & Verification Email
- `/greet` → "Dear Parent, Thank you for contacting Genie Support..."
- `/apology` → Empathy & Priority Resolution Statement
- `/close` → Standard Ticket Closing Response
- `/zoom` → Live Batch Zoom Link
- `/signature` → Agent Sign-off Signature
