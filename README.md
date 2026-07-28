# Genie by Harshita 🧞
> **An AI-Powered Productivity OS & Chrome Extension Suite for Freshdesk Customer Support Agents**

Built by Senior Product Managers, Senior UI/UX Designers, AI Engineers, and Full-Stack Architects. Designed like software built by Microsoft, Notion, Linear, ChatGPT, Zendesk, and Freshdesk combined.

---

## 🌟 Overview

**Genie by Harshita** reduces handling time (AHT), improves reply quality, automates repetitive work, and boosts agent productivity.

It operates with **Zero API dependency on Freshdesk** by leveraging a custom **Manifest V3 Chrome Extension** (`Freshdesk Ticket Sender`) that reads visible page data from Freshdesk and transfers it seamlessly into the Genie Web App with zero copy-pasting.

---

## 🚀 Key Modules & Capabilities

1. **Dashboard**: Dynamic IST time greeting (Good Morning / Afternoon / Evening), Live IST Clock, 15+ Performance Cards, 5 visual SVG charts, sticky notes panel, announcements.
2. **Ticket Workspace**: Status filters, search, pinned/favorites, full ticket details & **1-Click AI Ticket Analyzer** (Customer Emotion, Risk Level, Priority, SLA Urgency, Team Assignment, Executive Summary, Root Cause, Action Checklist, "Dear Parent" suggested replies, internal notes, escalation recommendation).
3. **5 Contextual AI Generators**:
   - **Email Generator**: 12+ Tones (Professional, Friendly, Empathetic, Formal, Urgent, Reminder, Follow-up, Closing, Refund, Apology, Review Request).
   - **WhatsApp Generator**: Tone & Length controls (Short, Medium, Long) with mobile formatting and emojis.
   - **Call Script Generator**: Structured 6-part phone dialog scripts (Greeting, Issue Confirmation, Empathy, Solution, Next Steps, Closing).
   - **Escalation Helper**: Handover messages for Tech, Ops, Finance, Academic, Quality, Sales, Management teams.
   - **Review Request**: 5-star review request generator for Google, Facebook, and Trustpilot.
4. **Time Zone Converter**: World clock dashboard for 15+ global zones (IST, PST, EST, CST, GMT, UTC, BST, CET, JST, SGT, AEST) with automatic DST logic.
5. **Notes & Templates**: IndexedDB-backed internal notes and slash command response snippets (`/credit`, `/greet`, `/apology`).
6. **Knowledge Base**: Searchable SOP articles and troubleshooting guides.
7. **Chrome Extension Suite**:
   - `Freshdesk Ticket Sender`: Manifest V3 extension with floating "Send to Genie" DOM button.
   - `Genie Text Base`: Browser-wide text expander supporting `/slash` shortcuts across text fields.
8. **Productivity Utilities**: Global Command Palette (`Ctrl+K`), Floating AI Assistant, Pomodoro Productivity Timer, Data Export/Import JSON backup.

---

## 📁 Repository Structure

```
genie-by-harshita/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles/
│   │   ├── variables.css
│   │   └── global.css
│   ├── context/
│   │   ├── AppContext.jsx
│   │   └── ThemeContext.jsx
│   ├── services/
│   │   ├── aiService.js
│   │   ├── storageService.js
│   │   ├── extensionBridge.js
│   │   └── timezoneService.js
│   ├── data/
│   │   ├── sampleTickets.js
│   │   ├── sampleTemplates.js
│   │   ├── sampleKB.js
│   │   ├── sampleSnippets.js
│   │   └── defaultLinks.js
│   └── components/
│       ├── common/
│       └── modules/
└── extensions/
    ├── freshdesk-sender/
    └── genie-text-base/
```
