import Link from 'next/link';
import data from '@/data/content.json';
import { EMAIL } from '@/data/site';
import { Copy, Slider } from './ui';
import { IconLink } from './icons';
import Media from './media/Media';
import Booking from './Booking';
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
  ['100% Merit Scholar', 'East West University', 'Summer 2026'],
  ['2nd Runner-Up (Project Display)', '2nd DRMC National Math Summit', 'Project: “TrueMedi: A Fake Medicine Detection System” (team project)'],
];
export default function Home() {
  const top = data.items.find(i => i.featured);
  return <><div className="hero"><div>
      <h1>MD Solayman Fahad</h1>
      <p className="sub">Computer Science and Engineering<br />East West University</p>
      <p>100% Merit Scholar. Associate Director at Earth’s Ants and Chief Operating Officer at Scholars Cafe.</p>
      <p><a className="btn" href="#experience">View experience</a></p>
      <p><IconLink href={`mailto:${EMAIL}`} label="Email" icon="mail" /> <IconLink href="https://www.linkedin.com/in/mdsolaymanfahad/" label="LinkedIn" icon="in" /></p>
    </div><img src="/images/profile.jpg" alt="MD Solayman Fahad" /></div>
    <main><Boxes id="experience" /><Boxes id="leadership" />
      <section id="activities"><h2>activities</h2>
        <Link className="box feature" href={`/activities/${top.slug}`}><span className="pair">{top.photos.map(p => <img key={p} src={p} alt={top.title} />)}</span><div><h3>{top.title}</h3><time>{top.date}</time><p>Bangladesh delegation · Party Overflow</p></div></Link>
        <Slider list={of('activities').filter(i => !i.featured)} /></section>
      <section id="writings"><h2>writings</h2>{data.writings.map(w => <p className="row" key={w.slug}><Link href={`/writings/${w.slug}`}>{w.title}</Link> <time>{w.year}</time></p>)}</section>
      <section id="university"><h2>University memories</h2><p>Reflections on university life.</p><div className="grid"><Link className="box pad" href="/university/first-teacher"><h3>My First CSE Teacher</h3><p>East West University · CSE103</p></Link></div></section>
      <Media />
      <section id="awards"><h2>awards</h2><div className="two">{AWARDS.map(([t, o, n]) => <article className="box pad" key={t}><h3>{t}</h3><p>{o}</p><time>{n}</time></article>)}</div></section>
      <section id="education"><h2>education</h2><div className="grid">{EDU.map(([t, o, u]) => <article className="box pad" key={t}><h3>{t}</h3><p>{o}</p>{u && <IconLink href={u} label={`Website: ${o}`} />}</article>)}</div></section>
      <Booking />
      <section id="contact"><h2>contact</h2><Copy text={EMAIL} /> <IconLink href="https://www.linkedin.com/in/mdsolaymanfahad/" label="LinkedIn" icon="in" /></section></main></>;
}
