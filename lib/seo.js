import { COMPANY, EMAIL, RC, SITE } from './content';

const image = { url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Metasoft: software, brand + cloud' };
/* Title, description, address and link preview for one page */
export const meta = (path, title, description) => ({
  title, description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: 'Metasoft', url: path, title, description, images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
});

/* Facts for search engines (schema.org) */
export const organization = { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Metasoft', legalName: COMPANY, url: `${SITE}/`, logo: `${SITE}/logo.png`, email: EMAIL, identifier: { '@type': 'PropertyValue', name: 'RC number', value: RC } };
export const crumbs = (...list) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...list].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) });
export const faq = questions => ({ '@type': 'FAQPage', mainEntity: questions.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
export function Facts({ graph }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}
