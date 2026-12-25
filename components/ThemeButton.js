'use client';

export default function ThemeButton() {
  const swap = () => {
    const root = document.documentElement, next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    dispatchEvent(new Event('themechange')); // the drawings pick up the new colours
  };
  return (
    <button className="theme" type="button" onClick={swap} aria-label="Switch between light and dark">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" /></svg>
    </button>
  );
}
