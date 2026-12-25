import { FACEBOOK, YOUTUBE, NEWSPAPERS } from '@/data/media';
import { IconLink } from '../icons';
export default function Media() {
  const groups = [['Newspapers', 'news', NEWSPAPERS], ['Facebook', 'fb', FACEBOOK], ['YouTube', 'yt', YOUTUBE]];
  return <section id="media-highlights"><h2>Media highlights</h2>{groups.map(([name, icon, list]) => <div key={name}><h3 className="group">{name}</h3>
    <div className="grid">{list.length ? list.map(m => <article className="box pad" key={m.url}><h3>{m.title}</h3><p>{m.caption}</p><IconLink href={m.url} label={`Open: ${m.title}`} icon={icon} /></article>) : <article className="box pad">Coming soon</article>}</div></div>)}</section>;
}
