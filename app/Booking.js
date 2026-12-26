import './booking.css';

// Set NEXT_PUBLIC_CAL_LINK in Vercel (e.g. https://cal.com/your-name/30min) to show this section
export default function Booking() {
  const link = process.env.NEXT_PUBLIC_CAL_LINK;
  if (!link) return null;
  return <section id="book">
    <div className="box book">
      <div className="book-text">
        <h2>Book a session</h2>
        <p>Pick a time that suits you and let’s have a conversation.</p>
        <a className="book-cta" href={link} target="_blank" rel="noopener noreferrer">Let’s talk <span aria-hidden="true">→</span></a>
      </div>
      {/* Decoration only: it does not show real availability */}
      <div className="book-cal" aria-hidden="true">
        <div className="book-cal-bar"><i /><i /></div>
        <div className="book-days">{Array.from({ length: 28 }, (_, n) => <i key={n} style={{ '--n': n % 7 + Math.floor(n / 7) }} />)}</div>
        <span className="book-tick">✓</span>
      </div>
    </div>
  </section>;
}
