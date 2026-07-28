export const initialTemplates = [
  {
    id: "tpl-1",
    title: "Live Class Access Troubleshooting & Token Reset",
    category: "Technical Support",
    type: "Email",
    subject: "Update regarding Live Class Access & Portal Resolution for {{student_name}}",
    body: `Dear Parent,

Greetings from Genie Customer Support!

We have investigated the access issue reported for {{student_name}} regarding the live session and assignment portal. 

Our technical team has refreshed {{student_name}}'s SSO session credentials and cleared the cached authorization token on server node #4.

Please follow these quick steps to resume seamless access:
1. Log out from the Student App / Web Portal.
2. Clear browser cache or app cache.
3. Log back in using your registered mobile number / credentials.
4. Access the live class link under the "Active Sessions" tab.

We have also extended the submission window for today's assignment until 9:00 PM IST so {{student_name}} can submit without any penalty.

If you encounter any further difficulties, please feel free to reply directly to this email or reach us on our support helpline.

Warm regards,
Harshita
Senior Customer Support Specialist`,
    isFavorite: true,
    shortcut: "/liveclass"
  },
  {
    id: "tpl-2",
    title: "Double Deduction & Payment Refund Initiation",
    category: "Billing & Finance",
    type: "Email",
    subject: "Refund Update & Payment Confirmation - Ticket {{ticket_id}}",
    body: `Dear Parent,

Thank you for reaching out to us regarding the fee payment for {{student_name}}.

We sincerely apologize for the inconvenience caused due to the UPI gateway timeout and subsequent double debit of Rs. {{amount}}.

We have verified both transaction references with our banking partner:
- Primary Payment (Confirmed): Ref #{{txn_1}}
- Duplicate Payment (Refund Initiated): Ref #{{txn_2}}

Our Finance Department has approved the immediate reversal of the duplicate payment of Rs. {{amount}}. The refund will be credited back to your original payment bank account within 3 to 5 business days.

Attached to this email is the official GST Tax Invoice for the confirmed Term fee payment.

Thank you for your patience and understanding.

Warm regards,
Harshita
Customer Support Team`,
    isFavorite: true,
    shortcut: "/refund"
  },
  {
    id: "tpl-3",
    title: "WhatsApp - Quick Technical Issue Resolution",
    category: "Technical Support",
    type: "WhatsApp",
    subject: "WhatsApp Tech Update",
    body: `*Dear Parent*,

Greetings from Support! 🌟

Regarding *{{student_name}}'s* live class access issue (Ticket *{{ticket_id}}*): 

Our tech team has fixed the login token! Please logout, clear app cache, and log back in. The assignment deadline has also been extended to 9:00 PM IST today. 

Need quick help? Reply to this message anytime! 

Best regards, 
*Harshita | Customer Support*`,
    isFavorite: true,
    shortcut: "/wstech"
  },
  {
    id: "tpl-4",
    title: "WhatsApp - Review Request After Resolution",
    category: "Review & Feedback",
    type: "WhatsApp",
    subject: "Review Request",
    body: `*Dear Parent*, 

We are delighted that we could resolve your recent issue regarding *{{student_name}}'s* course access! 🎓

Your feedback means the world to us and helps our academic team serve parents better. Could you spare 60 seconds to share your support experience?

👉 *Google Review*: {{google_review_link}}
👉 *Trustpilot*: {{trustpilot_link}}

Thank you for being a valued part of our learning family! ❤️

Warmly, 
*Harshita*`,
    isFavorite: false,
    shortcut: "/wsreview"
  }
];
