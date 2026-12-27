import React, {useState} from 'react';
import {brandDirectory} from './brand-directory.mjs';
const imagePath=(file:string)=>'/images/brands/'+file;

export function EditorialHero(){
 return <section id="top" className="identity-hero" aria-labelledby="hero-heading">
   <div className="container identity-wrap">
    <div className="identity-kicker"><span>KOLKATA, INDIA / INDEPENDENT GROWTH PRACTICE</span><span>EST. 2021 · 5+ YEARS</span></div>
    <div className="identity-hero-grid">
      <div className="identity-hero-copy">
       <p className="identity-name">Ayaz Aftab <span> / PERFORMANCE MARKETING &amp; E-COMMERCE</span></p>
       <h1 id="hero-heading">Which sales were <em>worth paying for?</em></h1>
       <p className="identity-lead">I manage Google and Meta ads and trace what happens from the first click to orders, returns and qualified enquiries. The next advertising rupee should have a reason.</p>
       <div className="identity-actions"><a href="#client-results" className="btn btn-primary identity-cta"><span>Explore case studies</span><span aria-hidden="true">↗</span></a><a href="#contact" className="identity-inline">Discuss a project <span aria-hidden="true">→</span></a></div>
       <p className="identity-recruiter">Hiring for a growth role? <a href="/resume">Explore my experience and résumé ↗</a></p>
      </div>
      <figure className="identity-hero-proof">
       <div className="identity-proof-header"><span>FIELD NOTE / 01</span><span>DEC 2026</span></div>
       <div className="identity-proof-image"><img src={imagePath('classy-fashion.webp')} width="800" height="500" alt="The Classy Couture by Mousumi public collection cover" loading="eager" decoding="async"/></div>
       <div className="identity-proof-content"><p>CLASSY COUTURE / META ADS</p><strong>35.9<span>%</span></strong><h2>Lower cost per conversation</h2>
        <div className="identity-proof-bars"><div><span>NOV</span><i style={{width:'100%'}}/><b>₹12.46</b></div><div><span>DEC</span><i style={{width:'64.1%'}}/><b>₹7.99</b></div></div>
        <p className="identity-proof-note">409 → 474 conversation starts · 1–21 Nov vs Dec 2026. Not qualified sales.</p>
        <a href="/case-studies/classy-couture-meta-ads-case-study">Read the evidence ↗</a>
       </div>
       <figcaption>Brand-published image © The Classy Couture by Mousumi. Chart from dated Meta reporting.</figcaption>
      </figure>
    </div>
    <div id="impact" className="identity-proof-strip">
     <div><strong>31</strong><span>Recorded brand experiences</span></div>
     <div><strong>18</strong><span>Individual case studies</span></div>
     <div><strong>5+</strong><span>Years in marketing &amp; commerce</span></div>
     <div><strong>3</strong><span>Decision-making perspectives</span></div>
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
    <div className="identity-brand-grid">
     {shown.map(r=><article key={r.name} className="identity-brand-entry">
      {r.image&&<figure className="identity-brand-photo motion-static-media"><img src={imagePath(r.image)} width="800" height="500" alt={r.name+' brand-published project or product image'} loading="lazy" decoding="async"/><figcaption>© {r.name} · brand imagery</figcaption></figure>}
      <div className="identity-brand-header">{r.logo&&<div className="identity-brand-logo"><img src={imagePath(r.logo)} width="132" height="50" alt={r.name+' brand mark'} loading="lazy" decoding="async"/></div>}<span>{r.sector}</span></div>
      <h3>{r.name}</h3>{r.metric&&<strong className="identity-brand-metric">{r.metric}</strong>}
      <p>{r.label}</p><time>{r.period}</time>
      {r.slug ? <a href={'/case-studies/'+r.slug}>Read the case study ↗</a> : <span className="identity-scope-label">{r.metric?'Reporting snapshot':'Scope record only'}</span>}
     </article>)}
    </div>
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
