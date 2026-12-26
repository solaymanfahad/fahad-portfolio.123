'use client';
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ICONS, SECTIONS, TEMPLATES } from '@/lib/validate';
import { save, seed, upload } from './actions';

const TABS = [['items', 'Experience and activities'], ['writings', 'Writings'], ['settings', 'Site text'], ['media', 'Media'], ['memories', 'University memories'], ['booking', 'Free times']];
const IMAGE = ['image', 'photo', 'photos', 'avatar'];
const LONG = ['body', 'lead', 'description', 'quote', 'beforeText', 'caption'];
const label = name => name.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
const blank = v => structuredClone(v ?? '');
// The University memories tab also holds the first teacher story, which is stored separately.
const keysOf = tab => tab === 'memories' ? ['teacher', 'memories'] : [tab];

function Upload({ onDone }) {
  const [status, set] = useState('');
  return <label className="upload">Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return set('Larger than 4 MB');
    set('Uploading…');
    const form = new FormData();
    form.set('file', file);
    const result = await upload(form).catch(() => ({ error: 'Upload failed' }));
    if (result.url) onDone(result.url);
    set(result.error ?? 'Uploaded');
  }} /><span>{status}</span></label>;
}

// One editor for every kind of value: text, tick box, list or group of fields.
function Field({ name, value, onChange }) {
  if (typeof value === 'boolean') return <label className="check"><input type="checkbox" checked={value} onChange={e => onChange(e.target.checked)} />{label(name)}</label>;
  if (typeof value === 'string') {
    if (name === 'section' || name === 'icon') return <label>{label(name)}<select value={value} onChange={e => onChange(e.target.value)}>{(name === 'icon' ? ICONS : SECTIONS).map(o => <option key={o}>{o}</option>)}</select></label>;
    const long = LONG.includes(name) || value.includes('\n') || value.length > 80;
    return <div className="field">
      <label>{label(name)}{long && !IMAGE.includes(name)
        ? <textarea value={value} rows={Math.min(14, Math.max(2, Math.ceil(value.length / 70)))} onChange={e => onChange(e.target.value)} />
        : <input value={value} onChange={e => onChange(e.target.value)} />}</label>
      {IMAGE.includes(name) && <div className="image">{value && <img src={value} alt="" referrerPolicy="no-referrer" />}<Upload onDone={onChange} /></div>}
    </div>;
  }
  if (Array.isArray(value)) return <List name={name} value={value} onChange={onChange} />;
  return <div className="group-fields">{Object.entries(value).map(([k, v]) => <Field key={k} name={k} value={v} onChange={next => onChange({ ...value, [k]: next })} />)}</div>;
}

function List({ name, value, onChange }) {
  const move = (from, to) => { const next = [...value]; next.splice(to, 0, ...next.splice(from, 1)); onChange(next); };
  return <fieldset><legend>{label(name)}</legend>
    {value.map((v, n) => {
      const tools = <div className="tools">
        <button type="button" disabled={n === 0} onClick={() => move(n, n - 1)}>Move up</button>
        <button type="button" disabled={n === value.length - 1} onClick={() => move(n, n + 1)}>Move down</button>
        <button type="button" onClick={() => confirm('Remove this entry?') && onChange(value.filter((_, i) => i !== n))}>Remove</button>
      </div>;
      const field = <Field name={name} value={v} onChange={next => onChange(value.map((x, i) => i === n ? next : x))} />;
      return typeof v === 'object'
        ? <details key={n}><summary>{v.title || v.label || v.value || `New entry ${n + 1}`}</summary>{field}{tools}</details>
        : <div className="row-item" key={n}>{field}{tools}</div>;
    })}
    <button type="button" className="ghost" onClick={() => {
      const entry = blank(TEMPLATES[name]);
      // A ready-made page address, so a title is all a new memory needs.
      if (name === 'memories') entry.slug = `memory-${Date.now().toString(36)}`;
      onChange([...value, entry]);
    }}>Add to {label(name).toLowerCase()}</button>
  </fieldset>;
}

export default function Editor({ initial, stored }) {
  const router = useRouter();
  const [content, setContent] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [tab, setTab] = useState('items');
  const [status, setStatus] = useState({});
  const [preview, setPreview] = useState(0);
  const [pending, start] = useTransition();
  const changed = key => JSON.stringify(content[key]) !== JSON.stringify(saved[key]);
  const tabChanged = key => keysOf(key).some(changed);
  const dirty = TABS.some(([key]) => tabChanged(key));

  useEffect(() => {
    if (!dirty) return;
    const warn = e => e.preventDefault();
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, [dirty]);

  const run = (action, after) => start(async () => {
    const result = await action().catch(() => ({ error: 'Could not reach the server. Reload this page and try again.' }));
    setStatus(result);
    if (result.ok) { after?.(); setPreview(p => p && p + 1); router.refresh(); }
  });
  const publish = () => run(async () => {
    let result = {};
    for (const key of keysOf(tab).filter(changed)) {
      const value = content[key];
      result = await save(key, value);
      if (result.error) break;
      setSaved(s => ({ ...s, [key]: value }));
    }
    return result;
  });
  const edit = key => next => setContent(c => ({ ...c, [key]: next }));

  return <>
    {TABS.some(([key]) => !['memories', 'booking'].includes(key) && !stored.includes(key)) && <div className="box pad seed"><p>The database does not have all your content yet. Copy the current site content into it once.</p>
      <button className="btn" disabled={pending} onClick={() => run(seed)}>Seed content</button></div>}
    <div className="tabs">{TABS.map(([key, name]) => <button key={key} aria-pressed={tab === key} onClick={() => { setTab(key); setStatus({}); }}>{name}{tabChanged(key) ? ' •' : ''}</button>)}</div>
    {tab === 'booking' && <p>For each day, add the times you are free, as 24-hour HH:MM in Bangladesh time (17:00 means 5 pm). Each slot is 30 minutes. Once any time is saved, the site uses its own booking form instead of Cal.com.</p>}
    {tab === 'memories' && <details><summary>{content.teacher.heading}</summary><Field name="teacher" value={content.teacher} onChange={edit('teacher')} /></details>}
    <Field key={tab} name={tab} value={content[tab]} onChange={edit(tab)} />
    <div className="savebar">
      <button className="btn" disabled={pending || !tabChanged(tab)} onClick={publish}>{pending ? 'Working…' : 'Save & Publish'}</button>
      <button className="ghost" onClick={() => setPreview(p => p ? 0 : 1)}>{preview ? 'Hide preview' : 'Show preview'}</button>
      <span role="status" className={status.error ? 'error' : ''}>{status.error ?? status.ok ?? (tabChanged(tab) ? 'Not saved yet' : '')}</span>
    </div>
    {preview > 0 && <iframe key={preview} className="preview" src="/" title="Preview of the published site" />}
  </>;
}
