import products from './products.json';

export const SITE = 'https://metasofthq.com';
export const EMAIL = 'hello@metasofthq.com';
export const COMPANY = 'Metasoft Limited';
export const RC = '9918520';
export const UPDATED = '2026-12-25'; // change this when the text changes: search engines read it from the sitemap
export const KIND = { saas: 'SaaS', paas: 'PaaS', iaas: 'IaaS' };
export { products };

// word: the big word on the home page. title: the page heading. need: how it reads in "I need …".
export const services = [
  {
    slug: 'software-development', word: 'software', title: 'software development', need: 'software', scene: 'saas', alt: 'An app dashboard with a sidebar, cards and a bar chart',
    tags: ['Web apps', 'Mobile', 'APIs'], short: 'We design, build and maintain web apps, mobile apps and APIs.',
    headline: 'Web apps, mobile apps and APIs.', intro: 'We design, build and maintain software for companies. We also run our own products, so we host and support what we build.',
    metaTitle: 'Web app, mobile app and API development', metaDescription: 'Metasoft designs, builds and maintains web apps, mobile apps and APIs for companies, and can host and support them afterwards.',
    features: [['Web apps', 'Software your staff or customers use in a browser.'], ['Mobile apps', 'Apps for phones and tablets.'], ['APIs', 'Connections that let your systems share data with each other.'], ['Maintenance', 'We fix faults, update the software and add to it.']],
    related: ['ispdock', 'lazamailer', 'strata'],
  },
  {
    slug: 'brand-management', word: 'brand', title: 'brand management', need: 'brand management', scene: 'brand', alt: 'Colour swatches, a page layout and stacks of printed cards',
    tags: ['Identity', 'Websites', 'Content'], short: 'We manage your brand: its identity, its website and its content.',
    headline: 'Identity, website and content.', intro: 'We manage how your company looks and what it says, on its website and everywhere else it appears.',
    metaTitle: 'Brand management: identity, website and content', metaDescription: 'Metasoft manages brands: the identity, the website and the content, so a company looks and reads the same everywhere it appears.',
    features: [['Identity', 'Your logo, colours, type and the rules for using them.'], ['Websites', 'We design, build and update your website.'], ['Content', 'We write and prepare what your brand publishes.']],
    related: ['lazamailer', 'lazabooks', 'lazasend'],
  },
  {
    slug: 'cloud-hosting', word: 'cloud', title: 'cloud hosting', need: 'cloud hosting', scene: 'iaas', alt: 'Rows of server racks with blinking lights',
    tags: ['Hosting', 'Migration', 'Support'], short: 'We host your systems, move them to the cloud and support them.',
    headline: 'Hosting, migration and support.', intro: 'We host your systems, move them to the cloud and support them. We also have our own hosting products, Strata and Browlk.',
    metaTitle: 'Cloud hosting, migration and support', metaDescription: 'Metasoft hosts business systems, moves them to the cloud and supports them, using its own hosting products or the provider you already have.',
    features: [['Hosting', 'We run your apps and data on servers we maintain.'], ['Migration', 'We move your systems from an office server or another host.'], ['Support', 'We watch the systems we host, update them and repair faults.']],
    related: ['strata', 'browlk', 'monitoring'],
  },
  {
    slug: 'cyber-security', word: 'security', title: 'cyber security', need: 'cyber security', scene: 'security', alt: 'A server inside walls, with one gate open',
    tags: ['Firewalls', 'Servers', 'Networks'], short: 'Cyber security for your apps, servers and networks.',
    headline: 'For your apps, servers and networks.', intro: 'We check what can be reached, close what should not be open, and keep your systems up to date.',
    metaTitle: 'Cyber security for apps, servers and networks', metaDescription: 'Metasoft secures apps, servers and networks: firewall configuration, server access and updates, and security audits with a written report.',
    features: [['Firewalls', 'We configure what is allowed in and out of your network.'], ['Servers', 'We limit who can sign in, close unused services and install updates.'], ['Apps', 'We check how your app handles sign-in, access and data.'], ['Security audit', 'We test your systems and write down what we find.']],
    related: ['monitoring', 'servers', 'browlk'],
  },
  {
    slug: 'network-installation', word: 'network', title: 'network installation', need: 'a network', scene: 'network', alt: 'Buildings connected by cable through a firewall',
    tags: ['Planning', 'Installation', 'Maintenance'], short: 'We plan, install and maintain networks, and configure firewalls, for any industry.',
    headline: 'Planned, installed and maintained.', intro: 'We build networks for offices, factories, schools, shops and any other site, including large and complicated ones.',
    metaTitle: 'Network planning, installation and maintenance', metaDescription: 'Metasoft plans, installs and maintains networks and configures firewalls for offices, factories, schools, shops and other sites.',
    features: [['Planning', 'We survey the site and design the network: cabling, equipment, addresses and Wi-Fi.'], ['Installation', 'We run the cables, mount the equipment and connect it.'], ['Firewalls', 'We configure what is allowed in and out, and how the parts of the network reach each other.'], ['Maintenance', 'We check the network, update it and repair faults.']],
    related: ['ispdock', 'servers', 'monitoring'],
  },
  {
    slug: 'system-audit', word: 'audit', title: 'system audit', need: 'a system audit', scene: 'audit', alt: 'A scanner passing over rows of equipment',
    tags: ['Systems', 'Security', 'Consultation'], short: 'We audit systems, networks, software and security, and advise on tech decisions.',
    headline: 'Audits and tech consultation.', intro: 'We check the systems you already have, write down what we find and tell you what we would change. We also advise before you buy, build or move something.',
    metaTitle: 'System audit and tech consultation', metaDescription: 'Metasoft audits systems, security, networks, software and cloud hosting, reports what it finds, and gives tech consultation before you buy or build.',
    features: [['System audit', 'We check the servers, apps and databases you run, and how they are backed up.'], ['Security audit', 'We check who has access, what is open to the internet and what is out of date.'], ['Network audit', 'We check the cabling, equipment, Wi-Fi and firewall rules, and draw the network as it is.'], ['Software audit', 'We read the code and check how the app is built, tested and released.'], ['Cloud audit', 'We compare what you pay for in the cloud with what you use.'], ['Consultation', 'Ask us before you buy, build or move a system. We explain the options and what each one involves.'], ['Report', 'You get a written list of what we found and what we would change first.']],
    related: ['monitoring', 'servers', 'strata'],
  },
];
export const needs = ['software', 'brand management', 'cloud hosting', 'cyber security', 'a network', 'a firewall setup', 'a system audit', 'a security audit', 'tech consultation', ...products.map(p => p.need), 'an enterprise solution', 'a SaaS product', 'a PaaS setup', 'IaaS capacity', 'a bit of everything'];
export const steps = [['Talk', 'You tell us what you need and what you already have.'], ['Plan', 'We write down the work, the price and the dates.'], ['Build', 'We do the work and show it to you as it progresses.'], ['Run', 'We maintain it, or hand it over to your team.']];
