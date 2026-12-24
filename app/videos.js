import { PLAYLISTS } from '@/data/site';
// Reads each playlist's public feed at build time (up to 15 videos each); refreshes daily
async function feed(id) {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${id}`, { next: { revalidate: 86400 } });
    if (!res.ok) return [];
    return [...(await res.text()).matchAll(/<yt:videoId>(.*?)<\/yt:videoId>[\s\S]*?<title>(.*?)<\/title>/g)].map(m => ({ id: m[1], title: m[2].replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'") }));
  } catch { return []; }
}
export default async function Videos() {
  const lists = await Promise.all(PLAYLISTS.map(feed));
  return <section><h2>Videos</h2>{lists.map((v, n) => v.length
    ? <div className="grid" key={n}>{v.map(x => <a className="box" key={x.id} href={`https://youtu.be/${x.id}`} target="_blank" rel="noreferrer"><img src={`https://i.ytimg.com/vi/${x.id}/hqdefault.jpg`} alt="" /><h3>{x.title}</h3></a>)}</div>
    : <iframe key={n} title={`Playlist ${n + 1}`} src={`https://www.youtube.com/embed/videoseries?list=${PLAYLISTS[n]}`} allowFullScreen />)}</section>;
}
