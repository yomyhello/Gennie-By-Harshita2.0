export const INITIAL_KB_ARTICLES = [
  {
    id: 'kb-101',
    title: 'How to Resolve Payment Reconciliation Delays (Gateway Timeout)',
    category: 'Fee & Payment',
    summary: 'Step-by-step resolution process when bank debit occurs but portal shows Unpaid.',
    content: `### Payment Reconciliation Procedure

When a parent reports that payment was deducted from their bank/credit card but portal status remains 'Unverified':

1. **Verify Bank Reference Number (UTR/RRN):** Ask parent for 12-digit UTR or transaction ID screenshot.
2. **Check Finance Gateway Logs:**
   - Log into ICICI / Razorpay Merchant Console.
   - Filter transactions by UTR number.
3. **Manual Status Sync:**
   - If status is 'Captured', click **Sync with Portal**. Status updates within 5 minutes.
   - If status is 'Pending', advise parent to wait 24-48 hours for automated banking refund.
4. **Send Template:** Use '/credit' template to dispatch confirmation email to parent.`,
    isPinned: true,
    views: 342,
    updatedAt: '2026-07-20'
  },
  {
    id: 'kb-102',
    title: 'Troubleshooting Live Class Streaming & Audio Lag Errors',
    category: 'Technical',
    summary: 'Common CDN and authentication fixes for live interactive web classes.',
    content: `### Live Stream Troubleshooting SOP

1. **Error ERR_AUTH_REFUSED:**
   - Indicates token expiry in user session.
   - Instruct user to log out, clear browser cookies, and log back in.
2. **Audio/Video Lag (Buffering):**
   - Check user internet speed (minimum 5 Mbps required for HD stream).
   - Switch stream quality from 1080p to 480p Auto on player bottom bar.
3. **App Crash on iOS 17/18:**
   - Verify if user is on latest app build (v4.2.1).
   - If crash occurs on WebRTC handshakes, escalate ticket to Tier-2 Mobile Dev team.`,
    isPinned: true,
    views: 512,
    updatedAt: '2026-07-22'
  },
  {
    id: 'kb-103',
    title: 'Batch Switch SLA & Refund Eligibility Criteria',
    category: 'Academic',
    summary: 'Official policy on batch adjustments, time zone alignment, and pro-rata refunds.',
    content: `### Batch Transfer & Refund Policy

- **Batch Transfer Window:** Allowed anytime within 14 days of batch start without additional charge.
- **Subject Transfer:** Permitted after Academic Mentor evaluation.
- **Refund Policy:**
  - Full refund: If requested within 7 days of enrollment.
  - Pro-rata refund: Allowed between 8-14 days (minus registration fee ₹2,000).
  - No refund: Post 14 days of course commencement.`,
    isPinned: false,
    views: 189,
    updatedAt: '2026-07-15'
  }
];
