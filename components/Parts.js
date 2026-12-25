import Link from 'next/link';
import { products, services, steps } from '@/lib/content';
import ThemeButton from './ThemeButton';

export function Top({ children }) {
  return <div className="top"><Link className="logo" href="/">metasoft</Link><div>{children}<ThemeButton /></div></div>;
}
export function ServiceRows() {
  return services.map(s => (
    <Link className="row" href={`/services/${s.slug}`} key={s.slug}>
      <h3 className="word">{s.word}<span className="tags">{s.tags.map(t => <i key={t}>{t}</i>)}</span></h3>
      <p>{s.short}</p>
    </Link>
  ));
}
export function ProductList({ list, label }) {
  return <ul className="prods" aria-label={label}>{list.map(p => <li key={p.slug}><Link href={`/products/${p.slug}`}><b>{p.name}</b><span>{p.short}</span></Link></li>)}</ul>;
}
export const inLayer = layer => products.filter(p => p.layer === layer);
export function Features({ items, note, label, tone = 'saas' }) {
  return (
    <section className={`feats ${tone}${items.length > 6 ? ' many' : ''}`} id="features" aria-label={label}>
      <dl>{items.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      {note && <p>{note}</p>}
    </section>
  );
}
export function Steps({ title, items = steps, id }) {
  return <section className="how" id={id}><h2>{title}</h2><ol>{items.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol></section>;
}
export function Questions({ items }) {
  return <section className="asked"><h2>questions</h2><div>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>;
}
const PARTS = ['Users and content', 'Application', 'Runtime and deploys', 'Operating system', 'Servers', 'Storage and network'];
export function Split({ you, label }) {
  return <ul className="split" aria-label={label}>{PARTS.map((p, i) => <li className={i < you ? 'you' : undefined} key={p}>{p}<b>{i < you ? 'You' : 'Metasoft'}</b></li>)}</ul>;
}
