import React, {useState} from 'react';
import {brandDirectory as existingBrands} from './brand-directory.mjs';
import royzEvidence from './royz-evidence.json';
const brandDirectory = [...existingBrands, ...royzEvidence.map(r=>({name:r.name,category:'Campaigns',sector:r.sector,logo:'',image:'',metric:r.metrics[0][0],label:r.metrics[0][1],period:'1 Nov 2025–28 Dec 2026',slug:''}))];
const imagePath=(file:string)=>'/images/brands/'+file;

export function EditorialHero(){
 return <section id="top" className="identity-hero" aria-labelledby="hero-heading">
   <div className="container identity-wrap">
    <div className="identity-kicker"><span>KOLKATA, INDIA / INDEPENDENT GROWTH PRACTICE</span><span>EST. 2021 · 5+ YEARS</span></div>
    <div className="identity-hero-grid">
      <div className="identity-hero-copy">
       <h1 id="hero-heading">Ayaz Aftab <span className="identity-hero-role">Performance Marketing &amp; E-commerce Specialist</span></h1>
       <p className="identity-editorial-hook">Which sales were <em>worth paying for?</em></p>
       <p className="identity-lead">Since 2021, I have worked across Google Ads, Meta Ads and e-commerce, tracing what happens from clicks to orders, returns and qualified enquiries. The next advertising rupee should have a reason.</p>
       <div className="identity-actions"><a href="#contact" className="btn btn-primary identity-cta"><span>Discuss a consulting project</span><span aria-hidden="true">↗</span></a><a href="#client-results" className="identity-inline">Explore case studies <span aria-hidden="true">→</span></a></div>
       <p className="identity-recruiter">Hiring for a growth role? <a href="/resume">Explore my experience and résumé ↗</a></p>
       <p className="identity-agency">I also founded <a href="https://cartlitic.com/">Cartlitic</a>. For an agency retainer or a team-led growth project, <a href="https://cartlitic.com/contact?utm_source=ayaz_portfolio&amp;utm_medium=referral&amp;utm_campaign=organic_consulting&amp;utm_content=hero_agency#website-enquiry">request a Cartlitic review ↗</a>.</p>
      </div>
      <figure className="identity-hero-proof identity-hero-proof-gm">
       <div className="identity-proof-header"><span>FEATURED CASE / 01</span><span>DEC 2026</span></div>
       <div className="identity-gm-art">
        <div><img className="identity-gm-mark" src={imagePath('gm-logo.svg')} width="132" height="50" alt="GM Modular brand mark" decoding="async"/><span>CONSUMER ELECTRONICS<br/>E-COMMERCE</span></div>
        <img className="identity-gm-product" src={imagePath('gm-arc.webp')} width="1200" height="1200" alt="GM Modular ARC charging accessory, brand-published product image" loading="eager" fetchPriority="high" decoding="async"/>
       </div>
       <div className="identity-proof-content"><p>GM MODULAR / FFACE PROFESSIONAL ENGAGEMENT</p><strong>₹93.85 <span>lakh</span></strong><h2>All-channel Shopify sales</h2>
        <div className="identity-hero-submetrics"><div><b>6,300</b><span>Shopify orders</span></div><div><b>5,922</b><span>Meta-attributed purchases</span></div></div>
        <p className="identity-proof-note">1 Nov 2025–26 Dec 2026. Storewide sales, not ad-attributed revenue or profit.</p>
        <a href="/case-studies/gm-modular-commerce-case-study">Read the evidence ↗</a>
       </div>
       <figcaption>Brand-published product imagery © GM Modular. Figures from native Shopify and Meta reports.</figcaption>
      </figure>
    </div>
    <div id="impact" className="identity-hero-client-proof" aria-label="Selected professional brand results">
      <p className="identity-overline">SELECTED BRAND EXPERIENCE / DATED RESULTS</p>
      <div className="identity-proof-strip identity-featured-clients">
        {brandDirectory.filter(r=>['Decoy Luxury','Sudipti Sarees','Nolte Küchen'].includes(r.name)).map(r=><div key={r.name} className="identity-featured-client">
          <a className="identity-featured-brand" href={'/case-studies/'+r.slug}><img src={imagePath(r.logo)} width="110" height="40" alt={r.name+' brand mark'} decoding="async"/><span>{r.name} ↗</span></a>
          <strong>{r.metric}</strong><span>{r.label}</span><time>{r.period}</time>
        </div>)}
        <div className="identity-featured-client identity-proof-archive"><a className="identity-featured-brand" href="#brand-directory"><span>Explore the full portfolio ↗</span></a><strong>{brandDirectory.length}</strong><span>Brand experiences · 18 case studies</span><time>Agency, in-house and independent work</time></div>
      </div>
    </div>
   </div>
 </section>
}
export function AudienceLens(){
 const rows=[
  ['01 / FOUNDERS','Can I afford another customer?','Start with revenue after returns, fulfilment, fees and costs. Review what the store can afford to pay for acquisition.','/case-studies/gm-modular-commerce-case-study','Review a commerce case'],
  ['02 / MARKETING LEADS','Which market needs attention?','Separate messaging starts, form fills and qualified enquiries. Look at the city and campaign before changing spend.','/case-studies/nolte-kuchen-multi-city-lead-generation','Review multi-city reporting'],
  ['03 / ENTERPRISE TEAMS','Can we defend this decision?','Report spend, the event definition, source and timeframe. Agree on ownership and the next validation step.','/case-studies/multi-client-meta-ads-reporting-case-study','Review an agency reporting system']
 ];
 return <section className="identity-audience" aria-label="Choose the decision you need to make">
  <div className="container identity-wrap"><p className="identity-overline">THE WORK BEGINS WITH YOUR DECISION</p>
   <div className="identity-audience-grid">{rows.map(([label,title,copy,href,link])=><article key={label}><p className="identity-overline">{label}</p><h2>{title}</h2><p>{copy}</p><a href={href}>{link} ↗</a></article>)}</div>
  </div>
 </section>
}
export function BrandDirectory(){
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState('All');
 const filters=['All','Commerce','Campaigns','Career'];
 const shown=brandDirectory.filter(r=>(filter==='All'||r.category===filter)&&[r.name,r.sector,r.category,r.label].join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
 return <section id="brand-directory" className="identity-directory" aria-labelledby="brand-directory-title">
   <div className="container identity-wrap">
    <div className="identity-section-header"><div><p className="identity-overline">02 / BRAND EXPERIENCE</p><h2 id="brand-directory-title">Real brands. <em>Different decisions.</em></h2></div><p>Agency, in-house and independent professional experience. Dated figures from individual source reports; not all are direct consulting clients. Product and brand artwork is credited to its owner.</p></div>
    <div className="identity-directory-controls"><div className="identity-filters" role="group" aria-label="Filter brand experience">{filters.map(f=><button type="button" key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{f}</button>)}</div><label className="identity-search"><span>Find a brand or sector</span><input type="search" placeholder="e.g. Special Minds" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
    <p className="identity-match-count" aria-live="polite">{shown.length} of {brandDirectory.length} recorded brand experiences</p>
    {[{kind:"visual",heading:"Brand imagery & evidence",entries:shown.filter(r=>Boolean(r.image))},{kind:"logos",heading:"Brand marks & reporting",entries:shown.filter(r=>!r.image&&Boolean(r.logo))},{kind:"records",heading:"Reporting & scope records",entries:shown.filter(r=>!r.image&&!r.logo)}].filter(group=>group.entries.length>0).map(group=><div className="identity-brand-group" key={group.kind}>
     <p className="identity-brand-group-heading">{group.heading}</p>
     <div className={'identity-brand-grid identity-brand-grid--'+(group.kind==='visual'?'visual':'records')}>
     {group.entries.map(r=><article key={r.name} className="identity-brand-entry">
      {r.image&&<figure className="identity-brand-photo motion-static-media"><img src={imagePath(r.image)} width="800" height="500" alt={r.name+' brand-published project or product image'} loading="lazy" decoding="async"/><figcaption>© {r.name} · brand imagery</figcaption></figure>}
      <div className="identity-brand-header">{r.logo&&<div className="identity-brand-logo"><img src={imagePath(r.logo)} width="132" height="50" alt={r.name+' brand mark'} loading="lazy" decoding="async"/></div>}<span>{r.sector}</span></div>
      <h3>{r.name}</h3>{r.metric&&<strong className="identity-brand-metric">{r.metric}</strong>}
      <p>{r.label}</p><time>{r.period}</time>
      {royzEvidence.some(x=>x.name===r.name)?<details className="royz-report-detail" id={'royz-'+royzEvidence.find(x=>x.name===r.name)!.id}><summary>Open dated campaign breakdown</summary>{royzEvidence.filter(x=>x.name===r.name).map(x=><div key={x.id}><dl>{x.metrics.map(([value,label,detail])=><div key={label}><dt>{label}</dt><dd><b>{value}</b><small>{detail}</small></dd></div>)}</dl><p>{x.scope}</p><p>{x.note}</p><p className="identity-scope-label">FFACE / Royz agency reporting, not a direct client contract.</p></div>)}</details>:r.slug ? <a href={'/case-studies/'+r.slug}>Read the case study ↗</a> : <span className="identity-scope-label">{r.metric?'Reporting snapshot':'Scope record only'}</span>}
     </article>)}
     </div>
    </div>)}
    {shown.length===0&&<div className="identity-empty">No matching brands. <button type="button" onClick={()=>{setQuery('');setFilter('All')}}>Clear filters</button></div>}
    <p className="identity-directory-note">A metric is only shown where a dated report or identified career record exists. Platform conversations, clicks, form submissions and purchases are different event types. The imagery is brand-owned, not newly created. No customer-level records or unverified testimonials.</p>
  </div>
 </section>
}
export function PersonalInsights(){
 return <section id="insights" className="identity-insights"><div className="container identity-wrap">
  <div className="identity-section-header"><div><p className="identity-overline">05 / NOTES FROM THE WORK</p><h2>What I look for <em>after the click.</em></h2></div><p>Three questions I use before recommending a budget change.</p></div>
  <div className="identity-insight-list">
   <article><span>01</span><div><h3>Placed ROAS is not delivered margin.</h3><p>Start with payments and returns. Subtract cost of goods, shipping and fees before deciding the break-even acquisition cost.</p></div><a href="/case-studies/decoy-luxury-digital-orders-case-study">Payment evidence ↗</a></article>
   <article><span>02</span><div><h3>A WhatsApp click is not an enquiry.</h3><p>Distinguish clicking a button, sending a message, filling a form and becoming a qualified prospect.</p></div><a href="/case-studies/special-minds-google-meta-case-study">Conversion actions ↗</a></article>
   <article><span>03</span><div><h3>More traffic may not fix checkout.</h3><p>Compare landing views, carts, checkout and attributed purchases. Validate against store orders before increasing traffic.</p></div><a href="/case-studies/whispering-weaves-ecommerce-funnel-audit">Funnel evidence ↗</a></article>
  </div>
 </div></section>
}
