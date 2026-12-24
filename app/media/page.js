import { MEDIA } from '@/data/site';
import { IconLink } from '../icons';
export default function Media() {
  return <main className="detail"><h1>Media highlights</h1>{MEDIA.map(m => <p className="row" key={m.url}>{m.title} <IconLink href={m.url} label={`Read: ${m.title}`} /></p>)}</main>;
}
