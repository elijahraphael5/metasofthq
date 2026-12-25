import Brief from '@/components/Brief';
import Drawing from '@/components/Drawing';
import { ProductList, ServiceRows, Split, Steps, Top, inLayer } from '@/components/Parts';
import { SITE, services } from '@/lib/content';
import { Facts, meta, organization } from '@/lib/seo';

const title = 'Metasoft: software, brand, cloud, security and networks';
const description = 'Metasoft is a tech agency. We build software, manage brands, host systems, install networks and audit IT systems. We also sell SaaS, PaaS and IaaS products.';
export const metadata = { ...meta('/', title, description), title: { absolute: title } };

const layers = [
  ['saas', 'SaaS', 'Log in and get to work. We run all of it.', 'Software as a service. We build, host, secure and update the application. Your team uses it in a browser.', 'a SaaS product', 1, 'An app dashboard with a sidebar, cards and a bar chart'],
  ['paas', 'PaaS', 'Bring your code. We keep it running.', 'Platform as a service. Your developers push the application, and we handle deploys, hosting and monitoring.', 'a PaaS setup', 2, 'Containers on a platform, with a new one being deployed'],
  ['iaas', 'IaaS', 'Servers, storage and network. The rest is yours.', 'Infrastructure as a service. We provide and maintain the machines. You choose the operating system and control everything you install on it.', 'IaaS capacity', 4, 'Rows of server racks with blinking lights'],
];
const network = services.find(s => s.word === 'network');

export default function Home() {
  return (
    <>
      <Facts graph={[organization, { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Metasoft', publisher: { '@id': organization['@id'] } }]} />
      <section className="hero" id="top">
        <Top><p>Tech agency</p></Top>
        <h1><span>software</span> <span>brand</span> <span>+ cloud</span></h1>
        <div className="scene"><Drawing name="hero" label="Line drawing of a cube made of modules, turning inside three rings" /></div>
        <p className="lead">Metasoft is a tech agency. We build software, manage brands, host systems, install networks and audit what you already run. We also sell our own SaaS, PaaS and IaaS products.</p>
        <div className="acts"><a className="btn" href="#brief">Start a project</a><a className="btn quiet" href="#saas">See our products</a></div>
      </section>
      <section className="work" id="services"><h2 className="sr">Services</h2><ServiceRows /></section>
      {layers.map(([id, name, headline, text, need, you, alt]) => (
        <section className="layer" id={id} key={id}>
          <div>
            <div><h2>{name}</h2><p className="sub">{headline}</p><p>{text}</p><a className="btn" href="#brief" data-need={need}>Ask about {name}</a></div>
            <div className="pic"><Drawing name={id} label={alt} /></div>
          </div>
          <Split you={you} label={`Who runs what with ${name}`} />
          <ProductList list={inLayer(id)} label={`Our ${name} products`} />
        </section>
      ))}
      <section className="layer" id="network">
        <div>
          <div><h2>network</h2><p className="sub">{network.headline}</p><p>{network.intro}</p><a className="btn" href="#brief" data-need="a network">Ask about a network</a></div>
          <div className="pic"><Drawing name="network" label={network.alt} /></div>
        </div>
        <dl className="jobs">{network.features.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </section>
      <section className="ent" id="enterprise">
        <h2>enterprise</h2>
        <div><h3>Systems for larger organisations.</h3><p>We sell enterprise solutions. Tell us what your organisation needs the system to do.</p><a className="btn" href="#brief" data-need="an enterprise solution">Ask about enterprise</a></div>
      </section>
      <Steps title="how we work" id="process" />
      <Brief />
    </>
  );
}
