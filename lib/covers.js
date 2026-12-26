// The short playlist IDs get no thumbnail from the playlist player, so their card
// uses the second video as the cover. The list is read from YouTube's public feed.
// Covers picked by hand: playlist ID to video ID.
const CHOSEN = { PLBWjc1GVzzpc: 'O6t_lPr_jRs', PLDYJ17LQTBiQ: 'HDSlMmiXv-k' };

export async function withCover(id) {
  if (CHOSEN[id]) return `https://www.youtube.com/watch?v=${CHOSEN[id]}&list=${id}`;
  if (id.includes('/') || id.length >= 18) return id;
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${id}`, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return id;
    const videos = [...(await res.text()).matchAll(/<yt:videoId>([\w-]+)<\/yt:videoId>/g)];
    return videos[1] ? `https://www.youtube.com/watch?v=${videos[1][1]}&list=${id}` : id;
  } catch { return id; }
}
