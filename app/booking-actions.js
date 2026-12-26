'use server';
import { client, configured, getContent } from '@/lib/content';
import { openSlots, today } from '@/lib/slots';

const db = () => client(process.env.SUPABASE_SECRET_KEY.trim());
const FAILED = 'Booking is not available right now. Please email me instead.';

async function free() {
  const { booking } = await getContent();
  const { data, error } = await db().from('bookings').select('date,time').neq('status', 'cancelled').gte('date', today());
  if (error) throw new Error(error.message);
  return openSlots(booking, data);
}

export async function getSlots() {
  if (!configured || !process.env.SUPABASE_SECRET_KEY) return { error: FAILED };
  try { return { days: await free() }; } catch (e) { console.error(e); return { error: FAILED }; }
}

async function notify(b) {
  const key = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.NOTIFY_EMAIL || process.env.ADMIN_EMAIL)?.trim();
  if (!key || !to) return;
  try {
    const res = await fetch(`${process.env.RESEND_API_URL || 'https://api.resend.com'}/emails`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portfolio booking <onboarding@resend.dev>',
        to: [to],
        reply_to: b.email,
        subject: `New booking: ${b.date} at ${b.time}`,
        text: `Name: ${b.name}\nEmail: ${b.email}\nDate: ${b.date}\nTime: ${b.time} (Bangladesh time)\nTopic: ${b.topic || '-'}\n\nConfirm or cancel it in /admin. Reply to this email to send the meeting link.`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    // The booking is already saved, so an email problem is only logged.
    if (!res.ok) console.error('Resend:', res.status, await res.text());
  } catch (e) { console.error('Resend:', e.message); }
}

export async function book(_, form) {
  if (!configured || !process.env.SUPABASE_SECRET_KEY) return { error: FAILED };
  if (form.get('website')) return { error: FAILED }; // hidden field that only bots fill in
  const text = name => String(form.get(name) ?? '').trim();
  const b = { name: text('name'), email: text('email').toLowerCase(), topic: text('topic'), date: text('date'), time: text('time') };
  if (!b.name || b.name.length > 80) return { error: 'Enter your name.' };
  if (b.email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return { error: 'Enter a valid email address.' };
  if (b.topic.length > 500) return { error: 'Keep the topic under 500 characters.' };
  try {
    if (!(await free()).some(d => d.date === b.date && d.times.includes(b.time))) return { error: 'That time is no longer free. Pick another one.', taken: true };
    // Limits so that one person or a bot cannot fill the calendar.
    const mine = await db().from('bookings').select('id').eq('email', b.email).neq('status', 'cancelled').gte('date', today());
    const recent = await db().from('bookings').select('id').gte('created_at', new Date(Date.now() - 86400e3).toISOString());
    if (mine.error || recent.error) throw new Error((mine.error || recent.error).message);
    if (mine.data.length >= 2) return { error: 'You already have two upcoming bookings.' };
    if (recent.data.length >= 15) return { error: FAILED };
    const { error } = await db().from('bookings').insert(b);
    if (error?.code === '23505') return { error: 'Someone just took that time. Pick another one.', taken: true };
    if (error) throw new Error(error.message);
  } catch (e) { console.error(e); return { error: FAILED }; }
  await notify(b);
  return { ok: { date: b.date, time: b.time } };
}
