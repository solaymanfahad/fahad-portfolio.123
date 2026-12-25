import { EMAIL } from '@/data/site';
import { LINKEDIN } from '@/data/profile';
import { IconLink } from './icons';
import CVButton from './CVButton';

const S = ({ children }) => <span className="str">&apos;{children}&apos;</span>;
const K = ({ children }) => <span className="key">{children}</span>;
const STATS = [
  ['100%', 'Merit scholarship at East West University'],
  ['COP31', 'Delegate, Bangladesh delegation'],
  ['25+', 'Educational products at Scholars Cafe'],
  ['1M+', 'Facebook content views from campaigns'],
];

export default function Hero() {
  return <div className="hero">
    <div className="hero-text">
      <img className="avatar" src="/images/profile-square.jpg" alt="MD Solayman Fahad" width="128" height="128" />
      <h1>MD Solayman Fahad</h1>
      <p className="role">Computer Science and Engineering student</p>
      <p className="lead">I study at East West University, work as Chief Operating Officer at Scholars Cafe and serve as Associate Director at Earth’s Ants.</p>
      <div className="icons">
        <a className="btn" href="#experience">View experience</a><CVButton />
        <IconLink href={`mailto:${EMAIL}`} label="Email" icon="mail" /><IconLink href={LINKEDIN} label="LinkedIn" icon="in" />
      </div>
    </div>
    <div className="editor">
      <div className="editor-bar"><i /><i /><i /><span>fahad.js</span></div>
      <pre><code>
<K>const</K> fahad = {'{'}{'\n'}
{'  '}studies: <S>CSE at EWU</S>,{'\n'}
{'  '}languages: [<S>C</S>, <S>C++</S>],{'\n'}
{'  '}roles: [{'\n'}
{'    '}<S>COO, Scholars Cafe</S>,{'\n'}
{'    '}<S>Associate Director, Earth’s Ants</S>,{'\n'}
{'  '}],{'\n'}
{'  '}interests: [<S>mathematics</S>, <S>storytelling</S>],{'\n'}
{'}'};
      </code></pre>
    </div>
    <dl className="stats">{STATS.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
  </div>;
}
