import { cookies } from 'next/headers';
import { client, configured, PUBLIC_KEY } from './content';

export const COOKIE = 'admin';
export const isAdminEmail = email => Boolean(process.env.ADMIN_EMAIL) && email?.toLowerCase() === process.env.ADMIN_EMAIL.trim().toLowerCase();
export const ready = () => configured && Boolean(process.env.SUPABASE_SECRET_KEY && process.env.ADMIN_EMAIL);

// Asks Supabase whether the cookie still belongs to a signed-in admin.
export async function getAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !ready()) return null;
  const { data } = await client(PUBLIC_KEY).auth.getUser(token);
  return isAdminEmail(data?.user?.email) ? data.user : null;
}
