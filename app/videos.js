import { getContent } from '@/lib/content';
import YouTube from './YouTube';
// Reads each playlist's public feed at build time (up to 15 videos each); refreshes daily
async function feed(id) {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${id}`, { next: { revalidate: 86400 } });
    if (!res.ok) return [];
    return [...(await res.text()).matchAll(/<yt:videoId>(.*?)<\/yt:videoId>[\s\S]*?<title>(.*?)<\/title>/g)].map(m => ({ url: `https://youtu.be/${m[1]}`, title: m[2].replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'") }));
  } catch { return []; }
}
export default async function Videos() {
  const { playlists } = (await getContent()).settings;
  const lists = await Promise.all(playlists.map(feed));
  // A playlist whose feed cannot be read is embedded whole. A video in two playlists shows once.
  const items = lists.flatMap((v, n) => v.length ? v : [{ url: playlists[n], title: `Playlist ${n + 1}` }]);
  return <section><h2>Videos</h2><YouTube items={[...new Map(items.map(i => [i.url, i])).values()]} /></section>;
}
