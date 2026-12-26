import { getContent } from '@/lib/content';
import { SITE_URL } from '@/lib/site-url';

// The list of pages that search engines read.
export default async function sitemap() {
  const { items, writings, memories } = await getContent();
  return ['', '/media', '/university/first-teacher',
    ...items.map(i => `/${i.section}/${i.slug}`),
    ...writings.map(w => `/writings/${w.slug}`),
    ...memories.map(m => `/university/${m.slug}`),
  ].map(path => ({ url: SITE_URL + path }));
}
