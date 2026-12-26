import { getContent } from '@/lib/content';
import { withCover } from '@/lib/covers';
import { Icon } from '../icons';
import YouTube from '../YouTube';
export default async function Media() {
  const { media, settings } = await getContent();
  const playlists = await Promise.all(settings.playlists.map(withCover));
  const groups = [['Newspapers', 'news', media.newspapers], ['Facebook', 'fb', media.facebook]];
  return <section id="media-highlights"><h2>Media highlights</h2>{groups.map(([name, icon, list]) => <div key={name}><h3 className="group">{name}</h3>
    <div className="grid">{list.length ? list.map(m => <a className="box pad media" key={m.url} href={m.url} target="_blank" rel="noopener noreferrer">{m.image && <img src={m.image} alt="" loading="lazy" referrerPolicy="no-referrer" />}<h3>{m.title}</h3><p>{m.caption}</p><span className="ic"><Icon name={icon} /></span></a>) : <article className="box pad">Coming soon</article>}</div></div>)}
    <h3 className="group">YouTube</h3><YouTube linked items={[...media.youtube, ...playlists.map((url, n) => ({ url, title: `Playlist ${n + 1}` }))]} /></section>;
}
