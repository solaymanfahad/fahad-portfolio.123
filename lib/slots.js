// Booking times are Bangladesh time (UTC+6, no daylight saving).
export const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const OFFSET = 6 * 3600e3;
const NOTICE = 2 * 3600e3;
const AHEAD = 14;

export const today = (now = Date.now()) => new Date(now + OFFSET).toISOString().slice(0, 10);
export const hasTimes = booking => DAYS.some(d => booking?.[d]?.length);

// Free slots for the next two weeks. taken is a list of { date, time }.
export function openSlots(booking, taken, now = Date.now()) {
  const busy = new Set(taken.map(t => `${t.date} ${t.time}`));
  const out = [];
  for (let n = 0; n < AHEAD; n++) {
    const date = today(now + n * 86400e3);
    const day = DAYS[new Date(`${date}T00:00:00Z`).getUTCDay()];
    const times = [...new Set(booking[day] ?? [])].sort()
      .filter(t => Date.parse(`${date}T${t}:00+06:00`) - now >= NOTICE && !busy.has(`${date} ${t}`));
    if (times.length) out.push({ date, times });
  }
  return out;
}
