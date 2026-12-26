'use client';
import { startTransition, useActionState, useEffect, useState } from 'react';
import { book, getSlots } from './booking-actions';

const nice = date => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const dmy = date => date.split('-').reverse().join('/');

export default function BookingPicker() {
  const [open, setOpen] = useState(false);
  const [slots, setSlots] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [state, action, pending] = useActionState(book, {});

  const load = () => {
    setSlots(null);
    getSlots().then(setSlots).catch(() => setSlots({ error: 'Could not load times. Reload the page and try again.' }));
  };
  useEffect(() => { if (state.taken) { setTime(''); load(); } }, [state]);

  if (!open) return <button type="button" className="book-cta" onClick={() => { setOpen(true); load(); }}>Let’s talk <span aria-hidden="true">→</span></button>;
  if (state.ok) return <div className="book-panel" role="status"><h3>Request received</h3><p>{dmy(state.ok.date)} at {state.ok.time}, Bangladesh time. I will email you to confirm.</p></div>;

  const day = slots?.days?.find(d => d.date === date);
  return <div className="book-panel">
    {state.error && <p className="book-error" role="alert">{state.error}</p>}
    {!slots && <p>Loading free times…</p>}
    {slots?.error && <p className="book-error" role="alert">{slots.error}</p>}
    {slots?.days?.length === 0 && <p>No free times in the next two weeks. Please email me instead.</p>}
    {slots?.days?.length > 0 && <form onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); startTransition(() => action(data)); }}>
      <fieldset><legend>Choose a day</legend>{slots.days.map(d => <button type="button" key={d.date} aria-pressed={date === d.date} onClick={() => { setDate(d.date); setTime(''); }}>{nice(d.date)}</button>)}</fieldset>
      {day && <fieldset><legend>Choose a time (Bangladesh time, UTC+6)</legend>{day.times.map(t => <button type="button" key={t} aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}</fieldset>}
      {day && time && <>
        <input type="hidden" name="date" value={date} /><input type="hidden" name="time" value={time} />
        <label>Name<input name="name" required maxLength={80} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
        <label>Topic (optional)<textarea name="topic" rows={3} maxLength={500} /></label>
        <input className="book-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <p className="book-note">Your name and email are used only to arrange this session.</p>
        <button className="book-send" disabled={pending}>{pending ? 'Sending…' : 'Request this time'}</button>
      </>}
    </form>}
  </div>;
}
