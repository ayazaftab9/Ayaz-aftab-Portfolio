import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'vite';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { getPageSEO, getSchema, siteName, ogImage } from '../seo.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const routes = [
  { path: '/', file: 'index.html' },
  { path: '/resume', file: 'resume/index.html' },
  { path: '/case-studies/fface-gm-modular-decoy-luxury-paid-media-ecommerce', file: 'case-studies/fface-gm-modular-decoy-luxury-paid-media-ecommerce/index.html' },
  { path: '/case-studies/jaffri-creations-ecommerce-ppc-seo', file: 'case-studies/jaffri-creations-ecommerce-ppc-seo/index.html' },
  { path: '/case-studies/mtei-services-meta-ads-lead-generation', file: 'case-studies/mtei-services-meta-ads-lead-generation/index.html' },
  { path: '/case-studies/jaffri-creations-youtube-seo-organic-growth', file: 'case-studies/jaffri-creations-youtube-seo-organic-growth/index.html' },
  { path: '/services/performance-marketing-meta-google-ads', file: 'services/performance-marketing-meta-google-ads/index.html' },
  { path: '/services/ecommerce-growth-shopify-woocommerce-amazon', file: 'services/ecommerce-growth-shopify-woocommerce-amazon/index.html' },
  { path: '/services/seo-local-seo-youtube-growth', file: 'services/seo-local-seo-youtube-growth/index.html' },
  { path: '/services/ga4-gtm-capi-tracking-cro', file: 'services/ga4-gtm-capi-tracking-cro/index.html' },
  { path: '/google-ads-freelancer-india', file: 'google-ads-freelancer-india/index.html' },
  { path: '/meta-ads-freelancer-india', file: 'meta-ads-freelancer-india/index.html' },
  { path: '/digital-marketing-freelancer-in-kolkata', file: 'digital-marketing-freelancer-in-kolkata/index.html' },
  { path: '/faq', file: 'faq/index.html' },
  { path: '/terms', file: 'terms/index.html' },
  { path: '/privacy', file: 'privacy/index.html' },
];

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function applySEO(html, route) {
  const seo = getPageSEO(route);
  const meta = (key, content, attr = 'name') => `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`;
  const data = JSON.stringify(getSchema(route)).replace(/</g, '\\u003c');
  // Keep ownership verification, charset, viewport and existing asset links.
  // Regenerate only the semantic search metadata; no stale schema survives.
  let result = html.replace(/<title>[\s\S]*?<\/title>/i, '');
  result = result.replace(/<meta\b[^>]*\bname=["'](?:description|keywords|robots|twitter:[^"']+)["'][^>]*>/gi, '');
  result = result.replace(/<meta\b[^>]*\bproperty=["'](?:og:[^"']+|profile:[^"']+)["'][^>]*>/gi, '');
  result = result.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi, '');
  result = result.replace(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
  const tags = [
    `<title>${escapeAttr(seo.title)}</title>`,
    meta('description', seo.description),
    meta('robots', 'index, follow, max-image-preview:large'),
    `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
    meta('og:type', seo.type === 'article' ? 'article' : seo.type === 'profile' ? 'profile' : 'website', 'property'),
    meta('og:title', seo.title, 'property'), meta('og:description', seo.description, 'property'),
    meta('og:url', seo.canonical, 'property'), meta('og:site_name', siteName, 'property'),
    meta('og:locale', 'en_IN', 'property'), meta('og:image', ogImage, 'property'),
    meta('og:image:width', '1200', 'property'), meta('og:image:height', '630', 'property'),
    meta('og:image:alt', 'Ayaz Aftab portfolio', 'property'),
    meta('twitter:card', 'summary_large_image'), meta('twitter:title', seo.title),
    meta('twitter:description', seo.description), meta('twitter:image', ogImage),
    `<script type="application/ld+json">${data}</script>`
  ].join('\n    ');
  return result.replace('</head>', `    ${tags}\n  </head>`).replace(/^[ \t]+$/gm, '');
}

async function prerender() {
  console.log('🚀 Initializing Vite SSR server for pre-rendering...');
  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom'
  });

  try {
    const { App } = await vite.ssrLoadModule('/index.tsx');

    for (const route of routes) {
      const filePath = path.join(rootDir, route.file);
      if (!fs.existsSync(filePath)) {
        console.warn(`File not found: ${filePath}`);
        continue;
      }

      console.log(`Rendering route: ${route.path} -> ${route.file}`);
      const renderedHtml = ReactDOMServer.renderToString(
        React.createElement(App, { initialPath: route.path })
      );

      const htmlContent = fs.readFileSync(filePath, 'utf-8');
      const rootRegex = /<div id="root">[\s\S]*?<\/div>(\s*<script type="module" src="\/index\.tsx"><\/script>)/;

      if (!rootRegex.test(htmlContent)) {
        console.error(`Could not find <div id="root"> in ${route.file}`);
        continue;
      }

      const updatedHtml = htmlContent.replace(rootRegex, `<div id="root">${renderedHtml}</div>$1`);
      fs.writeFileSync(filePath, applySEO(updatedHtml, route.path), 'utf-8');
      console.log(`✓ Successfully injected SSR content (${renderedHtml.length} chars) into ${route.file}`);
    }

    console.log(`🎉 All ${routes.length} routes pre-rendered successfully!`);
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
