import { SITE, UPDATED, products, services } from '@/lib/content';

export const dynamic = 'force-static';
export default function sitemap() {
  return ['/', '/services', ...services.map(s => `/services/${s.slug}`), '/products', ...products.map(p => `/products/${p.slug}`)].map(path => ({ url: SITE + path, lastModified: UPDATED }));
}
