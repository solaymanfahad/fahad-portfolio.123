'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath, revalidateTag } from 'next/cache';
import { client, PUBLIC_KEY } from '@/lib/content';
import { COOKIE, getAdmin, isAdminEmail, ready } from '@/lib/auth';
import { DEFAULTS } from '@/lib/defaults';
import { validate } from '@/lib/validate';

// Every action below checks the login itself: actions can be called without opening the page.
const EXPIRED = 'Your login has ended. Open /admin in a new tab, sign in, then try again here.';
const db = () => client(process.env.SUPABASE_SECRET_KEY.trim());

function refresh() {
  revalidateTag('content');
  revalidatePath('/', 'layout');
}

export async function login(_, form) {
  if (!ready()) return { error: 'Environment variables are missing.' };
  const { data, error } = await client(PUBLIC_KEY).auth.signInWithPassword({ email: String(form.get('email')), password: String(form.get('password')) });
  if (error || !isAdminEmail(data.user?.email)) return { error: 'Wrong email or password.' };
  (await cookies()).set(COOKIE, data.session.access_token, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: data.session.expires_in,
  });
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect('/admin');
}

export async function save(key, value) {
  if (!await getAdmin()) return { error: EXPIRED };
  const invalid = validate(key, value);
  if (invalid) return { error: invalid };
  const { error } = await db().from('site_content').upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };
  refresh();
  return { ok: 'Saved and published.' };
}

export async function setBooking(id, status) {
  if (!await getAdmin()) return { error: EXPIRED };
  if (!['confirmed', 'cancelled'].includes(status)) return { error: 'Unknown status' };
  const { error } = await db().from('bookings').update({ status }).eq('id', id);
  if (error) return { error: error.code === '23505' ? 'That time is already booked by someone else.' : error.message };
  return { ok: status === 'confirmed' ? 'Booking confirmed.' : 'Booking cancelled.' };
}

// Copies the repo content into empty rows only, so it never overwrites your edits.
export async function seed() {
  if (!await getAdmin()) return { error: EXPIRED };
  const rows = Object.entries(DEFAULTS).map(([key, value]) => ({ key, value }));
  const { error } = await db().from('site_content').upsert(rows, { onConflict: 'key', ignoreDuplicates: true });
  if (error) return { error: error.message };
  refresh();
  return { ok: 'Content copied into the database.' };
}

const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
export async function upload(form) {
  if (!await getAdmin()) return { error: EXPIRED };
  const file = form.get('file');
  const ext = TYPES[file?.type];
  if (!ext) return { error: 'Choose a JPG, PNG, WebP or GIF image.' };
  if (file.size > 4 * 1024 * 1024) return { error: 'The image is larger than 4 MB. Make it smaller first.' };
  const bucket = db().storage.from('media');
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await bucket.upload(path, await file.arrayBuffer(), { contentType: file.type });
  if (error) return { error: error.message };
  return { url: bucket.getPublicUrl(path).data.publicUrl };
}
