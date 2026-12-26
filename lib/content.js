import { createClient } from '@supabase/supabase-js';
import { DEFAULTS } from './defaults';

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
export const PUBLIC_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
// A value that is not a web address is ignored, so a pasting mistake cannot break the build.
export const configured = Boolean(/^https?:\/\/\S+$/.test(SUPABASE_URL ?? '') && PUBLIC_KEY);

export const client = (key, fetchOptions = { cache: 'no-store' }) => createClient(SUPABASE_URL, key, {
  auth: { persistSession: false, autoRefreshToken: false },
  global: { fetch: (url, init) => fetch(url, { ...init, ...fetchOptions }) },
});

export const merge = rows => ({
  ...DEFAULTS,
  ...Object.fromEntries(rows.filter(r => r.key in DEFAULTS).map(r => [r.key, r.value])),
});

// Used by the public pages. Cached on the server, refreshed at once by Save & Publish.
export async function getContent() {
  if (!configured) return DEFAULTS;
  const { data, error } = await client(PUBLIC_KEY, { next: { tags: ['content'], revalidate: 3600 } })
    .from('site_content').select('key,value');
  if (!error) return merge(data);
  // While building, fall back to the repo content. Later, fail so Next.js keeps serving the last good page.
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    console.warn(`Supabase not readable, using repo content: ${error.message}`);
    return DEFAULTS;
  }
  throw new Error(`Supabase not readable: ${error.message}`);
}
