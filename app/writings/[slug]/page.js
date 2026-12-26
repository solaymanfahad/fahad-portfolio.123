import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/content';
export const generateStaticParams = async () => (await getContent()).writings.map(({ slug }) => ({ slug }));
export default async function Page({ params }) {
  const { slug } = await params;
  const w = (await getContent()).writings.find(x => x.slug === slug);
  if (!w) notFound();
  return <main className="detail"><Link href="/#writings">← Back</Link><h1>{w.title}</h1>{w.body.map(p => <p className="pre" key={p}>{p}</p>)}</main>;
}
