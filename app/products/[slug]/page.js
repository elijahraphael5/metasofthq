import Link from 'next/link';
import Brief from '@/components/Brief';
import Drawing from '@/components/Drawing';
import { Features, Questions, Steps, Top } from '@/components/Parts';
import { KIND, SITE, products } from '@/lib/content';
import { Facts, crumbs, faq, meta, organization } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => products.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params, p = products.find(p => p.slug === slug);
  return meta(`/products/${p.slug}`, p.metaTitle, p.metaDescription);
}
export default async function Product({ params }) {
  const { slug } = await params, i = products.findIndex(p => p.slug === slug), p = products[i], next = products[(i + 1) % products.length];
  const url = `${SITE}/products/${slug}`, publisher = { '@id': organization['@id'] };
  const thing = p.isApp
    ? { '@type': 'SoftwareApplication', name: p.name, url, description: p.metaDescription, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', publisher, featureList: p.features.map(f => f[0]), ...(p.site && { sameAs: p.site.url }) }
    : { '@type': 'Service', name: p.metaTitle, url, description: p.metaDescription, provider: publisher };
  return (
    <>
      <Facts graph={[organization, thing, crumbs(['Products', '/products'], [p.name, `/products/${slug}`]), ...(p.questions.length ? [faq(p.questions)] : [])]} />
      <section className={`product ${p.layer}`}>
        <Top><Link href="/products">All products</Link></Top>
        <h1>{p.name}</h1>
        <div>
          <div>
            <h2>{p.headline}</h2><p>{p.intro}</p>
            <div className="acts"><a className="btn" href="#brief">Talk to us about {['monitoring', 'servers'].includes(slug) ? slug : p.name}</a>{p.site ? <a className="btn quiet" href={p.site.url}>Visit {p.site.name}</a> : <a className="btn quiet" href="#features">What it does</a>}</div>
          </div>
          <div className="pic"><Drawing name={slug} label={p.alt} /></div>
        </div>
      </section>
      <Features items={p.features} note={p.note} label={`What ${p.name} does`} tone={p.layer} />
      {p.steps.length > 0 && <Steps title="getting started" items={p.steps} />}
      {p.questions.length > 0 && <Questions items={p.questions} />}
      <Link className={`next ${p.layer}`} href={`/products/${next.slug}`}><span>Next product</span><b>{next.name}</b></Link>
      <Brief need={p.need} key={slug} />
    </>
  );
}
