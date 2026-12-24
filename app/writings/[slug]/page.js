import Link from 'next/link';
import data from '@/data/content.json';
export const dynamicParams = false;
export const generateStaticParams = () => data.writings.map(({ slug }) => ({ slug }));
export default async function Page({ params }) {
  const { slug } = await params;
  const w = data.writings.find(x => x.slug === slug);
  return <main className="detail"><Link href="/#writings">← Back</Link><h1>{w.title}</h1>{w.body.map(p => <p className="pre" key={p}>{p}</p>)}</main>;
}
