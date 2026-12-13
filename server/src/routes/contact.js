import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { Resend } from 'resend';
import { z } from 'zod';

const router = Router();

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(200, 'Email must be 200 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(2, 'Please enter a subject (at least 2 characters).')
    .max(200, 'Subject must be 200 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(4000, 'Message must be 4000 characters or fewer.'),
  website: z.string().optional(),
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many messages sent recently. Please wait a few minutes before trying again.',
  },
});

function sanitizeSingleLine(value) {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

router.post('/', contactLimiter, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return res.status(400).json({
      error: 'Please check the highlighted fields.',
      fieldErrors,
    });
  }

  // Honeypot check: silently accept bot submissions without sending email
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return res.status(200).json({
      ok: true,
      message: 'Thanks for reaching out. Your message has been sent.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_EMAIL?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    console.error('[contact] Email delivery environment variables are not configured.');
    return res.status(503).json({
      error:
        'Email delivery is not configured right now. Please email shobhitchoudhry9@gmail.com directly.',
    });
  }

  const cleanName = sanitizeSingleLine(parsed.data.name);
  const cleanEmail = sanitizeSingleLine(parsed.data.email);
  const cleanSubject = sanitizeSingleLine(parsed.data.subject);
  const cleanMessage = parsed.data.message;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: cleanEmail,
      subject: `[Portfolio] ${cleanSubject}`,
      text: [
        `New contact form submission`,
        ``,
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Subject: ${cleanSubject}`,
        ``,
        `Message:`,
        cleanMessage,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; color: #171717; line-height: 1.6;">
          <h2 style="margin: 0 0 16px; font-size: 18px;">New Portfolio Contact Message</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
          <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(cleanMessage)}</p>
        </div>
      `,
    });

    if (error) {
      console.error('[contact] Resend API rejected email:', error.name || 'ResendError');
      return res.status(502).json({
        error:
          'Unable to deliver your message right now. Please email shobhitchoudhry9@gmail.com directly.',
      });
    }

    return res.status(200).json({
      ok: true,
      id: data?.id,
      message: 'Thanks for reaching out. Your message has been sent.',
    });
  } catch (err) {
    console.error('[contact] Failed to send email via Resend:', err?.message || 'Unknown error');
    return res.status(502).json({
      error:
        'Unable to deliver your message right now. Please email shobhitchoudhry9@gmail.com directly.',
    });
  }
});

export default router;
