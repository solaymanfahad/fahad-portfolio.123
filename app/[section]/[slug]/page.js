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
  const photos = i.featured ? i.photos.slice(1) : i.photos;
  return <main className="detail">
    <Link href={i.featured ? '/#cop31' : `/#${section}`}>← Back</Link>
    <h1>{i.title}</h1><time>{i.date}</time>
    {i.link && <p><IconLink href={i.link} label={`Visit website: ${i.title}`} /></p>}
    {i.featured && <img className="lead-photo" src={i.photos[0]} alt={i.title} />}
    <ul>{i.body.map(b => <li key={b}>{b}</li>)}</ul>
    {i.story && <article><h2>{i.story.heading}</h2>{i.story.paragraphs.map(p => <p className="pre" key={p}>{p}</p>)}</article>}
    {photos.length > 0 && <Gallery photos={photos} title={i.title} />}
    {i.videos && <Videos />}
  </main>;
}
