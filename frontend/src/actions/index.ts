import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro/zod';
import { Resend } from 'resend';
import {
  STRAPI_URL,
  STRAPI_TOKEN,
  STRAPI_API_TOKEN,
  EMAIL_API_KEY,
} from 'astro:env/server';
import { ENQUIRY_EMAIL, ENQUIRY_TYPES, ENQUIRY_TYPE_KEYS, type EnquiryType } from '@/lib/enquiry';

// Resend only sends from a verified domain: empower.org.ki must be verified there.
const NOTIFY_FROM = 'Empower Kiribati website <website@empower.org.ki>';

interface Submission {
  name: string;
  email: string;
  message: string;
  organisation?: string;
  country?: string;
  enquiry_type?: EnquiryType;
}

async function saveSubmission(data: Submission): Promise<string> {
  const bearer = STRAPI_API_TOKEN ?? STRAPI_TOKEN;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (bearer) headers['Authorization'] = `Bearer ${bearer}`;

  const res = await fetch(`${STRAPI_URL}/api/web-forms`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ data }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    if (res.status === 401 || res.status === 403) {
      throw new ActionError({
        code: 'FORBIDDEN',
        message:
          'Submissions are not currently accepted. Grant the Public role `create` on web-form in Strapi, or set STRAPI_API_TOKEN.',
      });
    }
    throw new ActionError({
      code: 'INTERNAL_SERVER_ERROR',
      message: `Strapi rejected the submission (${res.status} ${res.statusText})${body ? `: ${body}` : ''}`,
    });
  }

  const json = (await res.json()) as { data: { documentId: string } };
  return json.data.documentId;
}

async function sendNotificationEmail(subject: string, heading: string, input: Submission) {
  if (!EMAIL_API_KEY) {
    console.error('Contact email not sent: EMAIL_API_KEY is not set. The message is saved in Strapi.');
    return;
  }

  const resend = new Resend(EMAIL_API_KEY);

  const details = [
    ['Organisation', input.organisation],
    ['Country', input.country],
    ['Enquiry type', input.enquiry_type && ENQUIRY_TYPES[input.enquiry_type]],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  const text = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    ...details.map(([label, value]) => `${label}: ${value}`),
    `\nMessage:\n${input.message}`,
  ].join('\n');
  const html = `
    <h2>${escapeHtml(heading)}</h2>
    <p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(input.email)}">${escapeHtml(input.email)}</a></p>
    ${details.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join('\n    ')}
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(input.message).replace(/\n/g, '<br/>')}</p>
  `;

  try {
    const { error } = await resend.emails.send({
      from: NOTIFY_FROM,
      to: ENQUIRY_EMAIL,
      replyTo: input.email,
      subject,
      text,
      html,
    });
    if (error) {
      console.error('Resend notification failed:', error);
    }
  } catch (err) {
    console.error('Resend notification threw:', err);
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const submissionFields = {
  name: z
    .string('Please enter your name')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  email: z.email('Please enter a valid email address'),
  message: z
    .string('Please write a message')
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message is too long'),
};

export const server = {
  submitContact: defineAction({
    accept: 'form',
    input: z.object({
      ...submissionFields,
      honeypot: z.string().max(0).optional(),
    }),
    handler: async ({ name, email, message, honeypot }) => {
      if (honeypot) {
        return { documentId: null, swallowed: true as const };
      }

      const documentId = await saveSubmission({ name, email, message });
      await sendNotificationEmail(
        `New contact form submission from ${name}`,
        'New contact form submission',
        { name, email, message },
      );

      return { documentId, swallowed: false as const };
    },
  }),

  submitEnquiry: defineAction({
    accept: 'form',
    input: z.object({
      ...submissionFields,
      organisation: z.string().trim().max(150, 'Organisation name is too long').optional(),
      country: z.string('Please enter your country').trim().min(2, 'Please enter your country').max(100, 'Country is too long'),
      enquiry_type: z.enum(ENQUIRY_TYPE_KEYS, 'Please choose an enquiry type'),
      // No length rule: a filled field must reach the handler to be dropped quietly.
      honeypot: z.string().optional(),
    }),
    handler: async ({ honeypot, organisation, ...input }) => {
      if (honeypot) {
        return { swallowed: true as const };
      }

      const enquiry = { ...input, organisation: organisation || undefined };
      await saveSubmission(enquiry);
      await sendNotificationEmail(
        `Partnership enquiry (${ENQUIRY_TYPES[enquiry.enquiry_type]}) from ${enquiry.name}`,
        'New partnership enquiry',
        enquiry,
      );

      return { swallowed: false as const };
    },
  }),

  subscribe: defineAction({
    accept: 'form',
    input: z.object({
      email: z.email('Please enter a valid email address'),
      honeypot: z.string().max(0).optional(),
    }),
    handler: async ({ email, honeypot }) => {
      if (honeypot) {
        return { subscribed: true as const };
      }

      const bearer = STRAPI_API_TOKEN ?? STRAPI_TOKEN;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (bearer) headers['Authorization'] = `Bearer ${bearer}`;

      const res = await fetch(`${STRAPI_URL}/api/subscribers`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ data: { email } }),
      });

      if (!res.ok) {
        const body = await res.text().catch(() => '');
        // The email attribute is unique — treat re-subscribing as success.
        if (res.status === 400 && /unique/i.test(body)) {
          return { subscribed: true as const };
        }
        if (res.status === 401 || res.status === 403) {
          throw new ActionError({
            code: 'FORBIDDEN',
            message:
              'Subscriptions are not currently accepted. Grant the Public role `create` on subscriber in Strapi, or set STRAPI_API_TOKEN.',
          });
        }
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: `Strapi rejected the subscription (${res.status} ${res.statusText})${body ? `: ${body}` : ''}`,
        });
      }

      return { subscribed: true as const };
    },
  }),
};
