import Link from 'next/link';
import data from '@/data/content.json';
import { EMAIL } from '@/data/site';
import { Copy, Slider } from './ui';
import { IconLink } from './icons';
const of = s => data.items.filter(i => i.section === s);
function Boxes({ id }) {
  return <section id={id}><h2>{id}</h2><div className="grid">{of(id).map(i => <article className="box pad" key={i.slug}>
    <h3><Link href={`/${id}/${i.slug}`}>{i.title}</Link></h3><time>{i.date}</time>
    {i.link && <IconLink href={i.link} label={`Website: ${i.title}`} />}</article>)}</div></section>;
}
const EDU = [
  ['B.Sc. in Computer Science & Engineering', 'East West University · Class of 2030', 'https://www.ewubd.edu/'],
  ['Higher Secondary Certificate', 'Government Science College · 2025 · GPA 5.00', 'https://www.gsctd.edu.bd/'],
  ['Secondary School Certificate', 'Ideal School and College · 2023 · GPA 5.00', ''],
];
const AWARDS = [
  ['🎓', '100% Merit Scholar', 'East West University', 'Summer 2026'],
  ['🏆', '2nd Runner-Up (Project Display)', '2nd DRMC National Math Summit', 'Project: “TrueMedi: A Fake Medicine Detection System” (team project)'],
];
export default function Home() {
  const top = data.items.find(i => i.featured);
  return <><div className="hero"><div>
      <p className="badges"><span>CSE @ EWU</span><span>100% Merit Scholar</span><span>COP31 Delegate</span></p>
      <h1>MD Solayman Fahad</h1>
      <p><strong>Computer Science and Engineering student at East West University with a 100% Merit Scholarship.</strong></p>
      <pre className="term">{`$ whoami\n> builder · organiser · writer\n$ cat stack.txt\n> C, C++`}</pre>
      <p><IconLink href={`mailto:${EMAIL}`} label="Email" icon="mail" /> <IconLink href="https://www.linkedin.com/in/mdsolaymanfahad/" label="LinkedIn" icon="in" /></p>
    </div><img src="/images/profile.jpg" alt="MD Solayman Fahad" /></div>
    <main><Boxes id="experience" /><Boxes id="leadership" />
      <section id="activities"><h2>activities</h2>
        <Link className="box feature" href={`/activities/${top.slug}`}><img src={top.photos[0]} alt={top.title} /><div><time>{top.date}</time><h3>{top.title}</h3><p>Party Overflow delegation · Frontline Futures 2026</p></div></Link>
        <Slider list={of('activities').filter(i => !i.featured)} /></section>
      <section id="writings"><h2>writings</h2>{data.writings.map(w => <p className="row" key={w.slug}><Link href={`/writings/${w.slug}`}>{w.title}</Link> <time>{w.year}</time></p>)}</section>
      <section id="awards"><h2>awards</h2><div className="two">{AWARDS.map(([ic, t, o, n]) => <article className="box pad" key={t}><span className="medal">{ic}</span><h3>{t}</h3><p>{o}</p><time>{n}</time></article>)}</div></section>
      <section id="education"><h2>education</h2><div className="grid">{EDU.map(([t, o, u]) => <article className="box pad" key={t}><h3>{t}</h3><p>{o}</p>{u && <IconLink href={u} label={`Website: ${o}`} />}</article>)}</div></section>
      <section id="contact"><h2>contact</h2><Copy text={EMAIL} /> <IconLink href="https://www.linkedin.com/in/mdsolaymanfahad/" label="LinkedIn" icon="in" /></section></main></>;
}
