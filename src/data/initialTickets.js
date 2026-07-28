export const initialTickets = [
  {
    id: "INC-8921",
    ticketNumber: "#8921",
    customerName: "Mrs. Ananya Sharma",
    customerEmail: "ananya.sharma@example.com",
    phone: "+91 98765 43210",
    studentName: "Aarav Sharma (Grade 8)",
    subject: "Unable to access Grade 8 Math Live Session & Assignment portal error",
    category: "Academic Support",
    status: "Open",
    priority: "High",
    urgency: "High",
    createdAt: "2026-07-28T09:30:00Z",
    assignedAgent: "Harshita",
    isPinned: true,
    isFavorite: true,
    tags: ["Live Class", "Math Portal", "Urgent"],
    description: `Dear Support Team,

My son Aarav (Grade 8 Batch B) is trying to log into the online Mathematics live webinar scheduled at 10:00 AM IST today, but the app keeps returning an error code 'ERR_AUTH_EXPIRED'. 

He has a major weekly assignment deadline today at 5 PM IST, but the PDF download link on his student dashboard opens a blank white screen. 

We tried clearing browser cache, logging out, and trying on mobile app as well as laptop, but the issue persists. Please resolve this urgently as he cannot afford to miss this live lecture.

Regards,
Mrs. Ananya Sharma`,
    internalNotes: [
      { id: "note-1", author: "Harshita", text: "Checked SSO auth logs. Aarav's session token expired due to recent server migration on Node #4. Resetting token manually.", createdAt: "2026-07-28T10:05:00Z" }
    ],
    timeline: [
      { time: "09:30 AM", event: "Ticket created via Freshdesk Extension" },
      { time: "09:45 AM", event: "Assigned to Harshita" },
      { time: "10:05 AM", event: "AI Ticket Analysis executed by Genie" }
    ]
  },
  {
    id: "INC-8922",
    ticketNumber: "#8922",
    customerName: "Mr. Rajesh Verma",
    customerEmail: "rajesh.v@example.com",
    phone: "+91 98112 33445",
    studentName: "Riya Verma (Grade 10)",
    subject: "Request for Batch Change & Evening Slot Alignment for Science Olympiad",
    category: "Batch Management",
    status: "In Progress",
    priority: "Medium",
    urgency: "Medium",
    createdAt: "2026-07-27T14:20:00Z",
    assignedAgent: "Harshita",
    isPinned: false,
    isFavorite: true,
    tags: ["Batch Change", "Schedule"],
    description: `Dear Support Team,

My daughter Riya is currently assigned to Morning Batch A (8:00 AM - 10:00 AM). Starting next week, her school timing is shifting to morning shift, so she cannot attend the 8 AM classes.

We request you to kindly transfer her to Evening Batch C (5:30 PM - 7:30 PM) for Physics and Chemistry. 

Please let us know the process and confirm if her attendance record will carry over automatically.

Thanking you,
Mr. Rajesh Verma`,
    internalNotes: [
      { id: "note-2", author: "Harshita", text: "Batch C has 3 vacant seats. Requesting approval from Academic Coordinator.", createdAt: "2026-07-27T16:00:00Z" }
    ],
    timeline: [
      { time: "Yesterday 02:20 PM", event: "Ticket created" },
      { time: "Yesterday 04:00 PM", event: "Sent initial acknowledgement email" }
    ]
  },
  {
    id: "INC-8923",
    ticketNumber: "#8923",
    customerName: "Dr. Meenakshi Sundaram",
    customerEmail: "meenakshi.s@example.com",
    phone: "+91 97400 11223",
    studentName: "Kavya Sundaram (Grade 11 NEET Prep)",
    subject: "Double Deduction for Term 2 Fee Payment & Receipt Generation Failure",
    category: "Billing & Finance",
    status: "Escalated",
    priority: "Urgent",
    urgency: "High",
    createdAt: "2026-07-26T11:15:00Z",
    assignedAgent: "Harshita",
    isPinned: true,
    isFavorite: false,
    tags: ["Billing", "Refund", "Double Deduction"],
    description: `Respected Support Team,

I attempted to pay the Term 2 installment of Rs. 24,500 using UPI on 25th July. The first transaction failed with a gateway timeout error, so I attempted again and it succeeded.

However, upon checking my bank statement today, both transactions (Ref #99210044 & #99210089) were debited from my HDFC bank account. Only one payment is reflected on the parent portal and no official GST receipt was issued for the duplicate payment.

Please initiate an immediate refund of Rs. 24,500 for the duplicate transaction and send the official payment receipt for the valid transaction.

Dr. Meenakshi Sundaram`,
    internalNotes: [
      { id: "note-3", author: "Harshita", text: "Escalated to Finance desk with UPI Txn references. Finance desk processing chargeback refund.", createdAt: "2026-07-26T12:00:00Z" }
    ],
    timeline: [
      { time: "26 Jul 11:15 AM", event: "Ticket opened by customer" },
      { time: "26 Jul 12:00 PM", event: "Escalated to Finance Department" }
    ]
  },
  {
    id: "INC-8924",
    ticketNumber: "#8924",
    customerName: "Mr. Vikramaditya Rao",
    customerEmail: "vikram.rao@example.com",
    phone: "+91 99008 87766",
    studentName: "Aditya Rao (Grade 6)",
    subject: "Tablet App crashing during Mock Test & Request for Re-test Window",
    category: "Technical Support",
    status: "Waiting",
    priority: "Medium",
    urgency: "Medium",
    createdAt: "2026-07-25T16:45:00Z",
    assignedAgent: "Harshita",
    isPinned: false,
    isFavorite: false,
    tags: ["Mock Test", "App Crash"],
    description: `Dear Support Team,

During the All India Mock Test held on Sunday, Aditya's tablet app closed unexpectedly at Question 42 out of 60. When we reopened the application, the test auto-submitted with incomplete answers, resulting in a low score percentile.

He had spent weeks preparing for this test. Could you please unlock a re-attempt option for Aditya or restore his exam state from the server autosave?

Regards,
Vikramaditya Rao`,
    internalNotes: [
      { id: "note-4", author: "Harshita", text: "Sent app logs request to Tech Operations. Waiting for student app version confirmation.", createdAt: "2026-07-25T17:30:00Z" }
    ],
    timeline: [
      { time: "25 Jul 04:45 PM", event: "Ticket created" },
      { time: "25 Jul 05:30 PM", event: "Requested device diagnostics" }
    ]
  },
  {
    id: "INC-8925",
    ticketNumber: "#8925",
    customerName: "Mrs. Sunita Deshmukh",
    customerEmail: "sunita.d@example.com",
    phone: "+91 94220 55667",
    studentName: "Tanvi Deshmukh (Grade 12 JEE)",
    subject: "Appreciation for Physics Mentor & Inquiry regarding Offline Crash Course",
    category: "General Inquiry",
    status: "Resolved",
    priority: "Low",
    urgency: "Low",
    createdAt: "2026-07-24T10:00:00Z",
    assignedAgent: "Harshita",
    isPinned: false,
    isFavorite: true,
    tags: ["Feedback", "Appreciation", "New Course"],
    description: `Dear Support Team,

We want to express our heartfelt gratitude to Prof. Kapoor for his outstanding Physics masterclasses. Tanvi's confidence in Electrostatics has improved tremendously.

Also, we would like to know if there is an offline revisions crash course launching in Pune center next month. Please share the prospectus and fee structure if available.

Warm regards,
Sunita Deshmukh`,
    internalNotes: [
      { id: "note-5", author: "Harshita", text: "Forwarded compliment to Prof. Kapoor and shared Pune offline crash course brochure PDF via email.", createdAt: "2026-07-24T11:30:00Z" }
    ],
    timeline: [
      { time: "24 Jul 10:00 AM", event: "Ticket logged" },
      { time: "24 Jul 11:30 AM", event: "Resolved with brochure link" }
    ]
  }
];
