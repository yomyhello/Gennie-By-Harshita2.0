export const initialKb = [
  {
    id: "kb-101",
    title: "How to resolve ERR_AUTH_EXPIRED on Student Mobile & Web Apps",
    category: "Technical Support",
    readTime: "3 min read",
    views: 1420,
    isPinned: true,
    summary: "Step-by-step troubleshooting guide for resolving authorization token expiration during live webinars.",
    content: `### Problem Description
Students encountering the error code \`ERR_AUTH_EXPIRED\` during live webinars or test portals are experiencing outdated JWT tokens following server updates.

### Resolution Steps
1. **Force Logout**: Navigate to App Profile -> Account -> Tap Logout.
2. **Clear Cache**:
   - *Chrome/Desktop*: Press Ctrl + Shift + Delete -> Select Cached Images and Files -> Clear Data.
   - *Android/iOS*: Go to Device Settings -> Apps -> Learning App -> Storage -> Clear Cache.
3. **Re-authenticate**: Log back in using registered mobile number with OTP.
4. **Escalation**: If issue persists, check Node server status on Tech Admin Panel and trigger manual token invalidation.`
  },
  {
    id: "kb-102",
    title: "Standard Operating Procedure for Payment Double Deductions & Refunds",
    category: "Billing & Finance",
    readTime: "4 min read",
    views: 890,
    isPinned: true,
    summary: "SOP for handling UPI/Credit Card double debit queries, verifying bank ARN numbers, and issuing chargeback refunds.",
    content: `### SOP Overview
When a parent reports duplicate debits for installment payments:

1. Request UPI Reference Number (12-digit RRN) or Bank Transaction ID for both debits.
2. Search payment gateway portal (Razorpay/BillDesk) using RRN.
3. Verify if transaction is in 'Captured' or 'Failed/Pending' state.
4. If captured twice, escalate to Finance Team with tag #DoubleDebit.
5. Provide SLA to parent: 3-5 business days for UPI refunds, 5-7 business days for Credit Cards.`
  },
  {
    id: "kb-103",
    title: "Batch Transfer Policy & Attendance Rollover Guidelines",
    category: "Academic Support",
    readTime: "5 min read",
    views: 630,
    isPinned: false,
    summary: "Guidelines on approving morning to evening batch change requests for school schedule adjustments.",
    content: `### Batch Transfer Prerequisites
- Request must be submitted by registered parent/guardian.
- Minimum 3 vacant seats required in target batch.
- Academic coordinator approval needed for JEE/NEET intensive batches.

### Steps for Agent:
1. Check target batch seat matrix on CRM.
2. Move student profile on Student Information System (SIS).
3. Notify student's mentor teacher regarding batch switch.
4. Send automated batch transfer confirmation email to parent.`
  }
];
