import Link from 'next/link';
import './globals.css';
import { Theme } from './ui';
import { EMAIL } from '@/data/site';
export const metadata = { title: 'MD Solayman Fahad', description: 'CSE student at East West University with a 100% Merit Scholarship.' };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning>
    <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;700&family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" /><script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} /></head>
    <body>
      <header><Link href="/" className="logo">MD Solayman Fahad</Link>
        <nav>{['cop31','experience','leadership','activities','writings','contact'].map(i => <Link key={i} href={`/#${i}`}>{i}</Link>)}<Link href="/media">media</Link></nav><Theme /></header>
      {children}
      <footer>© 2026 MD Solayman Fahad · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></footer>
    </body></html>;
}
