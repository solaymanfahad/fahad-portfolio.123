import './globals.css';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
const sans = Inter({ subsets: ['latin'], variable: '--sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--mono' });
const display = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--display' });
import Header from './Header';
import CV from './CV';
import Motion from './motion';
import BookingFloat from './BookingFloat';
import ContactFloat from './ContactFloat';
import { getBookingMode } from '@/lib/booking-mode';
import { getContent } from '@/lib/content';
export async function generateMetadata() {
  const { settings } = await getContent();
  return { title: settings.name, description: settings.description };
}
export const viewport = { width: 'device-width', initialScale: 1 };
export default async function Layout({ children }) {
  const { settings } = await getContent();
  return <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} /></head>
    <body><Motion />
      <Header><CV /></Header>
      {children}
      <BookingFloat show={Boolean(await getBookingMode())} />
      <ContactFloat email={settings.email} linkedin={settings.linkedin} />
      <footer>© 2026 {settings.name} · <a href={`mailto:${settings.email}`}>{settings.email}</a></footer>
    </body></html>;
}
