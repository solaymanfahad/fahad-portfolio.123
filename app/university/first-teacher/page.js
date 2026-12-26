import Link from 'next/link';
import { getContent } from '@/lib/content';
export default async function Page() {
  const t = (await getContent()).teacher;
  return <main className="detail"><Link href="/#university">← Back</Link><h1>{t.heading}</h1>
    <blockquote>{t.quote}</blockquote>
    {t.body.map(p => <p className="pre" key={p}>{p}</p>)}
    {t.photo ? <img src={t.photo} alt="My first CSE teacher" /> : <div className="box pad">Photo coming soon</div>}</main>;
}
