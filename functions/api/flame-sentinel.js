// Waitlist. Saves to the D1 database bound as DB (table in schema.sql).
const ANSWERS = ['yes', 'too_close', 'not_yet'];
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

const reply = (data, status = 200) =>
  Response.json(data, { status, headers: { 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  const isForm = !(request.headers.get('content-type') || '').includes('application/json');
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply({ error: 'Not allowed.' }, 403);

  let body;
  try {
    body = isForm ? Object.fromEntries(await request.formData()) : await request.json();
  } catch {
    return reply({ error: 'That didn’t go through. Please try again.' }, 400);
  }
  if (!body || typeof body !== 'object') return reply({ error: 'Not allowed.' }, 400);

  try {
    // Second step: save the answer. The token was given only to this visitor.
    if (body.answer !== undefined) {
      if (!ANSWERS.includes(body.answer) || typeof body.token !== 'string') return reply({ error: 'Not allowed.' }, 400);
      await env.DB.prepare('UPDATE signups SET answer = ? WHERE token = ?').bind(body.answer, body.token).run();
      return reply({ ok: true });
    }

    const token = crypto.randomUUID();
    const email = String(body.email || '').trim().toLowerCase();
    if (!body.website) {  // hidden field: only bots fill it in
      if (email.length > 254 || !EMAIL.test(email)) return reply({ error: 'Please check that email address.' }, 400);
      // Same reply whether or not the address is already listed, so the list can't be probed.
      await env.DB.prepare('INSERT INTO signups (email, token, source) VALUES (?, ?, ?) ON CONFLICT (email) DO NOTHING')
        .bind(email, token, String(body.source || '').slice(0, 60)).run();
    }
    if (isForm) {
      return new Response('<!DOCTYPE html><meta charset="utf-8"><title>There.</title><p>You’re on the list. Sleep well.</p>',
        { headers: { 'content-type': 'text/html; charset=utf-8' } });
    }
    return reply({ ok: true, token });
  } catch (e) {
    console.error(e);
    return reply({ error: 'That didn’t go through. Please try again.' }, 500);
  }
}
