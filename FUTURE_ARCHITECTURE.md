# Future Backend, Authentication & Database Architecture

Although **Genie by Harshita** is currently designed as a zero-dependency, local-first platform running locally with LocalStorage and IndexedDB, its architecture is decoupled and ready for cloud backend scaling.

---

## 1. Future Backend Architecture (Node.js / Fastify / Go)

```
                     ┌──────────────────────────────┐
                     │     Genie React Frontend     │
                     └──────────────┬───────────────┘
                                    │ HTTPS / WSS
                                    ▼
                     ┌──────────────────────────────┐
                     │    API Gateway / NGINX       │
                     └──────────────┬───────────────┘
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
          ▼                         ▼                         ▼
┌──────────────────┐      ┌──────────────────┐      ┌──────────────────┐
│  Auth Microservice│      │ Ticket Sync Service│    │ AI Gateway Service│
│ (JWT / OAuth2)   │      │ (Webhooks & DB)  │      │ (Gemini / OpenAI)│
└──────────────────┘      └──────────────────┘      └──────────────────┘
```

### Proposed Stack:
- **API Server**: Fastify / Node.js or Go (Golang)
- **Websockets**: Real-time multi-agent ticket collaboration and live shift announcements
- **AI Proxy Gateway**: Centralized API rate limiting, caching, and prompt security filter.

---

## 2. Future Authentication Plan

- **OAuth 2.0 / SAML Single Sign-On (SSO)**: Integration with Google Workspace, Microsoft Azure AD, or Okta for enterprise agent login.
- **Role-Based Access Control (RBAC)**:
  - `Admin`: Full permissions to edit shift timings, manage team members, and modify global AI settings.
  - `Manager`: Permission to post announcements, review escalation feeds, and inspect agent analytics.
  - `Agent`: Standard workspace access for ticket resolution, AI generators, and personal notes.

---

## 3. Cloud Database Schema Plan (PostgreSQL / Supabase / MongoDB)

### Core Tables:
1. `users` (id, email, name, role, created_at)
2. `tickets` (id, freshdesk_id, subject, customer_name, email, priority, status, description, ai_analysis_json)
3. `notes` (id, agent_id, ticket_id, title, content, is_pinned, created_at)
4. `templates` (id, title, category, shortcut, content, use_count)
5. `audit_logs` (id, agent_id, action_type, metadata_json, created_at)
