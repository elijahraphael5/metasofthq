import Link from 'next/link';
import Brief from '@/components/Brief';
import Drawing from '@/components/Drawing';
import { Features, ProductList, Steps, Top } from '@/components/Parts';
import { SITE, products, services } from '@/lib/content';
import { Facts, crumbs, meta, organization } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => services.map(s => ({ slug: s.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params, s = services.find(s => s.slug === slug);
  return meta(`/services/${slug}`, s.metaTitle, s.metaDescription);
}
export default async function Service({ params }) {
  const { slug } = await params, i = services.findIndex(s => s.slug === slug), s = services[i], next = services[(i + 1) % services.length];
  return (
    <>
      <Facts graph={[organization, { '@type': 'Service', name: s.metaTitle, serviceType: s.title, url: `${SITE}/services/${slug}`, description: s.metaDescription, provider: { '@id': organization['@id'] } }, crumbs(['Services', '/services'], [s.title, `/services/${slug}`])]} />
      <section className="product saas service">
        <Top><Link href="/services">All services</Link></Top>
        <h1>{s.title}</h1>
        <div>
          <div><h2>{s.headline}</h2><p>{s.intro}</p><div className="acts"><a className="btn" href="#brief">Talk to us</a><a className="btn quiet" href="#features">What it covers</a></div></div>
          <div className="pic"><Drawing name={s.scene} label={s.alt} /></div>
        </div>
      </section>
      <Features items={s.features} label={`What ${s.title} covers`} />
      <Steps title="the full-depth method" />
      <section className="groups"><div><h2>from our own shelf</h2><ProductList list={s.related.map(r => products.find(p => p.slug === r))} label="Related products" /></div></section>
      <Link className="next saas" href={`/services/${next.slug}`}><span>Next service</span><b>{next.word}</b></Link>
      <Brief need={s.need} key={slug} />
    </>
  );
}
