import { IconLink } from './icons';
import CVButton from './CVButton';

const S = ({ children }) => <span className="str">&apos;{children}&apos;</span>;
const K = ({ children }) => <span className="key">{children}</span>;
const Inline = ({ list }) => list.map((v, n) => <span key={n}>{n > 0 && ', '}<S>{v}</S></span>);
export default function Hero({ settings }) {
  return <div className="hero">
    <div className="hero-text">
      <img className="avatar" src={settings.avatar} alt={settings.name} width="128" height="128" />
      <h1>{settings.name}</h1>
      <p className="role">{settings.role}</p>
      <p className="lead">{settings.lead}</p>
      <div className="icons">
        <a className="btn" href="#experience">View experience</a><CVButton />
        <IconLink href={`mailto:${settings.email}`} label="Email" icon="mail" /><IconLink href={settings.linkedin} label="LinkedIn" icon="in" />
      </div>
    </div>
    <div className="editor">
      <div className="editor-bar"><i /><i /><i /><span>fahad.js</span></div>
      <pre><code>
<K>const</K> fahad = {'{'}{'\n'}
{'  '}studies: <S>{settings.codeStudies}</S>,{'\n'}
{'  '}languages: [<Inline list={settings.codeLanguages} />],{'\n'}
{'  '}roles: [{'\n'}
{settings.codeRoles.map((r, n) => <span key={n}>{'    '}<S>{r}</S>,{'\n'}</span>)}
{'  '}],{'\n'}
{'  '}interests: [<Inline list={settings.codeInterests} />],{'\n'}
{'}'};
      </code></pre>
    </div>
    <dl className="stats">{settings.stats.map(({ value: n, label: t }) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
  </div>;
}
