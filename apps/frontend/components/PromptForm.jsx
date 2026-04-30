import { useState } from 'react';

export default function PromptForm({ onStarted }) {
  const [form, setForm] = useState({ prompt: '', durationSeconds: 30, aspectRatio: '16:9', style: 'cinematic' });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    onStarted(data);
    setBusy(false);
  }

  return <form onSubmit={submit}>
    <textarea placeholder='Describe your video story...' value={form.prompt} onChange={(e) => setForm({ ...form, prompt: e.target.value })} required />
    <input type='number' min='1' max='90' value={form.durationSeconds} onChange={(e) => setForm({ ...form, durationSeconds: Number(e.target.value) })} />
    <select value={form.aspectRatio} onChange={(e) => setForm({ ...form, aspectRatio: e.target.value })}><option>9:16</option><option>16:9</option><option>1:1</option></select>
    <select value={form.style} onChange={(e) => setForm({ ...form, style: e.target.value })}><option>cinematic</option><option>ad</option><option>vlog</option><option>realistic</option></select>
    <button disabled={busy}>{busy ? 'Generating...' : 'Generate Video'}</button>
  </form>;
}
