import Link from 'next/link';
import data from '@/data/content.json';
import { Gallery } from '../../ui';
import Videos from '../../videos';
import { IconLink } from '../../icons';
export const dynamicParams = false;
export const generateStaticParams = () => data.items.map(({ section, slug }) => ({ section, slug }));
export default async function Page({ params }) {
  const { section, slug } = await params;
  const i = data.items.find(x => x.section === section && x.slug === slug);
  return <main className="detail"><Link href={i.featured ? '/#cop31' : `/#${section}`}>← Back</Link><h1>{i.title}</h1><time>{i.date}</time>
    {i.link && <p><IconLink href={i.link} label={`Website: ${i.title}`} /></p>}
    {i.featured && <img className="lead-photo" src={i.photos[0]} alt={i.title} />}
    <ul>{i.body.map(b => <li key={b}>{b}</li>)}</ul>
    {i.featured && <section><h2>Before COP31</h2><p>Frontline Futures 2026 was an independent national youth climate consultation, hosted by Earth’s Ants ahead of COP31.</p><p><Link className="btn" href="/activities/frontline-futures">Read about Frontline Futures</Link></p></section>}
    {!i.featured && i.photos.length > 0 && <Gallery photos={i.photos} title={i.title} />}
    {i.groups?.map(g => g.photos.length > 0 && <section key={g.label}><h2>{g.label}</h2><Gallery photos={g.photos} title={g.label} /></section>)}
    {i.videos && <Videos />}</main>;
}
