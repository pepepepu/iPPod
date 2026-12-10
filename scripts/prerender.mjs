// Gera dist/rapido.html: a Visualização rápida já renderizada em HTML,
// com meta tags próprias (Open Graph, Twitter Card, JSON-LD).
// Roda depois de `vite build` e `vite build --ssr`.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, quickMeta, personJsonLd } = await import(
  pathToFileURL(path.join(ssrDir, 'prerender.js')).href
);

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const m = Object.fromEntries(
  Object.entries(quickMeta).map(([key, value]) => [key, escapeAttr(value)])
);

const seo = `<!-- seo:start -->
  <title>${m.title}</title>
  <meta name="description" content="${m.description}" />
  <link rel="canonical" href="${m.url}" />
  <meta property="og:type" content="profile" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:site_name" content="iPPod" />
  <meta property="og:title" content="${m.title}" />
  <meta property="og:description" content="${m.description}" />
  <meta property="og:url" content="${m.url}" />
  <meta property="og:image" content="${m.image}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${m.imageAlt}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${m.title}" />
  <meta name="twitter:description" content="${m.description}" />
  <meta name="twitter:image" content="${m.image}" />
  <script type="application/ld+json">${JSON.stringify(personJsonLd()).replace(/</g, '\\u003c')}</script>
  <!-- seo:end -->`;

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const { html, styleTags } = render();

const seoBlock = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const rootDiv = '<div id="root"></div>';
const noscript = /\s*<noscript>[\s\S]*?<\/noscript>/;

if (!seoBlock.test(template) || !template.includes(rootDiv)) {
  throw new Error('index.html sem os marcadores esperados (seo:start/seo:end ou #root).');
}

const page = template
  .replace(seoBlock, seo)
  .replace('</head>', `${styleTags}\n</head>`)
  .replace(noscript, '')
  .replace(rootDiv, `<div id="root">${html}</div>`);

await writeFile(path.join(distDir, 'rapido.html'), page);
await rm(ssrDir, { recursive: true, force: true });

console.log('✓ dist/rapido.html pré-renderizado');
