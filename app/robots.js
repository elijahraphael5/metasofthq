import { SITE } from '@/lib/content';

export const dynamic = 'force-static';
export default function robots() { return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}/sitemap.xml` }; }
