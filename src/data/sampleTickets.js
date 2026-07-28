export const INITIAL_TICKETS = [
  {
    id: 'TK-84920',
    subject: 'Unable to access Live Physics Class & Fee Invoice Discrepancy',
    customerName: 'Priya Sharma',
    email: 'priya.sharma99@gmail.com',
    phone: '+91 98765 43210',
    studentName: 'Aarav Sharma (Grade 11)',
    category: 'Fee & Payment',
    status: 'Open',
    priority: 'High',
    createdAt: '2026-07-28 09:30 AM',
    updatedAt: '2026-07-28 10:15 AM',
    description: `Dear Support Team,

My son Aarav is enrolled in the Grade 11 Physics batch. Since yesterday morning, whenever he clicks on "Join Live Class", the portal displays error code ERR_AUTH_REFUSED. Also, my recent credit card payment of ₹14,500 made on 26th July is showing as 'Unverified' in the parent app, even though the money was debited from my bank.

Kindly fix this issue urgently as his exams are starting next week. I expect a prompt callback.

Thank you,
Priya Sharma`,
    attachments: [
      { name: 'payment_screenshot.png', size: '1.2 MB' },
      { name: 'error_screen.jpg', size: '850 KB' }
    ],
    history: [
      { sender: 'Priya Sharma', text: 'Submitted ticket TK-84920 via Freshdesk Web Portal.', date: '2026-07-28 09:30 AM' },
      { sender: 'System Auto-Ack', text: 'Sent standard acknowledgment receipt email.', date: '2026-07-28 09:31 AM' }
    ],
    internalNotes: [
      { author: 'Manager Rahul', text: 'Checked gateway logs: ICICI Gateway timed out during receipt generation. Finance team needs to manually reconcile.', date: '2026-07-28 09:45 AM' }
    ],
    isPinned: true,
    isFavorite: true
  },
  {
    id: 'TK-84921',
    subject: 'Request for Refund & Batch Switching to Evening Timing',
    customerName: 'Rajesh Malhotra',
    email: 'r.malhotra@outlook.com',
    phone: '+91 98112 33445',
    studentName: 'Rohan Malhotra (Grade 9)',
    category: 'Academic',
    status: 'In Progress',
    priority: 'Medium',
    createdAt: '2026-07-28 10:00 AM',
    updatedAt: '2026-07-28 11:20 AM',
    description: `Dear Support,

Due to change in Rohan's school hours, he cannot attend the 3 PM Chemistry batch anymore. We wish to transfer him to the 6:30 PM evening batch. If that is unavailable, please initiate a pro-rata refund of the remaining course fee.

Best regards,
Rajesh Malhotra`,
    attachments: [],
    history: [
      { sender: 'Rajesh Malhotra', text: 'Opened ticket via Email.', date: '2026-07-28 10:00 AM' }
    ],
    internalNotes: [],
    isPinned: false,
    isFavorite: true
  },
  {
    id: 'TK-84922',
    subject: 'Video Playback Buffering on iOS Mobile App v4.2',
    customerName: 'Sunita Verma',
    email: 'sunita.v@yahoo.com',
    phone: '+91 97110 55667',
    studentName: 'Ananya Verma (Grade 12)',
    category: 'Technical',
    status: 'Escalated',
    priority: 'High',
    createdAt: '2026-07-27 04:15 PM',
    updatedAt: '2026-07-28 08:30 AM',
    description: `Respected Sir/Madam,

The recorded lectures on the iOS application freeze every 2 minutes. We have already tried clearing cache and re-installing the app twice. Please look into this.

Regards,
Sunita Verma`,
    attachments: [{ name: 'screen_record.mov', size: '14 MB' }],
    history: [],
    internalNotes: [
      { author: 'Harshita', text: 'Escalated to Tech iOS Lead Dev - ticket under investigation for app release 4.2.1.', date: '2026-07-28 08:30 AM' }
    ],
    isPinned: true,
    isFavorite: false
  },
  {
    id: 'TK-84923',
    subject: 'Printed Study Material Package Courier Tracking Query',
    customerName: 'Vikram Singh',
    email: 'vikram.singh@gmail.com',
    phone: '+91 99554 11223',
    studentName: 'Kabir Singh (Grade 10)',
    category: 'Operations',
    status: 'Waiting',
    priority: 'Low',
    createdAt: '2026-07-26 02:00 PM',
    updatedAt: '2026-07-27 11:00 AM',
    description: `Dear Support Team,

I paid for the physical hardcopy books package on 20th July. Courier tracking link says 'In Transit - BlueDart', but there has been no update for 3 days. Please share updated status.

Regards,
Vikram Singh`,
    attachments: [],
    history: [],
    internalNotes: [],
    isPinned: false,
    isFavorite: false
  },
  {
    id: 'TK-84924',
    subject: 'Discrepancy in All-India Mock Test 3 Scorecard',
    customerName: 'Deepak Saxena',
    email: 'd.saxena@gmail.com',
    phone: '+91 94120 77889',
    studentName: 'Ishaan Saxena (JEE Batch)',
    category: 'Academic',
    status: 'Resolved',
    priority: 'Medium',
    createdAt: '2026-07-25 11:00 AM',
    updatedAt: '2026-07-26 05:00 PM',
    description: `Dear Support,

In Mock Test 3 Question 14, option B was marked incorrect despite matching official NCERT answer key. Please re-evaluate score.

Thanks,
Deepak Saxena`,
    attachments: [],
    history: [],
    internalNotes: [{ author: 'Academic Lead', text: 'Re-evaluated test 3 question 14; answer key updated and 4 grace marks awarded to student.', date: '2026-07-26 04:50 PM' }],
    isPinned: false,
    isFavorite: false
  }
];
