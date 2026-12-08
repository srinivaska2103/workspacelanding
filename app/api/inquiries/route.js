import { validateInquiry } from '../../../lib/inquiry';

export async function POST(request) {
  let inquiry;
  try {
    const body = await request.text();
    if (body.length > 12000) return Response.json({ error: 'The request is too large.' }, { status: 413 });
    inquiry = validateInquiry(JSON.parse(body));
  } catch {
    return Response.json({ error: 'Couldn’t read your request.' }, { status: 400 });
  }
  if (!inquiry) return Response.json({ error: 'Check all fields and try again.' }, { status: 400 });

  const endpoint = inquiry.type === 'demo' ? process.env.DEMO_INQUIRY_ENDPOINT : process.env.SALES_INQUIRY_ENDPOINT;
  if (!endpoint) return Response.json({ error: 'Online submission is unavailable. Please use the listed contact details when available.' }, { status: 503 });

  try {
    const target = new URL(endpoint);
    if (target.protocol !== 'https:') throw new Error('Inquiry endpoint must use HTTPS');
    const token = process.env.INQUIRY_API_TOKEN;
    const result = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(inquiry),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (result.ok) return Response.json({ ok: true });
  } catch {
    // Keep service connection details server-side.
  }
  return Response.json({ error: 'Your request couldn’t be sent. Please try again.' }, { status: 502 });
}
