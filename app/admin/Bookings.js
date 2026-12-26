'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { setBooking } from './actions';

export default function Bookings({ list, error }) {
  const router = useRouter();
  const [status, setStatus] = useState({});
  const [pending, start] = useTransition();
  const change = (id, next) => start(async () => {
    setStatus(await setBooking(id, next).catch(() => ({ error: 'Could not reach the server. Reload this page and try again.' })));
    router.refresh();
  });
  return <section className="bookings"><h2>Upcoming bookings</h2>
    {error && <p className="error">Cannot read bookings: {error}. Run supabase/booking.sql in Supabase.</p>}
    {!error && !list.length && <p>No upcoming bookings.</p>}
    {list.map(b => <div className="row-item" key={b.id}>
      <p><strong>{b.date.split('-').reverse().join('/')} at {b.time}</strong> · {b.status}</p>
      <p>{b.name} · <a href={`mailto:${b.email}`}>{b.email}</a></p>
      {b.topic && <p>{b.topic}</p>}
      <div className="tools">
        {b.status !== 'confirmed' && <button disabled={pending} onClick={() => change(b.id, 'confirmed')}>Confirm</button>}
        <button disabled={pending} onClick={() => confirm('Cancel this booking? Email the person yourself.') && change(b.id, 'cancelled')}>Cancel</button>
      </div>
    </div>)}
    <p role="status" className={status.error ? 'error' : ''}>{status.error ?? status.ok}</p>
  </section>;
}
