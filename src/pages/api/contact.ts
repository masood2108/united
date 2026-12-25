import type { APIRoute } from 'astro';

export const prerender = false;

const UIL_LOGO_BASE64 = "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";

// 1. In-Memory IP Rate Limiter (5 submissions / 10 min window)
const ipSubmissionTracker = new Map<string, number[]>();

function isIpRateLimited(ip: string, maxSubmissions = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const timestamps = (ipSubmissionTracker.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxSubmissions) {
    return true;
  }
  timestamps.push(now);
  ipSubmissionTracker.set(ip, timestamps);
  return false;
}

// 2. HTML Entity Sanitization (Prevent XSS and Email Injection)
function sanitizeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// 3. Algorithmic Gibberish / Bot Pattern Detection
function isGibberish(text: string): boolean {
  if (!text || text.trim().length === 0) return false;
  const trimmed = text.trim();

  // Catch single continuous strings >= 14 chars with erratic uppercase/lowercase switching
  if (trimmed.length >= 14 && !trimmed.includes(' ') && !trimmed.includes('-')) {
    let caseChanges = 0;
    for (let i = 1; i < trimmed.length; i++) {
      const isPrevUpper = trimmed[i - 1] === trimmed[i - 1].toUpperCase() && /[A-Z]/.test(trimmed[i - 1]);
      const isCurrUpper = trimmed[i] === trimmed[i].toUpperCase() && /[A-Z]/.test(trimmed[i]);
      if (isPrevUpper !== isCurrUpper) {
        caseChanges++;
      }
    }
    if (caseChanges >= 5) return true;
  }

  // Catch non-words with unnatural vowel ratios (< 15% or > 85% vowels in long words)
  const words = trimmed.split(/\s+/);
  for (const word of words) {
    if (word.length >= 12 && /^[a-zA-Z]+$/.test(word)) {
      const vowels = (word.match(/[aeiouyAEIOUY]/g) || []).length;
      const ratio = vowels / word.length;
      if (ratio < 0.15 || ratio > 0.85) return true;
    }
  }

  return false;
}

// 4. Dot-Generator & Disposable Email Pattern Filter
function isSpamEmail(email: string): boolean {
  const trimmed = email.trim().toLowerCase();
  const [localPart] = trimmed.split('@');
  if (!localPart) return true;

  // 4+ dots in username is strongly indicative of alias bot generators
  const dotCount = (localPart.match(/\./g) || []).length;
  if (dotCount >= 4) return true;

  if (isGibberish(localPart.replace(/\./g, ''))) return true;

  return false;
}

function jsonResponse(payload: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

interface ContactRequestBody {
  name?: string;
  mobile?: string;
  email?: string;
  subject?: string;
  service?: string;
  comments?: string;
  company_fax?: string;
  _clientTime?: number;
}

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    // Extract Client IP (Cloudflare, Netlify, Vercel, or standard proxy headers)
    const ip =
      request.headers.get('cf-connecting-ip')?.trim() ||
      request.headers.get('x-nf-client-connection-ip')?.trim() ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip')?.trim() ||
      'anonymous';

    // STEP 1: Rate Limiting
    if (isIpRateLimited(ip)) {
      return jsonResponse(
        {
          success: false,
          message: 'Too many submissions. Please wait a few minutes before trying again.'
        },
        429
      );
    }

    let data: ContactRequestBody;
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      data = await request.json();
    } else {
      const formData = await request.formData();
      const rawClientTime = formData.get('_clientTime')?.toString();
      data = {
        name: formData.get('name')?.toString() || '',
        mobile: formData.get('mobile')?.toString() || '',
        email: formData.get('email')?.toString() || '',
        subject: formData.get('subject')?.toString() || '',
        service: formData.get('service')?.toString() || '',
        comments: formData.get('comments')?.toString() || '',
        company_fax: formData.get('company_fax')?.toString() || '',
        _clientTime: rawClientTime ? Number(rawClientTime) : undefined
      };
    }

    const { name, mobile, email, subject, service, comments, company_fax, _clientTime } = data;

    // STEP 2: Honeypot Trap Check (Must be completely empty)
    if (company_fax && typeof company_fax === 'string' && company_fax.trim().length > 0) {
      return jsonResponse({ success: false, message: 'Automated submission rejected.' }, 400);
    }

    // STEP 3: Time Delta Check (Human takes >= 3 seconds to fill form)
    const now = Date.now();
    if (!_clientTime || typeof _clientTime !== 'number' || Number.isNaN(_clientTime) || now - _clientTime < 3000) {
      return jsonResponse(
        {
          success: false,
          message: 'Please take your time to review and fill out the form before submitting.'
        },
        400
      );
    }

    // STEP 4: Server-Side Field Validation & Length Bounds
    if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
      return jsonResponse(
        { success: false, message: 'Please enter a valid name (2 to 80 characters).' },
        400
      );
    }

    if (!mobile || typeof mobile !== 'string' || !/^[+\d\s()-]{7,20}$/.test(mobile.trim())) {
      return jsonResponse(
        { success: false, message: 'Please enter a valid mobile or contact number.' },
        400
      );
    }

    if (
      !email ||
      typeof email !== 'string' ||
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
    ) {
      return jsonResponse({ success: false, message: 'Please enter a valid email address.' }, 400);
    }

    if (subject && (typeof subject !== 'string' || subject.trim().length > 150)) {
      return jsonResponse(
        { success: false, message: 'Subject is too long (maximum 150 characters).' },
        400
      );
    }

    if (service && (typeof service !== 'string' || service.trim().length > 120)) {
      return jsonResponse(
        { success: false, message: 'Invalid service selection.' },
        400
      );
    }

    if (!comments || typeof comments !== 'string' || comments.trim().length < 10 || comments.trim().length > 5000) {
      return jsonResponse(
        { success: false, message: 'Please enter a message between 10 and 5,000 characters.' },
        400
      );
    }

    // STEP 5: Spam Email Detection
    if (isSpamEmail(email)) {
      return jsonResponse(
        {
          success: false,
          message: 'The email address format provided is not recognized. Please use a valid email.'
        },
        400
      );
    }

    // STEP 6: Gibberish & Bot String Detection
    if (isGibberish(name) || (subject && isGibberish(subject)) || isGibberish(comments)) {
      return jsonResponse(
        {
          success: false,
          message: 'Please enter coherent text in the name, subject, and comments fields.'
        },
        400
      );
    }

    // STEP 7: HTML Sanitization & Email Dispatch
    const cleanName = sanitizeHtml(name.trim());
    const cleanMobile = sanitizeHtml(mobile.trim());
    const cleanEmail = sanitizeHtml(email.trim());
    const cleanSubject = subject ? sanitizeHtml(subject.trim()) : 'General Inquiry';
    const cleanService = service ? sanitizeHtml(service.trim()) : 'Not specified';
    const cleanComments = sanitizeHtml(comments.trim());

    const refId = `UIL-${Date.now().toString(36).toUpperCase()}`;
    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const runtimeEnv = (locals as { runtime?: { env?: Record<string, string | undefined> } })?.runtime?.env || {};
    const resendApiKey = runtimeEnv.RESEND_API_KEY || import.meta.env.RESEND_API_KEY || (typeof process !== 'undefined' ? process.env?.RESEND_API_KEY : undefined);
    const toEmail = runtimeEnv.CONTACT_EMAIL || import.meta.env.CONTACT_EMAIL || (typeof process !== 'undefined' ? process.env?.CONTACT_EMAIL : undefined) || 'inquiry@unitedinfracore.com';
    const fromEmail =
      runtimeEnv.RESEND_FROM_EMAIL ||
      import.meta.env.RESEND_FROM_EMAIL ||
      (typeof process !== 'undefined' ? process.env?.RESEND_FROM_EMAIL : undefined) ||
      'United Infracore Inquiries <onboarding@resend.dev>';

    if (!resendApiKey) {
      console.warn('RESEND_API_KEY is not configured. Logging sanitized inquiry:', {
        refId,
        name: cleanName,
        mobile: cleanMobile,
        email: cleanEmail,
        service: cleanService,
        subject: cleanSubject
      });
      return jsonResponse(
        {
          success: true,
          refId,
          message:
            'Thank you! Your inquiry has been received. (Note: Configure RESEND_API_KEY in environment variables to deliver live emails).'
        },
        200
      );
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email.trim(),
        subject: `[UIL Inquiry] ${cleanSubject} - ${cleanName} [${refId}]`,
        attachments: [
          {
            filename: 'uil-logo.png',
            content: UIL_LOGO_BASE64,
            content_id: 'uil-logo'
          }
        ],
        html: `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>New Inquiry — United Infracore Limited</title>
  <!--[if mso]><style>table,td{font-family:Arial,Helvetica,sans-serif!important}</style><![endif]-->
</head>
<body style="margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;background-color:#F1F3F6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F1F3F6;">
    <tr>
      <td align="center" style="padding:36px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #DDE3EC;">
          <!-- Header -->
          <tr>
            <td style="background-color:#0D1938;padding:28px 36px;border-bottom:3px solid #C9A227;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td valign="middle" style="padding-right:12px;">
                          <img src="cid:uil-logo" alt="United Infracore Limited" width="38" height="38" style="display:block;border:0;" />
                        </td>
                        <td valign="middle">
                          <div style="color:#FFFFFF;font-size:15px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;line-height:1.2;">UNITED INFRACORE LTD</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;background-color:#17245B;border:1px solid #33468F;color:#F3D27A;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:6px 12px;">New Inquiry</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Reference & Timestamp Bar -->
          <tr>
            <td style="background-color:#F8FAFC;padding:12px 36px;border-bottom:1px solid #E2E8F0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:'Courier New',Courier,monospace;font-size:12px;color:#0D1938;font-weight:700;">REF: ${refId}</td>
                  <td align="right" style="font-size:12px;color:#64748B;">${timestamp} IST</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px 36px 28px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:6px;">Client Submission Details</div>
              <h1 style="margin:0 0 22px;font-size:20px;line-height:1.3;color:#0D1938;font-weight:700;">${cleanSubject}</h1>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E2E8F0;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;width:150px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;vertical-align:top;">Name</td>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;font-size:15px;font-weight:600;color:#0F172A;">${cleanName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;vertical-align:top;">Mobile No.</td>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;font-size:15px;color:#0F172A;"><a href="tel:${cleanMobile}" style="color:#0D1938;text-decoration:none;font-weight:600;">${cleanMobile}</a></td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;vertical-align:top;">Email Id</td>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;font-size:15px;"><a href="mailto:${cleanEmail}" style="color:#17245B;text-decoration:underline;font-weight:600;">${cleanEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;vertical-align:top;">Service</td>
                  <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;font-size:15px;color:#0F172A;font-weight:600;">${cleanService}</td>
                </tr>
              </table>

              <div style="margin-top:24px;">
                <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;margin-bottom:10px;">Message / Requirement</div>
                <div style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid #0D1938;padding:16px 18px;font-size:14px;line-height:1.65;color:#1E293B;white-space:pre-wrap;">${cleanComments}</div>
              </div>

              <div style="margin-top:26px;">
                <a href="mailto:${cleanEmail}?subject=Re:%20${encodeURIComponent(cleanSubject)}" style="display:inline-block;background-color:#0D1938;color:#FFFFFF;font-size:13px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;text-decoration:none;padding:12px 22px;border-bottom:2px solid #C9A227;">Reply to ${cleanName}</a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F8FAFC;padding:18px 36px;border-top:1px solid #E2E8F0;">
              <div style="font-size:12px;color:#475569;font-weight:600;">United Infracore Limited</div>
              <div style="font-size:11px;color:#64748B;margin-top:3px;">12, Diagonal Road, Bistupur, Jamshedpur &ndash; 831001 &bull; unitedinfracore.com</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
      })
    });

    const resData = await response.json();

    if (!response.ok) {
      console.error('Resend API error:', resData);
      return jsonResponse(
        {
          success: false,
          message: resData.message || 'Failed to send message via email service. Please try again later.'
        },
        response.status
      );
    }

    return jsonResponse(
      {
        success: true,
        refId,
        message: 'Thank you! Your message has been sent successfully. Our team will contact you shortly.'
      },
      200
    );
  } catch (error) {
    console.error('Contact route error:', error);
    return jsonResponse(
      {
        success: false,
        message: 'An unexpected error occurred while sending your message. Please try again or call us directly.'
      },
      500
    );
  }
};
