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
    tags: ['Web apps', 'Mobile', 'APIs'], short: 'Web apps, mobile apps and APIs, designed and built around how your business works.',
    headline: 'From first sketch to daily use.', intro: 'We design, build and maintain the software your business runs on. We operate products of our own, so we build with the years after launch in mind.',
    metaTitle: 'Web app, mobile app and API development', metaDescription: 'Metasoft designs, builds and maintains web apps, mobile apps and APIs for companies, and can host and support them afterwards.',
    features: [['Web apps', 'Tools for your team and services for your customers, in any browser.'], ['Mobile apps', 'Phone and tablet apps, connected to the systems you already run.'], ['APIs and integrations', 'Your systems, talking to each other instead of being copied by hand.'], ['Ongoing engineering', 'Fixes, updates and new features after launch, from the team that built it.']],
    related: ['ispdock', 'lazamailer', 'strata'],
  },
  {
    slug: 'brand-management', word: 'brand', title: 'brand management', need: 'brand management', scene: 'brand', alt: 'Colour swatches, a page layout and stacks of printed cards',
    tags: ['Identity', 'Websites', 'Content'], short: 'Identity, website and content, managed as one brand by one team.',
    headline: 'One brand. One voice. Everywhere.', intro: 'A brand is every place your company shows up. We shape the identity, build the website and manage the content, so all of it speaks the same language.',
    metaTitle: 'Brand management: identity, website and content', metaDescription: 'Metasoft manages brands: the identity, the website and the content, so a company looks and reads the same everywhere it appears.',
    features: [['Identity', 'Logo, colour, type and the rules that hold them together.'], ['Websites', 'Designed, built and kept current by the same team.'], ['Content', 'The words and visuals your brand puts out, planned and produced.']],
    related: ['lazamailer', 'lazabooks', 'lazasend'],
  },
  {
    slug: 'cloud-hosting', word: 'cloud', title: 'cloud hosting', need: 'cloud hosting', scene: 'iaas', alt: 'Rows of server racks with blinking lights',
    tags: ['Hosting', 'Migration', 'Support'], short: 'Hosting, migration and support, on our platforms or the provider you already use.',
    headline: 'Moved with care. Run every day.', intro: 'We plan the move, make the move and run what comes after. Your systems can live on our own platforms, Strata and Browlk, or stay with your current provider.',
    metaTitle: 'Cloud hosting, migration and support', metaDescription: 'Metasoft hosts business systems, moves them to the cloud and supports them, using its own hosting products or the provider you already have.',
    features: [['Managed hosting', 'Your apps and data, on infrastructure we look after.'], ['Migration', 'From an office server or another host, planned step by step before anything moves.'], ['Support', 'Monitoring, updates and repairs for the systems we host.']],
    related: ['strata', 'browlk', 'monitoring'],
  },
  {
    slug: 'cyber-security', word: 'security', title: 'cyber security', need: 'cyber security', scene: 'security', alt: 'A server inside walls, with one gate open',
    tags: ['Firewalls', 'Servers', 'Networks'], short: 'Protection for your apps, servers and networks, from the firewall to the login screen.',
    headline: 'Close what should never have been open.', intro: 'Security starts with knowing what is exposed. We find the open doors in your apps, servers and network, close the ones you don’t need and control the ones you do.',
    metaTitle: 'Cyber security for apps, servers and networks', metaDescription: 'Metasoft secures apps, servers and networks: firewall configuration, server access and updates, and security audits with a written report.',
    features: [['Firewalls', 'Clear rules for what comes in, what goes out and who decides.'], ['Server hardening', 'Limited access, unused services closed and updates installed.'], ['Application security', 'A close look at how your app handles sign-in, access and data.'], ['Security audit', 'Your systems tested, and every finding put in writing.']],
    related: ['monitoring', 'servers', 'browlk'],
  },
  {
    slug: 'network-installation', word: 'network', title: 'network installation', need: 'a network', scene: 'network', alt: 'Buildings connected by cable through a firewall',
    tags: ['Planning', 'Installation', 'Maintenance'], short: 'Networks planned, installed and maintained for any industry, firewalls included.',
    headline: 'The ground everything else stands on.', intro: 'Offices, factories, schools, shops and sites with harder problems. We design the network, install it and stay on to maintain it, including the complicated ones.',
    metaTitle: 'Network planning, installation and maintenance', metaDescription: 'Metasoft plans, installs and maintains networks and configures firewalls for offices, factories, schools, shops and other sites.',
    features: [['Planning', 'A site survey, then a full design: cabling, equipment, addressing and Wi-Fi.'], ['Installation', 'Cables run, equipment mounted and every connection made.'], ['Firewalls', 'What gets in, what gets out, and how each part of the network reaches the others.'], ['Maintenance', 'Regular checks, updates and repairs once the network is in use.']],
    related: ['ispdock', 'servers', 'monitoring'],
  },
  {
    slug: 'system-audit', word: 'audit', title: 'system audit', need: 'a system audit', scene: 'audit', alt: 'A scanner passing over rows of equipment',
    tags: ['Systems', 'Security', 'Consultation'], short: 'Audits of systems, security, networks and software, with advice you can act on.',
    headline: 'Know what you run. Then decide.', intro: 'Good decisions need a clear picture. We examine the technology you already have, put the findings in writing and advise you on what to fix, keep or replace.',
    metaTitle: 'System audit and tech consultation', metaDescription: 'Metasoft audits systems, security, networks, software and cloud hosting, reports what it finds, and gives tech consultation before you buy or build.',
    features: [['System audit', 'The servers, apps and databases you depend on, and how they are backed up.'], ['Security audit', 'Who has access, what faces the internet and what is out of date.'], ['Network audit', 'Cabling, equipment, Wi-Fi and firewall rules, mapped as they really are.'], ['Software audit', 'How the code is written, tested and released.'], ['Cloud audit', 'What you pay for in the cloud, set against what you use.'], ['Tech consultation', 'Advice before you buy, build or move: the options, and what each one involves.'], ['The report', 'Every finding in writing, in the order we would deal with them.']],
    related: ['monitoring', 'servers', 'strata'],
  },
];
export const needs = ['software', 'brand management', 'cloud hosting', 'cyber security', 'a network', 'a firewall setup', 'a system audit', 'a security audit', 'tech consultation', ...products.map(p => p.need), 'an enterprise solution', 'a SaaS product', 'a PaaS setup', 'IaaS capacity', 'a bit of everything'];
export const steps = [['Scope', 'We learn the problem, the people and the systems already in place.'], ['Shape', 'You get the plan in writing: the work, the price and the dates.'], ['Ship', 'We build in stages and show you each one, so you can steer early.'], ['Sustain', 'We stay on to run it, or hand it to your team.']];
