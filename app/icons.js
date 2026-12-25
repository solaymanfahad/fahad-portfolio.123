const P = {
  fb: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  yt: 'M3 7h18v10H3zM10 9l5 3-5 3z',
  news: 'M4 5h16v14H4zM8 9h8M8 13h8',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  in: 'M5 9v10M5 5v.01M11 19V9m0 4c0-5 8-5 8 0v6',
};
export function IconLink({ href, label, icon = 'globe' }) {
  return <a className="ic" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d={P[icon]} /></svg></a>;
}
