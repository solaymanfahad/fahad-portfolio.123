import Link from 'next/link';
import data from '@/data/content.json';
import { EMAIL } from '@/data/site';
import { Copy, Slider } from './ui';
import { Icon, IconLink } from './icons';

const recent = list => [...list].sort((a, b) => b.sort.localeCompare(a.sort));
const of = s => recent(data.items.filter(i => i.section === s));
const LINKEDIN = 'https://www.linkedin.com/in/mdsolaymanfahad/';

const EDU = [
  ['B.Sc. in Computer Science & Engineering', 'East West University', 'Class of 2030', 'https://www.ewubd.edu/'],
  ['Higher Secondary Certificate', 'Government Science College', '2025 · GPA 5.00', 'https://www.gsctd.edu.bd/'],
  ['Secondary School Certificate', 'Ideal School and College', '2023 · GPA 5.00', ''],
];
const AWARDS = [
  { icon: 'cap', title: '100% Merit Scholar', org: 'East West University', note: 'Summer 2026' },
  { icon: 'trophy', title: '2nd Runner-Up (Project Display)', org: '2nd DRMC National Math Summit', note: 'Project: “TrueMedi: A Fake Medicine Detection System” (team project)' },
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
        <p className="lead">Computer Science and Engineering student at East West University with a 100% Merit Scholarship.</p>
        <div className="icons"><IconLink href={`mailto:${EMAIL}`} label="Email" icon="mail" /><IconLink href={LINKEDIN} label="LinkedIn" icon="in" /></div>
      </div>
      <div className="box portrait"><img src="/images/profile.jpg" alt="MD Solayman Fahad" /></div>
      <pre className="box term"><span>$</span>{` whoami\nbuilder · organiser · writer\n`}<span>$</span>{` cat stack.txt\nC, C++`}</pre>
    </div>

    <section id="cop31">
      <Link className="box feature" href={`/activities/${top.slug}`}>
        <img src={top.photos[0]} alt="MD Solayman Fahad, COP31 Youth Delegate" />
        <div><time>{top.date}</time><h2>{top.title}</h2><p>Representing Bangladesh under the Party Overflow delegation, with Frontline Futures 2026 as the pre-COP31 youth consultation.</p><span className="more">Read the full story →</span></div>
      </Link>
    </section>

    <Cards id="experience" />
    <Cards id="leadership" />

    <section id="activities"><h2>activities</h2>
      <Slider list={of('activities').filter(i => !i.featured)} /></section>

    <section id="writings"><h2>writings</h2><div className="box list">{recent(data.writings).map(w =>
      <Link className="row" key={w.slug} href={`/writings/${w.slug}`}><span>{w.title}</span><time>{w.year}</time></Link>)}</div></section>

    <section id="awards"><h2>awards</h2><div className="two">{AWARDS.map(a => <article className="box pad award" key={a.title}>
      <span className="medal"><Icon name={a.icon} size={26} /></span><h3>{a.title}</h3><p>{a.org}</p><time>{a.note}</time></article>)}</div></section>

    <section id="education"><h2>education</h2><div className="grid">{EDU.map(([t, o, n, u]) => <article className="box pad card" key={t}>
      <time>{n}</time><h3>{t}</h3><p>{o}</p>{u && <IconLink href={u} label={`Visit website: ${o}`} />}</article>)}</div></section>

    <section id="contact"><h2>contact</h2><div className="icons"><IconLink href={`mailto:${EMAIL}`} label="Email" icon="mail" /><IconLink href={LINKEDIN} label="LinkedIn" icon="in" /><Copy text={EMAIL} /></div></section>
  </main>;
}
