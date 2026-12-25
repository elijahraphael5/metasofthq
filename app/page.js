import Brief from '@/components/Brief';
import Drawing from '@/components/Drawing';
import { ProductList, ServiceRows, Split, Steps, Top, inLayer } from '@/components/Parts';
import { SITE, services } from '@/lib/content';
import { Facts, meta, organization } from '@/lib/seo';

const title = 'Metasoft: software, brand, cloud, security and networks';
const description = 'Metasoft is a full-depth tech agency: software, brand management, cloud hosting, cyber security, networks and system audits, plus our own SaaS, PaaS and IaaS.';
export const metadata = { ...meta('/', title, description), title: { absolute: title } };

const layers = [
  ['saas', 'SaaS', 'You log in. We run the rest.', 'Software as a service. Finished applications for email, billing and running an ISP. We build, host, secure and update them, so your team can simply use them.', 'a SaaS product', 1, 'An app dashboard with a sidebar, cards and a bar chart'],
  ['paas', 'PaaS', 'Ship the code. Skip the servers.', 'Platform as a service. Your developers bring the application. Deploys, hosting and monitoring are already taken care of.', 'a PaaS setup', 2, 'Containers on a platform, with a new one being deployed'],
  ['iaas', 'IaaS', 'Your rules. Our machines.', 'Infrastructure as a service. Servers, storage and networking that we maintain and you control, from the operating system up.', 'IaaS capacity', 4, 'Rows of server racks with blinking lights'],
];
const network = services.find(s => s.word === 'network');

export default function Home() {
  return (
    <>
      <Facts graph={[organization, { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Metasoft', publisher: { '@id': organization['@id'] } }]} />
      <section className="hero" id="top">
        <Top><p>The full-depth tech agency</p></Top>
        <h1><span>software</span> <span>brand</span> <span>+ cloud</span></h1>
        <div className="scene"><Drawing name="hero" label="Line drawing of a cube made of modules, turning inside three rings" /></div>
        <p className="lead">We shape the brand, build the software, run the cloud and wire the network underneath. One partner, from the screen to the server room. We call it full-depth.</p>
        <div className="acts"><a className="btn" href="#brief">Start a project</a><a className="btn quiet" href="#saas">See our products</a></div>
      </section>
      <section className="work" id="services"><h2 className="sr">Services</h2><ServiceRows /></section>
      {layers.map(([id, name, headline, text, need, you, alt]) => (
        <section className="layer" id={id} key={id}>
          <div>
            <div><h2>{name}</h2><p className="sub">{headline}</p><p>{text}</p><a className="btn" href="#brief" data-need={need}>Talk to us about {name}</a></div>
            <div className="pic"><Drawing name={id} label={alt} /></div>
          </div>
          <Split you={you} label={`Who runs what with ${name}`} />
          <ProductList list={inLayer(id)} label={`Our ${name} products`} />
        </section>
      ))}
      <section className="layer" id="network">
        <div>
          <div><h2>network</h2><p className="sub">{network.headline}</p><p>{network.intro}</p><a className="btn" href="#brief" data-need="a network">Talk to us about networks</a></div>
          <div className="pic"><Drawing name="network" label={network.alt} /></div>
        </div>
        <dl className="jobs">{network.features.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </section>
      <section className="ent" id="enterprise">
        <h2>enterprise</h2>
        <div><h3>Built around how you operate.</h3><p>Larger organisations rarely fit a standard product. Tell us how yours works, and we’ll design the system around it, using our own platforms where they fit.</p><a className="btn" href="#brief" data-need="an enterprise solution">Talk to us about enterprise</a></div>
      </section>
      <Steps title="the full-depth method" id="process" />
      <Brief />
    </>
  );
}
