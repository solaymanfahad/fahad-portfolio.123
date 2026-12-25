import Link from 'next/link';
import './globals.css';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
const sans = Inter({ subsets: ['latin'], variable: '--sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--mono' });
const display = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--display' });
import { Theme } from './ui';
import Motion from './motion';
import { EMAIL } from '@/data/site';
export const metadata = { title: 'MD Solayman Fahad', description: 'CSE student at East West University with a 100% Merit Scholarship.' };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Layout({ children }) {
  return <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} /></head>
    <body><Motion />
      <header><Link href="/" className="logo">MD Solayman Fahad</Link>
        <nav>{['cop31','experience','leadership','activities','writings','university','media-highlights','contact'].map(i => <Link key={i} href={`/#${i}`}>{i}</Link>)}</nav><Theme /></header>
      {children}
      <footer>© 2026 MD Solayman Fahad · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></footer>
    </body></html>;
}
