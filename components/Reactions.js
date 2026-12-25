'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Tells the styles where the pointer is: --x and --y inside a button, row or section */
const at = (el, e) => { const b = el.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px'); return [x / b.width - .5, y / b.height - .5]; };

export default function Reactions() {
  const path = usePathname();
  useEffect(() => {
    if (!matchMedia('(hover: hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stop = new AbortController(), { signal } = stop;
    let button = null;
    document.addEventListener('pointermove', e => {
      const b = e.target.closest?.('.btn, nav a, .theme'), s = e.target.closest?.('section, footer');
      if (button && button !== b) button.style.translate = '';
      button = b;
      if (b) { const [x, y] = at(b, e); if (b.matches('.btn')) b.style.translate = `${x * 14}px ${y * 10}px`; }
      if (s) at(s, e);
    }, { signal, passive: true });
    // rows fill with colour from the point where the pointer enters, and empty towards where it leaves
    for (const n of ['pointerover', 'pointerout']) document.addEventListener(n, e => { const row = e.target.closest?.('.row, .prods a, .next'); if (row && !row.contains(e.relatedTarget)) at(row, e); }, { signal });
    return () => stop.abort();
  }, []);
  useEffect(() => {
    // Without a mouse, the item in the middle of the screen is the active one
    if (matchMedia('(hover: hover)').matches) return;
    const mid = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-42% 0px -42% 0px' });
    document.querySelectorAll('.jobs div, .feats dl div, .how li').forEach(d => mid.observe(d));
    return () => mid.disconnect();
  }, [path]);
  return null;
}
