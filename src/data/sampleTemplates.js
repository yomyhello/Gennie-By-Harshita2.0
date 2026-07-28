export const INITIAL_TEMPLATES = [
  {
    id: 'tmpl-1',
    title: 'Payment Verification & Receipt Acknowledgment',
    category: 'Emails',
    shortcut: '/credit',
    tags: ['Payment', 'Receipt', 'Finance'],
    content: `Dear Parent,

Thank you for your payment acknowledgment. We have verified your transaction receipt with our finance desk.

Your transaction details have been updated in the portal, and your subscription is now fully active.

If you have any questions regarding your invoice or receipt, please feel free to reach out.

Warm regards,
Harshita | Genie Support Team`,
    useCount: 42,
    isFavorite: true
  },
  {
    id: 'tmpl-2',
    title: 'Batch Change Confirmation (Evening Slot)',
    category: 'Emails',
    shortcut: '/batchchange',
    tags: ['Academic', 'Schedule'],
    content: `Dear Parent,

We have successfully processed your request to transfer your child to the Evening Batch.

The new class schedule and updated Zoom link have been pushed to your student portal dashboard.

Class Timings: 6:30 PM - 8:30 PM (Mon-Fri)

Warm regards,
Harshita | Genie Support Team`,
    useCount: 28,
    isFavorite: true
  },
  {
    id: 'tmpl-3',
    title: 'Technical App Cache Reset Instructions',
    category: 'WhatsApp',
    shortcut: '/appreset',
    tags: ['Technical', 'App', 'iOS', 'Android'],
    content: `Hello Dear Parent! 🙏

Here are quick steps to resolve video playback issues on your mobile app:

1. Open Settings -> App Manager -> Genie App
2. Tap "Clear Cache & Data"
3. Restart your phone & login again 📱

If the issue persists, reply to this message and our tech team will assist you! ✨`,
    useCount: 56,
    isFavorite: false
  },
  {
    id: 'tmpl-4',
    title: 'Review Request - Google & Trustpilot',
    category: 'Emails',
    shortcut: '/reviewreq',
    tags: ['Feedback', 'Review'],
    content: `Dear Parent,

We are delighted that we could resolve your recent concern to your satisfaction! 🌟

If you appreciated our prompt support, would you mind taking 60 seconds to share your feedback on Google? Your review helps us continue supporting students and parents across the country.

Google Review Link: https://g.page/r/genie-support/review

Thank you for being a valued part of our family!

Warm regards,
Harshita`,
    useCount: 19,
    isFavorite: true
  }
];
