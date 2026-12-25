import Brief from '@/components/Brief';
import { ProductList, Top, inLayer } from '@/components/Parts';
import { KIND } from '@/lib/content';
import { Facts, crumbs, meta } from '@/lib/seo';

export const metadata = meta('/products', 'Products: SaaS, PaaS and IaaS', 'Metasoft’s own products: ISPDock, LazaMailer, LazaSend, Lazabooks, Strata, monitoring, Browlk and server sales, grouped by SaaS, PaaS and IaaS.');
const what = { saas: 'Sign in and get to work.', paas: 'For the teams that build.', iaas: 'For the teams that want control.' };
export default function Products() {
  return (
    <>
      <Facts graph={[crumbs(['Products', '/products'])]} />
      <section className="list"><Top /><h1>products</h1><p>Built by us, run by us, ready for you.</p></section>
      <section className="groups">{Object.keys(KIND).map(k => <div key={k}><h2>{KIND[k]}</h2><p>{what[k]}</p><ProductList list={inLayer(k)} label={`${KIND[k]} products`} /></div>)}</section>
      <Brief need="LazaMailer" />
    </>
  );
}
