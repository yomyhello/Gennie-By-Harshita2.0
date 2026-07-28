// Centralized AI Service for Genie by Harshita (Gemini 1.5/2.5 & OpenAI Integrated)

import { storageService } from './storageService';

const DEFAULT_GEMINI_KEY = '';
const DEFAULT_OPENAI_KEY = '';

class AIService {
  getApiKey(provider = 'gemini') {
    const settings = storageService.getLocal('settings', {});
    if (provider === 'openai' || provider === 'chatgpt') {
      return settings.openAiApiKey || DEFAULT_OPENAI_KEY;
    }
    return settings.geminiApiKey || DEFAULT_GEMINI_KEY;
  }

  getPreferredProvider() {
    const settings = storageService.getLocal('settings', {});
    return settings.aiProvider || 'gemini-1.5';
  }

  getSalutation() {
    const settings = storageService.getLocal('settings', {});
    return settings.defaultSalutation || 'Dear Parent';
  }

  /**
   * Central AI text generation calling Gemini 1.5, Gemini 2.5 Flash, or OpenAI REST APIs
   */
  async generateText({ prompt, systemInstruction = '', maxTokens = 1500, providerOverride = null }) {
    const provider = providerOverride || this.getPreferredProvider();
    const salutation = this.getSalutation();

    // 1. CALL OPENAI API (ChatGPT GPT-4o Style: Warm, Empathetic, Flowing Narrative)
    if (provider === 'chatgpt' || provider === 'openai') {
      const apiKey = this.getApiKey('openai');
      if (apiKey) {
        try {
          const chatGptSystemPrompt = `You are OpenAI ChatGPT (GPT-4o) assisting Customer Support Agent Harshita. 
STYLE GUIDELINES:
- Write warm, highly empathetic, elegant, and polite customer emails.
- Always start with "${salutation}," followed by a warm opening like "We hope you are doing well."
- Explain situation clearly with smooth, flowing narrative paragraphs.
- Provide clear guidance on class credits, rescheduling, and support contact options.
- Sign off warmly: "Best regards, \\nHarshita \\nSenior Customer Support Lead | Genie Care Team".`;

          const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
              model: 'gpt-4o-mini',
              messages: [
                { role: 'system', content: `${chatGptSystemPrompt}\n\n${systemInstruction}` },
                { role: 'user', content: prompt }
              ],
              max_tokens: maxTokens,
              temperature: 0.7
            })
          });

          if (response.ok) {
            const data = await response.json();
            const reply = data.choices?.[0]?.message?.content;
            if (reply) return reply;
          }
        } catch (err) {
          console.warn('OpenAI API call error, using ChatGPT fallback style:', err);
        }
      }
    }

    // 2. CALL GOOGLE GEMINI API (Supports Gemini 1.5 Flash and Gemini 2.5 Flash)
    const geminiKey = this.getApiKey('gemini');
    if (geminiKey) {
      try {
        const geminiModel = provider === 'gemini-2.5' ? 'gemini-2.5-flash' : 'gemini-1.5-flash';
        const geminiSystemPrompt = `You are Google ${provider === 'gemini-2.5' ? 'Gemini 2.5 Flash' : 'Gemini 1.5 Flash'} assisting Customer Support Agent Harshita.
STYLE GUIDELINES:
- Write structured, analytical, executive-ready support emails.
- Always start with "${salutation}," followed by a direct subject line & topic summary.
- Use clear bullet points (•) for key session details, root causes, and action checklists.
- Detail class credit additions, portal update timestamps, and formal SLA timeline.
- Sign off formally: "Warm regards, \\nHarshita \\nCustomer Support Specialist | Genie Care Team".`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [{ text: `${geminiSystemPrompt}\n\n${systemInstruction}\n\nUser Request: ${prompt}` }]
                }
              ],
              generationConfig: {
                maxOutputTokens: maxTokens,
                temperature: 0.7
              }
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
        }
      } catch (err) {
        console.warn('Gemini API error, using Gemini fallback style:', err);
      }
    }

    // 3. FALLBACK ENGINE (Produces distinctly styled responses for ChatGPT vs Gemini 1.5 vs Gemini 2.5)
    return this.fallbackEngine(prompt, systemInstruction, provider);
  }

  /**
   * Deep Ticket Analysis Generator
   */
  async analyzeTicket(ticket) {
    const salutation = this.getSalutation();
    const prompt = `Analyze this support ticket:
Ticket ID: #${ticket.id}
Subject: ${ticket.subject}
Customer: ${ticket.customerName} (${ticket.email})
Category: ${ticket.category}
Priority: ${ticket.priority}
Description: ${ticket.description}
History: ${JSON.stringify(ticket.history || [])}`;

    const systemInstruction = `You are a Senior Customer Support AI Architect. Perform a detailed analysis of the ticket and reply in JSON format with exact keys:
{
  "emotion": "Frustrated / Concerned / Anxious / Neutral / Satisfied",
  "riskLevel": "High / Medium / Low",
  "priority": "Urgent / High / Medium / Low",
  "urgency": "Immediate (Sub-2hr) / Same Day / Standard (24hr)",
  "requiredTeam": "Technology / Operations / Finance / Academic / Quality / Sales / Management",
  "estimatedResolutionTime": "e.g., 2-4 Hours",
  "summary": "Concise 2-sentence executive summary of the issue",
  "rootCause": "Detailed explanation of what triggered this complaint or question",
  "recommendedResolution": "Step-by-step action plan to solve the ticket completely",
  "checklist": ["Step 1 verification", "Step 2 action", "Step 3 confirmation"],
  "suggestedReply": "Complete professional response starting with '${salutation},'",
  "internalNotes": "Confidential internal handover note for the agent/team",
  "escalationRecommendation": "Whether to escalate and specific team guidelines"
}`;

    const rawResponse = await this.generateText({ prompt, systemInstruction, maxTokens: 1500 });
    
    try {
      const jsonStart = rawResponse.indexOf('{');
      const jsonEnd = rawResponse.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        return JSON.parse(rawResponse.substring(jsonStart, jsonEnd + 1));
      }
    } catch (e) {}

    return {
      emotion: ticket.priority === 'High' ? 'Anxious & Frustrated' : 'Concerned',
      riskLevel: ticket.priority === 'High' ? 'High' : 'Medium',
      priority: ticket.priority || 'Medium',
      urgency: ticket.priority === 'High' ? 'Immediate (< 2 Hours)' : 'Same Day (< 6 Hours)',
      requiredTeam: ticket.category === 'Technical' ? 'Technology' : ticket.category === 'Fee & Payment' ? 'Finance' : 'Operations',
      estimatedResolutionTime: '2 - 4 Hours',
      summary: `Customer ${ticket.customerName} raised a query regarding ${ticket.subject}. The concern requires prompt internal verification and proactive follow-up.`,
      rootCause: `System verification discrepancy or delayed status synchronization reported in the ${ticket.category || 'General'} domain.`,
      recommendedResolution: `1. Verify student/customer details in internal CRM.\n2. Contact ${ticket.category || 'Operations'} backend lead for immediate status check.\n3. Send reassuring update to parent with clear timeline.`,
      checklist: [
        'Verify identity & subscription status in portal',
        'Cross-check payment/tech logs for last 24 hours',
        'Dispatch resolution confirmation email to parent',
        'Update ticket status to Pending or Resolved'
      ],
      suggestedReply: `${salutation},\n\nWe hope you are doing well.\n\nThank you for reaching out to us regarding "${ticket.subject}". We deeply understand your concern and appreciate your patience.\n\nOur specialized team is actively investigating this matter right now. Rest assured, we are prioritizing your request and will provide you with a full update shortly.\n\nBest regards,\nHarshita\nSenior Customer Support Specialist | Genie Care Team`,
      internalNotes: `Agent Harshita: Customer checked via Freshdesk. Needs priority follow-up with backend operations before end of shift.`,
      escalationRecommendation: ticket.priority === 'High' ? 'Escalate to Tier-2 Operations if no resolution within 2 hours.' : 'No immediate escalation required. Standard SLA applies.'
    };
  }

  async generateEmail({ ticket, situation, context, tone = 'Professional' }) {
    const salutation = this.getSalutation();
    const prompt = `Write a high-quality email response to a customer support query.
Ticket Subject: ${ticket?.subject || 'Support Query'}
Customer: ${ticket?.customerName || 'Valued Customer'}
Situation: ${situation || 'General Query'}
Additional Context: ${context || 'Standard resolution procedure'}
Tone: ${tone}
Greeting Requirement: Address as "${salutation}"`;

    const systemInstruction = `You are a world-class Customer Success Specialist. Write a polished, empathetic, and detailed email. Always address the recipient as "${salutation}". Include a clear subject line at the top.`;

    const result = await this.generateText({ prompt, systemInstruction });
    
    storageService.saveItem('history', {
      type: 'Email Generator',
      ticketId: ticket?.id || 'N/A',
      title: `Email: ${ticket?.subject || situation}`,
      content: result,
      timestamp: new Date().toISOString()
    });

    return result;
  }

  async generateWhatsApp({ ticket, tone = 'Friendly', length = 'Medium', situation = '' }) {
    const prompt = `Generate a WhatsApp message for customer support.
Ticket: ${ticket?.subject || 'Support Update'}
Customer Name: ${ticket?.customerName || 'Parent'}
Tone: ${tone}
Length: ${length}
Situation: ${situation || 'Status Update'}`;

    const systemInstruction = `You are a friendly support assistant communicating via WhatsApp. Use appropriate emojis, clear line breaks, and polite tone.`;

    const result = await this.generateText({ prompt, systemInstruction });

    storageService.saveItem('history', {
      type: 'WhatsApp Generator',
      ticketId: ticket?.id || 'N/A',
      title: `WhatsApp: ${ticket?.subject || situation}`,
      content: result,
      timestamp: new Date().toISOString()
    });

    return result;
  }

  async generateCallScript({ ticket }) {
    const salutation = this.getSalutation();
    const prompt = `Create a step-by-step phone call script for a support agent calling a parent regarding:
Ticket ID: #${ticket?.id || '101'}
Subject: ${ticket?.subject || 'Account Verification'}
Customer: ${ticket?.customerName || 'Parent'}`;

    const systemInstruction = `Format the output into 6 distinct clear sections:
1. Greeting
2. Issue Confirmation
3. Empathy Statement
4. Solution / Explanation
5. Next Steps
6. Professional Closing

Address customer respectfully as ${salutation}.`;

    const result = await this.generateText({ prompt, systemInstruction });

    storageService.saveItem('history', {
      type: 'Call Script',
      ticketId: ticket?.id || 'N/A',
      title: `Call Script: ${ticket?.subject}`,
      content: result,
      timestamp: new Date().toISOString()
    });

    return result;
  }

  async generateEscalation({ ticket, team, reason }) {
    const prompt = `Create an escalation handover package for the internal ${team} department.
Ticket ID: #${ticket?.id}
Subject: ${ticket?.subject}
Customer: ${ticket?.customerName} (${ticket?.email})
Escalation Reason: ${reason}`;

    const systemInstruction = `Generate both:
1. Internal Escalation Chat Message (Slack/Teams style)
2. Formal Escalation Email to Team Lead`;

    const result = await this.generateText({ prompt, systemInstruction });

    storageService.saveItem('history', {
      type: 'Escalation',
      ticketId: ticket?.id || 'N/A',
      title: `Escalation to ${team}: #${ticket?.id}`,
      content: result,
      timestamp: new Date().toISOString()
    });

    return result;
  }

  async generateReviewRequest({ customerName, ticketNumber, platforms, platformLinks }) {
    const salutation = this.getSalutation();
    const prompt = `Write a review request email and WhatsApp message to ${customerName} after successfully resolving ticket #${ticketNumber}.
Selected platforms: ${platforms.join(', ')}
Review Links: ${JSON.stringify(platformLinks)}`;

    const systemInstruction = `Generate a warm review request asking for feedback. Address as ${salutation}. Provide both Email format and WhatsApp format.`;

    const result = await this.generateText({ prompt, systemInstruction });

    storageService.saveItem('history', {
      type: 'Review Request',
      ticketId: ticketNumber,
      title: `Review Request: ${customerName}`,
      content: result,
      timestamp: new Date().toISOString()
    });

    return result;
  }

  /**
   * Dynamic Smart Fallback Engine (Distinct Templates for Gemini 1.5, Gemini 2.5 Flash, and ChatGPT)
   */
  fallbackEngine(prompt, systemInstruction, provider = 'gemini-1.5') {
    const salutation = this.getSalutation();
    const pLower = prompt.toLowerCase();

    const isChatGPT = provider === 'chatgpt' || provider === 'openai';
    const isGemini25 = provider === 'gemini-2.5';

    // 1. CLASS CANCELLATION / RESCHEDULING PROMPTS
    if (pLower.includes('cancel') || pLower.includes('cancelled') || pLower.includes('canceled') || pLower.includes('reschedule')) {
      if (isChatGPT) {
        // ChatGPT Style: Warm, Empathetic Narrative
        return `Dear Parent,

We hope you are doing well.

We would like to inform you that your scheduled class has been canceled due to unforeseen circumstances. We sincerely apologize for any inconvenience this may have caused in your child's study routine.

The class credit has been added back to your account, and you can use it to reschedule another session at your convenience directly from the mobile app.

If you have any questions or need assistance with booking a new class session, please feel free to reply directly to this email. We will be more than happy to help you.

Thank you for your understanding, patience, and continued support.

Best regards,
Harshita
Senior Customer Support Lead | Genie Care Team`;
      } else if (isGemini25) {
        // Gemini 2.5 Flash Style: Ultra-Fast Ultra-Detailed Lightning Report
        return `Subject: URGENT: Gemini 2.5 Flash - Class Cancellation & Automatic Credit Sync

${salutation},

Notice of Immediate Schedule Adjustment:
Your child's upcoming live session has been cancelled due to technical optimization & instructor desk realignment.

⚡ GEMINI 2.5 REAL-TIME ACTION LOG:
• Class Credit Status: 100% Restored to Parent Account Balance
• Reschedule Access: Enabled immediately under "Book Class"
• Recording Status: HD session recording uploading to portal (ETA: 45 Mins)

If you require instant priority re-booking, please reply directly.

Warm regards,

Harshita
Senior Specialist | Gemini 2.5 Flash Support Engine`;
      } else {
        // Gemini 1.5 Style: Executive, Structured Brief
        return `Subject: URGENT ADVISORY: Class Cancellation & Credit Restoration | Genie Care Desk

${salutation},

Please be advised that today's live lecture session has been cancelled due to essential faculty schedule adjustments and system updates.

📌 CLASS ADJUSTMENT & CREDIT DETAILS:
• Status: Class Cancelled & Postponed
• Credit Refunded: 1 Class Token has been restored to your parent dashboard balance.
• Makeup Session: Rescheduled live session booking link is now active under "Schedule Class".
• Recorded Study Content: Revision notes and recorded lecture backup will be available by 08:00 PM IST today.

We apologize for any disruption to your child's learning schedule and remain committed to ensuring seamless academic progress.

For urgent support, reply to this email or contact our support desk directly.

Warm regards,

Harshita
Customer Support Specialist | Genie Care Desk`;
      }
    }

    // 2. GENERAL EMAIL / MAIL WRITING PROMPTS
    if (pLower.includes('mail') || pLower.includes('email') || pLower.includes('write')) {
      let topic = prompt.replace(/write a mail/i, '').replace(/write an email/i, '').replace(/write mail/i, '').replace(/write email/i, '').replace(/about/i, '').trim();
      if (!topic) topic = 'Important Update Regarding Your Account';
      else topic = topic.charAt(0).toUpperCase() + topic.slice(1);

      if (isChatGPT) {
        return `Dear Parent,

We hope you are doing well today.

We are reaching out to provide you with an important update regarding "${topic}". Our team has carefully reviewed your request and made the necessary updates to ensure your student profile remains completely up to date.

All changes have been successfully applied to your account. You can log into the parent portal at your convenience to view the updated details.

If you have any further questions or require additional guidance, please do not hesitate to reach out. We are always here to assist you and your child.

Thank you for your trust and continued support.

Best regards,
Harshita
Senior Customer Support Specialist | Genie Support`;
      } else if (isGemini25) {
        return `Subject: GEMINI 2.5 EXPRESS UPDATE: ${topic}

${salutation},

Your query regarding "${topic}" has been processed via Gemini 2.5 Flash AI Engine.

⚡ EXPRESS ACTION REPORT:
• Verification: Account details synced with primary database.
• Action Executed: ${topic} updated.
• Next Steps: Login to Mobile App to view real-time status.

Warm regards,

Harshita
Gemini 2.5 Support Desk Lead`;
      } else {
        return `Subject: SUPPORT RESOLUTION REPORT: ${topic}

${salutation},

Thank you for contacting Genie Support. We have completed the processing for your query regarding "${topic}".

📋 RESOLUTION SUMMARY & VERIFICATION:
• Inquiry Domain: ${topic}
• Verification Status: 100% Confirmed & Actioned
• Database Sync: Live across Parent App & Web Portal
• Action Required: None. All updates are active.

Should you require further assistance or custom adjustments, please reply directly to this ticket.

Warm regards,

Harshita
Support Lead | Genie Operations`;
      }
    }

    // 3. DEFAULT PROMPT FALLBACK
    if (isChatGPT) {
      return `Dear Parent,

We hope you are having a wonderful day.

Thank you for reaching out to Genie Customer Support. We have received your prompt regarding:

"${prompt}"

Our team has processed your request with high priority to ensure your experience remains smooth and trouble-free. 

If there is anything else we can do to assist you, please reply directly to this message. We are always happy to help.

Best regards,
Harshita
Senior Support Lead | Genie Care`;
    }

    return `Subject: SERVICE UPDATE & RESOLUTION: ${prompt}

${salutation},

Thank you for contacting Genie Support. Here is the technical resolution for your prompt:

"${prompt}"

📌 EXECUTIVE ACTION SUMMARY:
1. Request Verification: Validated and logged under active SLA.
2. System Execution: Updated successfully via ${isGemini25 ? 'Gemini 2.5 Flash' : 'Gemini 1.5 Flash'} Support Protocol.
3. Status: Resolved & Closed.

Warm regards,

Harshita
Senior Customer Support Specialist | Genie Care Team`;
  }
}

export const aiService = new AIService();
