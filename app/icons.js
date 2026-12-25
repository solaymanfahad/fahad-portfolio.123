const P = {
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
  fb: 'M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  yt: 'M3 7h18v10H3zM10 9l5 3-5 3z',
  news: 'M4 5h16v14H4zM8 9h8M8 13h8',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  in: 'M5 9v10M5 5v.01M11 19V9m0 4c0-5 8-5 8 0v6',
  cap: 'M2 9l10-5 10 5-10 5-10-5zM6 11.5V16c3 2.7 9 2.7 12 0v-4.5M22 9v5',
  trophy: 'M8 4h8v6a4 4 0 01-8 0V4zM8 6H4c0 3 1.5 4.5 4 4.5M16 6h4c0 3-1.5 4.5-4 4.5M12 14v4M8 20h8',
};
export function Icon({ name, size = 18 }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[name]} /></svg>;
}
export function IconLink({ href, label, icon = 'external' }) {
  const web = href.startsWith('http');
  return <a className="ic" href={href} {...(web && { target: '_blank', rel: 'noopener noreferrer' })} aria-label={label} title={label}><Icon name={icon} /></a>;
}
