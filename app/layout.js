import { Inter_Tight } from 'next/font/google';
import Link from 'next/link';
import Reactions from '@/components/Reactions';
import { COMPANY, EMAIL, RC, SITE, products, services } from '@/lib/content';
import './globals.css';

const font = Inter_Tight({ subsets: ['latin'], variable: '--font', display: 'swap' });
export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Metasoft: software, brand, cloud, security and networks', template: '%s | Metasoft' },
  applicationName: 'Metasoft',
};
export const viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#cdd1d1' }, { media: '(prefers-color-scheme: dark)', color: '#000000' }] };
// Runs before the page is drawn, so a dark page never flashes white first
const theme = `try{var t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')`;

export default function Layout({ children }) {
  return (
    <html lang="en" className={font.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body>
        <main>{children}</main>
        <footer>
          <p className="big" aria-hidden="true">metasoft</p>
          <div className="links">
            <div><h2>Services</h2>{services.map(s => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title[0].toUpperCase() + s.title.slice(1)}</Link>)}</div>
            <div><h2>Products</h2>{products.map(p => <Link key={p.slug} href={`/products/${p.slug}`}>{p.name}</Link>)}</div>
            <div><h2>Contact</h2><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
          </div>
          <div className="legal"><span>© {new Date().getFullYear()} {COMPANY}</span><span>RC {RC}</span></div>
        </footer>
        <nav aria-label="Main"><Link href="/services">Services</Link><Link href="/products">Products</Link><Link className="opt" href="/#process">Process</Link><a href="#brief">Start a project</a></nav>
        <Reactions />
      </body>
    </html>
  );
}
