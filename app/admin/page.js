import './admin.css';
import { client, merge, PUBLIC_KEY } from '@/lib/content';
import { getAdmin, ready } from '@/lib/auth';
import Login from './Login';
import Editor from './Editor';
import Bookings from './Bookings';
import { today } from '@/lib/slots';
import { logout } from './actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default async function Page() {
  if (!ready()) return <main className="admin"><h1>Admin</h1><p>Not set up yet. Add these environment variables, then redeploy: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, ADMIN_EMAIL.</p></main>;
  if (!await getAdmin()) return <main className="admin"><h1>Admin sign in</h1><Login /></main>;
  const { data, error } = await client(PUBLIC_KEY).from('site_content').select('key,value');
  const bookings = await client(process.env.SUPABASE_SECRET_KEY.trim()).from('bookings')
    .select('*').neq('status', 'cancelled').gte('date', today()).order('date').order('time');
  return <main className="admin">
    <div className="admin-head"><h1>Edit site</h1><form action={logout}><button className="ghost">Sign out</button></form></div>
    {error
      ? <p className="error">Cannot read the database: {error.message}. Check that supabase/schema.sql was run and the project is not paused.</p>
      : <Editor initial={merge(data)} stored={data.map(r => r.key)} />}
    <Bookings list={bookings.data ?? []} error={bookings.error?.message} />
  </main>;
}
