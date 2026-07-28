# Installation & Build Guide for Genie by Harshita

Follow these steps to run, build, and test the **Genie by Harshita** Web Application and Chrome Extensions locally.

---

## 🛠️ Prerequisites

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher
- **Google Chrome**: Version 100+ (for Manifest V3 extensions)

---

## 💻 Step 1: Install & Run Web Application

1. Open a terminal in the project directory:
   ```bash
   cd C:\Users\lenovo\.gemini\antigravity\scratch\genie-by-harshita
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start local development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   `http://localhost:3000`

---

## 📦 Step 2: Production Build Verification

To compile the application for production deployment:

```bash
npm run build
```

The production output will be generated inside the `dist/` directory.

---

## 🔌 Step 3: Load Chrome Extensions in Developer Mode

### A. Freshdesk Ticket Sender Extension
1. Open Google Chrome.
2. Go to URL: `chrome://extensions`
3. Toggle ON **Developer mode** in the top-right corner.
4. Click **Load unpacked**.
5. Select directory:
   `C:\Users\lenovo\.gemini\antigravity\scratch\genie-by-harshita\extensions\freshdesk-sender`

### B. Genie Text Base Extension
1. Click **Load unpacked** again.
2. Select directory:
   `C:\Users\lenovo\.gemini\antigravity\scratch\genie-by-harshita\extensions\genie-text-base`

---

## 🎯 Verification Checklist

- [x] Web app opens cleanly at `http://localhost:3000`.
- [x] All 19 navigation tabs load instantly.
- [x] Theme toggle switches between Dark and Light mode.
- [x] One-Click AI Ticket Analyzer produces structured card reports.
- [x] Chrome Extensions load cleanly under Developer Mode without manifest warnings.
