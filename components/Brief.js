'use client';
import { useEffect, useState } from 'react';
import { EMAIL, needs } from '@/lib/content';

const FOR = ['a new product', 'my company', 'an online shop', 'an internal tool', 'a client'];
const WHEN = ['this month', 'next month', 'next quarter', 'once it’s planned'];
function Pick({ label, value, options, onChange }) {
  return <span className="pick"><span>{value}</span><select aria-label={label} value={value} onChange={e => onChange(e.target.value)}>{options.map(o => <option key={o}>{o}</option>)}</select></span>;
}
export default function Brief({ need: first = 'software' }) {
  const [need, setNeed] = useState(first), [what, setWhat] = useState(FOR[0]), [when, setWhen] = useState(WHEN[0]), [copy, setCopy] = useState('Copy the text');
  const text = `I need ${need} for ${what} and want to start ${when}.`;
  useEffect(() => {
    // a link such as "Ask about SaaS" fills in the first choice
    const pick = e => { const a = e.target.closest?.('[data-need]'); if (a) setNeed(a.dataset.need); };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);
  const onCopy = async () => {
    try { await navigator.clipboard.writeText(text); setCopy('Copied'); } catch { setCopy('Copy failed'); }
    setTimeout(() => setCopy('Copy the text'), 1800);
  };
  return (
    <section className="brief" id="brief">
      <h2 className="say">I need <Pick label="What you need" value={need} options={needs} onChange={setNeed} /> for <Pick label="What it is for" value={what} options={FOR} onChange={setWhat} /> and want to start <Pick label="When you want to start" value={when} options={WHEN} onChange={setWhen} /></h2>
      <div className="acts">
        <a className="btn" href={`mailto:${EMAIL}?subject=${encodeURIComponent('New project: ' + need)}&body=${encodeURIComponent(text + '\n\n')}`}>Email this to Metasoft</a>
        <button className="btn quiet" type="button" aria-live="polite" onClick={onCopy}>{copy}</button>
      </div>
    </section>
  );
}
