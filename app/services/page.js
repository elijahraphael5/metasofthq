import Brief from '@/components/Brief';
import { ServiceRows, Top } from '@/components/Parts';
import { Facts, crumbs, meta } from '@/lib/seo';

export const metadata = meta('/services', 'Services: software, cloud, networks and audits', 'What Metasoft does: software development, brand management, cloud hosting, cyber security, network installation, system audits and tech consultation.');
export default function Services() {
  return (
    <>
      <Facts graph={[crumbs(['Services', '/services'])]} />
      <section className="list"><Top /><h1>services</h1><p>We build, host, secure and connect systems, and audit the ones you already have.</p></section>
      <section className="work"><h2 className="sr">All services</h2><ServiceRows /></section>
      <Brief />
    </>
  );
}
