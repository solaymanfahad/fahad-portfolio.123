import Link from 'next/link';
import data from '@/data/content.json';
// Add your photo to public/images and set its path here (no photo number supplied yet)
const PHOTO = '';
export default function Page() {
  const t = data.teacher;
  return <main className="detail"><Link href="/#university">← Back</Link><h1>My First CSE Teacher</h1>
    <blockquote>Having her as my first CSE teacher made me confident that I chose the right department.</blockquote>
    {t.body.map(p => <p className="pre" key={p}>{p}</p>)}
    {PHOTO ? <img src={PHOTO} alt="My first CSE teacher" /> : <div className="box pad">Photo coming soon</div>}</main>;
}
