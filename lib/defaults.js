// The content saved in the repo. It seeds the database and is shown when Supabase is not set up.
import data from '@/data/content.json';
import { EMAIL, PLAYLISTS } from '@/data/site';
import { LINKEDIN, EDU, AWARDS } from '@/data/profile';
import { FACEBOOK, YOUTUBE, NEWSPAPERS } from '@/data/media';

export const DEFAULTS = {
  items: data.items,
  writings: data.writings.map(w => ({ ...w, year: String(w.year) })),
  memories: [],
  // Free times per weekday, such as '17:00'. Empty until set in /admin.
  booking: { sunday: [], monday: [], tuesday: [], wednesday: [], thursday: [], friday: [], saturday: [] },
  teacher: {
    heading: 'My First CSE Teacher',
    card: 'East West University · CSE103',
    quote: 'Having her as my first CSE teacher made me confident that I chose the right department.',
    photo: '',
    body: data.teacher.body,
  },
  settings: {
    name: 'MD Solayman Fahad',
    description: 'CSE student at East West University with a 100% Merit Scholarship.',
    email: EMAIL,
    linkedin: LINKEDIN,
    avatar: '/images/profile-square.jpg',
    role: 'Computer Science and Engineering student',
    lead: 'I study at East West University, work as Chief Operating Officer at Scholars Cafe and serve as Associate Director at Earth’s Ants.',
    codeStudies: 'CSE at EWU',
    codeLanguages: ['C', 'C++'],
    codeRoles: ['COO, Scholars Cafe', 'Associate Director, Earth’s Ants'],
    codeInterests: ['mathematics', 'storytelling'],
    stats: [
      { value: '100%', label: 'Merit scholarship at East West University' },
      { value: 'COP31', label: 'Delegate, Bangladesh delegation' },
      { value: '25+', label: 'Educational products at Scholars Cafe' },
      { value: '1M+', label: 'Facebook content views from campaigns' },
    ],
    featuredLine: 'Bangladesh delegation, Party Overflow category.',
    featuredAlt: 'MD Solayman Fahad, COP31 Youth Delegate',
    beforeHeading: 'Before COP31',
    beforeText: 'Frontline Futures 2026 was an independent national youth climate consultation, hosted by Earth’s Ants ahead of COP31.',
    beforeLink: '/activities/frontline-futures',
    beforeButton: 'Read about Frontline Futures',
    education: EDU.map(([title, school, note, link]) => ({ title, school, note, link })),
    awards: AWARDS.map(([icon, title, org, note]) => ({ icon, title, org, note })),
    playlists: PLAYLISTS,
  },
  media: { newspapers: NEWSPAPERS.map(m => ({ image: '', ...m })), facebook: FACEBOOK, youtube: YOUTUBE },
};
