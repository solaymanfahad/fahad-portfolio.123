import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
import { Gallery } from '../../ui';

export const generateStaticParams = async () => (await getContent()).memories.map(({ slug }) => ({ slug }));

export default async function Page({ params }) {
  const { slug } = await params;
  const m = (await getContent()).memories.find(x => x.slug === slug);
  if (!m) notFound();
  return <main className="detail"><Link href="/#university">← Back</Link><h1>{m.title}</h1>
    {m.body.map((p, n) => <p className="pre" key={n}>{p}</p>)}
    {m.photos.length > 0 && <Gallery photos={m.photos.filter(Boolean)} title={m.title} />}</main>;
}
