// Set NEXT_PUBLIC_CAL_LINK in Vercel (e.g. https://cal.com/your-name/30min) to show this section
export default function Booking() {
  const link = process.env.NEXT_PUBLIC_CAL_LINK;
  if (!link) return null;
  return <section id="book"><h2>Book a session</h2><p>Pick a time that suits you.</p><p><a className="btn" href={link} target="_blank" rel="noopener noreferrer">Let’s talk</a></p></section>;
}
