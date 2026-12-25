import Link from 'next/link';
import { Top } from '@/components/Parts';
import Brief from '@/components/Brief';

export const metadata = { title: 'Page not found' };
export default function NotFound() {
  return <><section className="product saas"><Top /><h1>404</h1><div><div><h2>This page doesn’t exist.</h2><div className="acts"><Link className="btn" href="/">Go to the home page</Link></div></div></div></section><Brief /></>;
}
