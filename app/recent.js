// Newest first, read from the date text: "09/11/2026 to 20/11/2026", "06/2026 to Present", "2025 to 26", "2024".
// Ongoing roles come first. A year without a month sorts after dated entries of that year.
const key = text => {
  const [start, end = start] = String(text).split(' to ');
  const part = s => {
    const n = s.split('/').map(Number);
    const year = n.at(-1) < 100 ? 2000 + n.at(-1) : n.at(-1);
    const month = n.length > 1 ? n.at(-2) : 0;
    const day = n.length > 2 ? n[0] : 0;
    return year * 10000 + month * 100 + day;
  };
  return end === 'Present' ? 100000000 + part(start) : part(end);
};
export const recent = (list, field = 'date') => [...list].sort((a, b) => key(b[field]) - key(a[field]));
