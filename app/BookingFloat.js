'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './booking.css';

// A button that follows the visitor. It hides on /admin and while the booking section or footer is on screen.
export default function BookingFloat() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const seen = new Set();
    const io = new IntersectionObserver(entries => {
      for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
      setHidden(seen.size > 0);
    });
    document.querySelectorAll('#book, footer').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  if (!process.env.NEXT_PUBLIC_CAL_LINK || path.startsWith('/admin') || hidden) return null;
  return <Link className="book-float" href="/#book">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" /></svg>
    Book a session
  </Link>;
}
