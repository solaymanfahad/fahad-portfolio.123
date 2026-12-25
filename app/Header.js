'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { Theme } from './ui';
const LINKS = [['cop31', 'COP31'], ['experience', 'Experience'], ['leadership', 'Leadership'], ['activities', 'Activities'], ['writings', 'Writings'], ['university', 'University'], ['media-highlights', 'Media']];
export default function Header({ children }) {
  const [open, setOpen] = useState(false);
  const cv = useRef(null);
  return <header>
    <Link href="/" className="logo" onClick={() => setOpen(false)}>&lt;fahad /&gt;</Link>
    <nav id="menu" className={open ? 'open' : ''}>{LINKS.map(([id, name]) => <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>{name}</Link>)}</nav>
    <button className="cv-open" onClick={() => { setOpen(false); cv.current.showModal(); }}>View CV</button>
    <Theme />
    <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
    <dialog ref={cv} className="cv" aria-label="Curriculum vitae" onClick={e => e.target === cv.current && cv.current.close()}>
      <div className="cv-bar"><a className="btn" href="/cv.pdf" download="MD-Solayman-Fahad-CV.pdf">Download CV</a><button onClick={() => cv.current.close()}>Close</button></div>
      <div className="cv-body">{children}</div>
    </dialog>
  </header>;
}
