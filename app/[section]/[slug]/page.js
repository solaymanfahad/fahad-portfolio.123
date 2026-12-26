import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
import { Gallery } from '../../ui';
import Videos from '../../videos';
import { IconLink } from '../../icons';
export const generateStaticParams = async () => (await getContent()).items.map(({ section, slug }) => ({ section, slug }));
export default async function Page({ params }) {
  const { section, slug } = await params;
  const { items, settings } = await getContent();
  const i = items.find(x => x.section === section && x.slug === slug);
  if (!i) notFound();
  return <main className="detail"><Link href={i.featured ? '/#cop31' : `/#${section}`}>← Back</Link><h1>{i.title}</h1><time>{i.date}</time>
    {i.link && <p><IconLink href={i.link} label={`Website: ${i.title}`} /></p>}
    {i.featured && <img className="lead-photo" src={i.photos[0]} alt={i.title} />}
    <ul>{i.body.map(b => <li key={b}>{b}</li>)}</ul>
    {i.featured && <section><h2>{settings.beforeHeading}</h2><p>{settings.beforeText}</p>{settings.beforeLink && <p><Link className="btn" href={settings.beforeLink}>{settings.beforeButton}</Link></p>}</section>}
    {!i.featured && i.photos.length > 0 && <Gallery photos={i.photos} title={i.title} />}
    {i.groups?.map(g => g.photos.length > 0 && <section key={g.label}><h2>{g.label}</h2><Gallery photos={g.photos} title={g.label} /></section>)}
    {i.videos && <Videos />}</main>;
}
