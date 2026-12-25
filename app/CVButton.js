'use client';
export default function CVButton() {
  return <button className="ghost" onClick={() => document.querySelector('dialog.cv')?.showModal()}>View CV</button>;
}
