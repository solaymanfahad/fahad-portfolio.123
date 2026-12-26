// Accepts a playlist ID, a playlist link, or a single video link.
const embed = value => {
  if (!value.includes('/')) return `https://www.youtube.com/embed/videoseries?list=${value}`;
  const url = new URL(value);
  const list = url.searchParams.get('list');
  const video = url.searchParams.get('v') || (url.hostname === 'youtu.be' && url.pathname.slice(1));
  // A video inside a playlist shows that video's thumbnail and plays on through the list.
  if (video && list) return `https://www.youtube.com/embed/${video}?list=${list}`;
  return video ? `https://www.youtube.com/embed/${video}` : `https://www.youtube.com/embed/videoseries?list=${list}`;
};
// The public page that a card opens.
const page = src => src.includes('videoseries') ? `https://www.youtube.com/playlist?list=${src.split('list=')[1]}` : `https://www.youtube.com/watch?v=${src.split('/embed/')[1].replace('?', '&')}`;
// With `linked`, the whole card opens YouTube. Without it, the player works in place.
export default function YouTube({ items, linked }) {
  return <div className="vgrid">{items.map((m, n) => <article className="box" key={m.url}>
    <iframe src={embed(m.url)} title={m.title || `Playlist ${n + 1}`} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
    <h3>{m.title || `Playlist ${n + 1}`}</h3>
    {linked && <a className="cover" href={page(embed(m.url))} target="_blank" rel="noopener noreferrer" aria-label={`Open on YouTube: ${m.title || `Playlist ${n + 1}`}`} />}</article>)}</div>;
}
