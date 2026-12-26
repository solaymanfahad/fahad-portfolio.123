import { configured, getContent } from './content';
import { hasTimes } from './slots';

export async function getBookingMode() {
  if (configured && process.env.SUPABASE_SECRET_KEY && hasTimes((await getContent()).booking)) return 'site';
  return process.env.NEXT_PUBLIC_CAL_LINK ? 'cal' : null;
}
