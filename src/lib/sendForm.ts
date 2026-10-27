import { PROFILE } from '../data/content';

/*
 * Delivers form submissions to the inbox.
 * Default: FormSubmit (no account needed) — the very first submission sends a one-time
 * activation email to PROFILE.email; click it and every later message is delivered.
 * To use Formspree or another JSON form backend instead, set VITE_FORM_ENDPOINT
 * (e.g. https://formspree.io/f/yourFormId) in a .env file.
 */
const ENDPOINT: string = import.meta.env.VITE_FORM_ENDPOINT || `https://formsubmit.co/ajax/${PROFILE.email}`;

export type SendResult = { ok: boolean; reason?: string };

export async function sendForm(fields: Record<string, string>): Promise<SendResult> {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _template: 'table', _captcha: 'false', ...fields }),
    });
    const data = await res.json().catch(() => ({}));
    // FormSubmit answers 200 with success:"false" (e.g. before activation); Formspree uses HTTP errors.
    if (!res.ok || data.success === 'false' || data.success === false) {
      return { ok: false, reason: data.message || data.error || `Request failed (${res.status})` };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Network error' };
  }
}
