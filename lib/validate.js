// Stops a bad save from breaking the public pages.
import { DEFAULTS } from './defaults';

// Fields that a list entry may leave out.
const OPTIONAL = { featured: true, videos: true, groups: [{ label: '', photos: [''] }] };
export const TEMPLATES = {
  items: { section: 'activities', slug: '', title: '', date: '', link: '', body: [''], photos: [] },
  memories: { slug: '', title: '', caption: '', body: [''], photos: [] },
  writings: { slug: '', title: '', year: '', body: [''] },
  stats: { value: '', label: '' },
  education: { title: '', school: '', note: '', link: '' },
  awards: { icon: 'trophy', title: '', org: '', note: '' },
  newspapers: { title: '', caption: '', url: '', image: '' },
  facebook: { title: '', caption: '', url: '' },
  youtube: { title: '', url: '' },
  groups: { label: '', photos: [] },
};
export const SECTIONS = ['experience', 'leadership', 'activities'];
export const ICONS = ['cap', 'trophy'];

function shape(value, sample, name, path) {
  if (Array.isArray(sample)) {
    if (!Array.isArray(value)) return `${path} must be a list`;
    const each = TEMPLATES[name] ?? '';
    for (const [n, v] of value.entries()) {
      const bad = shape(v, each, name, `${path} ${n + 1}`);
      if (bad) return bad;
    }
    return null;
  }
  if (sample && typeof sample === 'object') {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return `${path} is not valid`;
    for (const key of Object.keys(value)) if (!(key in sample) && !(key in OPTIONAL)) return `${path}: unknown field ${key}`;
    for (const key of Object.keys(sample)) if (!(key in value)) return `${path}: missing ${key}`;
    for (const [key, v] of Object.entries(value)) {
      const bad = shape(v, key in sample ? sample[key] : OPTIONAL[key], key, `${path} > ${key}`);
      if (bad) return bad;
    }
    return null;
  }
  if (typeof value !== typeof sample) return `${path} is not valid`;
  if (typeof value !== 'string') return null;
  const web = /^https?:\/\//.test(value);
  const local = value.startsWith('/') && !value.startsWith('//');
  if (['link', 'url', 'image', 'photo', 'photos', 'avatar', 'linkedin', 'beforeLink'].includes(name) && value && !web && !local)
    return `${path} must start with https:// or /`;
  if (['url', 'linkedin', 'title', 'slug', 'avatar', 'photos', 'email', 'name'].includes(name) && !value.trim()) return `${path} is empty`;
  if (name === 'playlists' && !/^([\w-]+|https:\/\/(www\.)?(youtube\.com|youtu\.be)\/\S+)$/.test(value)) return `${path} must be a playlist ID or YouTube link`;
  return null;
}

const unique = list => new Set(list).size === list.length;

export function validate(key, value) {
  if (!Object.hasOwn(DEFAULTS, key)) return 'Unknown content type';
  const list = key === 'items' || key === 'writings' || key === 'memories';
  const bad = shape(value, list ? [TEMPLATES[key]] : DEFAULTS[key], key, key);
  if (bad) return bad;
  if (list) {
    if (value.some(i => !/^[a-z0-9-]+$/.test(i.slug))) return 'Slug: use only a-z, 0-9 and hyphens';
    if (!unique(value.map(i => `${i.section ?? ''}/${i.slug}`))) return 'Two entries have the same slug';
  }
  if (key === 'memories' && value.some(m => m.slug === 'first-teacher')) return 'The slug first-teacher is already used';
  if (key === 'booking' && Object.values(value).flat().some(t => !/^([01]\d|2[0-3]):[0-5]\d$/.test(t))) return 'Write each time as 24-hour HH:MM, for example 17:30';
  if (key === 'items') {
    if (value.some(i => !SECTIONS.includes(i.section))) return `Section must be one of: ${SECTIONS.join(', ')}`;
    const top = value.filter(i => i.featured);
    if (top.length > 1) return 'Only one entry can be featured';
    if (top[0] && !top[0].photos.length) return 'The featured entry needs a photo';
  }
  if (key === 'media' && value.youtube.some(v => !/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(v.url))) return 'YouTube entries need a YouTube link';
  if (key === 'settings' && value.awards.some(a => !ICONS.includes(a.icon))) return `Award icon must be: ${ICONS.join(' or ')}`;
  return null;
}
