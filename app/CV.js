import { CV_TEXT } from '@/data/cv';
export default function CV() {
  if (CV_TEXT.trim()) return <pre className="cv-text">{CV_TEXT.trim()}</pre>;
  // Pages of public/cv.pdf as images. Recreate them when you replace the PDF.
  return <>{[1, 2, 3, 4].map(n => <img className="cv-page" key={n} src={`/cv/page-${n}.png`} alt={`CV page ${n} of 4`} loading="lazy" />)}</>;
}
