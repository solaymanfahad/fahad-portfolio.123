import Link from 'next/link';
import { getContent } from '@/lib/content';
import { SITE_URL } from '@/lib/site-url';
import { Copy, Slider } from './ui';
import { Icon, IconLink } from './icons';
import { recent } from './recent';
import Media from './media/Media';
import Booking from './Booking';
import Hero from './Hero';

function Cards({ id, list }) {
  return <section id={id}><h2>{id}</h2><div className="grid">{list.map(i => <article className="box pad card" key={i.slug}>
    <time>{i.date}</time>
    <h3><Link className="stretch" href={`/${id}/${i.slug}`}>{i.title}</Link></h3>
    {i.link && <IconLink href={i.link} label={`Visit website: ${i.title}`} />}
  </article>)}</div></section>;
}

export const metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const { items, writings, teacher, memories, settings } = await getContent();
  const of = s => recent(items.filter(i => i.section === s));
  const top = items.find(i => i.featured);
  // Tells search engines that this page is about one person.
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name: settings.name, alternateName: 'Solayman Fahad',
    url: SITE_URL, image: new URL(settings.avatar, SITE_URL).href, sameAs: [settings.linkedin].filter(Boolean),
    affiliation: { '@type': 'CollegeOrUniversity', name: 'East West University' },
  };
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
    <Hero settings={settings} />

    {top && <section id="cop31">
      <Link className="box feature" href={`/activities/${top.slug}`}>
        <img src={top.photos[0]} alt={settings.featuredAlt} />
        <div><time>{top.date}</time><h2>{top.title}</h2><p>{settings.featuredLine}</p><span className="more">Read the full story →</span></div>
      </Link>
    </section>}

    <Cards id="experience" list={of('experience')} />
    <Cards id="leadership" list={of('leadership')} />

    <section id="activities"><h2>activities</h2><Slider list={of('activities').filter(i => !i.featured)} /></section>

    <section id="writings"><h2>writings</h2><div className="box list">{recent(writings, 'year').map(w =>
      <Link className="row" key={w.slug} href={`/writings/${w.slug}`}><span>{w.title}</span><time>{w.year}</time></Link>)}</div></section>

    <section id="university"><h2>University memories</h2><div className="grid"><Link className="box pad" href="/university/first-teacher"><h3>{teacher.heading}</h3><p>{teacher.card}</p></Link>
      {memories.map(m => <Link className="box pad" key={m.slug} href={`/university/${m.slug}`}><h3>{m.title}</h3><p>{m.caption}</p></Link>)}</div></section>

    <Media />

    <section id="awards"><h2>awards</h2><div className="two">{settings.awards.map(({ icon: ic, title: t, org: o, note: n }) => <article className="box pad award" key={t}>
      <span className="medal"><Icon name={ic} size={26} /></span><h3>{t}</h3><p>{o}</p><time>{n}</time></article>)}</div></section>

    <section id="education"><h2>education</h2><div className="grid">{settings.education.map(({ title: t, school: o, note: n, link: u }) => <article className="box pad card" key={t}>
      <time>{n}</time><h3>{t}</h3><p>{o}</p>{u && <IconLink href={u} label={`Visit website: ${o}`} />}</article>)}</div></section>

    <Booking />
    <section id="contact"><h2>contact</h2><div className="icons"><IconLink href={`mailto:${settings.email}`} label="Email" icon="mail" /><IconLink href={settings.linkedin} label="LinkedIn" icon="in" /><Copy text={settings.email} /></div></section>
  </main>;
}
