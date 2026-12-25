import Brief from '@/components/Brief';
import { ProductList, Top, inLayer } from '@/components/Parts';
import { KIND } from '@/lib/content';
import { Facts, crumbs, meta } from '@/lib/seo';

export const metadata = meta('/products', 'Products: SaaS, PaaS and IaaS', 'Metasoft’s own products: ISPDock, LazaMailer, LazaSend, Lazabooks, Strata, monitoring, Browlk and server sales, grouped by SaaS, PaaS and IaaS.');
const what = { saas: 'Apps you sign in to and use.', paas: 'Platforms your developers build on.', iaas: 'Machines, storage and networking.' };
export default function Products() {
  return (
    <>
      <Facts graph={[crumbs(['Products', '/products'])]} />
      <section className="list"><Top /><h1>products</h1><p>We build and run these ourselves.</p></section>
      <section className="groups">{Object.keys(KIND).map(k => <div key={k}><h2>{KIND[k]}</h2><p>{what[k]}</p><ProductList list={inLayer(k)} label={`${KIND[k]} products`} /></div>)}</section>
      <Brief need="LazaMailer" />
    </>
  );
}
