
'use server';
/**
 * @fileOverview Server-side email utility for InsureChime using SendGrid.
 * 
 * Provides functions to send transactional emails with consistent branding:
 * - sendConfirmationEmail
 * - sendApplicationReceivedEmail
 * - sendApprovedEmail
 * - sendDeclinedEmail
 */

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = 'support@insurechimepets.com';
const FROM_NAME = 'InsureChimePets';
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.insurechimepets.com';

async function send({ to, subject, html }: { to: string; subject: string; html: string }) {
  if (!SENDGRID_API_KEY) {
    console.warn('SENDGRID_API_KEY is not set. Email simulation active in console.');
    console.log(`--- SIMULATING EMAIL TO: ${to} ---`);
    console.log(`From: ${FROM_NAME} <${FROM_EMAIL}>`);
    console.log(`Subject: ${subject}`);
    console.log(`Body snippet: ${html.substring(0, 100)}...`);
    return;
  }

  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SENDGRID_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: FROM_EMAIL, name: FROM_NAME },
      subject,
      content: [{ type: 'text/html', value: html }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`SendGrid error: ${err}`);
  }
}

// Shared email wrapper styling
const wrap = (body: string) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f0e8;font-family:Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f0e8;padding:40px 16px;">
    <tr><td align="center">
      <table width="100%" style="max-width:520px;background:#fffdf8;border:1px solid #e8dfc8;border-radius:16px;overflow:hidden;">
        <!-- Header -->
        <tr>
          <td style="background:#1a1a1a;padding:24px 32px;text-align:center;">
            <span style="font-size:28px;">🐾</span>
            <div style="color:#ffffff;font-size:18px;font-weight:700;margin-top:6px;">InsureChimePets</div>
            <div style="color:#E8791A;font-size:11px;letter-spacing:1px;margin-top:2px;">BY EVURO INC.</div>
          </td>
        </tr>
        <!-- Body -->
        <tr><td style="padding:32px;">${body}</td></tr>
        <!-- Footer -->
        <tr>
          <td style="background:#fdf6ea;border-top:1px solid #e8dfc8;padding:20px 32px;text-align:center;">
            <p style="margin:0;font-size:11px;color:#a08060;line-height:1.7;">
              InsureChimePets is a product of Evuro Inc.<br>
              Questions? <a href="mailto:support@insurechimepets.com" style="color:#E8791A;">support@insurechimepets.com</a>
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

const btn = (href: string, label: string) =>
  `<a href="${href}" style="display:inline-block;background:#E8791A;color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:10px;margin-top:20px;">${label}</a>`;

const h1 = (text: string) =>
  `<h1 style="margin:0 0 12px;font-size:22px;color:#1a1a1a;font-weight:700;">${text}</h1>`;

const p = (text: string) =>
  `<p style="margin:0 0 14px;font-size:15px;color:#4a3a28;line-height:1.7;">${text}</p>`;

const chip = (text: string, color = '#E8791A') =>
  `<div style="display:inline-block;background:rgba(232,121,26,.1);border:1px solid ${color};color:${color};border-radius:20px;padding:5px 14px;font-size:12px;font-weight:700;margin-bottom:20px;">${text}</div>`;

// ── EMAIL 1: Confirm your email ──────────────────────────────────────────────
export async function sendConfirmationEmail({ to, confirmUrl }: { to: string; confirmUrl: string }) {
  await send({
    to,
    subject: 'Confirm your InsureChimePets account',
    html: wrap(`
      ${chip('ACTION REQUIRED')}
      ${h1('Please confirm your email')}
      ${p("You're almost there! Click the button below to verify your email address and submit your application for review.")}
      ${p("This link expires in 24 hours.")}
      <div style="text-align:center;">${btn(confirmUrl, 'Confirm My Email →')}</div>
      <p style="margin:20px 0 0;font-size:12px;color:#a08060;text-align:center;">
        If you didn't create an account, you can safely ignore this email.
      </p>
    `),
  });
}

// ── EMAIL 2: Application received, under review ──────────────────────────────
export async function sendApplicationReceivedEmail({ to, petName }: { to: string; petName?: string }) {
  await send({
    to,
    subject: 'Your InsureChimePets application is under review',
    html: wrap(`
      ${chip('UNDER REVIEW', '#a08060')}
      ${h1('Application received!')}
      ${p(`Thanks for applying to InsureChimePets${petName ? ` for <strong>${petName}</strong>` : ''}. Our team is reviewing your application and will be in touch within 1–2 business days.`)}
      ${p("You'll receive an email the moment a decision is made — no need to check back.")}
      <div style="background:#fdf6ea;border:1px solid #e8dfc8;border-radius:10px;padding:16px 20px;margin:16px 0;">
        <p style="margin:0;font-size:13px;color:#7a6a50;line-height:1.7;">
          <strong style="color:#1a1a1a;">What happens next?</strong><br>
          Once approved, you'll be asked to connect your Web3 wallet to complete onboarding and activate your coverage.
        </p>
      </div>
    `),
  });
}

// ── EMAIL 3a: Approved + welcome ─────────────────────────────────────────────
export async function sendApprovedEmail({ to, petName }: { to: string; petName?: string }) {
  await send({
    to,
    subject: "You're approved — welcome to InsureChimePets! 🐾",
    html: wrap(`
      ${chip("✓ APPROVED", '#2e7d32')}
      ${h1("Welcome to InsureChimePets!")}
      ${p(`Great news${petName ? ` for <strong>${petName}</strong>` : ''}! Your application has been approved. You're one step away from full coverage.`)}
      ${p("To activate your policy, sign in and connect your Web3 wallet. This allows us to process wallet-first reimbursements directly to you — no paperwork, no delays.")}
      <div style="text-align:center;">${btn(`${BASE_URL}/signup`, 'Connect My Wallet →')}</div>
      <div style="background:#edf7ed;border:1px solid #a8d5a8;border-radius:10px;padding:16px 20px;margin:24px 0 0;">
        <p style="margin:0;font-size:13px;color:#2e7d32;line-height:1.7;">
          🎉 <strong>Wallet-First Reimbursements</strong> — once your wallet is linked, approved claims are reimbursed directly. Fast, transparent, on-chain.
        </p>
      </div>
    `),
  });
}

// ── EMAIL 3b: Declined ───────────────────────────────────────────────────────
export async function sendDeclinedEmail({ to }: { to: string }) {
  await send({
    to,
    subject: 'An update on your InsureChimePets application',
    html: wrap(`
      ${chip('APPLICATION UPDATE', '#a08060')}
      ${h1('Thank you for applying')}
      ${p("After careful review, we're unable to offer InsureChimePets coverage at this time. This decision may be based on eligibility criteria, service availability, or other underwriting factors.")}
      ${p("We understand this may be disappointing, and we appreciate your interest in protecting your pet.")}
      <div style="background:#fdf6ea;border:1px solid #e8dfc8;border-radius:10px;padding:16px 20px;margin:16px 0;">
        <p style="margin:0;font-size:13px;color:#7a6a50;line-height:1.7;">
          If you believe this decision was made in error or would like more information, please reach out to our team at 
          <a href="mailto:support@insurechimepets.com" style="color:#E8791A;">support@insurechimepets.com</a>.
        </p>
      </div>
    `),
  });
}
