'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Copy } from './ui';
import './booking.css';

// A button that follows the visitor and opens the contact choices.
export default function ContactFloat({ email, linkedin }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    setOpen(false);
    const seen = new Set();
    const io = new IntersectionObserver(entries => {
      for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
      setHidden(seen.size > 0);
    });
    document.querySelectorAll('#contact, footer').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const close = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [open]);
  if (path.startsWith('/admin') || hidden) return null;
  return <div className="contact-float">
    {open && <div className="contact-pop" id="contact-pop">
      <a href={`mailto:${email}`}>Email me</a>
      {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
      <Copy text={email} />
    </div>}
    <button type="button" className="book-float" aria-expanded={open} aria-controls="contact-pop" onClick={() => setOpen(!open)}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg>
      {open ? 'Close' : 'Contact'}
    </button>
  </div>;
}
