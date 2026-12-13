import { Resend } from 'resend';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

interface SendEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY not set');
  return new Resend(apiKey);
}

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: SendEmailParams) {
  const to = process.env.CONTACT_EMAIL;
  if (!to) throw new Error('CONTACT_EMAIL not set');
  const resend = getResend();

  const subjectMap: Record<string, string> = {
    opportunity: `Job Opportunity from ${name}`,
    collaboration: `Collaboration Inquiry from ${name}`,
    general: `General Message from ${name}`,
  };

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  const { data, error } = await resend.emails.send({
    // Resend's shared onboarding sender only delivers to the Resend account
    // owner's address. Set CONTACT_FROM_EMAIL to a sender on a domain you have
    // verified in Resend to deliver anywhere.
    from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
    to,
    replyTo: email,
    subject: subjectMap[subject] || subject,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: system-ui, sans-serif; line-height: 1.6; color: #e5e5e5; background: #0a0a0f; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #18181b; border-radius: 12px; padding: 32px; border: 1px solid #27272a; }
            h2 { color: #06b6d4; margin-bottom: 24px; }
            .field { margin-bottom: 16px; }
            .label { font-size: 12px; text-transform: uppercase; color: #71717a; letter-spacing: 0.05em; }
            .value { color: #fafafa; }
            .message { background: #09090b; padding: 16px; border-radius: 8px; border-left: 3px solid #06b6d4; white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <div class="container">
            <h2>New Contact Form Submission</h2>
            <div class="field">
              <div class="label">Name</div>
              <div class="value">${safeName}</div>
            </div>
            <div class="field">
              <div class="label">Email</div>
              <div class="value">${safeEmail}</div>
            </div>
            <div class="field">
              <div class="label">Subject</div>
              <div class="value">${safeSubject}</div>
            </div>
            <div class="field">
              <div class="label">Message</div>
              <div class="message">${safeMessage}</div>
            </div>
          </div>
        </body>
      </html>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
