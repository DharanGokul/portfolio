/*
 * Submits a Netlify Form from the SPA.
 * Netlify only accepts forms it found at build time, so index.html carries a static hidden copy of
 * every form (same name and field names). Here we POST URL-encoded data to "/" with `form-name`,
 * as described in Netlify's "Forms in JavaScript-rendered apps" docs.
 * Submissions appear in the Netlify dashboard (Forms) and can be emailed via a form notification.
 */
export type SendResult = { ok: boolean; reason?: string };

export async function sendNetlifyForm(formName: string, fields: Record<string, string>): Promise<SendResult> {
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': formName, ...fields }).toString(),
    });
    return res.ok ? { ok: true } : { ok: false, reason: `Request failed (${res.status})` };
  } catch {
    return { ok: false, reason: 'Network error' };
  }
}
