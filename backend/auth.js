import { betterAuth } from 'better-auth';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { emailOTP } from 'better-auth/plugins';
import { getClient } from './db.js';

async function sendOtpEmail({ email, otp, type }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || 'PLACE/Grid <onboarding@resend.dev>';
  if (!apiKey) throw new Error('Missing RESEND_API_KEY environment variable');

  const label = type === 'sign-in' ? 'sign-in' : 'verification';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: `Your PLACE/Grid ${label} code: ${otp}`,
      html: `<p>Your PLACE/Grid ${label} OTP is:</p><h2 style="letter-spacing:4px">${otp}</h2><p>This code expires in 5 minutes.</p>`,
    }),
  });

  if (!res.ok) {
    const details = await res.text();
    throw new Error(`Resend failed (${res.status}): ${details}`);
  }
}

export function getAuth() {
  if (globalThis.__pgAuth) return globalThis.__pgAuth;

  const client = getClient();
  const db = client.db(process.env.MONGODB_DB || 'placegrid');

  const origins = [
    process.env.FRONTEND_URL,
    process.env.BETTER_AUTH_URL,
    'http://localhost:5173',
    'https://*.vercel.app',
  ].filter(Boolean);

  globalThis.__pgAuth = betterAuth({
    database: mongodbAdapter(db, { client }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL || undefined,
    trustedOrigins: origins,
    session: {
      cookieCache: { enabled: true, maxAge: 300 },
    },
    rateLimit: {
      storage: 'database',
    },
    plugins: [
      emailOTP({
        otpLength: 6,
        expiresIn: 300,
        sendVerificationOTP: sendOtpEmail,
      }),
    ],
  });

  return globalThis.__pgAuth;
}
