import {expandedCases} from './portfolio-2027-evidence.mjs';
/**
 * Shared metadata for server-side prerendering and client-side navigation.
 * One canonical URL and one intent per public HTML page.
 */
export const siteOrigin = 'https://ayaz-aftab-portfolio.vercel.app';
export const siteName = 'Ayaz Aftab';
export const updatedOn = '2026-12-28';
export const ogImage = siteOrigin + '/images/og-preview-2027.png';

export const pages = {
  '/': {
    title: 'Ayaz Aftab | Performance Marketing & E-commerce Specialist',
    description: 'Performance marketing and e-commerce specialist with 5+ years of experience in Google Ads, Meta Ads, Shopify and measurement. Explore dated case studies and my résumé.',
    label: 'Portfolio', type: 'profile'
  },
  '/resume': {
    title: 'Ayaz Aftab Resume | Performance Marketing & E-commerce',
    description: 'Explore Ayaz Aftab’s experience in paid media, e-commerce, SEO, GA4, CRM and conversion optimisation, including projects, education and skills.',
    label: 'Resume', type: 'profile'
  },
  '/google-ads-freelancer-india': {
    title: 'Google Ads Freelancer in India | Ayaz Aftab',
    description: 'Google Ads management for Indian businesses: Search, Shopping, Performance Max, conversion tracking, budget pacing and regular performance reviews.',
    label: 'Google Ads Freelancer India', type: 'service'
  },
  '/meta-ads-freelancer-india': {
    title: 'Meta Ads Freelancer in India | Ayaz Aftab',
    description: 'Facebook and Instagram ad management for lead generation, WhatsApp enquiries and online sales, with creative testing and measurement.',
    label: 'Meta Ads Freelancer India', type: 'service'
  },
  '/digital-marketing-freelancer-in-kolkata': {
    title: 'Digital Marketing Freelancer in Kolkata | Ayaz Aftab',
    description: 'Work with a Kolkata-based digital marketer for Google Ads, Meta Ads, local SEO, e-commerce support and measurable client growth across India.',
    label: 'Digital Marketing Kolkata', type: 'service'
  },
  '/services/performance-marketing-meta-google-ads': {
    title: 'Performance Marketing Services | Google & Meta Ads',
    description: 'Paid media management with campaign audits, conversion measurement, creative testing, budget control and optimisation for sales and leads.',
    label: 'Performance Marketing Services', type: 'service'
  },
  '/services/ecommerce-growth-shopify-woocommerce-amazon': {
    title: 'Shopify Growth Consultant India | Ayaz Aftab',
    description: 'Shopify growth consulting in India: product-page and checkout audits, store analytics, paid acquisition and contribution-aware decisions. Also WooCommerce and Amazon.',
    label: 'E-commerce Growth Services', type: 'service'
  },
  '/services/ga4-gtm-capi-tracking-cro': {
    title: 'GA4, GTM, Meta CAPI & CRO Services | Ayaz Aftab',
    description: 'Audit your GA4, Google Tag Manager, Meta Conversions API and checkout funnel. Improve conversion measurement and identify practical website fixes.',
    label: 'Analytics, Tracking & CRO', type: 'service'
  },
  '/services/seo-local-seo-youtube-growth': {
    title: 'SEO, Local Search & YouTube Growth | Ayaz Aftab',
    description: 'Technical and on-page SEO, local search optimisation and YouTube discovery support for businesses seeking qualified organic traffic.',
    label: 'SEO & Organic Growth', type: 'service'
  },
  '/case-studies/fface-gm-modular-decoy-luxury-paid-media-ecommerce': {
    title: 'GM Modular & Decoy Luxury Paid Media Case Study',
    description: 'Explore Ayaz’s FFACE work across GM Modular and Decoy Luxury, including Meta and Google Ads, Shopify merchandising and conversion tracking.',
    label: 'FFACE Paid Media Case Study', type: 'article'
  },
  '/case-studies/jaffri-creations-ecommerce-ppc-seo': {
    title: 'Jaffri Creations E-commerce Growth Case Study',
    description: 'A commerce growth case study covering WooCommerce, Amazon listings, paid acquisition and organic discovery for Jaffri Creations.',
    label: 'Jaffri E-commerce Case Study', type: 'article'
  },
  '/case-studies/mtei-services-meta-ads-lead-generation': {
    title: 'MTEI Services Lead Generation & CRO Case Study',
    description: 'How acquisition campaigns, creative testing and landing page improvements supported 9,452 reported customer acquisitions at MTEI Services.',
    label: 'MTEI Lead Generation Case Study', type: 'article'
  },
  '/case-studies/jaffri-creations-youtube-seo-organic-growth': {
    title: 'Jaffri Creations YouTube SEO Case Study | Ayaz Aftab',
    description: 'A YouTube and organic discovery case study: product demonstrations, searchable video content and 247K+ reported organic views.',
    label: 'Jaffri YouTube Case Study', type: 'article'
  },
  "/case-studies/classy-couture-meta-ads-case-study": {"title":"Classy Couture Meta Ads Case Study | Ayaz Aftab","description":"A like-for-like Meta messaging comparison for 1–21 November and December 2026: 474 conversations versus 409, with lower media spend.","label":"Classy Couture Case Study","type":"article"},
  "/case-studies/whispering-weaves-ecommerce-funnel-audit": {"title":"Whispering Weaves E-commerce Funnel Audit | Ayaz Aftab","description":"A paid-media and Instagram funnel audit, measuring what happened from website traffic to cart, checkout and purchase events.","label":"Whispering Weaves Case Study","type":"article"},
  "/case-studies/nolte-kuchen-multi-city-lead-generation": {"title":"Nolte Küchen Multi-city Lead Generation | Ayaz Aftab","description":"A coordinated Meta lead generation workflow for premium kitchens: city-level reporting, local creative rollout and delivery QA.","label":"Nolte Küchen Case Study","type":"article"},
  "/case-studies/international-wellness-meta-campaign-audit": {"title":"International Wellness Meta Campaign Audit | Ayaz Aftab","description":"Reviewed historical Meta campaign benchmarks, objective alignment and creative performance for separate messaging and form campaigns.","label":"Bhawani Fitness Case Study","type":"article"},
  "/case-studies/multi-client-meta-ads-reporting-case-study": {"title":"Multi-client Meta Ads Reporting Case Study | Ayaz Aftab","description":"Consistent reporting across 21 client rows, distinguishing enquiry, sales, engagement, profile visits and form objectives.","label":"Ameyaa Digital Case Study","type":"article"},
  '/faq': {
    title: 'Digital Marketing & E-commerce FAQs | Ayaz Aftab',
    description: 'Answers to common questions about working with Ayaz Aftab: Google and Meta advertising, fees, tracking, SEO and e-commerce support.',
    label: 'Frequently Asked Questions', type: 'webpage'
  },
  '/privacy': {
    title: 'Privacy Policy | Ayaz Aftab',
    description: 'Read how Ayaz Aftab handles personal information, website analytics, business enquiries and client information.',
    label: 'Privacy Policy', type: 'webpage'
  },
  '/terms': {
    title: 'Terms & Conditions | Ayaz Aftab',
    description: 'Terms for digital marketing and e-commerce consulting, client responsibilities, engagement scope and use of this portfolio.',
    label: 'Terms & Conditions', type: 'webpage'
  },
};

for(const project of expandedCases) pages['/case-studies/'+project.slug] = {title:project.client+' | '+project.editorial.category+' | Ayaz Aftab', description:project.summary,label:project.client+' Case Study',type:'article'};

export function getPageSEO(pathname) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const page = pages[path] || pages['/'];
  const contentUpdatedOn = path === '/' || path === '/resume' || page.type === 'service' || page.type === 'article' ? '2027-01-01' : path === '/faq' ? '2026-12-30' : updatedOn;
  return { ...page, updatedOn: contentUpdatedOn, canonical: siteOrigin + (pages[path] ? path : '/') };
}

export function getSchema(pathname) {
  const meta = getPageSEO(pathname);
  const person = {
    '@type': 'Person',
    '@id': siteOrigin + '/#person',
    name: siteName,
    url: siteOrigin + '/',
    jobTitle: 'Performance Marketing & E-commerce Specialist',
    description: 'Performance marketing and e-commerce specialist with professional experience since 2021, based in Kolkata, India; founder of Cartlitic.',
    affiliation: { '@type': 'Organization', name: 'Cartlitic', url: 'https://cartlitic.com/' },
    sameAs: [
      'https://www.linkedin.com/in/ayazaftab',
      'https://github.com/ayazaftab9'
    ],
    knowsAbout: ['Google Ads', 'Meta Ads', 'E-commerce', 'GA4', 'Google Tag Manager', 'SEO', 'Conversion rate optimization']
  };
  const website = {
    '@type': 'WebSite', '@id': siteOrigin + '/#website',
    url: siteOrigin + '/', name: siteName, inLanguage: 'en-IN',
    publisher: { '@id': person['@id'] }
  };
  const pageType = meta.type === 'profile' ? 'ProfilePage' : 'WebPage';
  const webpage = {
    '@type': pageType, '@id': meta.canonical + '#webpage',
    url: meta.canonical, name: meta.title, description: meta.description,
    isPartOf: { '@id': website['@id'] }, inLanguage: 'en-IN',
    dateModified: meta.updatedOn
  };
  if (meta.type === 'profile') webpage.mainEntity = { '@id': person['@id'] };
  const graph = [person, website, webpage];
  if (meta.type === 'service') {
    const service = {
      '@type': 'Service', '@id': meta.canonical + '#service',
      name: meta.label, description: meta.description, url: meta.canonical,
      provider: { '@id': person['@id'] }, areaServed: { '@type': 'Country', name: 'India' }
    };
    webpage.mainEntity = { '@id': service['@id'] };
    graph.push(service);
  } else if (meta.type === 'article') {
    const article = {
      '@type': 'Article', '@id': meta.canonical + '#article',
      headline: meta.title, description: meta.description, dateModified: meta.updatedOn,
      mainEntityOfPage: { '@id': webpage['@id'] },
      author: { '@id': person['@id'] },
      publisher: { '@id': person['@id'] }
    };
    webpage.mainEntity = { '@id': article['@id'] };
    graph.push(article);
  }
  if (pathname !== '/') {
    const breadcrumbs = {
      '@type': 'BreadcrumbList', '@id': meta.canonical + '#breadcrumbs',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteOrigin + '/' },
        ...(meta.type==='article'?[{ '@type':'ListItem',position:2,name:'Case Studies',item:siteOrigin+'/#projects'}]:pathname.startsWith('/services/')?[{'@type':'ListItem',position:2,name:'Digital Marketing Services India',item:siteOrigin+'/#services'}]:meta.type==='service'?[{'@type':'ListItem',position:2,name:'Pan-India Hubs',item:siteOrigin+'/#india-freelancer'}]:[]),
        { '@type': 'ListItem', position: meta.type==='article'||meta.type==='service'?3:2, name: meta.label, item: meta.canonical }
      ]
    };
    webpage.breadcrumb = { '@id': breadcrumbs['@id'] };
    graph.push(breadcrumbs);
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
