import Link from 'next/link';
import data from '@/data/content.json';
import { EMAIL } from '@/data/site';
import { Copy, Slider } from './ui';
import { Icon, IconLink } from './icons';
import { recent } from './recent';
import Media from './media/Media';
import Booking from './Booking';

const of = s => recent(data.items.filter(i => i.section === s));
const LINKEDIN = 'https://www.linkedin.com/in/mdsolaymanfahad/';
const EDU = [
  ['B.Sc. in Computer Science & Engineering', 'East West University', 'Class of 2030', 'https://www.ewubd.edu/'],
  ['Higher Secondary Certificate', 'Government Science College', '2025 · GPA 5.00', 'https://www.gsctd.edu.bd/'],
  ['Secondary School Certificate', 'Ideal School and College', '2023 · GPA 5.00', ''],
];
const AWARDS = [
  ['cap', '100% Merit Scholar', 'East West University', 'Summer 2026'],
  ['trophy', '2nd Runner-Up (Project Display)', '2nd DRMC National Math Summit', 'Project: “TrueMedi: A Fake Medicine Detection System” (team project)'],
];

function Cards({ id }) {
  return <section id={id}><h2>{id}</h2><div className="grid">{of(id).map(i => <article className="box pad card" key={i.slug}>
    <time>{i.date}</time>
    <h3><Link className="stretch" href={`/${id}/${i.slug}`}>{i.title}</Link></h3>
    {i.link && <IconLink href={i.link} label={`Visit website: ${i.title}`} />}
  </article>)}</div></section>;
}

export default function Home() {
  const top = data.items.find(i => i.featured);
  return <main>
    <div className="hero">
      <div className="box intro">
        <p className="badges"><span>CSE @ EWU</span><span>100% Merit Scholar</span></p>
        <h1>MD Solayman Fahad</h1>
        <p className="lead">Computer Science and Engineering student at East West University. Associate Director at Earth’s Ants and Chief Operating Officer at Scholars Cafe.</p>
        <div className="icons"><a className="btn" href="#experience">View experience</a><IconLink href={`mailto:${EMAIL}`} label="Email" icon="mail" /><IconLink href={LINKEDIN} label="LinkedIn" icon="in" /></div>
      </div>
      <div className="box portrait"><img src="/images/profile.jpg" alt="MD Solayman Fahad" /></div>
      <pre className="box term"><span>$</span>{` whoami\nbuilder · organiser · writer\n`}<span>$</span>{` cat stack.txt\nC, C++`}</pre>
    </div>

    <section id="cop31">
      <Link className="box feature" href={`/activities/${top.slug}`}>
        <img src={top.photos[0]} alt="MD Solayman Fahad, COP31 Youth Delegate" />
        <div><time>{top.date}</time><h2>{top.title}</h2><p>Bangladesh delegation, Party Overflow category.</p><span className="more">Read the full story →</span></div>
      </Link>
    </section>

    <Cards id="experience" />
    <Cards id="leadership" />

    <section id="activities"><h2>activities</h2><Slider list={of('activities').filter(i => !i.featured)} /></section>

    <section id="writings"><h2>writings</h2><div className="box list">{recent(data.writings, 'year').map(w =>
      <Link className="row" key={w.slug} href={`/writings/${w.slug}`}><span>{w.title}</span><time>{w.year}</time></Link>)}</div></section>

    <section id="university"><h2>University memories</h2><div className="grid"><Link className="box pad" href="/university/first-teacher"><h3>My First CSE Teacher</h3><p>East West University · CSE103</p></Link></div></section>

    <Media />

    <section id="awards"><h2>awards</h2><div className="two">{AWARDS.map(([ic, t, o, n]) => <article className="box pad award" key={t}>
      <span className="medal"><Icon name={ic} size={26} /></span><h3>{t}</h3><p>{o}</p><time>{n}</time></article>)}</div></section>

    <section id="education"><h2>education</h2><div className="grid">{EDU.map(([t, o, n, u]) => <article className="box pad card" key={t}>
      <time>{n}</time><h3>{t}</h3><p>{o}</p>{u && <IconLink href={u} label={`Visit website: ${o}`} />}</article>)}</div></section>

    <Booking />
    <section id="contact"><h2>contact</h2><div className="icons"><IconLink href={`mailto:${EMAIL}`} label="Email" icon="mail" /><IconLink href={LINKEDIN} label="LinkedIn" icon="in" /><Copy text={EMAIL} /></div></section>
  </main>;
}
