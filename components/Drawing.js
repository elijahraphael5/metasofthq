'use client';
import { useEffect, useRef } from 'react';

/* A canvas drawing. Its code loads after the page, so the text is never held up. */
export default function Drawing({ name, label }) {
  const ref = useRef(null);
  useEffect(() => {
    let stop, gone = false;
    (name === 'hero' ? import('@/lib/hero').then(m => m.mountHero) : import('@/lib/drawings').then(m => m.mountDrawing)).then(mount => { if (!gone) stop = mount(ref.current, name); });
    return () => { gone = true; stop?.(); };
  }, [name]);
  return <canvas ref={ref} role="img" aria-label={label} />;
}
