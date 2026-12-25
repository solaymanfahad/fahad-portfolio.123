'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from './icons';
export function Theme() {
  return <button aria-label="Toggle dark mode" onClick={() => {
    const d = document.documentElement.classList.toggle('dark');
    try { localStorage.theme = d ? 'dark' : 'light'; } catch {}
  }} className="ic"><Icon name="sun" /></button>;
}
export function Copy({ text }) {
  const [done, set] = useState(false);
  return <button className="btn" onClick={() => navigator.clipboard.writeText(text).then(() => set(true))}>{done ? 'Copied' : 'Copy email address'}</button>;
}
export function Gallery({ photos, title }) {
  const d = useRef(null);
  const [src, set] = useState(null);
  return <>
    <div className="photos">{photos.map(p => <button key={p} onClick={() => { set(p); d.current.showModal(); }}><img src={p} alt={title} loading="lazy" /></button>)}</div>
    <dialog ref={d} onClick={() => d.current.close()}>{src && <img src={src} alt={title} />}<p>Click to close</p></dialog>
  </>;
}
export function Slider({ list }) {
  const r = useRef(null);
  const go = n => r.current.scrollBy({ left: n * r.current.clientWidth * 0.8, behavior: 'smooth' });
  return <>
    <div className="arrows"><button aria-label="Previous" onClick={() => go(-1)}>←</button><button aria-label="Next" onClick={() => go(1)}>→</button></div>
    <div className="slider" ref={r}>{list.map(a => <Link className="box" key={a.slug} href={`/activities/${a.slug}`}>
      <img src={a.photos[0]} alt="" loading="lazy" /><div className="pad"><time>{a.date}</time><h3>{a.title}</h3></div></Link>)}</div>
  </>;
}
