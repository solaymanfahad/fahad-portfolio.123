import Link from 'next/link';
import './globals.css';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
const sans = Geist({ subsets: ['latin'], variable: '--sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--mono' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--serif' });
import { Theme } from './ui';
import Motion from './motion';
import { EMAIL } from '@/data/site';
export const metadata = { title: 'MD Solayman Fahad', description: 'CSE student at East West University with a 100% Merit Scholarship.' };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Layout({ children }) {
  return <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} /></head>
    <body><Motion />
      <header><Link href="/" className="logo">MD Solayman Fahad</Link>
        <nav>{['experience','leadership','activities','writings','university','media-highlights','contact'].map(i => <Link key={i} href={`/#${i}`}>{i}</Link>)}</nav><Theme /></header>
      {children}
      <footer>© 2026 MD Solayman Fahad · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></footer>
    </body></html>;
}
