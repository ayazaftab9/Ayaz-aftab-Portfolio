import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { getPageSEO, getSchema } from './seo.mjs';
import { evidenceCases, clientLedger } from './client-evidence.mjs';
import { expandedCases } from './portfolio-2027-evidence.mjs';
import { EditorialHero, AudienceLens, BrandDirectory, PersonalInsights } from './portfolio-2027';
import { installMotionTier, motionBehavior } from './motion-tier.mjs';

// Augment React's HTMLAttributes to support Declarative WebMCP attributes
declare module 'react' {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: boolean | string;
  }
  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface SelectHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string;
  }
}

// --- TYPES ---
interface Project {
  id: number;
  slug: string;
  category: 'ecommerce' | 'ppc' | 'seo';
  client: string;
  title: string;
  imageUrl: string;
  keyResult: string;
  summary: string;
  tags: string[];
  challenge: string;
  role: string;
  strategy: string;
  execution: string;
  results: string[];
  testimonial: string;
  visuals: string[];
  evidence?: { period: string; columns: string[]; rows: string[][]; note: string };
  editorial?: { category: string; metric: string; label: string };
}

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ServicePageData {
  slug: string;
  shortName: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  keyMetricBadge: string;
  targetAudience: string;
  deliverables: string[];
  methodology: string;
  proofPoints: string[];
  relatedCaseStudyIds: number[];
  faqs: { q: string; a: string }[];
}

export interface LandingPageData {
  slug: string;
  navLabel: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  badge: string;
  metrics: { value: string; label: string }[];
  deliverablesTitle: string;
  deliverables: string[];
  workflowTitle: string;
  workflowSteps: { title: string; detail: string }[];
  localOrScopeTitle: string;
  localOrScopeBody: string;
  pricingTitle: string;
  pricingSummary: string;
  proofPoints: string[];
  relatedCaseStudyIds: number[];
  relatedServiceSlugs: string[];
  faqs: { q: string; a: string }[];
}

const enquiryWhatsApp=(source:string)=>'https://wa.me/919263588321?text='+encodeURIComponent('Hi Ayaz, I found your personal portfolio. Enquiry: Consulting. Source page: '+source);

const WHATSAPP_URL =
  'https://wa.me/919263588321?text=Hi%20Ayaz%2C%20I%20visited%20your%20website%20and%20want%20to%20discuss%20digital%20marketing%20services%20to%20scale%20our%20leads%20and%20sales.';

// --- DATA ---
export const servicePagesData: ServicePageData[] = [
  {
    slug: 'performance-marketing-meta-google-ads',
    shortName: 'Google Ads & Meta Ads (Facebook/Instagram)',
    eyebrow: 'Paid Media & Daily Lead Generation Services India',
    title: 'Google & Meta campaigns that connect spend to business outcomes',
    metaTitle: 'Performance Marketing Services | Ayaz Aftab',
    metaDescription: 'Google Ads, Meta Ads, creative testing, conversion measurement and budget pacing for ecommerce and enquiries.',
    heroSummary: 'I review campaign delivery, conversion signals and landing pages before recommending a budget change. Then I test creative and intent with clear reporting.',
    keyMetricBadge: 'Paid media · tracking · reporting',
    targetAudience: 'Built for D2C brands, e-commerce stores, real estate developers, healthcare clinics, coaching institutes, and B2B enterprises across India (Kolkata, Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai) and global markets seeking measured paid growth.',
    deliverables: [
      'Meta Ads Manager Architecture (Facebook & Instagram CBO/ABO, Lookalikes, Dynamic Product Catalog Ads & Retargeting)',
      'Google Ads Full-Funnel Management (High-Intent Search, Performance Max Asset Groups, Shopping & YouTube)',
      'Google Merchant Center Setup, Feed Indexing & Custom Label Segmentation',
      'Weekly Direct-Response Creative Testing (3–5 Ad Concepts/Week: Unboxing Hooks, UGC Videos, Carousels)',
      'High-Volume Lead Generation Funnels Connected Directly to WhatsApp & HubSpot CRM',
      'Transparent Daily Budget Pacing & Live Looker Studio ROAS/CPL Dashboards'
    ],
    methodology: 'Start with delivery, policy and conversion tracking. Next review commercial queries, creative and offers. Compare attributed purchases or enquiries with store and CRM outcomes before recommending budget changes; incomplete data stays explicitly unverified.',
    proofPoints: [
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Scaled Google PMax, Search & Meta retargeting campaigns for Jaffri Creations at historically reported 4.5× ROAS (34,900+ commercial buyer clicks)',
      'Delivered 9,452 reported customer acquisitions (historical record) for MTEI Services while reducing cost-per-lead by 35% (₹49.86 CPL)'
    ],
    relatedCaseStudyIds: [1, 2, 3],
    faqs: [
      {
        q: 'What monthly ad budgets do you manage across Google Ads and Meta Ads?',
        a: 'The appropriate budget and scope depend on the goal, economics, baseline and measurement quality. I assess these together and agree a test before recommending expansion.'
      },
      {
        q: 'How quickly do leads and sales start once campaigns launch?',
        a: 'Timing depends on campaign review, budget, tracking, existing demand and conversion volume. I check delivery first, then report observed results rather than promise immediate outcomes.'
      },
      {
        q: 'Why work directly with you instead of a traditional digital marketing agency?',
        a: 'You work directly with me on a defined scope and decision cadence. I agree deliverables and reporting upfront; for broader agency execution I can route you to Cartlitic separately.'
      }
    ]
  },
  {
    slug: 'ecommerce-growth-shopify-woocommerce-amazon',
    shortName: 'Shopify, WooCommerce & Amazon Growth',
    eyebrow: 'D2C Storefront & Marketplace Scaling Services India',
    title: 'Shopify E-commerce Growth Consultant in India | WooCommerce & Amazon',
    metaTitle: 'Shopify, WooCommerce & Amazon Marketing Expert India | E-commerce Growth — Ayaz Aftab',
    metaDescription: 'Shopify, WooCommerce and Amazon growth support: catalogue quality, merchandising, paid acquisition and checkout funnel diagnosis.',
    heroSummary: 'I help D2C founders and manufacturers review Shopify, WooCommerce and Amazon Seller Central merchandising, product content and checkout friction. We agree a baseline and test improvements before expanding.',
    keyMetricBadge: '6,300 all-channel Shopify orders · GM Modular',
    targetAudience: 'Ideal for D2C brands, luxury perfume & beauty labels, fashion & apparel stores, home decor manufacturers, and omnichannel sellers across Shopify, WooCommerce, and Amazon India/Global.',
    deliverables: [
      'End-to-End Shopify & WooCommerce Store Administration, Merchandising & Speed Optimization',
      'Average Order Value (AOV) Boosters: Discovery Sets, Tiered Bundles & Cross-Sell Flows',
      'Amazon Seller Central Management (100+ SKU Indexing, Backend Keywords, Pricing & Inventory)',
      'High-Converting Amazon A+ Content, Brand Storefront Design & Sponsored Ads (PPC)',
      'Product page and mobile checkout CRO, tested against an agreed baseline',
      'Automated WhatsApp & Email Cart Recovery to Win Back Abandoned Checkouts'
    ],
    methodology: 'Paid ads and storefront conversion should be reviewed together before deciding whether to scale. I pair fast, trust-rich Shopify and WooCommerce product pages, discovery set bundles, and streamlined checkouts with keyword-indexed Amazon A+ content.',
    proofPoints: [
      'GM Modular: ₹93.85 lakh storewide Shopify sales and 6,300 orders (1 Nov 2025–26 Dec 2026); distinct from ad-attributed revenue.',
      'Generated ₹7.95 Lakhs in direct GMV across WooCommerce and Amazon Seller Central for Jaffri Creations across 100+ SKUs',
      'Decoy Luxury: 1,390 digital-paid orders in the October and November 2026 extracts; payment status does not establish delivered profit.'
    ],
    relatedCaseStudyIds: [10, 11, 6, 2],
    faqs: [
      {
        q: 'Can you manage both our D2C website (Shopify/WooCommerce) and our Amazon Seller Central account?',
        a: 'Yes. I manage your D2C Shopify or WooCommerce storefront alongside your Amazon Seller Central catalog, A+ content, and Sponsored Ads while reviewing order economics separately on each channel.'
      },
      {
        q: 'How do you increase store sales without increasing ad spend?',
        a: 'By introducing discovery sets, tiered product bundles, clear trust signals, faster mobile product pages, simplified checkout steps, and automated WhatsApp cart recovery. I validate any change against comparable conversion and order data.'
      },
      {
        q: 'Do you handle large catalogs with 100+ products?',
        a: 'Yes. I have hands-on experience optimizing 100+ SKU catalogs across Shopify, WooCommerce, Google Merchant Center, and Amazon Seller Central.'
      }
    ]
  },
  {
    slug: 'seo-local-seo-youtube-growth',
    shortName: 'SEO, Google Maps & YouTube Ranking',
    eyebrow: 'Organic Search, Local Maps & Video Discovery Services',
    title: 'SEO Services in India: Google Search, Local Maps & YouTube Discovery',
    metaTitle: 'SEO Freelancer & Services in India | Google Search, Local Maps & YouTube — Ayaz Aftab',
    metaDescription: 'Grow organic leads from Google Search, Google Maps, and YouTube. SEO specialist in India delivering +30% organic traffic, 247,000+ YouTube views, and 1,465+ local buyer actions.',
    heroSummary: 'Build discoverable, useful pages for people already searching for your business. I review crawlability, search intent, Google Business Profile and video discovery, then measure relevant impressions, visits and genuine enquiries.',
    keyMetricBadge: '+30% Organic Traffic • 247K+ YouTube Views',
    targetAudience: 'Designed for service businesses, D2C e-commerce brands, doctors & clinics, real estate firms, CA/financial practices, and multi-location businesses across India seeking compounding Google organic traffic.',
    deliverables: [
      'Technical SEO audit and real-world Core Web Vitals improvements',
      'Commercial Buyer Keyword Research & Competitor Gap Analysis via Semrush',
      'On-Page SEO for Service Landing Pages, City Pages & E-commerce Collections',
      'Google Business Profile (Local Maps SEO) Optimization for Direct Customer Calls',
      'Schema.org JSON-LD Rich Results & AI Answer Engine Optimization (ChatGPT, Perplexity, Google AI)',
      'YouTube Video SEO (Search Trend Mapping, Titles, Chapters, Thumbnail CTR & Shorts Strategy)'
    ],
    methodology: 'Modern organic visibility requires ranking across Google Web Search, Google Maps, AI Answer Engines, and YouTube together. I eliminate technical crawl bottlenecks first, deploy Schema.org structured data, and build clear service pages around commercial buyer searches.',
    proofPoints: [
      'Boosted organic website search traffic by +30% and Amazon organic discoverability by +40% for Jaffri Creations',
      'Scaled Jaffri Creations YouTube channel from scratch to 247,000+ organic views and 5,200+ watch hours with zero paid video spend',
      'Delivered +25% YoY organic search traffic growth for HICO Tax Consultant and 1,465+ Google Business Profile customer interactions'
    ],
    relatedCaseStudyIds: [2, 4],
    faqs: [
      {
        q: 'How soon can we see ranking and traffic improvements from SEO?',
        a: 'There is no fixed timeframe or ranking guarantee. I measure index coverage, impressions and qualified actions from the baseline, prioritise pages already gaining relevant visibility, and review progress regularly.'
      },
      {
        q: 'Do you optimize websites for AI search engines (ChatGPT, Perplexity, Google AI Overviews)?',
        a: 'I prioritise useful first-hand content, accessible HTML, clear internal links and accurate structured data where applicable. AI search inclusion and rankings cannot be guaranteed.'
      },
      {
        q: 'Can Local SEO help my business get more phone calls in my city?',
        a: 'Absolutely. Optimizing your Google Business Profile for local commercial searches helped drive 1,465+ direct customer calls, map direction requests, and website visits.'
      }
    ]
  },
  {
    slug: 'ga4-gtm-capi-tracking-cro',
    shortName: 'Website CRO & Server-Side Ad Tracking',
    eyebrow: 'Conversion Rate Optimization & Full-Funnel Attribution',
    title: 'Website Conversion Optimization (CRO) & Server-Side Tracking (GA4, GTM, Meta CAPI)',
    metaTitle: 'Website CRO, GA4, Google Tag Manager & Meta CAPI Expert India | Ayaz Aftab',
    metaDescription: 'GA4, Google Tag Manager, Meta CAPI and landing-page CRO: diagnose weak conversion signals and test practical website improvements.',
    heroSummary: 'Which customer actions are being missed or counted twice? I audit GA4, Google Tag Manager, Meta Pixel and Conversions API alongside the landing page, then reconcile measured events against business records and test conversion improvements.',
    keyMetricBadge: 'Event validation · Deduplication · CRO',
    targetAudience: 'D2C stores, marketing teams and enquiry-based businesses that need dependable tracking and a clear conversion funnel.',
    deliverables: [
      'Landing page and checkout CRO with measurable test hypotheses',
      'Google Analytics 4 (GA4) Custom Event Architecture (view_item, add_to_cart, purchase, generate_lead)',
      'Google Tag Manager (GTM) Web & Server-Side Trigger Configuration',
      'Meta Pixel and Conversions API event deduplication and match-quality review',
      'Real-Time Looker Studio Executive Dashboards (Spend, ROAS, CPL & Organic Growth)',
      'HubSpot CRM, WhatsApp & Automated Email Lead Nurture Workflows'
    ],
    methodology: 'Meta and Google bidding algorithms are only as effective as the conversion signals you feed them. I validate important tracking signals across GTM, GA4 and Meta CAPI first, then run structured A/B tests on landing page headlines, trust proof, and lead/checkout forms.',
    proofPoints: [
      'MTEI Services historical career record: reported +20% landing-page CVR, −15% bounce rate and −35% acquisition cost; original window was not independently reverified.',
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Built automated HubSpot CRM lead segmentation and nurture workflows for HICO Tax Consultant'
    ],
    relatedCaseStudyIds: [6, 10, 15],
    faqs: [
      {
        q: 'Why is Meta Conversions API (CAPI) and GA4 custom tracking essential before scaling ad spend?',
        a: 'Browser-only tracking may miss events, with the extent varying by browser, consent and setup. I validate browser and server events, consent, deduplication and actual submitted leads or purchases before changing optimisation decisions.'
      },
      {
        q: 'What does a Landing Page & Checkout CRO audit cover?',
        a: 'I diagnose visitor drop-off points in GA4, test messaging, improve real-user mobile performance and review contact and checkout flows. No speed score or conversion lift is guaranteed.'
      },
      {
        q: 'Do you build live Looker Studio reporting dashboards?',
        a: 'Yes. I build clean Looker Studio dashboards combining Google Ads, Meta Ads, GA4, and Search Console so you can monitor spend, ROAS, and leads in real time.'
      }
    ]
  }
];

export const dedicatedLandingPagesData: LandingPageData[] = [
  {
    slug: 'google-ads-freelancer-india',
    navLabel: 'Google Ads Freelancer India',
    breadcrumbLabel: 'Google Ads Freelancer India',
    eyebrow: 'GOOGLE ADS FREELANCER INDIA • SEARCH, PMAX & SHOPPING',
    h1: 'Google Ads Freelancer India — High-Intent Search, Performance Max & Shopping',
    subtitle: 'Search, Shopping and Performance Max campaigns designed around commercial intent, clean tracking and reporting that separates clicks from orders.',
    badge: 'Search intent · Shopping · Performance Max',
    metrics: [
      { value: '18', label: 'Dated and historical case studies' },
      { value: '101', label: 'Zerya historical reported Google conversions (22 Oct–15 Nov 2026)' },
      { value: '162', label: 'Special Minds Google WhatsApp-button clicks (3 Aug–27 Dec 2026)' },
      { value: '2', label: 'Google Ads case studies with dated data' }
    ],
    deliverablesTitle: '1. What You Get with My Google Ads Management in India',
    deliverables: [
      'Exact & Phrase Match Search Campaigns Built Around Buyer Intent + Negative Keyword Hygiene',
      'Performance Max asset groups, brand exclusions and acquisition settings where appropriate',
      'Google Merchant Center Feed Indexing, Custom Margin Labels & Shopping Bid Controls for Shopify / WooCommerce',
      'GA4 Custom Events, Google Tag Manager (GTM) & Enhanced Conversions Signal Setup Before Scaling Spend',
      'Call-Focused Local Search & Google Maps Ad Extensions for Clinics, Real Estate, Legal & Regional Retailers',
      'Live Looker Studio Dashboards Tracking Spend, CPL, ROAS & Search Term Quality 24/7'
    ],
    workflowTitle: '2. How I Audit & Scale Indian Google Ads Accounts',
    workflowSteps: [
      {
        title: 'Day 1–2: Wasted Spend & Tracking Audit (Initial Review)',
        detail: 'Before spending another rupee, I inspect search terms, broad-match bleed, PMax brand cannibalization, and GTM/GA4 Enhanced Conversions so conversion signals reach Google Smart Bidding cleanly.'
      },
      {
        title: 'Week 1: Clean Intent Segmentation',
        detail: 'Separate high-intent commercial exact-match Search from branded campaigns, prune junk placements, and split Google Shopping feeds by product margin and bestsellers.'
      },
      {
        title: 'Ongoing Weekly Sprints: Landing Page CRO & Bid Scaling',
        detail: 'Test creative and landing page changes against an agreed baseline, then review actual conversion outcomes and economics before increasing budget.',
      }
    ],
    localOrScopeTitle: '3. Pan-India & International Google Ads Coverage',
    localOrScopeBody: 'Based in Kolkata, I manage Google Search, Shopping, Performance Max, and YouTube campaigns for D2C stores and lead-gen businesses across Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Ahmedabad, Jaipur, and international markets (UAE, UK, US). Certified in Google GA4, AI-Powered Performance Ads & Shopping.',
    pricingTitle: 'Transparent Monthly Retainers & Zero Ad Markup',
    pricingSummary: 'I agree a scope-specific fee, deliverables, reporting cadence and test budget before work starts. Media spend is separate and paid directly to Google through your own ad account.',
    proofPoints: [
      'Managed ₹2L/mo Google PMax & Search retargeting for Jaffri Creations at historically reported 4.5× ROAS across 34,900+ commercial clicks',
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Delivered 9,452 reported acquisitions (historical record) with -35% CPA reduction and +20% landing page CVR lift for MTEI Services'
    ],
    relatedCaseStudyIds: [12, 15, 2],
    relatedServiceSlugs: ['performance-marketing-meta-google-ads', 'ga4-gtm-capi-tracking-cro'],
    faqs: [
      {
        q: 'How do you stop Google Performance Max (PMax) from inflating ROAS on branded searches?',
        a: 'I isolate branded queries into a separate exact-match Search campaign, attach brand exclusion lists to Performance Max, and configure customer acquisition settings so PMax focuses on cold commercial buyers rather than people already typing your company name.'
      },
      {
        q: 'What is the ideal starting Google Ads budget in India?',
        a: 'The starting budget depends on search demand, conversion value, location and current conversion volume. I agree a test budget and measurement plan before recommending expansion.'
      },
      {
        q: 'Do you set up Google Tag Manager and GA4 Enhanced Conversions?',
        a: 'Yes. Every Google Ads retainer begins with verifying GTM, GA4 custom purchase/lead events, and Enhanced Conversions so bidding algorithms optimize for verified buyers and qualified phone/WhatsApp leads.'
      },
      {
        q: 'How much does a Google Ads freelancer in India cost per month?',
        a: 'I quote a management fee after reviewing monthly media spend, account complexity, product and location count, and tracking requirements. Advertising spend is separate and paid directly to Google.'
      }
    ]
  },
  {
    slug: 'meta-ads-freelancer-india',
    navLabel: 'Meta Ads Freelancer India',
    breadcrumbLabel: 'Meta Ads Freelancer India',
    eyebrow: 'META ADS FREELANCER INDIA • FACEBOOK & INSTAGRAM CBO/ABO',
    h1: 'Meta Ads Freelancer India — Facebook & Instagram Campaign Management',
    subtitle: 'Meta Ads creative testing, campaign architecture, catalogue work and conversion measurement. Distinguish conversation starts from qualified enquiries and attributed purchases.',
    badge: 'Dated case studies · practical execution',
    metrics: [
      { value: '474', label: 'Classy Couture Meta conversations (1–21 Dec 2026)' },
      { value: '₹7.99', label: 'Classy Couture cost per conversation (same window)' },
      { value: '80', label: 'Sudipti Meta-attributed purchases (10 Mar–27 Dec 2026)' },
      { value: '18', label: 'Dated and historical case studies' },
    ],
    deliverablesTitle: '1. Complete Facebook & Instagram (Meta Ads) Execution Scope',
    deliverables: [
      'Structured CBO Scaling & ABO Testing Architecture Across Prospecting, Lookalikes & Dynamic Product Catalogs',
      'Weekly Creative Sprints: 3–5 Ad Concepts Every Week (UGC Reels, Unboxing Hooks, Comparison Static Carousels)',
      'Server-side Meta CAPI and browser Pixel event validation and deduplication',
      'Advantage+ Shopping & WhatsApp / Lead-Form Funnels Connected Directly to CRM Workflows',
      'Bundle and discovery-set merchandising experiments for Shopify and WooCommerce',
      'Frequency Cap Monitoring & Thumb-Stop Ratio Optimization Before CPA Spikes'
    ],
    workflowTitle: '2. How I Scale Meta Ads Without Burning Creative Fatigue',
    workflowSteps: [
      {
        title: 'Signal Repair First (Pixel + Server-Side Meta CAPI)',
        detail: 'Browser-only tracking may miss events because of device settings, browser restrictions and connection failures. I configure deduplicated CAPI so Meta sees real purchases and quality leads before raising budgets.'
      },
      {
        title: 'Weekly 3–5 Creative Concept Pipeline',
        detail: 'Creative is one important input alongside auction, audience, optimisation objective and measured conversion signals. I script unboxing hooks, founder explainers, problem-solution carousels, and social-proof variations—rotating losers out before frequency inflates CPM.'
      },
      {
        title: 'Controlled CBO + Storefront Conversion Alignment',
        detail: 'Test creative and landing page changes against an agreed baseline, then review actual conversion outcomes and economics before increasing budget.',
      }
    ],
    localOrScopeTitle: '3. D2C E-commerce & High-Volume Lead Gen Across India',
    localOrScopeBody: 'My experience includes FFACE commerce accounts and acquisition work through agency and in-house roles, with campaign and store data considered separately.',
    pricingTitle: 'Clear Retainer Pricing & 100% Business Manager Ownership',
    pricingSummary: 'I quote a dedicated scope based on spend, creative requirements and measurement gaps. You retain control of your Meta ad account and pay the platform directly.',
    proofPoints: [
      'Generated 9,452 reported acquisitions (historical record) at ₹49.86 CPL (-35% CPA reduction) and +20% landing page CVR for MTEI Services',
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Executed Shopify discovery-set offers and catalog dynamic ads driving repeat luxury orders and dealer demand'
    ],
    relatedCaseStudyIds: [5, 13, 6, 7],
    relatedServiceSlugs: ['performance-marketing-meta-google-ads', 'ecommerce-growth-shopify-woocommerce-amazon'],
    faqs: [
      {
        q: 'Do you help script ad creatives or only click buttons in Meta Ads Manager?',
        a: 'Creative is one of several important performance levers, alongside offer, delivery, measurement and campaign settings. I provide weekly creative direction—covering 3–5 hook scripts, UGC unboxing shot lists, static comparison layouts, and copy angles tailored to Indian buyers.'
      },
      {
        q: 'Why is Meta Conversions API (CAPI) necessary if we already installed the Meta Pixel?',
        a: 'Browser-only tracking can miss events; the loss varies by setup and browser. Server-side CAPI with event deduplication raises Event Match Quality to improve measurement, subject to event consent, correct deduplication and data quality.'
      },
      {
        q: 'Can you reduce junk leads on Instagram & Facebook Instant Forms?',
        a: 'I test higher-intent questions, verification where supported and clearer landing-page context, then inspect genuine human-qualified outcomes. An inexpensive form submission is not evidence of a qualified lead.'
      },
      {
        q: 'Do you own or touch our Meta Business Manager billing?',
        a: 'Never. You add my agency/partner seat inside your Business Manager and pay Meta directly with your corporate card—zero ad markup and access limited to agreed responsibilities.'
      }
    ]
  },
  {
    slug: 'digital-marketing-freelancer-in-kolkata',
    navLabel: 'Digital Marketing Freelancer in Kolkata',
    breadcrumbLabel: 'Digital Marketing Freelancer in Kolkata',
    eyebrow: 'KOLKATA HQ • PAN-INDIA PERFORMANCE & SEO PARTNER',
    h1: 'Digital Marketing Freelancer in Kolkata — Pan-India Performance & SEO Growth',
    subtitle: 'Based in Kolkata, I work with founders and marketing teams on paid media, local discovery, Shopify and conversion measurement across India and remote markets.',
    badge: 'Dated case studies · practical execution',
    metrics: [
      { value: 'Since 2021', label: 'Professional marketing practice' },
      { value: '1,465+', label: 'Local GBP Buyer Actions' },
      { value: '18', label: 'Dated and historical case studies' },
      { value: 'Kolkata', label: 'Based in India · remote work' }
    ],
    deliverablesTitle: '1. Full-Stack Digital Marketing Services in Kolkata & Pan-India',
    deliverables: [
      'Kolkata & Eastern India Local SEO: Google Business Profile Optimization, Map Pack Visibility & Phone/Direction Actions',
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'D2C e-commerce: Shopify, WooCommerce and Amazon Seller Central merchandising and measurement',
      'Technical and on-page SEO, local search and YouTube video discovery',
      'GA4, GTM, Meta CAPI event validation and landing-page conversion experiments',
      'In-Person Strategy Reviews in Kolkata (Salt Lake Sector V, Park Street, New Town) or Daily WhatsApp/Google Meet Remote'
    ],
    workflowTitle: '2. Why Kolkata Brands Choose a Senior Freelancer Over City Agencies',
    workflowSteps: [
      {
        title: 'Direct Senior Strategist — Never Handed Off to Interns',
        detail: 'Many local agencies win your retainer with a senior pitch and then delegate daily ad spend to junior trainees. In Kolkata and pan-India, I personally build, test, and report on your campaigns.'
      },
      {
        title: 'Local Commercial Fluency + National D2C Scale',
        detail: 'Whether driving patient/client phone calls across Salt Lake, Ballygunge, Park Street, and Howrah or scaling national D2C orders across Mumbai, Delhi NCR, and Bengaluru, campaigns match unit economics.'
      },
      {
        title: 'Transparent Scope-based fee & Live Looker Studio Access',
        detail: 'Track every rupee spent, cost per lead, and net ROAS live. Media billing stays directly on your corporate card with ₹0 markup.'
      }
    ],
    localOrScopeTitle: '3. Serving Kolkata Commercial Hubs & Founders Across India',
    localOrScopeBody: 'Working in Kolkata, West Bengal, I support clinics, real estate developers, coaching institutes, restaurants, B2B exporters, and D2C brands across Park Street, Salt Lake Sector V, New Town (Rajarhat), Ballygunge, Behala, and Howrah—alongside pan-India mandates (including FFACE in Kolkata, Jaffri Creations, MTEI Services, and HICO Tax Consultant) and global remote accounts in UAE, UK, and US.',
    pricingTitle: 'Flexible Retainers Built for Growing Kolkata & Pan-India Teams',
    pricingSummary: 'Monthly retainers range from a quoted scope-specific fee depending on channel mix (Paid Ads, Local SEO, E-commerce Ops), with transparent 14-to-30 day notice terms and jurisdiction in Kolkata, West Bengal.',
    proofPoints: [
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Historical career reporting includes 1,465+ GBP customer interactions at HICO and +30% organic traffic at Jaffri. These are separate metrics and engagements.',
      'MTEI Services historical career record: 9,452 reported acquisitions at ₹49.86 CPL (−35% acquisition cost); HICO historical record: +25% year-on-year organic traffic.'
    ],
    relatedCaseStudyIds: [1, 2, 3, 4],
    relatedServiceSlugs: ['seo-local-seo-youtube-growth', 'performance-marketing-meta-google-ads'],
    faqs: [
      {
        q: 'Can we meet in person in Kolkata to discuss our marketing audit and strategy?',
        a: 'Yes. Because I am based in Kolkata, West Bengal, we can schedule an initial strategy review around Park Street, Salt Lake Sector V, or New Town—or kick off immediately via WhatsApp (+91 9263588321) and Google Meet with a initial audit.'
      },
      {
        q: 'Do you only work with Kolkata businesses, or pan-India D2C brands too?',
        a: 'While my home base is Kolkata, West Bengal, most active mandates span pan-India e-commerce and lead-gen brands across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai, and international remote clients in the UAE, UK, and US.'
      },
      {
        q: 'How does Local SEO & Google Business Profile help Kolkata service businesses?',
        a: 'Optimizing GBP categories, local citations, service landing pages, and review velocity drives high-intent phone calls and direction clicks—the historical HICO record reports 1,465+ GBP customer interactions, not 1,465 qualified leads.'
      },
      {
        q: 'What is included in your Initial Growth Audit for Kolkata founders?',
        a: 'Send your website URL and goals via WhatsApp or the audit form below. I review your brief and agree a practical scope and timing before an audit.'
      }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: 1, slug: 'fface-gm-modular-decoy-luxury-paid-media-ecommerce', category: 'ppc',
    client: 'FFACE (GM Modular & Decoy Luxury)',
    title: 'FFACE: connecting retail and fragrance acquisition to storefront evidence',
    imageUrl: '/images/brands/gm-arc.webp',
    keyResult: 'GM Modular 1.39× · Decoy 0.88× Meta value / all spend',
    summary: 'Professional FFACE engagement covering paid media, e-commerce operations, product catalogues, merchandising and attribution. Two dedicated Meta reports and separate native Shopify records reveal different business models and economics.',
    tags: ['Meta Ads', 'Google Ads', 'Shopify', 'GA4 & GTM', 'Reporting & attribution'],
    challenge: 'Evaluate paid acquisition and store performance across distinct electrical and fragrance businesses. Avoid implying that all store sales are generated by advertising.',
    role: 'As a performance marketing and e-commerce specialist working through FFACE, I review paid media campaigns, catalogue advertising, creative concepts, tracking, product merchandising and checkout friction.',
    strategy: 'Compare matching platform spend and conversion value alongside independently scoped all-channel Shopify orders and payment records. Identify which acquisition decisions require delivered-order and margin validation.',
    execution: 'I reviewed the dedicated Meta campaign reports and store analytics. The broader project scope includes product catalogue ads, weekly creative testing, Shopify merchandising and tracking; the data below describes the full reporting accounts, not my sole incremental impact.',
    results: ['GM Modular: Meta purchase value ₹78,23,624.35 / ₹56,41,323.08 all-objective spend = 1.39×.', 'Decoy Luxury: Meta purchase value ₹21,93,128.27 / ₹24,93,165.02 all-objective spend = 0.88×.', 'Decoy October–November exports: 1,390 paid digital orders; digital net payment value share 99.84% in full-period payment report.', 'All-channel store sales and ad-platform conversion value are distinct. Delivered profit remains unverified.'],
    testimonial: '', visuals: ['/images/brands/gm-shopify-native.webp', '/images/brands/decoy-shopify-archive.webp'],
    evidence: {period:'1 Nov 2025–26 Dec 2026; Decoy order extracts Oct–Nov 2026',columns:['Report metric','GM Modular','Decoy Luxury'],rows:[['Meta reported purchases','5,922','5,210'],['Meta purchase value','₹78,23,624.35','₹21,93,128.27'],['All-objective media spend','₹56,41,323.08','₹24,93,165.02'],['Reported value / all spend','1.39×','0.88×'],['All-channel Shopify total sales','₹93.85 lakh','₹23.05 lakh']],note:'Source: native dedicated FFACE campaign reports and Shopify records reviewed 27 Dec 2026. Each account and channel has its own report scope. Store totals include non-ad channels and are not incremental ad revenue. See the two dedicated cases for payment and fulfilment detail.'},
    editorial:{category:'Agency role · FFACE',metric:'1.39× / 0.88×',label:'Meta value / all spend'},
  },
  {
    id: 2,
    slug: 'jaffri-creations-ecommerce-ppc-seo',
    category: 'ecommerce',
    client: 'Jaffri Creations Fountain Decor Pvt. Ltd.',
    title: 'D2C WooCommerce & Amazon Growth (₹7.95L GMV at historically reported 4.5× ROAS)',
    imageUrl: '/images/brands/jaffri-fountain.webp',
    keyResult: '₹7.95L GMV • historically reported 4.5× ROAS',
    summary: 'Scaled D2C WooCommerce and Amazon Seller Central storefronts to ₹7.95L in direct GMV while managing Google PMax & Meta campaigns at historically reported 4.5× ROAS and +30% organic SEO growth.',
    tags: ['Amazon Seller Central', 'Google PMax & Shopping', 'WooCommerce', 'Technical SEO', 'A+ Content'],
    challenge: 'Establish a profitable multi-channel e-commerce engine across D2C WooCommerce and Amazon Seller Central while capturing high-intent commercial buyers via paid and organic search.',
    role: 'As Digital Marketing Executive (Growth & Operations), I owned end-to-end e-commerce operations, Google PMax & Meta Ads management, Amazon A+ catalog optimization, and technical SEO.',
    strategy: 'Built a three-pillar growth engine: (1) optimizing 100+ SKUs across WooCommerce and Amazon Seller Central, (2) running Google Performance Max, Search & Meta retargeting campaigns at historically reported 4.5× ROAS, and (3) scaling organic search visibility.',
    execution: 'Restructured Google PMax and Search campaigns with high-intent keyword segmentation and Merchant Center feed optimization. Overhauled Amazon product detail pages with enhanced A+ content and backend search terms. Executed on-page and technical SEO across product and category templates.',
    results: [
      'Drove ₹7.95 Lakhs in direct GMV across D2C WooCommerce & Amazon storefronts',
      'Managed ₹2L/mo in Google PMax & Meta retargeting campaigns at a historically reported 4.5× ROAS (34,900+ clicks)',
      'Boosted organic website traffic by +30% and Amazon listing discoverability by +40%',
      'Generated high-ticket B2B & D2C commercial orders valued between ₹5 Lakhs and ₹13 Lakhs',
      'Drove 1,465+ verified local buyer interactions via Google Business Profile'
    ],
    testimonial: '',
    visuals: [],
    evidence:{period:'Oct 2023–Sep 2025 role; exact report dates not independently reverified',columns:['Historical career record','Reported result'],rows:[['Combined WooCommerce & Amazon GMV','₹7.95 lakh'],['Reported paid media budget','₹2 lakh/month'],['Reported commercial clicks','34,900+']],note:'Source: historical professional record. Original exports and exact metric windows unavailable in this review; do not interpret reported GMV as Amazon-only sales or incremental ad revenue.'},
  },
  {
    id: 3,
    slug: 'mtei-services-meta-ads-lead-generation',
    category: 'ppc',
    client: 'MTEI Services Pvt. Ltd.',
    title: 'High-Velocity Acquisition Funnel (9,452 Conversions & -35% CPA)',
    imageUrl: '/images/work/agency-reporting.svg',
    keyResult: '9,452 Leads • ₹49.86 CPL',
    summary: 'Engineered full-funnel Meta & Google acquisition campaigns generating 9,452 reported customer acquisitions, reducing CPA/CPL by 35% (₹49.86/lead) and lifting landing page CVR by 20%.',
    tags: ['Meta Ads', 'Google Ads', 'Landing Page CRO', 'A/B Testing', 'Lead Generation'],
    challenge: 'Generate a high daily volume of qualified customer and student acquisitions within strict cost-per-lead targets while eliminating mobile landing page drop-offs.',
    role: 'Served as Performance Marketing & CRO Specialist (Contract) responsible for Meta & Google campaign architecture, multivariate creative testing, and landing page conversion rate optimization (CRO).',
    strategy: 'Built segmented full-funnel paid campaigns combining custom lookalike audiences, high-intent search capture, and streamlined mobile-first lead capture landing pages.',
    execution: 'Conducted rapid A/B testing across ad creatives, headlines, audience segments, and bidding strategies. Redesigned landing page layouts, trust signals, and form friction points to maximize submission velocity.',
    results: [
      'Generated 9,452 reported customer acquisitions across paid social and search funnels',
      'Reduced Cost Per Acquisition / Cost Per Lead (CPA/CPL) by 35% (averaging ₹49.86 CPL)',
      'Lifted landing page conversion rates (CVR) by +20% and reduced bounce rates by 15%',
      'Managed ₹4.7 Lakhs in campaign spend with sustained positive client ROI'
    ],
    testimonial: '',
    visuals: [],
    evidence:{period:'Historical career record; exact acquisition window not independently reverified',columns:['Career record','Reported result'],rows:[['Customer acquisitions','9,452'],['Cost per lead','₹49.86'],['Reported acquisition cost change','−35%'],['Reported landing-page CVR change','+20%']],note:'Source: historical career record; original campaign export and exact report window not reverified here. No claim of independently qualified leads or confirmed enrollment.'},
  },
  {
    id: 4,
    slug: 'jaffri-creations-youtube-seo-organic-growth',
    category: 'seo',
    client: 'Jaffri Creations Fountain Decor Pvt. Ltd.',
    title: 'YouTube Video SEO & Organic Discovery Engine (247,000+ Views)',
    imageUrl: '/images/brands/jaffri-fountain.webp',
    keyResult: '247,000+ Organic Views',
    summary: 'Scaled organic video discovery from scratch to 247,000+ views and 5,200+ watch hours using YouTube Video SEO, keyword trend mapping, and high-retention content structuring.',
    tags: ['YouTube Video SEO', 'Short-Form Hooks', 'Keyword Research', 'Organic Discovery', 'Brand Authority'],
    challenge: 'Build sustainable top-of-funnel product discovery and brand authority without relying on paid video advertising.',
    role: 'Managed end-to-end YouTube channel SEO, search trend analysis, metadata optimization, thumbnail CTR testing, and audience retention analytics.',
    strategy: 'Targeted high-search-volume, low-competition commercial product topics using Semrush and YouTube Search Trends, optimizing titles, descriptions, chapters, and tags for long-tail discovery.',
    execution: 'Published a consistent cadence of search-optimized product showcase and short-form videos, improving click-through rates (CTR) and average view duration to trigger algorithmic recommendations.',
    results: [
      'Accumulated 247,000+ organic YouTube views with zero paid video promotion',
      'Generated 5,200+ hours of high-retention organic watch time',
      'Established YouTube Search as a primary top-of-funnel D2C product discovery channel',
      'Assisted direct WooCommerce and Amazon store conversions'
    ],
    testimonial: '',
    visuals: [],
    evidence:{period:'Oct 2023–Sep 2025 role; exact reporting window not independently reverified',columns:['Historical career record','Reported result'],rows:[['Organic YouTube views','247,000+'],['Watch hours','5,200+']],note:'Source: historical professional record. Original YouTube Studio export not available in this review. This is not a claim of current view totals or sales.'},
  },
  ...evidenceCases as Project[],
  ...expandedCases as Project[],
];

const experienceData: ExperienceItem[] = [
  {id:'exp-cartlitic',role:'Founder · Independent Growth Practice',company:'Cartlitic',period:'Current practice',location:'India',bullets:['Develop research-led digital marketing and e-commerce service strategy, technical measurement reviews and an evidence-led approach to client commercial decisions.','Professional experience spans independent, agency and in-house roles. A brand listed in the directory is not necessarily a direct Cartlitic contract.']},
  {
    id: 'exp-ameyaa',
    role: 'Performance Marketing — Client Account Operations',
    company: 'Ameyaa Digital',
    period: '2026 – Present',
    location: 'India',
    bullets: [
      'Managed campaign review and performance reporting across a 21-client portfolio, including Meta messaging, lead generation and sales objectives.',
      'Reviewed lead quality, traffic and conversion signals; coordinated location-specific campaign assets and reporting for luxury kitchens, apparel and service brands.',
      'Prepared client-level performance reviews, corrective action plans and lead-quality monitoring trackers.'
    ]
  },
  {
    id: 'exp-fface',
    role: 'Performance Marketing & E-commerce Specialist',
    company: 'FFACE (GM Modular & Decoy Luxury Perfumes)',
    period: 'Nov 2025 – Present',
    location: 'Kolkata, West Bengal, India (Pan-India & Global)',
    bullets: [
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Lead end-to-end Shopify e-commerce operations for Decoy Luxury, overseeing catalog merchandising, bundle/discovery set offers, and checkout CRO to grow AOV and repeat purchases.',
      'Execute multi-channel digital campaigns and dynamic product catalog ads for GM Modular to boost brand visibility, dealer inquiries, and localized retail demand.',
      'Partner with creative teams to test 3–5 weekly ad concepts (unboxing hooks, UGC angles, static carousels), combating ad fatigue and improving thumb-stop ratios.',
      'Manage GTM/GA4 custom purchase events and Meta Pixel/CAPI tracking to ensure accurate full-funnel attribution across all managed accounts.'
    ]
  },
  {
    id: 'exp-jaffri',
    role: 'Digital Marketing Executive (Growth & Operations)',
    company: 'Jaffri Creations Fountain Decor Pvt. Ltd.',
    period: 'Oct 2023 – Sep 2025',
    location: 'India',
    bullets: [
      'Scaled D2C WooCommerce and Amazon storefronts, optimizing 100+ SKUs, pricing, and inventory to generate ₹7.95L in direct GMV.',
      'Managed ₹2L/mo in Google PMax, Search, and Meta retargeting campaigns at a historically reported 4.5× ROAS, driving 34,900+ high-intent clicks.',
      'Overhauled on-page SEO, technical site structure, and Amazon A+ listings, boosting website organic traffic by 30% and marketplace discoverability by 40%.',
      'Spearheaded YouTube SEO and short-form video distribution, generating 247K+ organic views to support top-of-funnel product discovery.'
    ]
  },
  {
    id: 'exp-mtei',
    role: 'Performance Marketing & CRO Specialist (Contract)',
    company: 'MTEI Services Pvt. Ltd.',
    period: '2023 · historical record',
    location: 'India',
    bullets: [
      'Engineered full-funnel Meta and Google acquisition campaigns that delivered 9,452 reported customer acquisitions.',
      'Reduced CPA/CPL by 35% through rapid A/B testing of ad creatives, audience segments, and bidding strategies.',
      'Redesigned landing page layouts and checkout/lead flows, lifting conversion rates by 20% and reducing bounce rates by 15%.'
    ]
  },
  {
    id: 'exp-hico',
    role: 'Digital Marketing Specialist',
    company: 'HICO Tax Consultant (Financial & Professional Services)',
    period: 'Jul 2021 – Jun 2023',
    location: 'India',
    bullets: [
      'Managed Google Search and LinkedIn Ads targeting high-intent commercial decision-makers, improving lead-to-consultation conversion rates.',
      'Automated email nurture workflows and lead segmentation in HubSpot CRM to shorten the B2B sales cycle.',
      'Directed technical SEO and content marketing initiatives, achieving 25% YoY organic traffic growth.'
    ]
  }
];

const processStepsData = [
  {
    step: '01 / Audit & Attribution',
    title: 'GA4, GTM & Meta CAPI Diagnostics',
    description: 'I audit your website speed, landing pages, and ad accounts first—configuring 100% accurate GA4 custom events, Google Tag Manager, and Meta CAPI so every lead and sale is tracked.'
  },
  {
    step: '02 / Buyer Architecture',
    title: 'High-Intent Google & Meta Funnels',
    description: 'Structuring high-ROAS Meta Ads (CBO/ABO), Google Search, Shopping & Performance Max campaigns alongside commercial SEO landing pages targeting ready-to-buy customers across India.'
  },
  {
    step: '03 / Creative & Store CRO',
    title: 'Creative testing & measurable website CRO',
    description: 'Testing 3–5 fresh video and carousel ad concepts weekly while optimizing your Shopify, WooCommerce, Amazon, or lead landing pages to improve conversion from existing traffic.'
  },
  {
    step: '04 / Profitable Scale',
    title: 'Google & Meta campaigns that connect spend to business outcomes',
    description: 'Hands-on acquisition, commerce and measurement work, supported by dated campaign and store evidence rather than a guaranteed outcome.',
  }
];

const servicesData = [
  {
    id: 'service-freelance',
    title: 'Hire Me as Your Growth & Ads Partner',
    description: 'Hands-on acquisition, commerce and measurement work, supported by dated campaign and store evidence rather than a guaranteed outcome.',
    items: [
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Technical SEO, local Google Maps visibility and YouTube discovery',
      'Shopify, WooCommerce & Amazon Store Revenue Scaling',
      'Direct WhatsApp Access & Live Looker Studio Executive Dashboards'
    ],
    cta: 'Book a Consultation on WhatsApp',
    href: WHATSAPP_URL,
    icon: 'whatsapp',
    isWhatsapp: true
  },
  {
    id: 'service-consulting',
    title: 'Agency Growth Retainer & Full-Funnel CRO',
    description: 'For businesses that need an agency engagement, Cartlitic offers a scoped review of acquisition, SEO, measurement and conversion improvements.',
    items: [
      'Full-Funnel Lead Generation & E-commerce P&L Scaling',
      'Landing page & checkout CRO with baseline validation',
      'GA4 Custom Events, GTM & Server-Side Meta CAPI Setup',
      'WhatsApp, Email & HubSpot CRM Automated Lead Workflows'
    ],
    cta: 'Discuss a Cartlitic agency engagement',
    href: 'https://cartlitic.com/contact?utm_source=ayaz_portfolio&utm_medium=referral&utm_campaign=organic_consulting&utm_content=service_agency#website-enquiry',
    icon: 'arrow-right',
    isWhatsapp: false
  },
  {
    id: 'service-full-time',
    title: 'Executive Growth Lead / Head of Paid Media',
    description: 'Hands-on acquisition, commerce and measurement work, supported by dated campaign and store evidence rather than a guaranteed outcome.',
    items: [
      'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
      'Shopify, WooCommerce & Amazon Seller Central Operations',
      'GA4, GTM, Meta CAPI & Full-Funnel Attribution Ownership',
      'High-Velocity Creative Testing & Cross-Functional Leadership'
    ],
    cta: 'Download Master Resume (PDF)',
    href: '/resume.pdf',
    icon: 'download',
    download: true,
    isWhatsapp: false
  }
];

const indiaIndustriesData = [
  {
    title: 'D2C Brands, Shopify & Amazon Sellers',
    badge: 'Dated case studies · practical execution',
    description: 'Scale daily online orders for luxury fragrances, fashion, beauty, electronics, and home decor using Meta Ads, Google Shopping/PMax, Shopify CRO, and Amazon A+ listings.'
  },
  {
    title: 'Real Estate, Interior Design & Architecture',
    badge: 'Qualified Site-Visit Leads',
    description: 'Generate verified high-ticket buyer inquiries and site-visit bookings via precision Google Search Ads, Meta Lead Forms, and fast mobile landing pages.'
  },
  {
    title: 'Healthcare Clinics, Doctors & Hospitals',
    badge: 'Local Maps Pack & Patient Calls',
    description: 'Dominate local Google Search and Google Maps when patients search in your city, paired with call-focused Google Ads and WhatsApp appointment funnels.'
  },
  {
    title: 'EdTech, Coaching Institutes & Universities',
    badge: 'Historical MTEI acquisition record',
    description: 'Scale student admissions with proven acquisition funnels across Instagram, Facebook, YouTube, and Google Search at 35% lower cost per inquiry.'
  },
  {
    title: 'B2B Enterprises, Finance, CA & Legal Firms',
    badge: '+25% YoY Organic SEO Growth',
    description: 'Capture commercial decision-makers across India and global markets through Google Search Ads, LinkedIn B2B Ads, Technical SEO, and HubSpot CRM automation.'
  },
  {
    title: 'Retail Franchises & Multi-City Businesses',
    badge: '1,465+ Local Buyer Actions',
    description: 'Turn local search intent into store walk-ins, dealer inquiries, and WhatsApp orders via Google Business Profile optimization and hyper-local paid media.'
  }
];

const indiaCitiesList = [
  'Kolkata',
  'Mumbai',
  'Delhi NCR (Gurugram & Noida)',
  'Bengaluru',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Ahmedabad',
  'Jaipur',
  'Surat',
  'Lucknow',
  'Chandigarh',
  'Indore',
  'Kochi',
  'UAE (Dubai)',
  'UK, US & Global Remote'
];

export interface FAQItem {
  id: string;
  category: 'hiring' | 'meta-google' | 'seo-organic' | 'ecommerce' | 'analytics' | 'process';
  categoryLabel: string;
  question: string;
  answer: string;
}

const allFaqsData: FAQItem[] = [
  {
    id: 'faq-why-hire-freelancer',
    category: 'hiring',
    categoryLabel: 'Hiring & Retainers',
    question: 'Why hire Ayaz Aftab as a dedicated performance marketing freelancer in India instead of an agency?',
    answer: 'I work directly on campaign and measurement decisions. The portfolio shows dated Meta and Shopify snapshots across individual projects; their objectives and spend are separate and no fixed ROAS or acquisition cost is promised.'
  },
  {
    id: 'faq-pricing-retainer',
    category: 'hiring',
    categoryLabel: 'Hiring & Retainers',
    question: 'How much does a freelance performance marketer in India charge for ad management & SEO?',
    answer: 'Freelance retainers depend on your monthly ad spend, store scale, and scope of work. Monthly retainers for dedicated performance marketing typically range from a quoted scope-specific fee, or a performance-hybrid model for qualifying D2C brands spending ₹2L+/month. Ad spend is paid directly to Google and Meta with zero percentage markups. Reporting cadence, dashboard access and CRO scope are agreed before an engagement.'
  },
  {
    id: 'faq-zero-ad-markup',
    category: 'hiring',
    categoryLabel: 'Hiring & Retainers',
    question: 'Do you charge a percentage of ad spend or markup media fees?',
    answer: 'Media spend is paid directly to your advertising platforms. My scope and management fee are agreed separately before work starts, with no percentage markup on the media bill.'
  },
  {
    id: 'faq-minimum-budget',
    category: 'hiring',
    categoryLabel: 'Hiring & Retainers',
    question: 'What is the minimum monthly ad budget required to work together?',
    answer: 'Budget depends on auction costs, actual conversion rate, unit economics and test duration. I assess whether the spend is enough to make a decision, agree a test and guard against scaling from a small or unqualified sample.'
  },
  {
    id: 'faq-budget-roas',
    category: 'meta-google',
    categoryLabel: 'Meta & Google Ads',
    question: 'What scale of monthly ad budgets and ROAS results does Ayaz Aftab manage?',
    answer: 'I work directly on campaign and measurement decisions. The portfolio shows dated Meta and Shopify snapshots across individual projects; their objectives and spend are separate and no fixed ROAS or acquisition cost is promised.'
  },
  {
    id: 'faq-creative-fatigue',
    category: 'meta-google',
    categoryLabel: 'Meta & Google Ads',
    question: 'How do you combat ad fatigue and rising CPAs on Meta and Google Ads?',
    answer: 'I work directly on campaign and measurement decisions. The portfolio shows dated Meta and Shopify snapshots across individual projects; their objectives and spend are separate and no fixed ROAS or acquisition cost is promised.'
  },
  {
    id: 'faq-pmax-search',
    category: 'meta-google',
    categoryLabel: 'Meta & Google Ads',
    question: 'How do you structure Google Performance Max (PMax) without cannibalizing branded Search?',
    answer: 'Unoptimized Google PMax campaigns frequently waste spend bidding on your own brand keywords rather than discovering incremental customers. I isolate brand terms into a dedicated high-intent Search campaign with exact matching, add negative brand keyword lists to PMax asset groups, and configure customer acquisition value rules so Google algorithms prioritize net-new buyers instead of existing customers.'
  },
  {
    id: 'faq-services-offered',
    category: 'seo-organic',
    categoryLabel: 'SEO & Organic Growth',
    question: 'What digital marketing and SEO services do you provide across India?',
    answer: 'I deliver full-stack, execution-first freelance growth services across all of India: (1) Google Ads & Meta Ads (Facebook/Instagram) management for daily leads and sales, (2) Technical SEO, Local SEO (Google Maps), and YouTube Video SEO to improve relevant organic discovery, (3) Shopify, WooCommerce, and Amazon Seller Central store scaling with catalog CRO, and (4) Website Conversion Rate Optimization (CRO) with server-side GA4, GTM, and Meta CAPI tracking.'
  },
  {
    id: 'faq-seo-timeline',
    category: 'seo-organic',
    categoryLabel: 'SEO & Organic Growth',
    question: 'How long does it take to rank on the first page of Google with SEO in India?',
    answer: 'There is no fixed ranking or indexing timeline. First I validate crawlability, relevance, site links and actual Search Console coverage, then measure impressions, clicks and qualified enquiries. We prioritise content that answers real buyer questions, not duplicate city pages.'
  },
  {
    id: 'faq-youtube-seo',
    category: 'seo-organic',
    categoryLabel: 'SEO & Organic Growth',
    question: 'How do you optimize YouTube channels for organic video discovery?',
    answer: 'YouTube operates as the world\'s second largest search engine. In my verified case study for Jaffri Creations, I generated 247,000+ organic views by optimizing video title search intent, designing high-CTR thumbnail hooks, crafting timestamped chapter metadata, structuring keyword tag clusters, and adding transcript closed captions that feed YouTube\'s recommendation algorithm.'
  },
  {
    id: 'faq-ecommerce-cvr',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Amazon',
    question: 'How do you lift conversion rates on Shopify and WooCommerce stores?',
    answer: 'Paid traffic can only perform if the destination converts. I audit and optimize every friction point: implementing sticky mobile Add-to-Cart buttons, single-page checkouts, trust badges near CTA buttons, bundle/discovery set pricing that lifts Average Order Value (AOV), and mobile load times. Each change is tested against a baseline; the MTEI historical landing-page CVR record is not a forecast for other stores.'
  },
  {
    id: 'faq-amazon-growth',
    category: 'ecommerce',
    categoryLabel: 'E-commerce & Amazon',
    question: 'How do you optimize Amazon Seller Central listings and Sponsored Ads?',
    answer: 'Amazon scaling requires combining catalog search visibility with profitable PPC. I optimize backend search terms (250 bytes), write benefit-led bullet points, design visual A+ Content modules, and structure Sponsored Products/Brands campaigns segmented by exact brand, competitor conquesting, and category keywords and assess Total Advertising Cost of Sale (TACoS) against the actual product economics, not a universal target.'
  },
  {
    id: 'faq-signal-loss-capi',
    category: 'analytics',
    categoryLabel: 'Tracking & Analytics',
    question: 'How do you resolve iOS 14.5+ privacy updates, ad blockers, and lost conversion tracking?',
    answer: 'Browser restrictions, consent choices and connection issues affect measurement differently by website. I verify lawful consent, browser and server events, matching and deduplication, then reconcile measured events with store and CRM records. CAPI does not override consent or guarantee complete attribution.'
  },
  {
    id: 'faq-client-reporting',
    category: 'analytics',
    categoryLabel: 'Tracking & Analytics',
    question: 'What reporting dashboards and performance visibility do you provide?',
    answer: 'Reporting cadence and dashboards are agreed in the scope. Where data is available, Looker Studio can combine Google Ads, Meta Ads and GA4 reporting. We track blended Marketing Efficiency Ratio (MER), platform ROAS, Customer Acquisition Cost (CAC), and daily spend pacing. Additionally, I send weekly WhatsApp audio/text summaries detailing what was tested, what won, and what is planned for the next sprint.'
  },
  {
    id: 'faq-cities-india',
    category: 'process',
    categoryLabel: 'Process & Onboarding',
    question: 'Which cities across India and global markets do you serve?',
    answer: 'I provide remote freelance performance marketing and SEO services to founders and enterprises across all major Indian commercial hubs: Kolkata, Mumbai, Delhi NCR (Gurugram/Noida), Bengaluru, Hyderabad, Pune, Chennai, Ahmedabad, Jaipur, Surat, Lucknow, and Chandigarh, as well as international brands in the UAE, UK, and US. Daily communication is handled directly via WhatsApp, Phone, and Google Meet.'
  },
  {
    id: 'faq-how-to-start',
    category: 'process',
    categoryLabel: 'Process & Onboarding',
    question: 'How can I hire you as our digital marketing freelancer or request a growth review in India?',
    answer: 'For a direct consulting project, prepare an email draft with your website and goals and send it from your email client, or open a WhatsApp message. For agency retainers use the Cartlitic review form; for recruitment, see my résumé. Account reviews and any work are agreed first.'
  },
  {
    id: 'faq-onboarding-timeline',
    category: 'process',
    categoryLabel: 'Process & Onboarding',
    question: 'What does the onboarding process look like in the first 7 to 14 days?',
    answer: 'Onboarding is structured into four rapid phases: Days 1–3: Account access via Meta Business Manager and Google Ads MCC, pixel & CAPI health audit, and historical data analysis. Days 4–7: Growth roadmap presentation, audience persona mapping, and creative brief delivery. Days 8–10: New campaign build, ad copy staging, and tracking verification. Days 11+: Campaign launch, daily budget pacing, and sprint reviews.'
  },
  {
    id: 'faq-contract-handover',
    category: 'process',
    categoryLabel: 'Process & Onboarding',
    question: 'How do contracts, notice periods, and account handover work?',
    answer: 'All engagements are structured with professional transparency. Retainers operate on month-to-month or quarterly sprints with a standard 14-to-30 day mutual written notice. There are zero restrictive lock-ins. You retain 100% legal ownership of your ad accounts, pixel history, Looker Studio dashboards, and creative assets at all times.'
  }
];

const faqData = allFaqsData.slice(0, 7);

// --- WEBMCP IMPERATIVE TOOL REGISTRATION ---
function registerWebMCPTools() {
  if (typeof window === 'undefined') return;
  const mc = (document as any).modelContext || (navigator as any).modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;

  try {
    mc.registerTool({
      name: 'get_specialist_summary',
      description: 'Hands-on acquisition, commerce and measurement work, supported by dated campaign and store evidence rather than a guaranteed outcome.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => {
        return JSON.stringify({
          name: 'Ayaz Aftab',
          role: 'Performance Marketing & E-commerce Growth Lead | Digital Marketing Freelancer & Services India',
          experienceYears: '5+',
          location: 'Kolkata, West Bengal, India (Serving All Over India & Global Remote)',
          phone: '+91 9263588321',
          whatsapp: 'https://wa.me/919263588321',
          email: 'ayazaftab9@gmail.com',
          linkedin: 'https://www.linkedin.com/in/ayazaftab',
          resumeUrl: 'https://ayaz-aftab-portfolio.vercel.app/resume.pdf',
          metrics: {
            reportingScope: 'Native Meta reports and separate Shopify analytics; see dated case studies',
            reportedValueRatios: 'GM Modular 1.39× and Decoy Luxury 0.88×; 1 Nov 2025–26 Dec 2026; Meta value / all-objective spend',
            reportedHistoricalAcquisitions: '9,452 reported acquisitions; historical career record, original conversion window not independently verified',
            conversionRateLift: '+20% historical MTEI landing-page CVR; original conversion window not independently reverified',
            ecommerceGMV: 'INR 7.95 Lakhs+ (WooCommerce & Amazon)',
            youtubeViews: '247,000+ Organic Views'
          },
          coreCompetencies: [
            'Google Ads (Search, Shopping & Performance Max)',
            'Meta Ads Manager (Facebook & Instagram CBO/ABO)',
            'Technical SEO, Local Google Maps SEO & YouTube Video SEO',
            'Shopify, WooCommerce & Amazon Seller Central',
            'GA4 Custom Events, GTM & Meta Pixel/CAPI',
            'Full-Funnel Landing Page & Checkout CRO'
          ]
        });
      }
    });

    mc.registerTool({
      name: 'list_case_studies',
      description: 'List and filter Ayaz Aftab digital marketing, performance marketing, SEO, and e-commerce case studies by channel category.',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['all', 'ecommerce', 'ppc', 'seo'],
            description: 'Filter case studies by channel (all, ecommerce, ppc, or seo)'
          }
        }
      },
      execute: async (input: { category?: string }) => {
        const cat = input?.category || 'all';
        const matches = cat === 'all'
          ? projectsData
          : projectsData.filter((p) => p.category === cat);
        return JSON.stringify(matches);
      }
    });
  } catch {
    // Ignore duplicate registration or experimental browser API variations
  }
}

// Register immediately at module evaluation time so Lighthouse snapshot captures WebMCP tools
registerWebMCPTools();

// --- INLINE SVG ICON COMPONENT (Zero External Network Requests) ---
const Icon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true
  };

  switch (name) {
    case 'menu':
      return <svg {...props}><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>;
    case 'x':
      return <svg {...props}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;
    case 'check':
      return <svg {...props}><polyline points="20 6 9 17 4 12" /></svg>;
    case 'check-circle':
      return <svg {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>;
    case 'arrow-right':
      return <svg {...props}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>;
    case 'download':
      return <svg {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
    case 'mail':
      return <svg {...props}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>;
    case 'phone':
      return <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
    case 'whatsapp':
      return <svg {...props}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>;
    case 'sun':
      return <svg {...props}><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>;
    case 'moon':
      return <svg {...props}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>;
    case 'linkedin':
      return <svg {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
    case 'github':
      return <svg {...props}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>;
    case 'briefcase':
      return <svg {...props}><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>;
    case 'settings':
      return <svg {...props}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>;
    case 'bar-chart-2':
      return <svg {...props}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>;
    case 'star':
      return <svg {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;
    case 'tool':
      return <svg {...props}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>;
    case 'award':
      return <svg {...props}><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>;
    case 'chevron-left':
      return <svg {...props}><polyline points="15 18 9 12 15 6" /></svg>;
    case 'chevron-right':
      return <svg {...props}><polyline points="9 18 15 12 9 6" /></svg>;
    case 'chevron-down':
      return <svg {...props}><polyline points="6 9 12 15 18 9" /></svg>;
    case 'help-circle':
      return <svg {...props}><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>;
    case 'copy':
      return <svg {...props}><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;
    case 'file-text':
      return <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>;
    case 'shield':
      return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
    case 'home':
      return <svg {...props}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>;
    default:
      return null;
  }
};

const Logo = () => (
  <span className="identity-monogram" aria-hidden="true">
    <img className="identity-logo-plum" src="/images/identity/Ayaz-Aftab-Monogram-Plum.svg" width="47" height="28" alt="" />
    <img className="identity-logo-ivory" src="/images/identity/Ayaz-Aftab-Monogram-Ivory.svg" width="47" height="28" alt="" />
  </span>
);

const AnimatedSection = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`fade-in-section is-visible ${className}`}>
    {children}
  </div>
);

// --- CORE SECTIONS ---

type NavSectionKey = 'home' | 'about' | 'services' | 'projects' | 'contact';


const Header = ({
  onMenuClick,
  theme,
  onToggleTheme,
  currentPath = '/',
  activeNavKey = 'home', isMenuOpen = false
}: {
  onMenuClick: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  currentPath?: string;
  activeNavKey?: NavSectionKey;
  isMenuOpen?: boolean;
}) => {
  return (
    <header className="header">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div className="container header-container">
        <a href="/" id="nav-logo-link" className="logo-container" aria-label="Ayaz Aftab – home">
          <span className="identity-signature" aria-hidden="true">
            <img className="identity-logo-plum" src="/images/identity/Ayaz-Aftab-Signature-Plum.svg" width="196" height="24" alt="" />
            <img className="identity-logo-ivory" src="/images/identity/Ayaz-Aftab-Signature-Ivory.svg" width="196" height="24" alt="" />
          </span>
          <span className="sr-only">Ayaz Aftab – home</span>
        </a>

        <nav className="nav" aria-label="Primary Navigation">
          <div className="nav-links-row">
            <a
              href="/"
              id="nav-link-home"
              className={`pill-nav-link ${activeNavKey === 'home' ? 'active' : ''}`}
              aria-current={activeNavKey === 'home' && currentPath === '/' ? 'page' : undefined}
            >
              Home
            </a>
            <a
              href="/#experience"
              id="nav-link-about"
              className={`pill-nav-link ${activeNavKey === 'about' ? 'active' : ''}`}
            >
              About
            </a>
            <a
              href="/#services"
              id="nav-link-services"
              className={`pill-nav-link ${activeNavKey === 'services' ? 'active' : ''}`}
            >
              Services
            </a>
            <a
              href="/#client-results"
              id="nav-link-projects"
              className={`pill-nav-link ${activeNavKey === 'projects' ? 'active' : ''}`}
            >
              Case Studies
            </a>
            <a
              href="/#contact"
              id="nav-link-contact"
              className={`pill-nav-link ${activeNavKey === 'contact' ? 'active' : ''}`}
            >
              Contact
            </a>
          </div>
        </nav>

        <div className="header-actions">
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle-btn"
            aria-label={theme === 'dark' ? 'Switch to Ivory theme' : 'Switch to Plum theme'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button
            id="open-mobile-menu-btn"
            onClick={onMenuClick}
            className="menu-icon"
            aria-label="Open navigation menu" aria-expanded={isMenuOpen} aria-controls="mobile-navigation"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

const OffCanvasMenu = ({
  isOpen,
  onClose,
  currentPath = '/',
  activeNavKey = 'home'
}: {
  isOpen: boolean;
  onClose: () => void;
  currentPath?: string;
  activeNavKey?: NavSectionKey;
}) => {
  useEffect(() => {
    if(!isOpen) return;
    const dialog = document.getElementById('mobile-navigation');
    const trigger = document.getElementById('open-mobile-menu-btn');
    document.getElementById('close-mobile-menu-btn')?.focus({preventScroll:true});
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      if (e.key === 'Tab' && dialog) {
        const items = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea')).filter(el=>el.tabIndex>=0 && el.offsetParent!==null);
        if (e.shiftKey && document.activeElement===items[0]) { e.preventDefault();items.at(-1)?.focus(); }
        else if(!e.shiftKey && document.activeElement===items.at(-1)){e.preventDefault();items[0]?.focus();}
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {document.removeEventListener('keydown', handleKey);trigger?.focus({preventScroll:true});};
  }, [isOpen]);
  return (
    <div
      className={`off-canvas-menu-overlay ${isOpen ? 'open' : ''}`}
      onClick={onClose}
      aria-hidden={!isOpen}
      hidden={!isOpen}
    >
      <div
        className={`off-canvas-menu ${isOpen ? 'open' : ''}`}
        id="mobile-navigation" role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <div className="off-canvas-header">
          <a href="/" className="logo-container" onClick={onClose} tabIndex={isOpen ? 0 : -1}>
            <Logo />
            <span className="logo-text">Ayaz Aftab</span>
          </a>
          <button
            id="close-mobile-menu-btn"
            onClick={onClose}
            className="close-menu-btn"
            aria-label="Close menu"
            tabIndex={isOpen ? 0 : -1}
          >
            <Icon name="x" size={20} />
          </button>
        </div>
        <nav className="menu-links" aria-label="Mobile Navigation Links">
          <a
            href="/"
            id="mobile-nav-link-home"
            onClick={onClose}
            className={`menu-link ${activeNavKey === 'home' ? 'active' : ''}`}
            aria-current={activeNavKey === 'home' && currentPath === '/' ? 'page' : undefined}
            tabIndex={isOpen ? 0 : -1}
          >
            <Icon name="home" size={18} /> Home
          </a>
          <a href="/#services" onClick={onClose} className={`menu-link ${activeNavKey === 'services' && currentPath === '/' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="settings" size={18} /> Digital Marketing Services</a>
          <a href="/#brand-directory" onClick={onClose} className="menu-link" tabIndex={isOpen ? 0 : -1}><Icon name="briefcase" size={18} /> Brand experience directory</a>
          <a href="/#client-results" onClick={onClose} className={`menu-link ${activeNavKey === 'projects' && currentPath === '/' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="star" size={18} /> Case Studies</a>
          <a href="/#experience" onClick={onClose} className={`menu-link ${activeNavKey === 'about' && currentPath === '/' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="briefcase" size={18} /> About &amp; 5+ Years Experience</a>
          <a href="/resume" onClick={onClose} className={`menu-link ${currentPath === '/resume' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="download" size={18} /> Online Master Resume</a>
          <a href="/#contact" onClick={onClose} className={`menu-link ${activeNavKey === 'contact' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="mail" size={18} /> Book a Consultation</a>
        
          <details className="identity-menu-more"><summary>More resources <span aria-hidden="true">+</span></summary>
<a href="/#impact" onClick={onClose} className="menu-link" tabIndex={isOpen ? 0 : -1}><Icon name="bar-chart-2" size={18} /> Selected career results</a>
<a href="/google-ads-freelancer-india" onClick={onClose} className={`menu-link ${currentPath === '/google-ads-freelancer-india' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="arrow-right" size={18} /> Google Ads Freelancer India</a>
<a href="/meta-ads-freelancer-india" onClick={onClose} className={`menu-link ${currentPath === '/meta-ads-freelancer-india' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="arrow-right" size={18} /> Meta Ads Freelancer India</a>
<a href="/digital-marketing-freelancer-in-kolkata" onClick={onClose} className={`menu-link ${currentPath === '/digital-marketing-freelancer-in-kolkata' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="arrow-right" size={18} /> Digital Marketing Kolkata</a>
<a href="/#india-freelancer" onClick={onClose} className="menu-link" tabIndex={isOpen ? 0 : -1}><Icon name="check-circle" size={18} /> Pan-India Industries</a>
<a href="/#process" onClick={onClose} className="menu-link" tabIndex={isOpen ? 0 : -1}><Icon name="tool" size={18} /> 4-Step Growth System</a>
<a href="/#skills" onClick={onClose} className="menu-link" tabIndex={isOpen ? 0 : -1}><Icon name="award" size={18} /> Skills &amp; Certifications</a>
<a href="/faq" onClick={onClose} className={`menu-link ${currentPath === '/faq' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="help-circle" size={18} /> FAQ Directory (18+ Answers)</a>
<a href="/terms" onClick={onClose} className={`menu-link ${currentPath === '/terms' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="file-text" size={18} /> Terms &amp; Conditions</a>
<a href="/privacy" onClick={onClose} className={`menu-link ${currentPath === '/privacy' ? 'active' : ''}`} tabIndex={isOpen ? 0 : -1}><Icon name="shield" size={18} /> Privacy Policy</a>
</details></nav>
        <a
          href={WHATSAPP_URL}
          id="mobile-whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp menu-resume-btn"
          style={{ marginBottom: '0.65rem' }}
          tabIndex={isOpen ? 0 : -1}
        >
          <Icon name="whatsapp" size={16} />
          <span>Book a Consultation (WhatsApp)</span>
        </a>
        <a
          href="/resume.pdf"
          id="mobile-resume-btn"
          download
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary menu-resume-btn"
          tabIndex={isOpen ? 0 : -1}
        >
          <Icon name="download" size={16} />
          <span>Download Master Resume (PDF)</span>
        </a>

        <div className="off-canvas-footer">
          <a href="mailto:ayazaftab9@gmail.com" className="social-link" aria-label="Email Ayaz Aftab" tabIndex={isOpen ? 0 : -1}>
            <Icon name="mail" size={16} />
          </a>
          <a href="tel:+919263588321" className="social-link" aria-label="Call Ayaz Aftab" tabIndex={isOpen ? 0 : -1}>
            <Icon name="phone" size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/ayazaftab"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Ayaz Aftab on LinkedIn"
            tabIndex={isOpen ? 0 : -1}
          >
            <Icon name="linkedin" size={16} />
          </a>
          <a
            href="https://github.com/ayazaftab9"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Ayaz Aftab on GitHub"
            tabIndex={isOpen ? 0 : -1}
          >
            <Icon name="github" size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

const ProvenImpact = () => (
  <section id="impact" className="section-alt" aria-labelledby="impact-heading"><AnimatedSection className="container">
   <div className="section-header"><span className="section-eyebrow">PROFESSIONAL EVIDENCE</span><h2 id="impact-heading" className="section-title">Selected reporting snapshots.</h2><p className="section-subtitle">Separate reports and business results, not a blended performance claim.</p></div>
   <div className="impact-grid">{[
     ['₹93.85 lakh','GM Modular · total Shopify sales','All-channel, 1 Nov 2025–26 Dec 2026; not ad revenue.'],
     ['1,390','Decoy Luxury · paid digital orders','Two October–November 2026 order extracts; not delivered profit.'],
     ['474','Classy Couture · Meta conversations','1–21 Dec 2026, ₹7.99 per conversation; not qualified leads.'],
     ['162','Special Minds · WhatsApp-button clicks','Google Ads, 3 Aug–27 Dec 2026; not sent messages or qualified enquiries.']
   ].map(([amount,label,context])=><article className="info-card" key={label}><div><p className="impact-metric">{amount}</p><p className="impact-label">{label}</p></div><p className="impact-context">{context}</p></article>)}</div>
  </AnimatedSection></section>
);

const serviceEditorial = [
  { title: 'Paid acquisition', description: 'Campaign strategy, budget pacing and hands-on optimisation for Google and Meta. The goal is more meaningful demand, not more impressions.', list: ['Meta & Google Ads', 'WhatsApp and lead generation', 'Creative testing & reporting'] },
  { title: 'E-commerce growth', description: 'Make the store convert better before increasing spend. I work across product pages, catalogues, offers and checkout.', list: ['Shopify & WooCommerce', 'Amazon storefront and catalogue', 'Conversion rate optimisation'] },
  { title: 'Organic discovery', description: 'Build a sustainable discovery engine with useful content that matches the customer’s search intent.', list: ['Technical SEO', 'Local SEO & Google Business Profile', 'YouTube content and discovery'] },
  { title: 'Measurement & CRO', description: 'Build the tracking and feedback loops needed to understand which campaigns actually work.', list: ['GA4, GTM & Meta CAPI', 'CRM and lead quality tracking', 'Funnel diagnostics & reporting'] }
];

const Services = () => (
  <section id="services" className="editorial-services" aria-labelledby="services-heading">
    <AnimatedSection className="container">
      <div className="editorial-section-head">
        <div><span className="section-eyebrow">04 / WHAT I DO</span><h2 id="services-heading" className="section-title">One growth partner.<br/>Four connected disciplines.</h2></div>
        <p>Hire me for a defined audit, campaign project or ongoing growth partnership. Work stays connected across acquisition, creative, conversion and measurement.</p>
      </div>
      <div className="editorial-service-list">
        {servicePagesData.map((sp,i)=> {
          const service=serviceEditorial[i];
          return <article className="editorial-service" key={sp.slug}>
            <span className="service-seq">0{i+1}</span>
            <div className="editorial-service-title"><h3><a href={`/services/${sp.slug}`}>{service.title}</a></h3><p>{service.description}</p>{i===0&&<p className="service-channel-links"><a href="/google-ads-freelancer-india">Google Ads specialist ↗</a> · <a href="/meta-ads-freelancer-india">Meta Ads specialist ↗</a></p>}</div>
            <ul>{service.list.map(x=><li key={x}>{x}</li>)}</ul>
            <a id={`service-pillar-${sp.slug}`} href={`/services/${sp.slug}`} className="service-arrow" aria-label={`Explore ${service.title}`}>↗</a>
          </article>
        })}
      </div>
      <div className="work-evidence-footer"><p>Not sure which service you need? Start with a review of your current growth funnel.</p><a href="#contact" className="btn btn-primary editorial-primary">Request a growth audit <Icon name="arrow-right" size={15}/></a></div>
    </AnimatedSection>
  </section>
);

const IndiaFreelancerSection = () => (
  <section id="india-freelancer" className="section-alt" aria-labelledby="india-freelancer-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">03 — PAN-INDIA COVERAGE &amp; SPECIALIZED CHANNEL HUBS</span>
        <h2 id="india-freelancer-heading" className="section-title">
          Digital Marketing Freelancer in Kolkata &amp; Pan-India Growth Hubs
        </h2>
        <p className="section-subtitle">
          Skip agency overhead and work directly with a performance marketing freelancer India &amp; digital marketing freelancer in Kolkata managing client-specific media budgets across Kolkata, Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, and Jaipur.
        </p>
      </div>

      <div className="industry-matrix" aria-label="Industries Served Across India">
        {indiaIndustriesData.map((ind) => (
          <div key={ind.title} className="industry-cell">
            <span className="project-badge">{ind.badge}</span>
            <h3 className="industry-cell-title">{ind.title}</h3>
            <p className="industry-cell-desc">{ind.description}</p>
          </div>
        ))}
      </div>

      <div className="dedicated-hubs-grid" aria-label="Specialized Channel &amp; Regional Growth Hubs">
        {dedicatedLandingPagesData.map((lp) => (
          <article key={lp.slug} className="dedicated-hub-card">
            <div>
              <span className="project-badge">{lp.badge}</span>
            </div>
            <h3 className="dedicated-hub-card-title">
              <a href={`/${lp.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                {lp.navLabel}
              </a>
            </h3>
            <p className="dedicated-hub-card-desc">{lp.subtitle}</p>
            <a
              id={`hub-cta-${lp.slug}`}
              href={`/${lp.slug}`}
              className="btn btn-primary service-card-btn"
            >
              <span>Explore {lp.slug === 'digital-marketing-freelancer-in-kolkata' ? 'Digital Marketing Kolkata' : lp.breadcrumbLabel}</span>
              <Icon name="arrow-right" size={15} />
            </a>
          </article>
        ))}
      </div>

      <div style={{ marginTop: '2rem', padding: '1.25rem', background: 'var(--glass-card-bg)', backdropFilter: 'blur(24px) saturate(180%)', WebkitBackdropFilter: 'blur(24px) saturate(180%)', border: 'var(--glass-card-border)', borderRadius: '14px', boxShadow: 'var(--glass-card-shadow)' }}>
        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          Serving Founders, D2C Brands &amp; Growing Businesses Across All Major Hubs:
        </p>
        <div className="india-seo-pills" aria-label="Cities Served in India">
          {indiaCitiesList.map((city) =>
            city === 'Kolkata' ? (
              <a
                key={city}
                href="/digital-marketing-freelancer-in-kolkata"
                className="india-seo-pill india-seo-pill-link"
              >
                <span>Kolkata (HQ)</span>
                <Icon name="arrow-right" size={12} />
              </a>
            ) : (
              <span key={city} className="india-seo-pill">{city}</span>
            )
          )}
        </div>
      </div>
    </AnimatedSection>
  </section>
);

const caseEditorial = [
  { id: 1, category: 'Paid media & commerce', metric: '1.39× / 0.88×', title: 'FFACE: separate paid acquisition from store performance.', desc: 'Native Meta reports, Shopify records and attribution caveats for two separate business models.' },
  { id: 2, category: 'E-commerce growth', metric: '₹7.95L', title: 'Building a multi-channel commerce engine.', desc: 'WooCommerce, Amazon listings, paid search and organic product discovery.', tone: 'case-sand' },
  { id: 3, category: 'Lead generation & CRO', metric: '−35%', title: 'Reducing acquisition costs with focused experimentation.', desc: 'Creative tests, mobile-first landing pages and conversion-rate improvements.', tone: 'case-charcoal' },
  { id: 4, category: 'Organic search & video', metric: '247K+', title: 'Turning useful product content into organic discovery.', desc: 'YouTube search intent, product demonstrations and content optimisation.', tone: 'case-cream' },
];

const FeaturedProjects = ({ onProjectClick }: { onProjectClick: (project: Project) => void }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ecommerce' | 'ppc' | 'seo'>('all');
  const filteredProjects = activeFilter === 'all' ? projectsData : projectsData.filter(p => p.category === activeFilter);
  const filters = [{id:'all', label:'All work'}, {id:'ppc',label:'Paid media'}, {id:'ecommerce',label:'E-commerce'}, {id:'seo',label:'Organic growth'}] as const;
  return (
    <section id="projects" aria-labelledby="projects-heading" className="studio-archive">
      <div className="container studio-container">
        <div className="studio-section-head"><p className="studio-overline">02 / CAREER CASE STUDIES</p><h2 id="projects-heading" className="section-title">A track record, not a pitch.</h2><p>Selected work across paid acquisition, e-commerce and organic discovery.</p></div>
        <div className="filter-tabs studio-filters" role="tablist" aria-label="Filter case studies by channel">
          {filters.map(f=><button id={`filter-${f.id}`} key={f.id} type="button" role="tab" aria-selected={activeFilter===f.id} className={`filter-tab ${activeFilter===f.id?'active':''}`} onClick={()=>setActiveFilter(f.id)}>{f.label}</button>)}
        </div>
        <div className="studio-archive-list">
          {filteredProjects.map(project=>{
            const c=caseEditorial.find(x=>x.id===project.id) || {category:project.editorial?.category || project.category, title:project.title, desc:project.summary, metric:project.editorial?.metric || project.keyResult};
            return <article id={`case-study-${project.id}`} key={project.id} className="studio-archive-row">
              <span className="studio-row-index">0{project.id}</span>
              <div><p className="studio-overline">{project.client} / {c.category}</p><h3><a href={`/case-studies/${project.slug}`}>{c.title}</a></h3><p>{c.desc}</p></div>
              <div className="studio-archive-result"><strong>{c.metric}</strong><span>{project.editorial?.label || (project.id===1?'Meta value / all spend':project.id===2?'Direct store GMV':project.id===3?'Acquisition cost': 'Organic YouTube views')}</span></div>
              <a className="studio-row-arrow" href={`/case-studies/${project.slug}`} aria-label={`Read ${project.client} case study`}>↗</a>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
};

const GrowthProcess = () => (
  <section id="process" className="section-alt" aria-labelledby="process-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">04 — PERFORMANCE MARKETING FRAMEWORK</span>
        <h2 id="process-heading" className="section-title">How I Scale Leads &amp; ROAS as Your Dedicated Growth Partner</h2>
        <p className="section-subtitle">
          A transparent 4-stage operating system combining server-side tracking, buyer-intent targeting, weekly creative testing, and checkout conversion optimization.
        </p>
      </div>
      <div className="process-grid">
        {processStepsData.map((item) => (
          <div className="process-card" key={item.step}>
            <span className="process-step-num">{item.step}</span>
            <h3 className="process-title">{item.title}</h3>
            <p className="process-description">{item.description}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  </section>
);

const ExperienceSection = () => (
  <section id="experience" aria-labelledby="experience-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">05 / EXPERIENCE</span>
        <h2 id="experience-heading" className="section-title">Experience that spans the funnel.</h2>
        <p className="section-subtitle">
          Five-plus years of hands-on work across agency accounts, D2C commerce, paid media and B2B acquisition.
        </p>
      </div>
      <div className="experience-list">
        {experienceData.map((exp) => (
          <article key={exp.id} id={exp.id} className="experience-card">
            <div className="experience-header">
              <div>
                <h3 className="experience-role">{exp.role}</h3>
                <p className="experience-company">{exp.company}</p>
              </div>
              <span className="experience-period">{exp.period} | {exp.location}</span>
            </div>
            <ul className="experience-bullets">
              {exp.bullets.map((bullet, idx) => (
                <li key={idx} className="experience-bullet">
                  <Icon name="check-circle" size={16} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </AnimatedSection>
  </section>
);

const recentClientCases = [
  { name: 'Classy Couture', label: 'Fashion retail · Meta conversations', metric: '35.9%', caption: 'Lower cost per conversation', period: '1–21 November vs. 1–21 December 2026', description: 'Compared like-for-like enquiry campaigns and reviewed delivery, creative and budget efficiency. December recorded 474 conversations versus 409 in November, while spend decreased.', stats: [['₹12.46 → ₹7.99','Cost per conversation'],['409 → 474','Meta conversations'],['₹5,095 → ₹3,785','Media spend']] },
  { name: 'Whispering Weaves', label: 'D2C apparel · Commerce analytics', metric: '61', caption: 'Meta-attributed website purchases', period: '25 October–23 December 2026 · 60 days', description: 'Reconciled paid landing-page traffic with cart, checkout and purchase events; compared Instagram reach and profile activity to identify where shoppers dropped off.', stats: [['5,994','Paid landing-page views'],['364 / 105','Add-to-cart / checkout events'],['87.6K','Instagram accounts reached (all traffic)']] },
  { name: 'Nolte Küchen', label: 'Premium kitchens · Multi-location lead generation', metric: '7', caption: 'City markets managed', period: '24 December 2026 · Creative rollout', description: 'Coordinated location-specific offers, reviewed forms and delivery, and maintained city-level performance tracking. Rolled out 16 creatives across nine enabled campaigns in five cities with matching assets.', stats: [['16','New ads added'],['9','Enabled campaigns covered'],['7','Cities in reporting scope']] },
  { name: 'Bhawani Fitness', label: 'International wellness · Meta account audit', metric: '193', caption: 'Historical messaging starts in one benchmark', period: 'Historical campaign audit · 16 December 2026', description: 'Compared campaign-level form submissions with messaging starts, reviewed creative performance and mapped separate acquisition and hiring objectives. Historical benchmark is not a claim of current efficiency or qualified enquiries.', stats: [['₹65.24','Cost per messaging start'],['56','Original Dubai form submissions'],['₹197.05','Original form CPL']] },
];

const RecentClientPortfolio = () => (
  <section id="client-results" className="studio-recent" aria-labelledby="client-results-heading">
    <div className="container studio-container">
      <div className="studio-section-head studio-work-head"><div><p className="studio-overline">01 / SELECTED CLIENT WORK</p><h2 id="client-results-heading" className="section-title">The work.<br/>And the numbers.</h2></div><p>Recent projects, real campaign data and the decisions behind each one. Each result is a dated reporting snapshot.</p></div>
      <div className="studio-featured-case">
        <a className="studio-case-art studio-art-classy" href="/images/work/messaging-report.webp" target="_blank" rel="noopener noreferrer">
          <span className="studio-art-kicker">CLASSY COUTURE / PAID SOCIAL</span>
          <div className="studio-bar-graphic"><div><span>NOV</span><div style={{width:'100%'}}/><strong>₹12.46</strong></div><div><span>DEC</span><div style={{width:'64.13%'}}/><strong>₹7.99</strong></div></div>
          <div className="studio-screenshot"><img src="/images/work/messaging-report.webp" width="1015" height="449" alt="Actual Ads Manager chart, 19–20 December: 31 messaging starts, ₹5.37 cost per result" loading="lazy"/></div>
          <span className="studio-art-footer">1–21 Nov vs Dec / Ads Manager excerpt: 19–20 Dec ↗</span>
        </a>
        <div className="studio-feature-copy"><p className="studio-overline">Fashion retail / Meta Ads</p><h3>Classy Couture</h3><strong className="studio-main-stat">35.9<span>%</span></strong><span className="studio-result-label">Lower cost per conversation</span><p>{recentClientCases[0].description}</p><dl><div><dt>Conversations</dt><dd>409 → 474</dd></div><div><dt>Media spend</dt><dd>₹5,095 → ₹3,785</dd></div></dl><small>1–21 Nov vs. 1–21 Dec 2026. Meta-attributed conversations, not qualified sales.</small><a className="studio-underlined" href="/case-studies/classy-couture-meta-ads-case-study">Read the case study ↗</a></div>
      </div>
      <div className="studio-featured-case studio-feature-reverse">
        <div className="studio-case-art studio-art-weaves">
          <div className="studio-art-kicker">WHISPERING WEAVES / FUNNEL REVIEW</div>
          <div className="studio-funnel"><span>Paid traffic</span><div><strong>5,976</strong><small>Sales campaign landing-page views</small></div><span>↓</span><div><strong>364</strong><small>Add to cart</small></div><span>↓</span><div><strong>105</strong><small>Initiated checkout</small></div><span>↓</span><div><strong>61</strong><small>Website purchases</small></div></div>
          <span className="studio-art-footer">60-day event counts / Stage diagram, not to scale</span>
        </div>
        <div className="studio-feature-copy"><p className="studio-overline">D2C apparel / Conversion analytics</p><h3>Whispering Weaves</h3><strong className="studio-main-stat">61</strong><span className="studio-result-label">Attributed website purchases</span><p>{recentClientCases[1].description}</p><dl><div><dt>Paid landing-page views</dt><dd>5,994</dd></div><div><dt>Instagram reach</dt><dd>87.6K</dd></div></dl><small>25 Oct–23 Dec 2026. Reach includes paid + organic.</small><a className="studio-underlined" href="/case-studies/whispering-weaves-ecommerce-funnel-audit">Read the funnel audit ↗</a></div>
      </div>
      <div className="studio-secondary-work">
        {recentClientCases.slice(2).map((c,i)=><article key={c.name} className="studio-secondary">
          <p className="studio-overline">{i===0?'03 / MULTI-CITY LEAD GENERATION':'04 / INTERNATIONAL CAMPAIGN AUDIT'}</p><h3>{c.name}</h3>
          <strong className="studio-secondary-metric">{c.metric}</strong><span className="studio-result-label">{c.caption}</span><p>{c.description}</p>
          <dl>{c.stats.map(([v,l])=><div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl><small>{c.period}</small><a className="studio-underlined" href={`/case-studies/${evidenceCases[i+2].slug}`}>Read the case study ↗</a>
        </article>)}
      </div>
      <div className="studio-port-summary">
        <div><p className="studio-overline">AGENCY REPORTING / 1–23 DEC 2026</p><h3>Consistent reporting across 21 client rows.</h3><p>13 matched enquiry clients in the messaging snapshot.</p><a className="studio-underlined" href="/case-studies/multi-client-meta-ads-reporting-case-study">Explore the reporting methodology ↗</a></div>
        <div><strong>1,982</strong><span>Meta conversations</span></div><div><strong>₹15.47</strong><span>Blended cost / conversation</span></div>
      </div>
      <details className="studio-data-details">
        <summary><span>Explore all 21 client reporting rows</span><span className="studio-details-plus" aria-hidden="true">+</span></summary>
        <div className="client-results-table-wrap" tabIndex={0} role="region" aria-label="Client performance data"><table className="client-results-table">
          <thead><tr><th>Client</th><th>Reported event</th><th>Nov results</th><th>Dec results</th><th>Nov cost / result</th><th>Dec cost / result</th><th>Period (2026)</th></tr></thead>
          <tbody>{clientLedger.map(([name,objective,nov,dec,nCost,dCost,period])=><tr key={name}><th scope="row">{name}</th><td>{objective}</td>{[nov,dec,nCost,dCost].map((v,j)=><td className="client-result-num" key={j}>{v}</td>)}<td>{period}</td></tr>)}</tbody>
        </table></div>
        <p className="client-results-note">Source: dated Meta Ads Manager reporting and December performance tracker, reviewed 22–24 December 2026. A dash means no comparable verified figure, not zero. Meta conversations and forms are not verified qualified leads or sales. These matched periods are separate from the 23-day rollup.</p>
        <h4>Additional project and reporting coverage</h4><p>Broader work includes e-commerce store operations, local advertising, campaign preparation and historical acquisition. Named projects without comparable results are not assigned invented figures.</p><div className="studio-client-names">{['Special Minds','Travel Together Everywhere','Nolte Küchen','Bhawani Fitness','GM Modular','Decoy Luxury','Jaffri Creations','MTEI Services','HICO Tax Consultant'].map(name=><span key={name}>{name}</span>)}</div>
      </details>
    </div>
  </section>
);

const workEvidence = [
  {
    number: '01', kind: 'Paid media / reporting', title: 'Classy Couture — messaging performance review',
    detail: 'Reviewed daily messaging starts, cost per conversation and spending to identify demand and budget efficiency. Results are platform-reported, not necessarily qualified leads.',
    image: '/images/work/messaging-report.webp', width: 1015, height: 449,
    alt: 'Classy Couture Meta Ads Manager chart showing 31 conversations and ₹5.37 per conversation, 19–20 December 2026.',
    badge: 'Actual report · redacted'
  },
  {
    number: '02', kind: 'E-commerce / conversion audit', title: 'Whispering Weaves — visit-to-purchase funnel',
    detail: 'Mapped landing-page views, cart additions and checkout starts to isolate funnel friction and prioritize checkout and tracking checks.',
    image: '/images/work/commerce-funnel.webp', width: 330, height: 489,
    alt: 'Whispering Weaves historical Ads Manager funnel columns showing cart additions, landing-page views and initiated checkouts. Account and campaign identifiers omitted.',
    badge: 'Actual report · redacted'
  },
  {
    number: '03', kind: 'Lead generation / setup', title: 'Bhawani Fitness — lead form setup audit',
    detail: 'Reviewed conversion destination, form strategy and optimisation settings before recommending changes. The focus is lead quality, not merely cheap form submissions.',
    image: '/images/work/lead-setup.webp', width: 602, height: 458,
    alt: 'Anonymised Meta lead form and qualified-lead performance-goal settings.',
    badge: 'Configuration review · redacted'
  },
  {
    number: '04', kind: 'Shopify / creative & CRO', title: 'Decoy Luxury — fragrance product page concept',
    detail: 'Created a product-page layout with a prominent product image, price hierarchy, fragrance notes, gallery and a clear purchase path. This is a design preview, not a claim of deployed results.',
    image: '/images/work/fragrance-pdp-preview.webp', width: 1096, height: 744,
    alt: 'Fragrance product page design preview featuring an attar set, gallery, product information and call to action.',
    badge: 'Design preview · not live'
  }
];

const WorkEvidence = () => (
  <section id="work-evidence" className="section-alt" aria-labelledby="work-evidence-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">03 / PROOF OF WORK</span>
        <h2 id="work-evidence-heading" className="section-title">See the work behind the numbers.</h2>
        <p className="section-subtitle">Real work samples from recent marketing and commerce projects. Personal records, account identifiers and payment information are omitted; previews are labelled separately from live results.</p>
      </div>
      <div className="work-evidence-grid">
        {workEvidence.map(item => (
          <article className="work-evidence-card" key={item.number}>
            <div className="work-evidence-copy">
              <div className="work-evidence-index"><span>{item.number}</span><span>{item.kind}</span></div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="work-evidence-badge">{item.badge}</span>
            </div>
            <figure className="work-evidence-figure">
              <a href={item.image} target="_blank" rel="noopener noreferrer" aria-label={`Open work sample: ${item.title}`}>
                <img src={item.image} width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async" />
              </a>
              <figcaption>Open sample ↗</figcaption>
            </figure>
          </article>
        ))}
      </div>
      <div className="work-evidence-footer">
        <p>Want this level of visibility for your own business? Tell me where your funnel is stuck.</p>
        <a href="#contact" className="btn btn-primary">Discuss your project <Icon name="arrow-right" size={15} /></a>
      </div>
    </AnimatedSection>
  </section>
);

const Achievements = () => (
  <section id="achievements" aria-labelledby="achievements-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">04 / SELECTED CAREER ACHIEVEMENTS</span>
        <h2 id="achievements-heading" className="section-title">Results earned through consistent execution.</h2>
        <p className="section-subtitle">Selected historical results from my professional experience, not promises of future performance.</p>
      </div>
      <div className="achievements-grid">
        {[['5+ years','Hands-on digital marketing, e-commerce and acquisition.'],['1,390','Paid digital orders, Decoy Luxury October–November 2026 extracts.'],['₹7.95L','Direct WooCommerce and Amazon GMV at Jaffri Creations.'],['−35%','Historical reported MTEI acquisition-cost change.'],['+20%','Historical reported MTEI landing-page CVR increase; not a predicted outcome.'],['247K+','Organic YouTube views through product-led video content.']].map(([value, label]) => (
          <article className="achievement-entry" key={value}><strong>{value}</strong><p>{label}</p></article>
        ))}
      </div>
    </AnimatedSection>
  </section>
);

const HomeAdditionalDetails = () => (
  <div className="studio-extra">
    <div className="container studio-container studio-extra-links"><a href="/resume">Full résumé &amp; certifications <span>↗</span></a><a href="/faq">Common questions <span>↗</span></a><a href="/digital-marketing-freelancer-in-kolkata">Service areas <span>↗</span></a></div>
    <div id="process" className="studio-process-short container studio-container"><h2>How I work</h2><p>Audit first. Fix tracking and delivery. Test distinct creatives. Measure revenue and qualified enquiries, then scale with discipline.</p></div>
    <div id="india-freelancer" className="studio-process-short container studio-container"><h2>India &amp; international</h2><p>Kolkata, pan-India and remote client projects. <a href="/digital-marketing-freelancer-in-kolkata">Explore service areas ↗</a></p></div>
    <div id="testimonials" className="studio-process-short container studio-container"><h2>Client references</h2><p>Ask for a reference relevant to your project. The portfolio features documented work rather than unverified endorsements.</p></div>
  </div>
);

const ClientReferences = () => (
  <section id="testimonials" className="section-alt" aria-labelledby="testimonials-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">CLIENT TRUST</span>
        <h2 id="testimonials-heading" className="section-title">Put the work first.</h2>
        <p className="section-subtitle">Explore the documented approach and historical results. Ask about relevant work samples and references during a project discussion.</p>
      </div>
      <div className="work-evidence-footer">
        <p>From paid acquisition to analytics, operations and conversion optimisation, I can walk you through the trade-offs behind each case.</p>
        <a href="#projects" className="btn btn-secondary">Explore case studies <Icon name="arrow-right" size={15} /></a>
      </div>
    </AnimatedSection>
  </section>
);

const Skills = () => (
  <section id="skills" aria-labelledby="skills-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">07 — CERTIFICATIONS &amp; TECHNICAL STACK</span>
        <h2 id="skills-heading" className="section-title">Tools, capabilities &amp; training</h2>
        <p className="section-subtitle">
          My experience spans paid acquisition, store operations and analytics, supported by training across Google, Meta, HubSpot, Amazon and Semrush.
        </p>
      </div>
      <div className="skills-grid">
        <div className="skill-card">
          <div className="skills-header">
            <Icon name="star" size={19} />
            <h3 className="skills-title">Paid Media &amp; E-commerce Ops</h3>
          </div>
          <ul className="skills-list">
            {[
              'Meta Ads Manager (FB & IG CBO/ABO)',
              'Google Ads (Search & PMax)',
              'Google Shopping & Merchant Center',
              'LinkedIn Ads (B2B Demand Gen)',
              'Reviewed campaign delivery, product catalogues and store measurement across professional FFACE engagements.',
              'Shopify Store Administration',
              'WooCommerce Operations',
              'Amazon Seller Central & A+ Content',
              'Product Bundles & Discovery Sets',
              'Landing Page & Checkout CRO',
              'Technical & Local SEO (GBP)',
              'Semrush Keyword & Gap Analysis'
            ].map((s) => (
              <li key={s} className="skill-item">{s}</li>
            ))}
          </ul>
        </div>

        <div className="skill-card">
          <div className="skills-header">
            <Icon name="tool" size={19} />
            <h3 className="skills-title">Tracking, Creative &amp; Retention</h3>
          </div>
          <ul className="skills-list">
            {[
              'Google Analytics 4 (GA4 Custom Events)',
              'Google Tag Manager (GTM)',
              'Meta Pixel & Conversions API (CAPI)',
              'Full-Funnel Attribution Modeling',
              'Looker Studio Executive Dashboards',
              'Short-Form Video & Hook Testing',
              'UGC & Static Carousel Direction',
              'YouTube Video SEO (247K+ Views)',
              'WhatsApp & Email Cart Recovery',
              'HubSpot CRM Lead Automation',
              'A/B Testing & Funnel Diagnostics',
              'Core Web Vitals Optimization'
            ].map((s) => (
              <li key={s} className="skill-item">{s}</li>
            ))}
          </ul>
        </div>

        <div className="skill-card certifications-card">
          <div className="skills-header">
            <Icon name="award" size={19} />
            <h3 className="skills-title">Recorded Training &amp; Credentials</h3>
          </div>
          <div className="certifications-list">
            <p className="certification-group">
              <strong>Google:</strong> GA4, AI-Powered Performance Ads &amp; Shopping Ads.
            </p>
            <p className="certification-group">
              <strong>Meta:</strong> Digital Marketing Associate (recorded credential).
            </p>
            <p className="certification-group">
              <strong>HubSpot:</strong> Inbound Marketing &amp; CRM Automation.
            </p>
            <p className="certification-group">
              <strong>Amazon &amp; Semrush:</strong> Sponsored Ads &amp; SEO Toolkit.
            </p>
          </div>
        </div>
      </div>

      <div id="education" className="education-grid">
        <div className="education-card">
          <div>
            <h3 className="education-degree">Bachelor of Business Administration (BBA)</h3>
            <p className="education-university">Manipal University Jaipur</p>
          </div>
          <span className="education-date">In progress · Business Administration &amp; Marketing</span>
        </div>
        <div className="education-card">
          <div>
            <h3 className="education-degree">Diploma in Computer Science &amp; Engineering</h3>
            <p className="education-university">Arka Jain University</p>
          </div>
          <span className="education-date">Computer Science &amp; Web Technologies</span>
        </div>
      </div>
    </AnimatedSection>
  </section>
);

const FAQSection = () => (
  <section id="faq" className="section-alt" aria-labelledby="faq-heading">
    <AnimatedSection className="container">
      <div className="section-header">
        <span className="section-eyebrow">08 — FAQ • HIRING A FREELANCE DIGITAL MARKETER IN INDIA</span>
        <h2 id="faq-heading" className="section-title">Frequently Asked Questions About Freelance Performance Marketing in India</h2>
        <p className="section-subtitle">
          Direct, transparent answers on retainer models, expected ROAS, timelines, ad budgets, and pan-India remote collaboration.
        </p>
      </div>
      <div className="faq-list">
        {faqData.map((item, idx) => (
          <details key={item.id} id={item.id} className="faq-item" open={idx === 0}>
            <summary className="faq-question">
              <span>{item.question}</span>
              <span className="faq-icon">
                <Icon name="chevron-down" size={18} />
              </span>
            </summary>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <a href="/faq" className="btn btn-secondary">
          <span>Explore All 18+ FAQs &amp; Agency Comparisons</span>
          <Icon name="arrow-right" size={15} />
        </a>
      </div>
    </AnimatedSection>
  </section>
);

const defaultInquiryForPath = (path:string) => path==='/resume' ? 'Executive Growth Lead / Full-Time Opportunity' : path.includes('ecommerce-growth') ? 'Shopify, WooCommerce & Amazon Revenue Growth' : path.includes('tracking-cro') ? 'Website CRO & GA4 / GTM / Meta CAPI Setup' : path.includes('seo-local') ? 'SEO, Local Google Maps & YouTube Ranking' : 'Google Ads & Meta Ads Scaling (Leads & Sales)';
const Footer = ({currentPath}: {currentPath:string}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: defaultInquiryForPath(currentPath),
    website: '',
    monthlyBudget: '',
    timeline: '',
    message: ''
  });
  const [statusMessage, setStatusMessage] = useState('');
  const touched = useRef(false);
  useEffect(()=>{if(!touched.current)setFormData(prev=>({...prev,inquiryType:defaultInquiryForPath(currentPath)}));},[currentPath]);
  const sourceContext = `\nSource page: ${currentPath}`;
  const isRecruiter = formData.inquiryType === 'Executive Growth Lead / Full-Time Opportunity';
  const projectContext = () => isRecruiter ? '' : `\nWebsite: ${formData.website || 'Not provided'}\nMonthly media budget: ${formData.monthlyBudget || 'Not provided'}\nStart timeline: ${formData.timeline || 'Not provided'}`;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    touched.current=true;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('ayazaftab9@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleWhatsAppSend = () => {
    const text = `Hi Ayaz, I found your personal portfolio.\nName: ${formData.name || 'Not provided'}\nPhone: ${formData.phone || 'Not provided'}\nEnquiry: ${isRecruiter?'Recruitment':'Consulting'} | ${formData.inquiryType}${sourceContext}${projectContext()}\nDetails: ${formData.message || 'I would like to discuss the next step.'}`;
    window.open(`https://wa.me/919263588321?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nativeEvent = e.nativeEvent as SubmitEvent & {
      agentInvoked?: boolean;
      respondWith?: (p: Promise<string>) => void;
    };

    if (!formData.name || !formData.email || !formData.message) {
      const errorMsg = 'Please fill out your name, email, and project details.';
      setStatusMessage(errorMsg);
      if (nativeEvent?.agentInvoked && typeof nativeEvent.respondWith === 'function') {
        nativeEvent.respondWith(Promise.resolve(`Validation failed: ${errorMsg}`));
      }
      setTimeout(() => setStatusMessage(''), 3000);
      return;
    }

    const subject = `[Ayaz Portfolio | ${isRecruiter ? 'Recruitment' : 'Consulting'}] ${formData.inquiryType} — ${formData.name}`;
    const body = `Name: ${formData.name}\nPhone / WhatsApp: ${formData.phone || 'Not provided'}\nEmail: ${formData.email}\nEngagement Type: ${formData.inquiryType}${sourceContext}${projectContext()}\n\nProject / Role Details:\n${formData.message}`;
    const mailtoLink = `mailto:ayazaftab9@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (nativeEvent?.agentInvoked && typeof nativeEvent.respondWith === 'function') {
      nativeEvent.respondWith(
        Promise.resolve(
          `Inquiry prepared for Ayaz Aftab (ayazaftab9@gmail.com / +91 9263588321) with subject "${subject}".`
        )
      );
    } else {
      window.location.href = mailtoLink;
    }

    setStatusMessage('Email draft requested. Open your email app, review and send it yourself. No enquiry has been submitted by this form.');
    setTimeout(() => setStatusMessage(''), 4000);
  };

  return (
    <footer id="contact" className="footer">
      <AnimatedSection className="container">
        <div className="footer-split">
          <div className="footer-left">
            <span className="section-eyebrow">CONTACT / LET’S TALK</span>
            <h2 className="footer-title">Let’s work on what matters next.</h2>
            <p className="footer-subtitle">
              For independent consulting, share the business problem and spend range. For recruitment, share the role, market and scope. Prepare and send the enquiry using your email app or WhatsApp.
            </p>

            <p className="footer-agency-route"><strong>Looking for an agency?</strong> I founded <a href="https://cartlitic.com/">Cartlitic</a>. <a href="https://cartlitic.com/contact?utm_source=ayaz_portfolio&amp;utm_medium=referral&amp;utm_campaign=organic_consulting&amp;utm_content=footer_agency#website-enquiry">Request a Cartlitic project review ↗</a>.</p>
            <p className="footer-agency-route"><strong>Recruiting?</strong> <a href="/resume">View my experience and résumé ↗</a> or select the full-time opportunity option below. On the résumé page the recruiter option is preselected.</p>
            <div className="contact-direct-bar">
              <a
                href={`https://wa.me/919263588321?text=${encodeURIComponent(`Hi Ayaz, I found your personal portfolio. Enquiry: ${isRecruiter?'Recruitment':'Consulting'}. Source page: ${currentPath}`)}`}
                id="footer-whatsapp-direct"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ padding: '0.55rem 1.15rem', fontSize: '0.84rem' }}
              >
                <Icon name="whatsapp" size={16} />
                <span>WhatsApp: +91 9263588321</span>
              </a>
              <a
                href="tel:+919263588321"
                id="footer-phone-direct"
                className="social-link"
              >
                <Icon name="phone" size={15} />
                <span>Call: +91 9263588321</span>
              </a>
              <button
                id="copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                className="social-link"
              >
                <Icon name={copiedEmail ? 'check' : 'copy'} size={15} />
                <span>{copiedEmail ? 'Copied: ayazaftab9@gmail.com' : 'ayazaftab9@gmail.com'}</span>
              </button>
            </div>
          </div>

          <div className="footer-right">
            <form
              id="contact-form"
              className="contact-form"
              toolname="send_marketing_inquiry"
              tooldescription="Prepare a consultation, audit, growth proposal or full-time role enquiry for review in the visitor’s email or WhatsApp client"
              onSubmit={handleSubmit}
            >
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    title="Full name of the business owner, founder, or recruiter"
                    className="form-input"
                    placeholder="e.g., Rahul Sharma"
                    toolparamdescription="Full name of the person or business owner reaching out, e.g., Rahul Sharma"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">WhatsApp / Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    title="Phone or WhatsApp number for consultation or audit callback"
                    className="form-input"
                    placeholder="e.g., +91 98765 43210"
                    toolparamdescription="Phone or WhatsApp number of the sender in India or internationally"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Work Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    title="Reply email address of the sender"
                    className="form-input"
                    placeholder="e.g., rahul@company.com"
                    toolparamdescription="Contact email address for sending the audit or proposal"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="inquiryType" className="form-label">How Can We Work Together?</label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    title="Type of digital marketing service or role opportunity"
                    className="form-select"
                    toolparamdescription="Digital marketing service needed (Google/Meta Ads, SEO, Shopify/Amazon, Website CRO, or Full-Time Role)"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                  >
                    <option value="Google Ads & Meta Ads Scaling (Leads & Sales)">Google Ads &amp; Meta Ads Scaling (Leads &amp; Sales)</option>
                    <option value="SEO, Local Google Maps & YouTube Ranking">SEO, Local Google Maps &amp; YouTube Ranking</option>
                    <option value="Shopify, WooCommerce & Amazon Revenue Growth">Shopify, WooCommerce &amp; Amazon Revenue Growth</option>
                    <option value="Website CRO & GA4 / GTM / Meta CAPI Setup">Website CRO &amp; GA4 / GTM / Meta CAPI Setup</option>
                    <option value="Executive Growth Lead / Full-Time Opportunity">Executive Growth Lead / Full-Time Opportunity</option>
                  </select>
                </div>
              </div>

              {!isRecruiter && <>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="website" className="form-label">Business website (optional)</label>
                    <input type="url" id="website" name="website" className="form-input" placeholder="https://example.com" value={formData.website} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="monthlyBudget" className="form-label">Monthly media budget (optional)</label>
                    <select id="monthlyBudget" name="monthlyBudget" className="form-select" value={formData.monthlyBudget} onChange={handleInputChange}>
                      <option value="">Select a range</option><option>Not spending yet</option><option>Under ₹50,000</option><option>₹50,000–₹1 lakh</option><option>₹1–3 lakh</option><option>₹3 lakh+</option><option>Discuss first</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="timeline" className="form-label">Start timeline (optional)</label>
                  <select id="timeline" name="timeline" className="form-select" value={formData.timeline} onChange={handleInputChange}>
                    <option value="">Select a timeline</option><option>Within 30 days</option><option>31–90 days</option><option>Exploring options</option>
                  </select>
                </div>
              </>}
              <div className="form-group">
                <label htmlFor="message" className="form-label">{isRecruiter ? 'Role, company & scope *' : 'Business goal & project details *'}</label>
                <textarea
                  id="message"
                  name="message"
                  title="Detailed message describing your business, website URL, monthly ad budget, or growth goals"
                  className="form-textarea"
                  placeholder={isRecruiter ? "Share the company, role, location and scope..." : "What is the one business outcome you need to improve?"}
                  toolparamdescription="Website URL, monthly spend range, business objective or role details"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                <button id="contact-submit-btn" type="submit" className="btn btn-primary form-submit-btn">
                  <span>Open email draft</span>
                  <Icon name="arrow-right" size={15} />
                </button>
                <button
                  id="contact-whatsapp-submit-btn"
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="btn btn-whatsapp form-submit-btn"
                >
                  <Icon name="whatsapp" size={16} />
                  <span>Open WhatsApp draft</span>
                </button>
              </div>
              <p className="form-draft-note">Nothing is sent or stored by this form. Review and send the draft in your own email or WhatsApp app.</p>
              {statusMessage && <p className="form-status-message" role="status">{statusMessage}</p>}
            </form>
          </div>
        </div>

        <nav className="footer-seo-directory" aria-label="Digital Marketing Services & Case Studies Directory">
          <div>
            <p className="footer-seo-title">Digital Marketing Services India</p>
            <ul className="footer-seo-list">
              {servicePagesData.map((sp) => (
                <li key={sp.slug}>
                  <a href={`/services/${sp.slug}`} className="footer-seo-link">
                    {sp.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-seo-title">Case Studies &amp; Evidence</p>
            <ul className="footer-seo-list">
              {projectsData.map((proj) => (
                <li key={proj.id}>
                  <a href={`/case-studies/${proj.slug}`} className="footer-seo-link">
                    {proj.client} ({proj.keyResult})
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-seo-title">Credentials &amp; Resume</p>
            <ul className="footer-seo-list">
              <li><a href="/" className="footer-seo-link">Portfolio Overview</a></li>
              <li><a href="/resume" className="footer-seo-link">Online Master Resume</a></li>
              <li><a href="/faq" className="footer-seo-link">FAQ Directory (18+ Answers)</a></li>
              <li><a href="/terms" className="footer-seo-link">Terms &amp; Conditions</a></li>
              <li><a href="/privacy" className="footer-seo-link">Privacy Policy</a></li>
              <li><a href="/resume.pdf" download target="_blank" rel="noopener noreferrer" className="footer-seo-link">Download Master Resume (PDF)</a></li>
              <li><a href="https://www.linkedin.com/in/ayazaftab" target="_blank" rel="noopener noreferrer" className="footer-seo-link">LinkedIn Profile (/in/ayazaftab)</a></li>
            </ul>
          </div>
          <div>
            <p className="footer-seo-title">Freelance Service Hubs India</p>
            <ul className="footer-seo-list">
              <li><a href="/google-ads-freelancer-india" className="footer-seo-link">Google Ads Freelancer India</a></li>
              <li><a href="/meta-ads-freelancer-india" className="footer-seo-link">Meta Ads Freelancer India</a></li>
              <li><a href="/digital-marketing-freelancer-in-kolkata" className="footer-seo-link">Digital Marketing Freelancer in Kolkata</a></li>
              <li><a href="/#india-freelancer" className="footer-seo-link">Remote service areas</a></li>
              <li><a href="/#india-freelancer" className="footer-seo-link">India &amp; international projects</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="footer-seo-link">WhatsApp Consultation: +91 9263588321</a></li>
            </ul>
          </div>
        </nav>

        <div className="footer-bottom">
          <a href="/" className="logo-container" aria-label="Back to home">
            <Logo />
            <span className="logo-text">Ayaz Aftab</span>
          </a>
          <nav className="footer-legal-links" aria-label="Legal &amp; Transparency Links">
            <a href="/privacy" className="footer-sublink">Privacy Policy</a>
            <span aria-hidden="true" className="footer-separator">•</span>
            <a href="/terms" className="footer-sublink">Terms &amp; Conditions</a>
            <span aria-hidden="true" className="footer-separator">•</span>
            <a href="/faq" className="footer-sublink">FAQ Directory</a>
          </nav>
          <p className="copyright">
            &copy; {new Date().getFullYear()} Ayaz Aftab — Performance Marketing &amp; E-commerce. All rights reserved.
          </p>
        </div>
      </AnimatedSection>
    </footer>
  );
};


const ProjectModal = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [project]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  const nextImage = () => setCurrentImageIndex((i) => (i + 1) % project.visuals.length);
  const prevImage = () => setCurrentImageIndex((i) => (i - 1 + project.visuals.length) % project.visuals.length);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="modal-close-button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close case study details"
        >
          <Icon name="x" size={18} />
        </button>
        <div className="modal-body">
          <div className="modal-header">
            <span className="project-client">{project.client} • Case Study</span>
            <h2 id="modal-title" className="section-title" style={{ marginTop: '0.35rem', marginBottom: '0.5rem' }}>
              {project.title}
            </h2>
            <span className="project-badge">{project.keyResult}</span>
          </div>

          <div className="modal-grid">
            <div className="modal-main-content">
              <div className="modal-section">
                <h3 className="modal-section-title">The Challenge</h3>
                <p>{project.challenge}</p>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">My Role</h3>
                <p>{project.role}</p>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Strategy &amp; Architecture</h3>
                <p>{project.strategy}</p>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Execution</h3>
                <p>{project.execution}</p>
              </div>

              {project.testimonial && (
                <div className="modal-section">
                  <h3 className="modal-section-title">Client reference</h3>
                  <blockquote className="testimonial-quote" style={{ marginBottom: 0 }}>
                    &ldquo;{project.testimonial}&rdquo;
                  </blockquote>
                </div>
              )}
            </div>

            <div className="modal-sidebar">
              <div className="modal-sidebar-box">
                <h3 className="modal-section-title">Reported Key Results</h3>
                <ul className="modal-results-list">
                  {project.results.map((result, index) => (
                    <li key={index} className="modal-result-item">
                      <Icon name="check-circle" size={16} />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                    style={{ width: '100%' }}
                  >
                    <Icon name="whatsapp" size={16} />
                    <span>Book a Consultation</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    <span>Discuss a Similar Campaign</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {project.visuals && project.visuals.length > 0 && (
            <div className="modal-section" style={{ marginBottom: 0 }}>
              <h3 className="modal-section-title">
                Campaign Performance Breakdown ({currentImageIndex + 1} of {project.visuals.length})
              </h3>
              <div className="carousel">
                <img
                  src={project.visuals[currentImageIndex]}
                  alt={`Performance visual ${currentImageIndex + 1} for ${project.title}`}
                  className="carousel-image"
                  width="800"
                  height="450"
                />
                {project.visuals.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      className="carousel-btn prev"
                      aria-label="Previous performance slide"
                    >
                      <Icon name="chevron-left" size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      className="carousel-btn next"
                      aria-label="Next performance slide"
                    >
                      <Icon name="chevron-right" size={20} />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const acquisitionGuides: Record<string, {title:string; text:string; links:[string,string][]}> = {
 'google-ads-freelancer-india': {title:'What I check in a Google Ads account before increasing spend',text:'Start with the search term report, brand versus non-brand demand, Shopping feed readiness and actual conversion actions. For ecommerce, compare tracked purchase value with store orders and contribution after returns. For lead generation, separate click-to-call or WhatsApp-button clicks from qualified leads. The review produces a measurement baseline, a list of waste or tracking issues, and a prioritised test plan.',links:[['/case-studies/zerya-google-ads-case-study','Google Ads vs Shopify attribution: Zerya'],['/case-studies/special-minds-google-meta-case-study','Google Ads conversion actions: Special Minds'],['/services/ga4-gtm-capi-tracking-cro','Conversion tracking audit']]},
 'meta-ads-freelancer-india': {title:'What I check in a Meta Ads account before increasing spend',text:'Review delivery and recent changes first, then look at CPA, frequency, CTR, creative breadth and the offer. For D2C, compare attributed purchases and spend across the same dates, then reconcile orders, returns and contribution. For WhatsApp and form campaigns, measure valid, qualified and converted enquiries separately instead of treating each message as a sale.',links:[['/case-studies/sudipti-sarees-meta-ads-case-study','Sudipti Sarees: full-report versus selected-row ROAS'],['/case-studies/classy-couture-meta-ads-case-study','Classy Couture: enquiry cost comparison'],['/services/ecommerce-growth-shopify-woocommerce-amazon','Shopify and checkout optimisation']]},
 'ecommerce-growth-shopify-woocommerce-amazon': {title:'Where the Shopify growth review starts',text:'Compare product-level traffic, add-to-cart and checkout reach with store sales, paid orders, returns and delivery. A high ad-platform ROAS can still hide unprofitable orders. Review catalogue quality, product-page trust, delivery information, checkout friction and merchandising before deciding what to test. For Amazon and WooCommerce, define channel-specific economics rather than combine unlike reports.',links:[['/case-studies/gm-modular-commerce-case-study','GM Modular: Shopify sales and Meta attribution'],['/case-studies/decoy-luxury-digital-orders-case-study','Decoy Luxury: paid digital orders'],['/case-studies/whispering-weaves-ecommerce-funnel-audit','Whispering Weaves: cart-to-checkout signals']]},
 'ga4-gtm-capi-tracking-cro': {title:'How to tell whether tracking is costing you good decisions',text:'Map each event to a real action: product view, cart, checkout, paid order, form submission or qualified enquiry. Check test events, browser/server deduplication and consent before using the signals for bidding. Compare reporting windows and business records; missing conversion values or repeated events must be flagged, not filled in.',links:[['/case-studies/whispering-weaves-ecommerce-funnel-audit','Funnel-event comparison'],['/case-studies/special-minds-google-meta-case-study','WhatsApp-click conversion breakdown'],['/google-ads-freelancer-india','Google Ads management']]},
 'seo-local-seo-youtube-growth': {title:'What useful organic growth looks like',text:'Start with Search Console coverage, crawlability and real search terms. Assign a clear intent to each service or collection page, link it from related first-hand work, and measure conversion intent separately from raw visits. For local search, maintain accurate business information and measure calls, directions and site visits separately. Rankings and AI citations are not guaranteed.',links:[['/case-studies/jaffri-creations-youtube-seo-organic-growth','YouTube organic discovery case'],['/digital-marketing-freelancer-in-kolkata','Local digital marketing services']]},
};
const AcquisitionGuide = ({slug}: {slug:string}) => {
 const guide=acquisitionGuides[slug]; if(!guide) return null;
 return <section className="modal-section acquisition-guide" aria-label="Decision guide"><h2 className="modal-section-title">{guide.title}</h2><p>{guide.text}</p><ul className="service-list">{guide.links.map(([url,label])=><li key={url} className="service-list-item"><a href={url}>{label}</a></li>)}</ul><a href="#contact" className="btn btn-secondary">Discuss your account or store ↗</a></section>;
};
const caseServiceLink = (p:Project):[string,string] => [12,15].includes(p.id) ? ['/google-ads-freelancer-india','Google Ads management in India'] : [5,7,8,9,13,16,17,18].includes(p.id) ? ['/meta-ads-freelancer-india','Meta Ads management in India'] : p.category==='seo' ? ['/services/seo-local-seo-youtube-growth','SEO and organic discovery'] : ['/services/ecommerce-growth-shopify-woocommerce-amazon','Shopify and e-commerce growth consulting'];
const caseDecisions:Record<number,string> = {
 1:'The FFACE commerce reports describe two brands with separate media and storefront economics. Review each product category and account independently; do not combine Shopify sales and Meta-attributed revenue.',
 2:'The reported ₹7.95 lakh direct WooCommerce and Amazon GMV is a historical career result, not a forecast. Reconcile pricing, catalogue availability and order costs on each channel before selecting a new test.',
 3:'The historical acquisition record is useful for the design of an enquiry funnel, but the original period was not independently reverified. For a new account, capture valid leads and consult bookings with a consistent time window.',
 4:'Organic video views reflect discovery, not necessarily orders. Compare search terms, thumbnail click-through and meaningful viewing behaviour before deciding which product demonstration to develop next.',
 5:'December conversations rose from 409 to 474 while the shown media spend decreased from ₹5,095.45 to ₹3,785.14. The comparable cost per conversation fell 35.9%; ask the sales team whether conversation quality kept pace.',
 7:'City-specific messaging matters for a premium kitchen purchase. Compare the same form objective and media cost by location, then verify the actual city and enquiry quality before passing results to the sales team.',
 8:'The historical messaging and Dubai-form benchmarks represent different objectives. Compare each against its own cost and qualification baseline; do not add the event types together.',
 9:'The 1,982 conversation starts cover matched messaging clients in a 23-day rollup, not all objectives in the 21-client tracker. Use the relevant client and event definition, then reconcile CRM dispositions.',
 14:'The historical Fabriq Meta value/spend ratio was 0.44×. The Shopify snapshot has a different period. Investigate attribution and unit economics without combining them into a false return figure.',
 16:'Mayabini conversations increased from 34 to 339, but the cost per start also rose from ₹7.16 to ₹10.89. Compare valid and converted conversations before deciding whether the additional spend was worth it.',
 17:'Sahasra cost per conversation fell from ₹24.19 to ₹12.93 while starts fell from 72 to 61. Lower unit cost alone does not establish better quality; check genuine buyer feedback.',
 18:'Poppy Petals grew conversations from 102 to 160 with cost per start moving from ₹18.46 to ₹18.98. Validate order conversion and contribution rather than assume the higher volume is profitable.',
 10:'Storewide sales of ₹93.85 lakh cannot be divided by Meta spend to infer ad ROAS. Use the separately reported ₹78.24 lakh Meta value and ₹56.41 lakh all-objective spend (1.39×), then check delivered contribution before scaling.',
 11:'October and November digital-paid orders total 950 + 440 = 1,390. Payment adoption is not a delivery or profit measure. Confirm payment fees, returns and contribution by order before calling a promotion successful.',
 12:'The historical Google value/spend ratio was $5,839.20 ÷ $5,420 = 1.08×, compared with $5,145.40 ÷ $5,420 = 0.95× from the separate UTM reconciliation. Review measurement gaps; neither ratio is net profit.',
 13:'The full reporting ratio was ₹5,64,307.24 ÷ ₹2,06,754.14 = 2.73×. The purchase-positive subset was 4.27×; excluding spend on unsuccessful rows would overstate the full report.',
 6:'Checkout events per cart event fell from 45 ÷ 126 (35.7%) to 22 ÷ 146 (15.1%). These are event-count ratios, not unique visitor conversion rates. Validate checkout errors, payment and delivery friction, and purchase event quality.',
 15:'162 WhatsApp-button clicks and 2 sign-ups make up 164 Google conversion actions. Do not call these 164 qualified leads. Track actual sent messages and accepted enquiries before changing bids.',
};
const CaseStudyPage = ({ project }: { project: Project }) => {
  const relatedProjects = projectsData.filter((p) => p.id !== project.id).sort((a,b) => Number(b.category === project.category) - Number(a.category === project.category)).slice(0,4);

  return (
    <>
      <section className="subpage-hero" aria-labelledby="case-study-page-title">
        <AnimatedSection className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb-nav">
              <li><a href="/" className="breadcrumb-link">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/#projects" className="breadcrumb-link">Case Studies</a></li>
              <li aria-hidden="true">/</li>
              <li className="breadcrumb-current" aria-current="page">{project.client}</li>
            </ol>
          </nav>

          <span className="hero-role-kicker">{project.client} • Professional case study</span>
          <h1 id="case-study-page-title" className="section-title" style={{ marginBottom: '0.85rem' }}>
            {project.title}
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '1.35rem', maxWidth: '760px' }}>
            {project.summary}
          </p>
          {(project.id>=10 || project.id===1 || project.id===2 || project.id===4) && <figure className="identity-case-cover"><img src={project.imageUrl} width="1200" height="750" alt={project.client+' brand-published product or editorial artwork'} loading="eager" decoding="async"/><figcaption>© {project.client} · brand-published imagery</figcaption></figure>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span className="project-badge" style={{ fontSize: '0.84rem', padding: '0.35rem 0.9rem' }}>
              Reported result: {project.keyResult}
            </span>
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
        </AnimatedSection>
      </section>

      <section className="case-study-page-section">
        <AnimatedSection className="container">
          <div className="modal-grid">
            <div className="modal-main-content">
              <div className="modal-section">
                <h2 className="modal-section-title">1. The Business Challenge</h2>
                <p>{project.challenge}</p>
              </div>

              <div className="modal-section">
                <h2 className="modal-section-title">2. My Role &amp; Ownership</h2>
                <p>{project.role}</p>
              </div>

              <div className="modal-section">
                <h2 className="modal-section-title">3. Full-Funnel Strategy &amp; Architecture</h2>
                <p>{project.strategy}</p>
              </div>

              <div className="modal-section">
                <h2 className="modal-section-title">4. Campaign Execution &amp; CRO</h2>
                <p>{project.execution}</p>
              </div>

              {project.testimonial && (
                <div className="modal-section">
                  <h2 className="modal-section-title">5. Client reference</h2>
                  <blockquote className="testimonial-quote" style={{ marginBottom: 0 }}>
                    &ldquo;{project.testimonial}&rdquo;
                  </blockquote>
                </div>
              )}

              {project.evidence && <section className="modal-section" aria-label="Dated campaign evidence">
                <h2 className="modal-section-title">Performance evidence</h2>
                <p className="studio-overline">{project.evidence.period}</p>
                <div className="client-results-table-wrap" tabIndex={0} role="region" aria-label="Performance metrics">
                <table className="client-results-table"><thead><tr>{project.evidence.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>
                {project.evidence.rows.map(([label,...values])=><tr key={label}><th scope="row">{label}</th>{values.map((v,i)=><td key={i}>{v}</td>)}</tr>)}
                </tbody></table></div><p className="client-results-note">{project.evidence.note}</p>
                {project.id===9 && <><h3>Client-by-client reporting coverage</h3><div className="client-results-table-wrap" tabIndex={0} role="region" aria-label="21 client reporting rows"><table className="client-results-table"><thead><tr>{['Client','Result type','Nov results','Dec results','Nov cost','Dec cost','Period'].map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{clientLedger.map(([name,...values])=><tr key={name}><th scope="row">{name}</th>{values.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table></div><p className="client-results-note">A dash means no verified comparable figure, not zero. Results have different objectives and cannot be added together.</p></>}
              </section>}
              <section className="modal-section acquisition-guide" aria-label="Decision for the next test">
                <h2 className="modal-section-title">What this means for the next test</h2>
                <p>{caseDecisions[project.id] || 'Keep the reported objective, period and outcome separate from business results. Confirm qualification or delivered orders before assigning revenue impact and changing budget.'}</p>
                <a href={caseServiceLink(project)[0]}>{caseServiceLink(project)[1]}</a>
              </section>
              {project.visuals.length>0 && <div className="modal-section" style={{ marginTop: '2rem', marginBottom: 0 }}>
                <h2 className="modal-section-title">Campaign Performance Visuals</h2>
                <div className="visuals-stack">
                  {project.visuals.map((vis, idx) => (
                    <img
                      key={vis}
                      src={vis}
                      alt={`${project.client} — published visual or dated reporting excerpt ${idx + 1}`}
                      className="carousel-image"
                      width="800"
                      height="450"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  ))}
                </div>
              </div>}
            </div>

            <aside className="modal-sidebar" aria-label="Reported Key Results">
              <div className="modal-sidebar-box">
                <h2 className="modal-section-title">Reported Key Results</h2>
                <ul className="modal-results-list">
                  {project.results.map((result, index) => (
                    <li key={index} className="modal-result-item">
                      <Icon name="check-circle" size={16} />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <a href={enquiryWhatsApp('/case-studies/'+project.slug)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ width: '100%' }}>
                    <Icon name="whatsapp" size={16} />
                    <span>Book a Consultation</span>
                  </a>
                  <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>
                    <span>Prepare enquiry via email</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                  <a href="/resume.pdf" download target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ width: '100%' }}>
                    <Icon name="download" size={15} />
                    <span>Download Master Resume</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </AnimatedSection>
      </section>

      <section className="section-alt" aria-labelledby="related-studies-heading">
        <AnimatedSection className="container">
          <div className="section-header">
            <span className="section-eyebrow">Explore More Proven Results</span>
            <h2 id="related-studies-heading" className="section-title">Other Client Case Studies</h2>
          </div>
          <div className="projects-grid">
            {relatedProjects.map((rel) => (
              <article key={rel.id} className="project-card">
                <a href={`/case-studies/${rel.slug}`} className="project-image-container">
                  <img
                    src={rel.imageUrl}
                    alt={`${rel.client} — ${rel.keyResult}`}
                    className="project-image"
                    loading="lazy"
                    width="800"
                    height="450"
                  />
                </a>
                <div className="project-content">
                  <div className="project-meta-row">
                    <span className="project-client">{rel.client}</span>
                    <span className="project-badge">{rel.keyResult}</span>
                  </div>
                  <h3 className="project-title">
                    <a href={`/case-studies/${rel.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {rel.title}
                    </a>
                  </h3>
                  <p className="project-summary">{rel.summary}</p>
                  <a href={`/case-studies/${rel.slug}`} className="btn btn-secondary project-card-btn">
                    <span>Read Case Study</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </AnimatedSection>
      </section>
    </>
  );
};

const ResumePage = () => (
  <>
    <section className="subpage-hero" aria-labelledby="resume-page-title">
      <AnimatedSection className="container">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb-nav">
            <li><a href="/" className="breadcrumb-link">Home</a></li>
            <li aria-hidden="true">/</li>
            <li className="breadcrumb-current" aria-current="page">Master Resume</li>
          </ol>
        </nav>

        <span className="hero-role-kicker">Kolkata, India • Marketing practice since July 2021 • +91 9263588321</span>
        <h1 id="resume-page-title" className="section-title" style={{ marginBottom: '0.65rem' }}>
          Ayaz Aftab — Performance Marketing &amp; E-commerce Growth Lead
        </h1>
        <p className="section-subtitle" style={{ maxWidth: '820px', marginBottom: '1.5rem' }}>
          Performance Marketing &amp; E-commerce Specialist practicing since July 2021, with experience in D2C, B2B and marketplace brands. I work across Google Ads, Meta Ads, Shopify, GA4, GTM, CRO and campaign reporting. The case studies distinguish platform attribution, store orders and enquiry quality.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a href="/resume.pdf" download target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Icon name="download" size={15} />
            <span>Download Master Resume (PDF)</span>
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <Icon name="whatsapp" size={16} />
            <span>Book a Consultation</span>
          </a>
          <a href="https://www.linkedin.com/in/ayazaftab" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <Icon name="linkedin" size={15} />
            <span>LinkedIn Profile</span>
          </a>
          <a href="/" className="btn btn-ghost">
            <span>Back to Home</span>
          </a>
        </div>
      </AnimatedSection>
    </section>

    <ProvenImpact />
    <ExperienceSection />
    <Skills />
  </>
);

const FAQPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { key: 'all', label: 'All Questions (18)' },
    { key: 'hiring', label: 'Hiring & Retainers (4)' },
    { key: 'meta-google', label: 'Meta & Google Ads (3)' },
    { key: 'seo-organic', label: 'SEO & Organic Growth (3)' },
    { key: 'ecommerce', label: 'E-commerce & Amazon (2)' },
    { key: 'analytics', label: 'Tracking & Analytics (2)' },
    { key: 'process', label: 'Process & Onboarding (4)' }
  ];

  const filteredFaqs = allFaqsData.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <section className="subpage-hero" aria-labelledby="faq-page-title">
        <AnimatedSection className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb-nav">
              <li><a href="/" className="breadcrumb-link">Home</a></li>
              <li aria-hidden="true">/</li>
              <li className="breadcrumb-current" aria-current="page">Frequently Asked Questions</li>
            </ol>
          </nav>

          <span className="hero-role-kicker">08 — TRANSPARENCY &amp; DUE DILIGENCE • PAN-INDIA &amp; REMOTE</span>
          <h1 id="faq-page-title" className="section-title" style={{ marginBottom: '0.65rem' }}>
            Frequently Asked Questions: Hiring a Performance Marketing &amp; Digital Marketing Freelancer in India
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '820px', marginBottom: '1.5rem' }}>
            Direct answers about engagement scopes, media budgets, measurement, client responsibilities and realistic expectations.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <Icon name="whatsapp" size={16} />
              <span>Ask Ayaz on WhatsApp (+91 9263588321)</span>
            </a>
            <a href="/#contact" className="btn btn-primary">
              <Icon name="mail" size={15} />
              <span>Request Initial Growth Audit</span>
            </a>
            <a href="/" className="btn btn-ghost">
              <span>Back to Home</span>
            </a>
          </div>
        </AnimatedSection>
      </section>

      <section className="section" aria-labelledby="faq-directory-heading">
        <AnimatedSection className="container">
          <div className="faq-controls">
            <div className="faq-search-wrapper">
              <input
                type="search"
                className="form-input faq-search-input"
                placeholder="Search questions (e.g. pricing, ROAS, Meta CAPI, PMax, Amazon)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search frequently asked questions"
              />
            </div>
            <div className="faq-filter-pills" role="tablist" aria-label="FAQ Categories">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.key}
                  className={`faq-pill ${selectedCategory === cat.key ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="faq-list" style={{ marginTop: '2rem' }}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((item, idx) => (
                <details key={item.id} id={item.id} className="faq-item" open={idx === 0}>
                  <summary className="faq-question">
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', textAlign: 'left' }}>
                      <span className="faq-category-badge">{item.categoryLabel}</span>
                      <span style={{ fontWeight: 600 }}>{item.question}</span>
                    </span>
                    <span className="faq-icon">
                      <Icon name="chevron-down" size={18} />
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))
            ) : (
              <div className="empty-state-card" style={{ padding: '2.5rem', textAlign: 'center', background: 'var(--glass-card-bg)', border: 'var(--glass-card-border)', borderRadius: '12px' }}>
                <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>No questions matched your search query &quot;{searchQuery}&quot;.</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  Have a specific question about your brand&apos;s ad accounts, store CRO, or SEO?
                </p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <Icon name="whatsapp" size={16} />
                  <span>Chat Directly on WhatsApp (+91 9263588321)</span>
                </a>
              </div>
            )}
          </div>

          <div className="legal-callout-card" style={{ marginTop: '3rem' }}>
            <div className="callout-header">
              <Icon name="help-circle" size={20} />
              <h2 style={{ fontSize: '1.05rem', margin: 0 }}>Need Contractual or Legal Details?</h2>
            </div>
            <p style={{ margin: '0.5rem 0 1rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Review our transparent client Master Services Agreement and privacy compliance standards before getting started.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href="/terms" className="btn btn-secondary" style={{ fontSize: '0.84rem' }}>
                <Icon name="file-text" size={15} />
                <span>Terms &amp; Conditions (Client Agreement)</span>
              </a>
              <a href="/privacy" className="btn btn-ghost" style={{ fontSize: '0.84rem' }}>
                <Icon name="shield" size={15} />
                <span>Privacy Policy (DPDP Act Aligned)</span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
};

const TermsPage = () => {
  return (
    <>
      <section className="subpage-hero" aria-labelledby="terms-page-title">
        <AnimatedSection className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb-nav">
              <li><a href="/" className="breadcrumb-link">Home</a></li>
              <li aria-hidden="true">/</li>
              <li className="breadcrumb-current" aria-current="page">Terms &amp; Conditions</li>
            </ol>
          </nav>

          <span className="hero-role-kicker">Legal Agreement • Professional Growth Services • Last Updated: November 2026</span>
          <h1 id="terms-page-title" className="section-title" style={{ marginBottom: '0.65rem' }}>
            Terms &amp; Conditions — Freelance Marketing &amp; Growth Consulting
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '820px', marginBottom: '1.5rem' }}>
            These terms govern freelance performance marketing, paid media architecture (Meta &amp; Google Ads), SEO, e-commerce optimization, and marketing advisory services provided by Ayaz Aftab to commercial clients in India and globally.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <Icon name="whatsapp" size={16} />
              <span>Discuss Terms on WhatsApp (+91 9263588321)</span>
            </a>
            <a href="mailto:ayazaftab9@gmail.com" className="btn btn-secondary">
              <Icon name="mail" size={15} />
              <span>Request Custom NDA / MSA</span>
            </a>
            <a href="/" className="btn btn-ghost">
              <span>Back to Home</span>
            </a>
          </div>
        </AnimatedSection>
      </section>

      <section className="section" aria-labelledby="terms-content-heading">
        <AnimatedSection className="container">
          <div className="legal-summary-box">
            <div className="legal-summary-badge">
              <Icon name="check-circle" size={18} />
              <span>Executive Plain-Language Summary</span>
            </div>
            <ul className="legal-summary-list">
              <li><strong>100% Client Ownership:</strong> You retain complete legal and administrative ownership of all your ad accounts, pixel data, catalogs, and analytics.</li>
              <li><strong>Direct media billing:</strong> Media spend is paid directly by your organization to Google, Meta, or Amazon. Zero hidden percentage surcharges.</li>
              <li><strong>Full Deliverable IP Transfer:</strong> All custom ad copy, creative briefs, tracking scripts, and dashboards created belong exclusively to you upon payment.</li>
              <li><strong>Zero Restrictive Lock-ins:</strong> Retainers operate on month-to-month or quarterly sprints with a standard 14-to-30 day mutual written notice period.</li>
            </ul>
          </div>

          <div className="legal-clauses-grid" style={{ marginTop: '2.5rem' }}>
            <article className="legal-clause-card">
              <span className="legal-clause-num">01</span>
              <h2 className="legal-clause-title">Scope of Services &amp; Advisory Capacity</h2>
              <p className="legal-clause-text">
                Ayaz Aftab operates as an independent senior performance marketing freelancer, growth consultant, and paid media architect. Services include, but are not limited to: Meta Ads (Facebook &amp; Instagram CBO/ABO), Google Ads (Search, Performance Max, Display, YouTube), Technical &amp; Local SEO, Shopify/WooCommerce store operations, Amazon Seller Central optimization, and server-side conversion tracking (GA4, GTM, Meta CAPI). Specific deliverables, targets, and milestones are outlined in individual project proposals or statements of work (SOW).
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">02</span>
              <h2 className="legal-clause-title">Ad Account Ownership &amp; Direct Billing</h2>
              <p className="legal-clause-text">
                All advertising accounts (Meta Ads Manager, Google Ads, Amazon Advertising, LinkedIn Campaign Manager) must be owned directly by the Client or created under the Client&apos;s Business Manager. Media spend is charged directly by the respective advertising platform to the Client&apos;s billing method (credit card, corporate bank card, or direct line of credit). Ayaz Aftab does not broker, handle, or apply percentage markups to third-party ad spend.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">03</span>
              <h2 className="legal-clause-title">Professional Retainers, Invoicing &amp; Taxes</h2>
              <p className="legal-clause-text">
                Professional fees are structured as fixed monthly retainers or approved performance-hybrid models billed in advance of each 30-day work cycle. Invoices are issued in Indian Rupees (INR) for Indian domestic entities (inclusive of applicable GST) and in USD/EUR/AED for international remote clients via wire transfer or PayPal. Invoices are payable within 7 business days of issuance. Work sprints commence upon receipt of the agreed retainer or milestone deposit.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">04</span>
              <h2 className="legal-clause-title">Intellectual Property &amp; Deliverables Transfer</h2>
              <p className="legal-clause-text">
                Upon full settlement of applicable professional fees, the Client acquires all rights, title, and interest in and to the custom deliverables created during the engagement, including ad copy, audience architectures, creative direction briefs, custom Looker Studio dashboards, and server-side tracking configurations. Pre-existing proprietary frameworks, audit templates, and internal scripts remain the intellectual property of Ayaz Aftab with a perpetual, non-exclusive license granted to the Client for internal operational use.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">05</span>
              <h2 className="legal-clause-title">Confidentiality &amp; Non-Disclosure (NDA)</h2>
              <p className="legal-clause-text">
                Both parties agree to treat all commercial, financial, technical, customer, and marketing information shared during the engagement as strictly confidential. Ayaz Aftab will not disclose the Client&apos;s trade secrets, customer databases, profit margins, product manufacturing costs, or proprietary campaign metrics to third parties without prior written consent. Mutual NDAs are readily executed upon request prior to audit kickoffs.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">06</span>
              <h2 className="legal-clause-title">Performance Realities, ROAS &amp; Advertising Disclaimers</h2>
              <p className="legal-clause-text">
                Advertising outcomes are subject to market conditions, competition, demand, website uptime, inventory and platform changes. No specific ROAS, CPL or search ranking is guaranteed. Any optimisation decision should be assessed against its agreed reporting definition and baseline.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">07</span>
              <h2 className="legal-clause-title">Communication Cadence &amp; Response Times</h2>
              <p className="legal-clause-text">
                Day-to-day coordination is maintained through a dedicated WhatsApp channel, email (`ayazaftab9@gmail.com`), and scheduled Google Meet review sessions. Strategic sprint calls are held weekly or bi-weekly. Standard business hours are Monday through Saturday, 10:00 AM to 7:00 PM IST. Critical account escalations (e.g. ad account policy warnings or payment glitches) receive priority response within 2 to 4 business hours.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">08</span>
              <h2 className="legal-clause-title">Engagement Term, Pause &amp; Termination Notice</h2>
              <p className="legal-clause-text">
                Engagements operate on flexible monthly cycles. Either party may terminate or pause the engagement by providing fourteen (14) to thirty (30) days prior written notice via email or WhatsApp. In the event of termination, Ayaz Aftab provides an orderly, comprehensive handover of all active campaigns, Looker Studio dashboards, pixel configurations, and ad creative files. Fees paid for work already rendered during active cycles are non-refundable.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">09</span>
              <h2 className="legal-clause-title">Limitation of Liability</h2>
              <p className="legal-clause-text">
                To the maximum extent permitted by applicable law, neither party shall be liable for indirect, incidental, punitive, or consequential damages (including lost profits, lost revenues, or loss of business data) arising out of or related to this engagement. The aggregate cumulative liability of Ayaz Aftab for any claims arising under these terms shall not exceed the total professional fees actually paid by the Client in the thirty (30) days immediately preceding the event giving rise to liability.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">10</span>
              <h2 className="legal-clause-title">Governing Law &amp; Dispute Resolution</h2>
              <p className="legal-clause-text">
                These Terms and Conditions and any dispute or claim arising out of or in connection with them shall be governed by and construed in accordance with the laws of the Republic of India. In the event of any disagreement, the parties shall first endeavor in good faith to resolve the matter amicably through executive consultation. Failing such resolution, the dispute shall be subject to the exclusive jurisdiction of the competent courts located in Kolkata, West Bengal, India.
              </p>
            </article>
          </div>

          <div className="legal-footer-cta" style={{ marginTop: '3rem', padding: '2rem', background: 'var(--glass-card-bg)', border: 'var(--glass-card-border)', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>Have Questions Regarding These Terms or Need a Custom Agreement?</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
              We regularly execute corporate Master Services Agreements (MSAs), custom SOWs, and mutual Non-Disclosure Agreements (NDAs) for enterprise brands and fast-scaling D2C companies.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <Icon name="whatsapp" size={16} />
                <span>Message on WhatsApp (+91 9263588321)</span>
              </a>
              <a href="mailto:ayazaftab9@gmail.com?subject=Contractual%20or%20Terms%20Inquiry" className="btn btn-secondary">
                <Icon name="mail" size={15} />
                <span>Email ayazaftab9@gmail.com</span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
};

const PrivacyPolicyPage = () => {
  return (
    <>
      <section className="subpage-hero" aria-labelledby="privacy-page-title">
        <AnimatedSection className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb-nav">
              <li><a href="/" className="breadcrumb-link">Home</a></li>
              <li aria-hidden="true">/</li>
              <li className="breadcrumb-current" aria-current="page">Privacy Policy</li>
            </ol>
          </nav>

          <span className="hero-role-kicker">Data Protection • DPDP Act 2023 &amp; GDPR Compliance • Last Updated: November 2026</span>
          <h1 id="privacy-page-title" className="section-title" style={{ marginBottom: '0.65rem' }}>
            Privacy Policy — Digital Personal Data Protection &amp; Practices
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '820px', marginBottom: '1.5rem' }}>
            Ayaz Aftab is committed to protecting the privacy, confidentiality, and security of visitors to this portfolio website and business clients engaging our freelance performance marketing and e-commerce growth services.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <a href="mailto:ayazaftab9@gmail.com?subject=Privacy%20Inquiry" className="btn btn-secondary">
              <Icon name="mail" size={15} />
              <span>Contact Privacy Officer</span>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <Icon name="whatsapp" size={16} />
              <span>WhatsApp Inquiries (+91 9263588321)</span>
            </a>
            <a href="/" className="btn btn-ghost">
              <span>Back to Home</span>
            </a>
          </div>
        </AnimatedSection>
      </section>

      <section className="section" aria-labelledby="privacy-content-heading">
        <AnimatedSection className="container">
          <div className="legal-summary-box">
            <div className="legal-summary-badge">
              <Icon name="shield" size={18} />
              <span>Core Privacy Commitments</span>
            </div>
            <ul className="legal-summary-list">
              <li><strong>Zero Sale of Personal Data:</strong> We never sell, rent, monetize, or trade your contact details or business information with any third party.</li>
              <li><strong>Cookieless Site Analytics:</strong> This portfolio uses privacy-first Vercel Web Analytics without setting persistent tracking cookies or harvesting cross-site browsing history.</li>
              <li><strong>Client Data Isolation:</strong> In client consulting mandates, ad account and server-side tracking data (GA4/Meta CAPI) remains 100% siloed within client-owned infrastructure.</li>
              <li><strong>Full User Rights:</strong> You may request access to, correction of, or permanent deletion of your personal inquiry records at any time.</li>
            </ul>
          </div>

          <div className="legal-clauses-grid" style={{ marginTop: '2.5rem' }}>
            <article className="legal-clause-card">
              <span className="legal-clause-num">01</span>
              <h2 className="legal-clause-title">Data Fiduciary Identity &amp; Contact</h2>
              <p className="legal-clause-text">
                For the purposes of India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act) and international data protection laws (such as GDPR), the Data Fiduciary / Controller responsible for personal data collected through this website is:
              </p>
              <div style={{ marginTop: '0.75rem', padding: '0.85rem 1rem', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '8px', fontSize: '0.88rem' }}>
                <p><strong>Name:</strong> Ayaz Aftab</p>
                <p><strong>Role:</strong> Performance Marketing &amp; E-commerce Growth Lead</p>
                <p><strong>Location:</strong> Kolkata, West Bengal, India (PIN 700001)</p>
                <p><strong>Official Email:</strong> ayazaftab9@gmail.com</p>
                <p><strong>Direct Telephone / WhatsApp:</strong> +91 9263588321</p>
              </div>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">02</span>
              <h2 className="legal-clause-title">Personal Information We Collect</h2>
              <p className="legal-clause-text">
                We collect personal information solely when you voluntarily provide it through direct business communications or website forms:
              </p>
              <ul className="legal-bullet-list">
                <li><strong>Inquiry &amp; Audit Form:</strong> Full Name, Work Email Address, Telephone / WhatsApp Number, Website URL, Monthly Ad Spend Estimate, and Project Description.</li>
                <li><strong>Direct Communications:</strong> Information shared when messaging via WhatsApp, calling via phone, emailing, or connecting via LinkedIn.</li>
                <li><strong>Client Mandates:</strong> Administrative access credentials (e.g. Meta Business Manager Partner access, Google Ads MCC links, read-only analytics access) granted under formal client agreement.</li>
              </ul>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">03</span>
              <h2 className="legal-clause-title">Purpose &amp; Lawful Basis for Processing</h2>
              <p className="legal-clause-text">
                We process your personal information strictly for legitimate commercial and professional purposes based on your explicit consent and pre-contractual requests:
              </p>
              <ul className="legal-bullet-list">
                <li>Evaluating your business goals and preparing a scoped growth review.</li>
                <li>Communicating strategy roadmaps, campaign proposals, and retainer terms.</li>
                <li>Executing agreed freelance marketing services (ad management, SEO, CRO).</li>
                <li>Complying with statutory accounting, GST invoicing, and tax obligations under Indian law.</li>
              </ul>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">04</span>
              <h2 className="legal-clause-title">Cookieless &amp; Privacy-First Website Analytics</h2>
              <p className="legal-clause-text">
                We believe in web privacy. This portfolio website uses privacy-preserving Vercel Web Analytics. Unlike legacy tracking suites, Vercel Web Analytics does not store persistent cookies on your device, does not collect personal identifiers, does not track you across disparate websites, and anonymizes client IP addresses before aggregation. We collect only aggregated pageview counts, referral origins, and device form factors to ensure rapid site performance.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">05</span>
              <h2 className="legal-clause-title">Client Ad Accounts, GA4 &amp; Meta CAPI Data Safeguards</h2>
              <p className="legal-clause-text">
                In our professional client engagements, we implement Google Analytics 4 (GA4), Google Tag Manager (GTM), and Meta Conversions API (CAPI). We enforce strict data hygiene:
              </p>
              <ul className="legal-bullet-list">
                <li>All server containers and ad accounts reside within the Client&apos;s own Google Cloud Platform or cloud hosting infrastructure.</li>
                <li>Customer purchase signals (SHA-256 hashed emails/phones) are transmitted strictly between the Client&apos;s server and authorized ad APIs (Meta/Google).</li>
                <li>Client customer data is strictly isolated; we never aggregate, share, or cross-pollinate customer lists between different client portfolios.</li>
              </ul>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">06</span>
              <h2 className="legal-clause-title">Data Security, Access Controls &amp; Storage</h2>
              <p className="legal-clause-text">
                We implement robust administrative, organizational, and technical security safeguards to prevent unauthorized access, alteration, disclosure, or destruction of personal data. All web traffic is encrypted via HTTPS (TLS 1.3). Digital communications are maintained via end-to-end encrypted WhatsApp messaging or enterprise Google Workspace with multi-factor authentication (MFA) enabled.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">07</span>
              <h2 className="legal-clause-title">Data Retention Timeline</h2>
              <p className="legal-clause-text">
                Inquiry and audit request data is retained only for as long as necessary to facilitate ongoing communication or proposal evaluation (typically 12 months for inactive inquiries). Client engagement records and commercial invoices are retained for seven (7) years to comply with Indian Goods and Services Tax (GST) and Income Tax statutory archiving mandates.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">08</span>
              <h2 className="legal-clause-title">Your Rights as a Data Principal</h2>
              <p className="legal-clause-text">
                Under the DPDP Act 2023, GDPR, and relevant privacy regulations, you possess the following rights regarding your personal information:
              </p>
              <ul className="legal-bullet-list">
                <li><strong>Right to Access:</strong> Request a summary of the personal data we hold about you.</li>
                <li><strong>Right to Correction &amp; Erasure:</strong> Request the rectification of inaccurate data or the permanent deletion of your contact records.</li>
                <li><strong>Right to Withdraw Consent:</strong> Withdraw your consent for marketing inquiries at any time.</li>
                <li><strong>Right to Grievance Redressal:</strong> Submit a grievance regarding our data handling practices.</li>
              </ul>
              <p className="legal-clause-text" style={{ marginTop: '0.5rem' }}>
                To exercise any of these rights, simply email `ayazaftab9@gmail.com` with the subject &quot;Data Rights Request&quot;. We verify and respond to all verified requests within seven (7) business days.
              </p>
            </article>

            <article className="legal-clause-card">
              <span className="legal-clause-num">09</span>
              <h2 className="legal-clause-title">Grievance Redressal Officer &amp; Policy Revisions</h2>
              <p className="legal-clause-text">
                In compliance with Rule 3 of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the DPDP Act 2023, the designated Grievance Officer is:
              </p>
              <div style={{ marginTop: '0.75rem', padding: '0.85rem 1rem', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '8px', fontSize: '0.88rem' }}>
                <p><strong>Grievance Officer:</strong> Ayaz Aftab</p>
                <p><strong>Designation:</strong> Founder &amp; Lead Consultant</p>
                <p><strong>Address:</strong> Kolkata, West Bengal, India</p>
                <p><strong>Email:</strong> ayazaftab9@gmail.com</p>
                <p><strong>Response Turnaround:</strong> Within 7 business days</p>
              </div>
              <p className="legal-clause-text" style={{ marginTop: '0.75rem' }}>
                We may periodically update this Privacy Policy to reflect evolving regulatory frameworks or operational enhancements. Updates will be published on this page with a revised &quot;Last Updated&quot; date.
              </p>
            </article>
          </div>

          <div className="legal-footer-cta" style={{ marginTop: '3rem', padding: '2rem', background: 'var(--glass-card-bg)', border: 'var(--glass-card-border)', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>Questions About How We Protect Your Data?</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
              We are fully transparent about our data handling, cookieless analytics, and client infrastructure boundaries. Reach out anytime.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a href="mailto:ayazaftab9@gmail.com?subject=Data%20Privacy%20Question" className="btn btn-primary">
                <Icon name="mail" size={15} />
                <span>Email Privacy Officer (ayazaftab9@gmail.com)</span>
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <Icon name="whatsapp" size={16} />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
};

const ServiceLandingPage = ({ service }: { service: ServicePageData }) => {
  const relatedStudies = projectsData.filter((p) => service.relatedCaseStudyIds.includes(p.id) || (service.slug.includes('performance-marketing') && [5,7,8,9].includes(p.id)) || (service.slug.includes('ecommerce-growth') && p.id===6) || (service.slug.includes('tracking-cro') && p.id===6));
  const otherServices = servicePagesData.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="subpage-hero" aria-labelledby="service-page-title">
        <AnimatedSection className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb-nav">
              <li><a href="/" className="breadcrumb-link">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/#services" className="breadcrumb-link">Digital Marketing Services India</a></li>
              <li aria-hidden="true">/</li>
              <li className="breadcrumb-current" aria-current="page">{service.shortName}</li>
            </ol>
          </nav>

          <span className="hero-role-kicker">{service.eyebrow} • All India &amp; Global Remote</span>
          <h1 id="service-page-title" className="section-title" style={{ marginBottom: '0.85rem' }}>
            {service.title}
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '1.35rem', maxWidth: '800px' }}>
            {service.heroSummary}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <span className="project-badge" style={{ fontSize: '0.84rem', padding: '0.35rem 0.9rem' }}>
              Proven Track Record: {service.keyMetricBadge}
            </span>
            <a href="#contact" className="btn btn-primary">
              <span>Request a project review</span>
              <Icon name="arrow-right" size={15} />
            </a>
            <a href={enquiryWhatsApp('/services/'+service.slug)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <Icon name="whatsapp" size={16} />
              <span>Book a Consultation</span>
            </a>
            <a href="tel:+919263588321" className="btn btn-secondary">
              <Icon name="phone" size={15} />
              <span>+91 9263588321</span>
            </a>
          </div>
        </AnimatedSection>
      </section>

      <section className="case-study-page-section">
        <AnimatedSection className="container">
          <div className="modal-grid">
            <div className="modal-main-content">
              <div className="modal-section">
                <h2 className="modal-section-title">1. Complete Scope of Deliverables</h2>
                <ul className="service-list" style={{ marginTop: '0.85rem' }}>
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="service-list-item">
                      <Icon name="check" size={17} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h2 className="modal-section-title">2. How I Execute &amp; Scale Results</h2>
                <p>{service.methodology}</p>
              </div>

              <div className="modal-section">
                <h2 className="modal-section-title">3. Who This Service Is Built For</h2>
                <p>{service.targetAudience}</p>
              </div>

              <AcquisitionGuide slug={service.slug}/>
              <div className="modal-section" style={{ marginBottom: 0 }}>
                <h2 className="modal-section-title">4. Service-Specific FAQs</h2>
                <div className="faq-list" style={{ marginTop: '1rem' }}>
                  {service.faqs.map((f, i) => (
                    <details key={i} className="faq-item" open={i === 0}>
                      <summary className="faq-question">
                        <span>{f.q}</span>
                        <span className="faq-icon">
                          <Icon name="chevron-down" size={18} />
                        </span>
                      </summary>
                      <div className="faq-answer">
                        <p>{f.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <aside className="modal-sidebar" aria-label="Verified Client Proof Points">
              <div className="modal-sidebar-box">
                <h2 className="modal-section-title">Reported results &amp; scope</h2>
                <ul className="modal-results-list">
                  {service.proofPoints.map((pt, index) => (
                    <li key={index} className="modal-result-item">
                      <Icon name="check-circle" size={16} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <a href={enquiryWhatsApp('/services/'+service.slug)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ width: '100%' }}>
                    <Icon name="whatsapp" size={16} />
                    <span>Book a Consultation</span>
                  </a>
                  <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>
                    <span>Request Custom Proposal</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                  <a href="/resume" className="btn btn-secondary" style={{ width: '100%' }}>
                    <span>View Online Master Resume</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </AnimatedSection>
      </section>

      <section className="section-alt" aria-labelledby="service-related-studies-heading">
        <AnimatedSection className="container">
          <div className="section-header">
            <span className="section-eyebrow">Proven Execution</span>
            <h2 id="service-related-studies-heading" className="section-title">Related Case Studies &amp; Other Services</h2>
          </div>
          <div className="projects-grid">
            {relatedStudies.map((rel) => (
              <article key={rel.id} className="project-card">
                <a href={`/case-studies/${rel.slug}`} className="project-image-container">
                  <img
                    src={rel.imageUrl}
                    alt={`${rel.client} — ${rel.keyResult}`}
                    className="project-image"
                    loading="lazy"
                    width="800"
                    height="450"
                  />
                </a>
                <div className="project-content">
                  <div className="project-meta-row">
                    <span className="project-client">{rel.client}</span>
                    <span className="project-badge">{rel.keyResult}</span>
                  </div>
                  <h3 className="project-title">
                    <a href={`/case-studies/${rel.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {rel.title}
                    </a>
                  </h3>
                  <p className="project-summary">{rel.summary}</p>
                  <a href={`/case-studies/${rel.slug}`} className="btn btn-secondary project-card-btn">
                    <span>Read Full Case Study</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="service-pillars-grid" style={{ marginTop: '2.5rem', marginBottom: 0 }}>
            {otherServices.map((os) => (
              <article key={os.slug} className="service-card">
                <div style={{ marginBottom: '0.5rem' }}>
                  <span className="project-badge">{os.keyMetricBadge}</span>
                </div>
                <h3 className="service-card-title" style={{ fontSize: '1.15rem' }}>
                  <a href={`/services/${os.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {os.shortName}
                  </a>
                </h3>
                <p className="service-card-description">{os.heroSummary}</p>
                <a href={`/services/${os.slug}`} className="btn btn-secondary service-card-btn">
                  <span>Explore {os.shortName}</span>
                  <Icon name="arrow-right" size={15} />
                </a>
              </article>
            ))}
          </div>
        </AnimatedSection>
      </section>
    </>
  );
};

const DedicatedLandingPage = ({ page }: { page: LandingPageData }) => {
  const relatedStudies = projectsData.filter((p) => page.relatedCaseStudyIds.includes(p.id) || (page.slug==='meta-ads-freelancer-india' && [5,7,9].includes(p.id)));
  const siblingPages = dedicatedLandingPagesData.filter((l) => l.slug !== page.slug);
  const relatedServices = servicePagesData.filter((s) => page.relatedServiceSlugs.includes(s.slug));

  return (
    <>
      <section className="subpage-hero" aria-labelledby="landing-page-title">
        <AnimatedSection className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb-nav">
              <li><a href="/" className="breadcrumb-link">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/#india-freelancer" className="breadcrumb-link">Pan-India Hubs</a></li>
              <li aria-hidden="true">/</li>
              <li className="breadcrumb-current" aria-current="page">{page.breadcrumbLabel}</li>
            </ol>
          </nav>

          <span className="hero-role-kicker">{page.eyebrow}</span>
          <h1 id="landing-page-title" className="section-title" style={{ marginBottom: '0.85rem' }}>
            {page.h1}
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '1.35rem', maxWidth: '820px' }}>
            {page.subtitle}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <span className="project-badge" style={{ fontSize: '0.84rem', padding: '0.35rem 0.9rem' }}>
              Verified Benchmark: {page.badge}
            </span>
            <a href="#contact" id={`landing-${page.slug}-audit-cta`} className="btn btn-primary">
              <span>Initial Growth Audit</span>
              <Icon name="arrow-right" size={15} />
            </a>
            <a
              href={enquiryWhatsApp('/'+page.slug)}
              id={`landing-${page.slug}-whatsapp-cta`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <Icon name="whatsapp" size={16} />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="tel:+919263588321"
              id={`landing-${page.slug}-phone-cta`}
              className="btn btn-secondary"
            >
              <Icon name="phone" size={15} />
              <span>+91 9263588321</span>
            </a>
          </div>
        </AnimatedSection>
      </section>

      <section className="case-study-page-section">
        <AnimatedSection className="container">
          <div
            className="glass-metrics-grid"
            style={{ maxWidth: '100%', marginBottom: '2.25rem' }}
            aria-label="Key Performance Benchmarks"
          >
            {page.metrics.map((m) => (
              <div key={m.label} className="glass-metric-card">
                <div className="glass-metric-value">{m.value}</div>
                <div className="glass-metric-label">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="modal-grid">
            <div className="modal-main-content">
              <div className="modal-section">
                <h2 className="modal-section-title">{page.deliverablesTitle}</h2>
                <ul className="service-list" style={{ marginTop: '0.85rem' }}>
                  {page.deliverables.map((item, idx) => (
                    <li key={idx} className="service-list-item">
                      <Icon name="check" size={17} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h2 className="modal-section-title">{page.workflowTitle}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.85rem' }}>
                  {page.workflowSteps.map((step, sIdx) => (
                    <div key={step.title} className="industry-cell">
                      <span className="process-step-num">Step 0{sIdx + 1}</span>
                      <h3 className="industry-cell-title">{step.title}</h3>
                      <p className="industry-cell-desc">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h2 className="modal-section-title">{page.localOrScopeTitle}</h2>
                <p>{page.localOrScopeBody}</p>
              </div>

              <AcquisitionGuide slug={page.slug}/>
              <div className="modal-section pricing-transparency-box">
                <div className="legal-summary-badge">
                  <Icon name="check-circle" size={15} />
                  <span>Direct media billing</span>
                </div>
                <h2 className="modal-section-title" style={{ marginTop: '0.25rem' }}>{page.pricingTitle}</h2>
                <p style={{ margin: 0 }}>{page.pricingSummary}</p>
              </div>

              <div className="modal-section" style={{ marginBottom: 0 }}>
                <h2 className="modal-section-title">4. Frequently Asked Questions</h2>
                <div className="faq-list" style={{ marginTop: '1rem' }}>
                  {page.faqs.map((f, i) => (
                    <details key={i} className="faq-item" open={i === 0}>
                      <summary className="faq-question">
                        <span>{f.q}</span>
                        <span className="faq-icon">
                          <Icon name="chevron-down" size={18} />
                        </span>
                      </summary>
                      <div className="faq-answer">
                        <p>{f.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <aside className="modal-sidebar" aria-label="Verified Client Proof Points">
              <div className="modal-sidebar-box">
                <h2 className="modal-section-title">Reported experience &amp; results</h2>
                <ul className="modal-results-list">
                  {page.proofPoints.map((pt, index) => (
                    <li key={index} className="modal-result-item">
                      <Icon name="check-circle" size={16} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <a href={enquiryWhatsApp('/'+page.slug)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ width: '100%' }}>
                    <Icon name="whatsapp" size={16} />
                    <span>WhatsApp: +91 9263588321</span>
                  </a>
                  <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>
                    <span>Request Initial Audit</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                  <a href="/resume" className="btn btn-secondary" style={{ width: '100%' }}>
                    <span>View Online Master Resume</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </AnimatedSection>
      </section>

      <section className="section-alt" aria-labelledby="landing-related-heading">
        <AnimatedSection className="container">
          <div className="section-header">
            <span className="section-eyebrow">Proven Execution &amp; Related Hubs</span>
            <h2 id="landing-related-heading" className="section-title">Related Case Studies &amp; Growth Hubs</h2>
          </div>

          <div className={`projects-grid ${relatedStudies.length === 3 ? 'projects-grid-3' : ''}`}>
            {relatedStudies.map((rel) => (
              <article key={rel.id} className="project-card">
                <a href={`/case-studies/${rel.slug}`} className="project-image-container">
                  <img
                    src={rel.imageUrl}
                    alt={`${rel.client} — ${rel.keyResult}`}
                    className="project-image"
                    loading="lazy"
                    width="800"
                    height="450"
                  />
                </a>
                <div className="project-content">
                  <div className="project-meta-row">
                    <span className="project-client">{rel.client}</span>
                    <span className="project-badge">{rel.keyResult}</span>
                  </div>
                  <h3 className="project-title">
                    <a href={`/case-studies/${rel.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {rel.title}
                    </a>
                  </h3>
                  <p className="project-summary">{rel.summary}</p>
                  <a href={`/case-studies/${rel.slug}`} className="btn btn-secondary project-card-btn">
                    <span>Read Full Case Study</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="service-pillars-grid" style={{ marginTop: '2.5rem', marginBottom: 0 }}>
            {siblingPages.map((sp) => (
              <article key={sp.slug} className="service-card">
                <div style={{ marginBottom: '0.5rem' }}>
                  <span className="project-badge">{sp.badge}</span>
                </div>
                <h3 className="service-card-title" style={{ fontSize: '1.15rem' }}>
                  <a href={`/${sp.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {sp.navLabel}
                  </a>
                </h3>
                <p className="service-card-description">{sp.subtitle}</p>
                <a href={`/${sp.slug}`} className="btn btn-secondary service-card-btn">
                  <span>Explore {sp.breadcrumbLabel}</span>
                  <Icon name="arrow-right" size={15} />
                </a>
              </article>
            ))}
            {relatedServices.map((rs) => (
              <article key={rs.slug} className="service-card">
                <div style={{ marginBottom: '0.5rem' }}>
                  <span className="project-badge">{rs.keyMetricBadge}</span>
                </div>
                <h3 className="service-card-title" style={{ fontSize: '1.15rem' }}>
                  <a href={`/services/${rs.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {rs.shortName}
                  </a>
                </h3>
                <p className="service-card-description">{rs.heroSummary}</p>
                <a href={`/services/${rs.slug}`} className="btn btn-secondary service-card-btn">
                  <span>Explore {rs.shortName}</span>
                  <Icon name="arrow-right" size={15} />
                </a>
              </article>
            ))}
          </div>
        </AnimatedSection>
      </section>
    </>
  );
};

const normalizeRoutePath = (raw: string) => {
  if (!raw || raw === '/') return '/';
  return raw.length > 1 ? raw.replace(/\/+$/, '') : '/';
};

const getNavKeyForLocation = (path: string, hash = ''): NavSectionKey => {
  if (path === '/') {
    if (hash === '#experience' || hash === '#skills' || hash === '#faq' || hash === '#education') return 'about';
    if (hash === '#services' || hash === '#india-freelancer' || hash === '#process') return 'services';
    if (hash === '#client-results' || hash === '#projects' || hash === '#brand-directory' || hash === '#work-evidence') return 'projects';
    if (hash === '#contact') return 'contact';
    return 'home';
  }
  if (path === '/resume' || path === '/faq' || path === '/terms' || path === '/privacy') return 'about';
  if (path.startsWith('/case-studies/')) return 'projects';
  if (path.startsWith('/services/') || dedicatedLandingPagesData.some((l) => `/${l.slug}` === path)) {
    return 'services';
  }
  return 'home';
};

export const App = ({ initialPath }: { initialPath?: string } = {}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizeRoutePath(initialPath || (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );
  const [activeNavKey, setActiveNavKey] = useState<NavSectionKey>(() =>
    getNavKeyForLocation(
      normalizeRoutePath(initialPath || (typeof window !== 'undefined' ? window.location.pathname : '/')),
      typeof window !== 'undefined' ? window.location.hash : ''
    )
  );
  const [routeTransitionId, setRouteTransitionId] = useState(0);
  const pendingHashRef = useRef<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const urlTheme = urlParams.get('theme');
        if (urlTheme === 'dark' || urlTheme === 'light') {
          document.documentElement.setAttribute('data-theme', urlTheme);
          return urlTheme;
        }
      } catch {
        // ignore
      }
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr;
      try {
        const saved = window.localStorage.getItem('ayaz-glass-theme');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch {
        // ignore
      }
    }
    return 'light';
  });

  const scrollToHash = (hash: string, behavior: ScrollBehavior = 'auto') => {
    let id=hash.slice(1);try{id=decodeURIComponent(id)}catch{}
    const el = hash && hash !== '#top' ? document.getElementById(id) : null;
    if(el) el.scrollIntoView({behavior,block:'start'});
    else window.scrollTo({top:0,behavior});
  };

  useEffect(() => {
    registerWebMCPTools();
    try {
      const saved = window.localStorage.getItem('ayaz-glass-theme');
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
      }
    } catch {
      // ignore storage restrictions
    }
    return installMotionTier();
  }, []);

  // Delegated same-origin click interceptor & popstate handler for fluid SPA route/section switching
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = (e.target as HTMLElement | null)?.closest('a[href]') as HTMLAnchorElement | null;
      if (!target) return;
      const rawHref = target.getAttribute('href') || '';
      if (
        !rawHref ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        target.target === '_blank' ||
        target.hasAttribute('download')
      ) {
        return;
      }
      if (rawHref === '#main-content') return;

      let parsedUrl: URL;
      try {
        // Resolve relative to full current URL so `#contact` on a subpage stays on that subpage
        parsedUrl = new URL(rawHref, window.location.href);
      } catch {
        return;
      }
      if (parsedUrl.origin !== window.location.origin || parsedUrl.pathname.endsWith('.pdf')) return;
      if (parsedUrl.pathname.includes('.') || (parsedUrl.pathname !== '/' && getPageSEO(parsedUrl.pathname).canonical.endsWith('/') && parsedUrl.pathname !== '/')) return;

      e.preventDefault();
      const nextPath = normalizeRoutePath(parsedUrl.pathname);
      const nextHash = parsedUrl.hash || '';
      const nextFullUrl = `${nextPath}${parsedUrl.search}${nextHash}`;

      setIsMenuOpen(false);
      setSelectedProject(null);

      const navKey = getNavKeyForLocation(nextPath, nextHash);
      setActiveNavKey(navKey);

      if (window.location.pathname + window.location.search + window.location.hash !== nextFullUrl) {
        window.history.pushState({ path: nextPath, hash: nextHash }, '', nextFullUrl);
      }

      if (nextPath !== currentPath) {
        pendingHashRef.current = nextHash;
        setCurrentPath(nextPath);
        setRouteTransitionId(n => n+1);
      } else {
        scrollToHash(nextHash, motionBehavior());
      }
    };

    const handlePopState = () => {
      const nextPath = normalizeRoutePath(window.location.pathname);
      const nextHash = window.location.hash || '';
      setIsMenuOpen(false);
      setSelectedProject(null);
      setActiveNavKey(getNavKeyForLocation(nextPath, nextHash));
      pendingHashRef.current = nextHash;
      setCurrentPath(nextPath);
      setRouteTransitionId((n) => n + 1);
    };

    document.addEventListener('click', handleClick, true);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [currentPath]);

  // Route changes commit immediately; native scroll handles the anchor and its CSS scroll margin.
  useEffect(() => {
    if(routeTransitionId===0) return;
    const hash=pendingHashRef.current;pendingHashRef.current='';
    scrollToHash(hash,'auto');
    if(!hash) document.getElementById('main-content')?.focus({preventScroll:true});
  }, [currentPath, routeTransitionId]);

  const handleToggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next);
      try {
        window.localStorage.setItem('ayaz-glass-theme', next);
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    if (isMenuOpen || selectedProject) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [isMenuOpen, selectedProject]);

  const handleProjectClick = (project: Project) => setSelectedProject(project);
  const handleCloseModal = () => setSelectedProject(null);

  const matchedCaseStudy = currentPath.startsWith('/case-studies/')
    ? projectsData.find((p) => `/case-studies/${p.slug}` === currentPath)
    : undefined;

  const matchedService = currentPath.startsWith('/services/')
    ? servicePagesData.find((s) => `/services/${s.slug}` === currentPath)
    : undefined;

  const matchedLandingPage = dedicatedLandingPagesData.find((l) => `/${l.slug}` === currentPath);

  // Keep browser document title & meta description synced during SPA navigation
  useEffect(() => {
    if (typeof document === 'undefined' || routeTransitionId === 0) return;

    const seo = getPageSEO(currentPath);
    document.title = seo.title;
    const setMeta = (selector: string, value: string) => document.querySelector(selector)?.setAttribute('content', value);
    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', seo.canonical);
    setMeta('meta[property="og:type"]', seo.type === 'article' ? 'article' : seo.type === 'profile' ? 'profile' : 'website');
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', seo.canonical);
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema) schema.textContent = JSON.stringify(getSchema(currentPath));
  }, [currentPath, routeTransitionId, matchedCaseStudy, matchedService, matchedLandingPage]);

  return (
    <>
      <Header
        onMenuClick={() => setIsMenuOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        currentPath={currentPath}
        activeNavKey={activeNavKey}
        isMenuOpen={isMenuOpen}
      />
      <OffCanvasMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentPath={currentPath}
        activeNavKey={activeNavKey}
      />
      <main id="main-content" tabIndex={-1}>
        <div key={currentPath} className={routeTransitionId > 0 ? "identity-route-arrival" : undefined}>
          {currentPath === '/resume' ? (
            <ResumePage />
          ) : currentPath === '/faq' ? (
            <FAQPage />
          ) : currentPath === '/terms' ? (
            <TermsPage />
          ) : currentPath === '/privacy' ? (
            <PrivacyPolicyPage />
          ) : matchedCaseStudy ? (
            <CaseStudyPage project={matchedCaseStudy} />
          ) : matchedService ? (
            <ServiceLandingPage service={matchedService} />
          ) : matchedLandingPage ? (
            <DedicatedLandingPage page={matchedLandingPage} />
          ) : (
            <>
              <EditorialHero />
              <AudienceLens />
              <RecentClientPortfolio />
              <BrandDirectory />
              <FeaturedProjects onProjectClick={handleProjectClick} />
              <WorkEvidence />
              <Achievements />
              <Services />
              <ExperienceSection />
              <Skills />
              <PersonalInsights />
              <HomeAdditionalDetails />
            </>
          )}
        </div>
      </main>
      <Footer currentPath={currentPath}/>
      {selectedProject && <ProjectModal project={selectedProject} onClose={handleCloseModal} />}
      <Analytics />
    </>
  );
};

if (typeof document !== 'undefined') {
  const container = document.getElementById('root');
  if (container) {
    const root = createRoot(container);
    root.render(<App />);
  }
}
