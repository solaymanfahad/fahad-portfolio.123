'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const scroll = () => root.style.setProperty('--p', scrollY / Math.max(1, root.scrollHeight - innerHeight));
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, n) => {
      e.target.animate([{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: n * 70, fill: 'backwards', easing: 'ease-out' });
      io.unobserve(e.target);
    }));
    document.querySelectorAll('.box').forEach(el => io.observe(el));
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', scroll); };
  }, [path]);
  return <div className="progress" />;
}
