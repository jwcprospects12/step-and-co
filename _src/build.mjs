// Static site generator for stepandcoltd.com
// Run from the _src folder:  npm install && npm run build
// Writes the finished site into the repo root (what GitHub Pages serves).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { SITE, PILLARS, SERVICES, AREAS, HOME_FAQS, PROCESS, GUIDES } from './content.mjs';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(ROOT, '..');
const TODAY = new Date().toISOString().slice(0, 10);
const reviews = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/reviews.json'), 'utf8'))
  .map((r, i) => ({ ...r, id: i }))
  .sort((a, b) => (a.d < b.d ? 1 : -1));

// ---------- clean generated output (never touches CNAME, favicons, _src, .git) ----------
const OWNED = ['construction', 'refurbishment', 'building', 'roofing', 'areas', 'services', 'reviews', 'projects', 'about', 'contact',
  'privacy-policy', 'cookie-policy', 'guides', 'assets/img', 'assets/fonts'];
for (const d of OWNED) fs.rmSync(path.join(OUT, d), { recursive: true, force: true });
for (const f of ['index.html', '404.html', 'thank-you.html', 'sitemap.xml', 'robots.txt', 'assets/style.css', 'assets/main.js', 'assets/logo.svg']) {
  fs.rmSync(path.join(OUT, f), { force: true });
}

// ---------- helpers ----------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const url = (p) => SITE.domain + p;
const rich = (t = '') => esc(t).replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '<a href="$2">$1</a>');
const plain = (t = '') => String(t).replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '$1');
const sectionsBlock = (secs = [], alt = false) => secs.map(([h, blocks], i) => `<section class="section${(i + (alt ? 1 : 0)) % 2 ? ' section--sand' : ''}"><div class="wrap narrow prose">
  <h2>${esc(h)}</h2>
  ${blocks.map((b) => Array.isArray(b) ? `<ul class="ticks">${b.map((t) => `<li>${ICON.check}<span>${rich(t)}</span></li>`).join('')}</ul>` : `<p>${rich(b)}</p>`).join('\n  ')}
</div></section>`).join('\n');
const pillarBy = (slug) => PILLARS.find((p) => p.slug === slug);
const svcPath = (s) => `/${s.parent}/${s.slug}/`;
const firstSentence = (t) => t.split('. ')[0].replace(/\.$/, '') + '.';
const write = (rel, content) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
};

// ---------- photos ----------
// Alt text describes only what is visible. Captions are for the projects gallery.
const PHOTOS = {
  'kitchen-teal-skylight': { w: 1024, h: 768, alt: 'Open-plan kitchen with teal units, an oak worktop and a large rooflight', cap: 'Open-plan kitchen with teal units and a rooflight' },
  'kitchen-progress': { w: 1024, h: 768, alt: 'New kitchen with white handleless units and glazed doors to the garden', cap: 'New kitchen with white handleless units' },
  'exterior-extension': { w: 1024, h: 1534, alt: 'Brick rear extension on a terraced house, with French doors and a timber deck', cap: 'Brick rear extension with French doors and decking' },
  'hallway-bifold-garden': { w: 1024, h: 684, alt: 'Open-plan room with a tall black radiator, a green bathroom beyond and glazed doors to the garden', cap: 'Open-plan space with glazed doors to the garden' },
  'hallway-radiator': { w: 1024, h: 684, alt: 'Bright open-plan dining area with a tall black radiator and a rooflight', cap: 'Bright open-plan dining area with a rooflight' },
  'hallway-radiator-cover': { w: 960, h: 1280, alt: 'Hallway with a fitted radiator cover, new flooring and fresh decoration', cap: 'Hallway refurbishment with a fitted radiator cover' },
  'bathroom-green-fitout': { w: 1024, h: 1534, alt: 'Bathroom with green walls, a black-framed shower screen, herringbone flooring and a patterned vanity unit', cap: 'Bathroom fit-out with a black-framed shower screen' },
  'roof-flat': { w: 1024, h: 768, alt: 'New grey roof covering with scaffold edge protection beside a brick chimney stack', cap: 'New roof covering beside a brick chimney stack' },
  'roof-pitched': { w: 599, h: 449, alt: 'Newly tiled pitched roof with a black fascia on a white rendered house', cap: 'Tiled pitched roof with new fascia' },
  'roof-repair-workman': { w: 1024, h: 768, alt: 'Aerial view of a flat felt roof beside a tiled pitched roof, with a roofer at work', cap: 'Flat roof beside a tiled pitched roof' },
};
const IMG_DIR = path.join(OUT, 'assets/img');
fs.mkdirSync(IMG_DIR, { recursive: true });
for (const [name, ph] of Object.entries(PHOTOS)) {
  const src = path.join(ROOT, 'photos', name + '.png');
  ph.widths = [480, 800, 1024].filter((w) => w < ph.w);
  ph.widths.push(ph.w);
  for (const w of ph.widths) {
    await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(IMG_DIR, `${name}-${w}.webp`));
  }
}
await sharp(path.join(ROOT, 'photos/kitchen-teal-skylight.png')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile(path.join(IMG_DIR, 'og.jpg'));
await sharp(path.join(ROOT, 'photos/logo.png')).resize(112, 112).png({ compressionLevel: 9 }).toFile(path.join(IMG_DIR, 'logo-112.png'));
await sharp(path.join(ROOT, 'photos/logo.png')).resize(56, 56).png({ compressionLevel: 9 }).toFile(path.join(IMG_DIR, 'logo-56.png'));

function pic(name, { sizes = '(min-width: 900px) 560px, 100vw', lazy = true, cls = '' } = {}) {
  const ph = PHOTOS[name];
  if (!ph) return '';
  const largest = ph.widths[ph.widths.length - 1];
  const srcset = ph.widths.map((w) => `/assets/img/${name}-${w}.webp ${w}w`).join(', ');
  return `<img${cls ? ` class="${cls}"` : ''} src="/assets/img/${name}-${largest}.webp" srcset="${srcset}" sizes="${sizes}" width="${ph.w}" height="${ph.h}" alt="${esc(ph.alt)}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;
}
// Which photo (if any) belongs on which page
const PAGE_PHOTO = {
  construction: 'exterior-extension', 'house-extensions': 'exterior-extension',
  refurbishment: 'kitchen-teal-skylight', 'full-house-refurbishment': 'hallway-radiator', 'kitchen-refurbishment': 'kitchen-teal-skylight', 'bathroom-refurbishment': 'bathroom-green-fitout',
  building: 'hallway-radiator-cover', 'general-building': 'hallway-radiator-cover', 'structural-alterations': 'hallway-bifold-garden',
  roofing: 'roof-repair-workman', 'flat-roofs': 'roof-repair-workman', 'pitched-roof-repairs': 'roof-pitched', 'roof-replacement': 'roof-flat',
  'fascias-soffits-guttering': 'roof-pitched', 'kitchen-extensions': 'kitchen-teal-skylight', decorating: 'hallway-radiator', carpentry: 'hallway-radiator-cover', 'roof-leak-repair': 'roof-repair-workman', 'gutter-repairs': 'roof-pitched', 'damp-proofing': 'hallway-radiator-cover', conservatories: 'exterior-extension', 'garden-rooms': 'hallway-bifold-garden', 'planning-architects-party-walls': 'kitchen-progress', scaffolding: 'roof-flat', 'skip-hire-and-clearance': 'kitchen-progress', 'loft-conversions': 'roof-pitched', 'garage-conversions': 'hallway-bifold-garden', 'new-builds': 'exterior-extension', plastering: 'hallway-radiator', 'brickwork-and-rendering': 'exterior-extension', 'insurance-repairs': 'roof-repair-workman', 'period-property-restoration': 'roof-flat', 'chimney-and-leadwork': 'roof-flat', 'roof-windows-and-skylights': 'kitchen-teal-skylight',
};

const ICON = {
  phone: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  check: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  star: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
  arrow: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  quote: '<svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 6C4.9 7.2 3.5 9.5 3.5 12.6V18h6v-6H6.4c.1-1.5.9-2.6 2.3-3.4zm9.3 0c-2.3 1.2-3.7 3.5-3.7 6.6V18h6v-6h-3.1c.1-1.5.9-2.6 2.3-3.4z"/></svg>',
};

// ---------- reviews ----------
const REVIEW_TOTAL = reviews.length;
const REVIEW_9PLUS = reviews.filter((r) => parseFloat(r.s) >= 9).length;
function cats(r) {
  const t = `${r.t} ${r.x}`;
  const c = [];
  if (/roof|gutter|fascia|soffit|chimney|lead|sky ?light|velux/i.test(t)) c.push('roofing');
  if (/extension|porch|new build|loft|knock through|bi-?fold|structural/i.test(t)) c.push('construction');
  if (/refurb|kitchen|bathroom|ensuite|renovat|redesign|flooring|cladding|decorat|paint/i.test(t)) c.push('refurbishment');
  if (!c.length || /plaster|ceiling|wall|door|render|pointing|fireplace|drain|window|panel|repair/i.test(t)) c.push('building');
  return [...new Set(c)];
}
function reviewCard(r, { feature = false } = {}) {
  const who = r.n ? esc(r.n) : (r.v ? 'Verified Checkatrade reviewer' : 'Checkatrade reviewer');
  const loc = r.l ? `Job location: ${esc(r.l)}` : '';
  const low = parseFloat(r.s) < 7;
  return `<article class="review${low ? ' review--low' : ''}${feature ? ' review--feature' : ''}" data-cats="${cats(r).join(' ')}">
  ${feature ? `<span class="review__quote">${ICON.quote}</span>` : ''}
  <header class="review__head">
    <span class="score" aria-label="Rated ${esc(r.s)} out of 10">${ICON.star}<b>${esc(r.s)}</b><span>/10</span></span>
    <h3 class="review__title">${esc(r.t)}</h3>
  </header>
  <p class="review__text">${esc(r.x)}</p>
  ${r.r ? `<div class="review__reply"><b>Reply from Step &amp; Co</b><p>${esc(r.r)}</p></div>` : ''}
  <footer class="review__meta"><span>${who}</span>${loc ? `<span>${loc}</span>` : ''}<time datetime="${r.d}">${fmtDate(r.d)}</time></footer>
</article>`;
}
function pickReviews(re, n = 3) {
  const pool = reviews.filter((r) => parseFloat(r.s) >= 9.5 && r.x.length > 70 && re.test(`${r.t} ${r.x}`));
  const clean = pool.filter((r) => !/PML/.test(r.x)), pml = pool.filter((r) => /PML/.test(r.x));
  return [...clean, ...pml].slice(0, n);
}
function reviewsBlock(list, heading, sub) {
  if (!list.length) return '';
  return `<section class="section section--sand" aria-labelledby="rv-h">
  <div class="wrap">
    <h2 id="rv-h">${esc(heading)}</h2>
    ${sub ? `<p class="lead">${sub}</p>` : ''}
    <div class="grid grid--3">${list.map((r) => reviewCard(r)).join('')}</div>
    ${SITE.pmlNote && list.some((r) => /PML/.test(r.x)) ? `<p class="small center">${esc(SITE.pmlNote)}</p>` : ''}
    <p class="center"><a class="btn btn--ghost" href="/reviews/">Read all ${REVIEW_TOTAL} reviews ${ICON.arrow}</a></p>
  </div>
</section>`;
}

// ---------- schema ----------
const ID_BIZ = `${SITE.domain}/#business`;
function businessSchema() {
  return {
    '@type': ['GeneralContractor', 'RoofingContractor'],
    '@id': ID_BIZ,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.domain + '/',
    telephone: SITE.phoneTel,
    email: SITE.email,
    logo: url('/assets/img/logo-112.png'),
    image: url('/assets/img/og.jpg'),
    description: 'Local builders and roofers in Bromley, Kent and South East London: construction, refurbishment, building and roofing.',
    address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: 'GB' },
    areaServed: AREAS.map((a) => ({ '@type': 'City', name: a.name })),
    founder: { '@type': 'Person', name: SITE.owner },
    sameAs: [SITE.checkatradeUrl],
    ...(SITE.showFmb ? { memberOf: { '@type': 'Organization', name: 'Federation of Master Builders', url: 'https://www.fmb.org.uk/' } } : {}),
    knowsAbout: PILLARS.map((p) => p.name),
  };
}
const breadcrumbSchema = (crumbs) => ({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: url(c[1]) })) });
const faqSchema = (faqs) => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });

// ---------- layout ----------
function nav() {
  return `<header class="site-header">
  <div class="wrap header__row">
    <a class="logo" href="/" aria-label="Step &amp; Co home"><img src="/assets/img/logo-56.png" srcset="/assets/img/logo-56.png 1x, /assets/img/logo-112.png 2x" alt="" width="44" height="44"><span>STEP <i>&amp;</i> CO</span></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="primary-nav"><span class="sr">Menu</span><span class="bars" aria-hidden="true"></span></button>
    <nav id="primary-nav" class="nav" aria-label="Main">
      <ul class="nav__list">
        <li class="has-mega"><a href="/services/">Services <span class="caret" aria-hidden="true"></span></a>
          <div class="mega" role="group" aria-label="Services">
            ${PILLARS.map((p) => `<div class="mega__col"><a class="mega__h" href="/${p.slug}/">${esc(p.name)}</a><ul>${SERVICES.filter((s) => s.parent === p.slug).map((s) => `<li><a href="${svcPath(s)}">${esc(s.name)}</a></li>`).join('')}</ul></div>`).join('')}
          </div>
          <ul class="mobile-sub">${PILLARS.map((p) => `<li><a href="/${p.slug}/">${esc(p.name)}</a></li>`).join('')}</ul></li>
        <li><a href="/projects/">Projects</a></li>
        <li><a href="/reviews/">Reviews</a></li>
        <li><a href="/areas/">Areas</a></li>
        <li><a href="/guides/">Guides</a></li>
        <li><a href="/about/">About</a></li>
        <li><a href="/contact/">Contact</a></li>
      </ul>
      <div class="nav__cta"><a class="phone-link" href="tel:${SITE.phoneTel}">${ICON.phone}<span>${SITE.phone}</span></a><a class="btn btn--primary btn--sm" href="/contact/">Free quote</a></div>
    </nav>
  </div>
</header>`;
}
function footer() {
  return `<footer class="site-footer">
  <div class="wrap footer__grid">
    <div class="footer__about">
      <p class="footer__brand"><img src="/assets/img/logo-56.png" alt="" width="44" height="44"><span>STEP <i>&amp;</i> CO</span></p>
      <p>Builders and roofers in Bromley, Kent and South East London. Domestic and commercial work, free estimates, insurance work undertaken.</p>
      <p><a href="tel:${SITE.phoneTel}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      ${SITE.showFmb ? '<p class="fmb">Member of the Federation of Master Builders</p>' : ''}
      <p class="small">${esc(SITE.legalName)}${SITE.companyNumber ? ` · Company no. ${esc(SITE.companyNumber)}` : ''} · VAT registered</p>
    </div>
    <div><p class="footer__h">Services</p><ul>${PILLARS.map((p) => `<li><a href="/${p.slug}/">${esc(p.name)}</a></li>`).join('')}<li><a href="/roofing/flat-roofs/">Flat roofs</a></li><li><a href="/construction/loft-conversions/">Loft conversions</a></li><li><a href="/guides/">Guides</a></li></ul></div>
    <div><p class="footer__h">Areas</p><ul>${AREAS.map((a) => `<li><a href="/areas/${a.slug}/">${esc(a.name)}</a></li>`).join('')}</ul></div>
    <div><p class="footer__h">Company</p><ul>
      <li><a href="/projects/">Projects</a></li><li><a href="/reviews/">Reviews</a></li><li><a href="/guides/">Guides</a></li><li><a href="/about/">About us</a></li><li><a href="/contact/">Contact</a></li>
      <li><a href="/privacy-policy/">Privacy policy</a></li><li><a href="/cookie-policy/">Cookie policy</a></li>
      <li><button type="button" class="linklike" data-cookie-settings>Cookie settings</button></li>
      <li><a href="${SITE.checkatradeUrl}" rel="noopener" target="_blank">Checkatrade profile</a></li></ul></div>
  </div>
  <div class="wrap footer__base"><span>© ${new Date().getFullYear()} ${esc(SITE.legalName)}. All rights reserved.</span><span>Website by ${esc(SITE.builtBy)}</span></div>
</footer>
<div class="mobile-bar" role="group" aria-label="Quick contact">
  <a href="tel:${SITE.phoneTel}">${ICON.phone} Call now</a><a href="/contact/" class="alt">Free quote</a>
</div>
<div id="cookieBanner" class="cookie" role="dialog" aria-label="Cookie consent" hidden>
  <p>We use cookies to understand how visitors use this site, via Google Analytics. You can accept or decline below. See our <a href="/cookie-policy/">cookie policy</a>.</p>
  <div class="cookie__btns"><button id="cookieDecline" type="button" class="btn btn--ghost-light btn--sm">Decline</button><button id="cookieAccept" type="button" class="btn btn--primary btn--sm">Accept</button></div>
</div>`;
}

const consentHead = `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{'analytics_storage':'denied','ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','wait_for_update':500});
try{if(localStorage.getItem('stepco_cookie_consent')==='accepted'){gtag('consent','update',{'analytics_storage':'granted','ad_storage':'granted','ad_user_data':'granted','ad_personalization':'granted'});}}catch(e){}
</script>`;
const gtmHead = SITE.gtmId
  ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE.gtmId}');</script>`
  : '';
const gtmBody = SITE.gtmId ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${SITE.gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : '';

function page({ path: p, title, desc, body, schema = [], robots = 'index,follow', crumbs, ogType = 'website', ogImage = '/assets/img/og.jpg' }) {
  const canonical = url(p);
  const graph = [
    { '@type': 'WebSite', '@id': `${SITE.domain}/#website`, url: SITE.domain + '/', name: SITE.name, publisher: { '@id': ID_BIZ } },
    ...(p === '/' ? [businessSchema()] : [{ '@id': ID_BIZ }]),
    ...(crumbs ? [breadcrumbSchema(crumbs)] : []),
    ...schema,
  ];
  const crumbHtml = crumbs && crumbs.length > 1
    ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(c[0])}</li>` : `<li><a href="${c[1]}">${esc(c[0])}</a></li>`)).join('')}</ol></nav>`
    : '';
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${consentHead}
${gtmHead}
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#2d5d40">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.domain}${ogImage}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon-192.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/work-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/zilla-slab-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
${gtmBody}
<a class="skip" href="#main">Skip to content</a>
${nav()}
<main id="main">
${crumbHtml}
${body}
</main>
${footer()}
<script src="/assets/main.js" defer></script>
</body>
</html>`;
}

// ---------- shared blocks ----------
const ctaBand = (h = 'Get a free, written quote', t = 'Tell us about the job. We will arrange a visit and send a clear quote. No pressure.') => `<section class="cta-band">
  <div class="wrap cta-band__row"><div><h2>${esc(h)}</h2><p>${esc(t)}</p></div>
  <div class="cta-band__btns"><a class="btn btn--primary" href="/contact/">Request a quote</a><a class="btn btn--light" href="tel:${SITE.phoneTel}">${ICON.phone}<span>${SITE.phone}</span></a></div></div>
</section>`;
const statsBand = () => `<section class="stats" aria-label="Step &amp; Co at a glance"><div class="wrap stats__row">
  <div><b>10</b><span>years on Checkatrade</span></div>
  <div><b>${REVIEW_TOTAL}</b><span>customer reviews</span></div>
  <div><b>${REVIEW_9PLUS}</b><span>rated 9/10 or higher</span></div>
  <div><b>£1,000</b><span>Checkatrade guarantee*</span></div>
</div><p class="wrap small stats__note">*Checkatrade guarantee: terms and conditions apply.</p></section>`;
const faqBlock = (faqs, h = 'Common questions') => `<section class="section" aria-labelledby="faq-h"><div class="wrap narrow">
  <h2 id="faq-h">${esc(h)}</h2>
  ${faqs.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${rich(a)}</p></details>`).join('')}
</div></section>`;
const processBlock = () => `<section class="section section--sand" aria-labelledby="proc-h"><div class="wrap">
  <h2 id="proc-h">How it works</h2>
  <ol class="steps">${PROCESS.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
</div></section>`;
const areasLinks = () => `<p class="areas-line">We cover ${AREAS.map((a) => `<a href="/areas/${a.slug}/">${esc(a.name)}</a>`).join(', ')} and nearby.</p>`;
const heroBtns = () => `<div class="hero__btns"><a class="btn btn--primary" href="/contact/">Get a free quote</a><a class="btn btn--ghost" href="tel:${SITE.phoneTel}">${ICON.phone}<span>${SITE.phone}</span></a></div>`;
function pageHero({ eyebrow, eyebrowHref, h1, lead, photo }) {
  return `<section class="hero hero--page${photo ? ' hero--photo' : ''}"><div class="wrap hero__row">
  <div class="hero__copy">
    <p class="eyebrow">${eyebrowHref ? `<a href="${eyebrowHref}">${esc(eyebrow)}</a>` : esc(eyebrow)}</p>
    <h1>${esc(h1)}</h1>
    <p class="hero__lead">${esc(lead)}</p>
    ${heroBtns()}
  </div>
  ${photo ? `<figure class="hero__photo">${pic(photo, { lazy: false, sizes: '(min-width: 900px) 480px, 100vw' })}</figure>` : ''}
</div></section>`;
}
const card = (href, title, text, photo, more = 'Read more') => `<a class="card${photo ? ' card--photo' : ''}" href="${href}">
  ${photo ? `<div class="card__img">${pic(photo, { sizes: '(min-width: 900px) 270px, (min-width: 600px) 45vw, 100vw' })}</div>` : ''}
  <div class="card__body"><h3>${esc(title)}</h3><p>${esc(text)}</p><span class="card__more">${more} ${ICON.arrow}</span></div></a>`;

// ---------- pages ----------
const pages = [];
const add = (p) => { pages.push(p); write(p.path.replace(/^\//, '') + 'index.html', page(p)); };

// Home
(function home() {
  const featured = ['Repair of pitched roof', 'Two storey extension', 'Full house refurbishment', 'Widen a door between dinning room and kitchen']
    .map((t) => reviews.find((r) => r.t === t)).filter(Boolean);
  const [lead, ...rest] = featured;
  const work = ['kitchen-teal-skylight', 'exterior-extension', 'roof-repair-workman', 'bathroom-green-fitout', 'hallway-bifold-garden', 'roof-pitched'];
  const body = `
<section class="hero hero--home hero--bg">
  <div class="hero__bg">${pic('exterior-extension', { lazy: false, sizes: '100vw' })}<span class="hero__shade"></span></div>
  <div class="wrap hero__row">
    <div class="hero__copy">
      <p class="chip"><span class="dot"></span>Checkatrade member for 10 years</p>
      <h1>Builders and roofers in Bromley</h1>
      <p class="hero__lead">Extensions, refurbishments, general building and roofing, done by one local team. Clear written quotes, tidy sites and regular updates.</p>
      ${heroBtns()}
      <ul class="hero__ticks"><li>${ICON.check}<span>Free estimates</span></li><li>${ICON.check}<span>Domestic and commercial</span></li><li>${ICON.check}<span>Insurance work undertaken</span></li>${SITE.showFmb ? `<li>${ICON.check}<span>FMB member</span></li>` : ''}</ul>
    </div>
  </div>
</section>
${statsBand()}

<section id="services" class="section" aria-labelledby="svc-h"><div class="wrap">
  <h2 id="svc-h">What we do</h2>
  <p class="lead">Four main services, all from one team. Pick the one that fits, or call and tell us what you need.</p>
  <div class="grid grid--4">
  ${PILLARS.map((p) => `<article class="svc">
    <a class="svc__img" href="/${p.slug}/" tabindex="-1" aria-hidden="true">${pic(PAGE_PHOTO[p.slug], { sizes: '(min-width: 1100px) 260px, (min-width: 600px) 45vw, 100vw' })}</a>
    <div class="svc__body"><h3><a href="/${p.slug}/">${esc(p.name)}</a></h3><p>${esc(firstSentence(p.desc))}</p>
    <ul>${SERVICES.filter((s) => s.parent === p.slug).slice(0, 4).map((s) => `<li><a href="${svcPath(s)}">${esc(s.name)}</a></li>`).join('')}</ul></div></article>`).join('')}
  </div>
</div></section>

<section class="section section--sand"><div class="wrap split split--photo">
  <figure class="tall">${pic('hallway-radiator-cover', { sizes: '(min-width: 860px) 380px, 90vw' })}</figure>
  <div>
    <h2>One team for the building and the roof</h2>
    <p>Most builders do not do roofing. Most roofers do not do building. We do both, which means fewer people on your project and no finger-pointing if something needs fixing.</p>
    <ul class="ticks">
      <li>${ICON.check}<span>Local to Bromley, so we can visit quickly</span></li>
      <li>${ICON.check}<span>Written quotes that explain the work in plain English</span></li>
      <li>${ICON.check}<span>Small jobs welcome as well as big projects</span></li>
      <li>${ICON.check}<span>Domestic and commercial work, and insurance work</span></li>
      <li>${ICON.check}<span>A tidy site and a snag check at the end</span></li>
      ${SITE.showFmb ? `<li>${ICON.check}<span>Member of the Federation of Master Builders</span></li>` : ''}
    </ul>
    <p><a class="btn btn--primary" href="/about/">More about us</a></p>
  </div>
</div></section>

<section class="section" aria-labelledby="work-h"><div class="wrap">
  <div class="section__head"><h2 id="work-h">Recent work</h2><a class="btn btn--ghost btn--sm" href="/projects/">See all projects ${ICON.arrow}</a></div>
  <div class="mosaic">${work.map((n) => `<figure>${pic(n, { sizes: '(min-width: 900px) 360px, (min-width: 600px) 45vw, 100vw' })}</figure>`).join('')}</div>
</div></section>

<section class="section section--green" aria-labelledby="rv-h"><div class="wrap">
  <h2 id="rv-h">What our customers say</h2>
  <p class="lead">Real reviews from our Checkatrade profile, shown in full.</p>
  <div class="reviews-feature">
    ${reviewCard(lead, { feature: true })}
    <div class="reviews-feature__side">${rest.map((r) => reviewCard(r)).join('')}</div>
  </div>
  <p class="center"><a class="btn btn--light" href="/reviews/">Read all ${REVIEW_TOTAL} reviews ${ICON.arrow}</a></p>
</div></section>
${processBlock()}

<section class="section" aria-labelledby="g-h"><div class="wrap narrow prose">
  <h2 id="g-h">Local builders and roofers in Bromley</h2>
  <p>Step &amp; Co is a building and roofing company based in Bromley. We are the <a href="/building/general-building/">builders</a> people call for <a href="/construction/house-extensions/">house extensions</a>, <a href="/construction/loft-conversions/">loft conversions</a>, <a href="/refurbishment/kitchen-refurbishment/">kitchen fitting</a> and <a href="/refurbishment/bathroom-refurbishment/">bathroom refurbishment</a>. We are also the <a href="/roofing/">roofers</a> they call for <a href="/roofing/roof-leak-repair/">roof leaks</a>, <a href="/roofing/flat-roofs/">flat roofs</a>, <a href="/roofing/roof-replacement/">new roofs</a> and <a href="/roofing/gutter-repairs/">gutter repairs</a>.</p>
  <p>We work in Bromley, Orpington, Beckenham, Chislehurst, Sidcup, West Wickham, Croydon and across South East London and the Kent border. If a job needs a specialist, we bring one in and manage them, so you deal with one company.</p>
  <h3>Helpful guides</h3>
  <ul class="ticks">${GUIDES.map((g) => `<li>${ICON.check}<span><a href="/guides/${g.slug}/">${esc(g.h1)}</a></span></li>`).join('')}</ul>
</div></section>

<section class="section" aria-labelledby="area-h"><div class="wrap">
  <h2 id="area-h">Areas we cover</h2>
  <p class="lead">We are based in Bromley and work across South East London and the Kent border.</p>
  <ul class="chips">${AREAS.map((a) => `<li><a href="/areas/${a.slug}/">Builders and roofers in ${esc(a.name)}</a></li>`).join('')}</ul>
</div></section>

${faqBlock(HOME_FAQS)}
${ctaBand()}`;
  add({
    path: '/', title: 'Builders in Bromley | Roofers & Building | Step & Co',
    desc: 'Local builders and roofers in Bromley, Kent. House extensions, loft conversions, roofing, kitchens and general building. 10 years on Checkatrade. Free quotes.',
    body, schema: [faqSchema(HOME_FAQS)],
  });
})();

// Services overview
add({
  path: '/services/', title: 'Building & Roofing Services in Bromley | Step & Co',
  desc: 'All Step & Co services in Bromley and South East London: construction, refurbishment, general building and roofing. Free estimates.',
  crumbs: [['Home', '/'], ['Services', '/services/']],
  body: `${pageHero({ eyebrow: 'Services', h1: 'Our building and roofing services', lead: 'Construction, refurbishment, general building and roofing in Bromley, Kent and South East London. One team, one point of contact.' })}
<section class="section"><div class="wrap">
${PILLARS.map((p) => `<div class="svc-group"><div class="svc-group__head"><h2><a href="/${p.slug}/">${esc(p.name)}</a></h2><p>${esc(firstSentence(p.desc))}</p></div>
<div class="grid grid--3">${SERVICES.filter((s) => s.parent === p.slug).map((s) => card(svcPath(s), s.name, firstSentence(s.intro), PAGE_PHOTO[s.slug])).join('')}</div></div>`).join('')}
</div></section>${ctaBand()}`,
});

// Pillars
for (const p of PILLARS) {
  const subs = SERVICES.filter((s) => s.parent === p.slug);
  const revs = pickReviews(p.revRe, 3);
  const body = `
${pageHero({ eyebrow: p.name, h1: p.h1, lead: p.intro, photo: PAGE_PHOTO[p.slug] })}
<section class="section" aria-labelledby="sub-h"><div class="wrap">
  <h2 id="sub-h">${esc(p.name)} services</h2>
  <div class="grid grid--3">${subs.map((s) => card(svcPath(s), s.name, firstSentence(s.intro), PAGE_PHOTO[s.slug])).join('')}</div>
</div></section>
${sectionsBlock(p.sections, true)}
<section class="section"><div class="wrap narrow">
  <h2>Why customers use us for ${esc(p.name.toLowerCase())}</h2>
  <p>${esc(p.why)}</p>
  ${areasLinks()}
</div></section>
${reviewsBlock(revs, `Reviews: ${p.name.toLowerCase()} work`, '')}
${processBlock()}
${faqBlock(p.faqs)}
<section class="section"><div class="wrap narrow"><h2>Other services</h2><ul class="chips">${PILLARS.filter((x) => x.slug !== p.slug).map((x) => `<li><a href="/${x.slug}/">${esc(x.name)}</a></li>`).join('')}</ul></div></section>
${ctaBand()}`;
  add({
    path: `/${p.slug}/`, title: p.title, desc: p.desc, body,
    crumbs: [['Home', '/'], [p.name, `/${p.slug}/`]],
    schema: [
      { '@type': 'Service', name: p.name, serviceType: p.name, provider: { '@id': ID_BIZ }, areaServed: AREAS.map((a) => ({ '@type': 'City', name: a.name })), description: p.desc, url: url(`/${p.slug}/`) },
      faqSchema(p.faqs),
    ],
  });
}

// Services
for (const s of SERVICES) {
  const p = pillarBy(s.parent);
  const revs = pickReviews(s.revRe, 3);
  const related = (s.related || []).map((slug) => SERVICES.find((x) => x.slug === slug)).filter(Boolean);
  const body = `
${pageHero({ eyebrow: p.name, eyebrowHref: `/${p.slug}/`, h1: s.h1, lead: s.intro, photo: PAGE_PHOTO[s.slug] })}
<section class="section"><div class="wrap split">
  <div>
    <h2>What we do</h2>
    <ul class="ticks">${s.points.map((t) => `<li>${ICON.check}<span>${esc(t)}</span></li>`).join('')}</ul>
  </div>
  <div class="aside-card">
    <h3>Free estimate</h3>
    <p>We visit, survey and send a written quote. We cover Bromley, Kent and South East London.</p>
    <a class="btn btn--primary" href="/contact/">Request a quote</a>
    <p class="small">Or call <a href="tel:${SITE.phoneTel}">${SITE.phone}</a></p>
  </div>
</div></section>
${sectionsBlock(s.sections, true)}
${reviewsBlock(revs, 'What customers say about this work', '')}
${processBlock()}
${faqBlock(s.faqs)}
<section class="section section--sand"><div class="wrap narrow">
  ${related.length ? `<h2>Related services</h2><ul class="chips">${related.map((r) => `<li><a href="${svcPath(r)}">${esc(r.name)}</a></li>`).join('')}<li><a href="/${p.slug}/">All ${esc(p.name.toLowerCase())} services</a></li></ul>` : ''}
  ${areasLinks()}
</div></section>
${ctaBand()}`;
  add({
    path: svcPath(s), title: s.title, desc: s.desc, body,
    crumbs: [['Home', '/'], [p.name, `/${p.slug}/`], [s.name, svcPath(s)]],
    schema: [
      { '@type': 'Service', name: s.name, serviceType: s.name, provider: { '@id': ID_BIZ }, areaServed: AREAS.map((a) => ({ '@type': 'City', name: a.name })), description: s.desc, url: url(svcPath(s)) },
      faqSchema(s.faqs),
    ],
  });
}

// Areas
(function areas() {
  const idx = `${pageHero({ eyebrow: 'Areas', h1: 'Areas we cover', lead: 'We are based in Bromley and travel across South East London and the Kent border. Pick your area to see how we can help.' })}
<section class="section"><div class="wrap"><div class="grid grid--3">
${AREAS.map((a) => card(`/areas/${a.slug}/`, `Builders and roofers in ${a.name}`, a.blurb, null, a.name)).join('')}
</div></div></section>${ctaBand()}`;
  add({ path: '/areas/', title: 'Areas We Cover | Builders & Roofers | Step & Co', desc: 'Step & Co covers Bromley, Orpington, Beckenham, Chislehurst, Sidcup, Croydon, West Wickham, Eltham, Bexleyheath, Dartford and Sevenoaks.', body: idx, crumbs: [['Home', '/'], ['Areas', '/areas/']] });

  for (const a of AREAS) {
    const local = reviews.filter((r) => a.pc.includes(r.l) && r.x.length > 40);
    const useLocal = local.length >= 1;
    const list = (useLocal ? local : reviews.filter((r) => ['BR1', 'BR2'].includes(r.l) && r.x.length > 60)).slice(0, 3);
    const faqs = [
      [`Do you cover ${a.name}?`, `Yes. We are based in Bromley and work in ${a.name} and nearby. Call ${SITE.phone} or send us a message to book a free visit.`],
      [`Are you local builders and roofers to ${a.name}?`, `We are based in Bromley and travel to ${a.name} for survey visits and jobs. Customers tell us we reply quickly and keep sites tidy.`],
      [`What jobs do you do in ${a.name}?`, 'We do construction, refurbishment, general building and roofing. That includes extensions, loft conversions, kitchens and bathrooms, plastering, roof repairs, flat roofs, gutters and chimneys.'],
    ];
    const body = `
${pageHero({ eyebrow: 'Areas', eyebrowHref: '/areas/', h1: `Builders and roofers in ${a.name}`, lead: `${a.blurb} We handle construction, refurbishment, building and roofing, with free written quotes.` })}
<section class="section"><div class="wrap narrow prose">
  <h2>Building and roofing in ${esc(a.name)}</h2>
  <p>${esc(a.homes)}</p>
  <h3>Services in ${esc(a.name)}</h3>
  <ul class="ticks">${PILLARS.map((p) => `<li>${ICON.check}<span><a href="/${p.slug}/">${esc(p.name)}</a>: ${esc(firstSentence(p.desc))}</span></li>`).join('')}</ul>
  <p>Popular jobs: <a href="/construction/house-extensions/">house extensions</a>, <a href="/roofing/pitched-roof-repairs/">roof repairs</a>, <a href="/roofing/flat-roofs/">flat roofs</a>, <a href="/construction/loft-conversions/">loft conversions</a> and <a href="/refurbishment/kitchen-refurbishment/">kitchen refurbishments</a>.</p>
</div></section>
${sectionsBlock(a.extra, true)}
${reviewsBlock(list, useLocal ? `Reviews from ${a.name} postcodes` : 'Reviews from nearby postcodes', useLocal ? '' : `We have not had a review from ${esc(a.name)} itself on Checkatrade yet. These are from customers close by.`)}
${faqBlock(faqs)}
<section class="section section--sand"><div class="wrap narrow"><h2>Other areas</h2><ul class="chips">${AREAS.filter((x) => x.slug !== a.slug).map((x) => `<li><a href="/areas/${x.slug}/">${esc(x.name)}</a></li>`).join('')}</ul></div></section>
${ctaBand()}`;
    add({
      path: `/areas/${a.slug}/`,
      title: a.title || `Builders & Roofers in ${a.name} (${a.pc.slice(0, 2).join(', ')}) | Step & Co`,
      desc: a.desc || `Local builders and roofers serving ${a.name}. Extensions, refurbishments, roof repairs and general building. Free written quotes. Call ${SITE.phone}.`,
      body, crumbs: [['Home', '/'], ['Areas', '/areas/'], [a.name, `/areas/${a.slug}/`]], schema: [faqSchema(faqs)],
    });
  }
})();

// Reviews
add({
  path: '/reviews/', title: `Customer Reviews | ${REVIEW_TOTAL} Checkatrade Reviews | Step & Co`,
  desc: `Read all ${REVIEW_TOTAL} customer reviews for Step & Co, builders and roofers in Bromley. Roofing, extensions, refurbishments and building work.`,
  crumbs: [['Home', '/'], ['Reviews', '/reviews/']],
  body: `
<section class="hero hero--page"><div class="wrap"><p class="eyebrow">Reviews</p><h1>Customer reviews</h1>
<p class="hero__lead">All ${REVIEW_TOTAL} reviews from our Checkatrade profile, shown in full and in date order. ${REVIEW_9PLUS} scored 9 out of 10 or higher. We have left in the ones that were not perfect, with our replies.</p>
${SITE.pmlNote ? `<p class="hero__lead">${esc(SITE.pmlNote)}</p>` : ''}
<p><a class="btn btn--ghost" href="${SITE.checkatradeUrl}/reviews" target="_blank" rel="noopener">View on Checkatrade</a></p></div></section>
<section class="section"><div class="wrap">
  <div class="filters" role="group" aria-label="Filter reviews">
    <button class="chip is-on" data-filter="all" aria-pressed="true">All (${REVIEW_TOTAL})</button>
    ${['roofing', 'construction', 'refurbishment', 'building'].map((c) => `<button class="chip" data-filter="${c}" aria-pressed="false">${c[0].toUpperCase() + c.slice(1)} (${reviews.filter((r) => cats(r).includes(c)).length})</button>`).join('')}
  </div>
  <p class="small" id="filter-count" aria-live="polite"></p>
  <div class="grid grid--2 reviews-list">${reviews.map((r) => reviewCard(r)).join('')}</div>
  <p class="small">These reviews are copied from Checkatrade. Checkatrade is a separate company. Scores are out of 10.</p>
</div></section>
${ctaBand('Want to be our next happy customer?', 'Call us or send a message for a free quote.')}`,
});

// About
add({
  path: '/about/', title: 'About Step & Co | Builders & Roofers in Bromley',
  desc: 'Step & Co is a Bromley building and roofing company run by Patrick Steppel. On Checkatrade since 2016. Meet the team behind the work.',
  crumbs: [['Home', '/'], ['About', '/about/']],
  body: `
${pageHero({ eyebrow: 'About us', h1: 'About Step & Co', lead: `We are a building and roofing company based in Bromley, run by Managing Director ${SITE.owner}.`, photo: 'kitchen-progress' })}
<section class="section"><div class="wrap narrow">
  <h2>Who we are</h2>
  <p>Step &amp; Co is a full-service building and roofing company. We work in Bromley, Kent and South East London for homeowners, landlords and businesses. We do extensions, refurbishments, general building and roofing.</p>
  <p>Before Step &amp; Co, Patrick traded as PML Construction, and some of our older reviews use that name.</p>
  <p>We have been a Checkatrade member since February 2016. ${REVIEW_TOTAL} customers have left a review there, and ${REVIEW_9PLUS} of them scored us 9 out of 10 or higher.</p>
  <h2>What customers notice</h2>
  <p>When we read through our reviews, the same things come up again and again: we answer quickly, we explain the work clearly, we keep the site tidy, and we come back to fix snags without a fuss.</p>
  <ul class="ticks">
    <li>${ICON.check}<span>Domestic and commercial work</span></li>
    <li>${ICON.check}<span>Insurance work undertaken</span></li>
    <li>${ICON.check}<span>Free estimates, with a written quote</span></li>
    <li>${ICON.check}<span>VAT registered Ltd company</span></li>
    ${SITE.showFmb ? `<li>${ICON.check}<span>Federation of Master Builders member</span></li>` : ''}
  </ul>
  <p><a class="btn btn--primary" href="/contact/">Talk to us about your job</a></p>
</div></section>`,
});

// Contact (posts to Formspree, same endpoint as the old site)
add({
  path: '/contact/', title: 'Contact & Free Quotes | Step & Co Bromley',
  desc: `Request a free quote from Step & Co, builders and roofers in Bromley. Call ${SITE.phone} or send us a message.`,
  crumbs: [['Home', '/'], ['Contact', '/contact/']],
  body: `
${pageHero({ eyebrow: 'Contact', h1: 'Request a free quote', lead: 'Tell us about the job. We will get back to you to arrange a visit.' })}
<section class="section"><div class="wrap split">
  <form class="form" method="post" action="${esc(SITE.formEndpoint)}">
    <input type="hidden" name="_subject" value="New quote request from website">
    <input type="hidden" name="_next" value="${SITE.domain}/thank-you.html">
    <div class="field-row">
      <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="f-phone">Phone number</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
    </div>
    <div class="field-row">
      <div class="field"><label for="f-email">Email address</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="f-pc">Postcode</label><input id="f-pc" name="postcode" autocomplete="postal-code"></div>
    </div>
    <div class="field"><label for="f-svc">What do you need help with?</label>
      <select id="f-svc" name="service"><option>Roofing</option><option>Extension / Loft / New Build</option><option>General Building</option><option>Refurbishment</option><option>Kitchen / Bathroom</option><option>Damp / Decorating</option><option>Something else</option></select></div>
    <div class="field"><label for="f-msg">Tell us a bit about the job</label><textarea id="f-msg" name="message" rows="5"></textarea></div>
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
    <button class="btn btn--primary" type="submit">Send quote request</button>
    <p class="small">We only use your details to reply to your enquiry. See our <a href="/privacy-policy/">privacy policy</a>.</p>
  </form>
  <div class="aside-card">
    <h2 class="h3">Prefer to talk?</h2>
    <p><a class="btn btn--primary" href="tel:${SITE.phoneTel}">${ICON.phone}<span>${SITE.phone}</span></a></p>
    <p>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
    <p>Area: Bromley, Kent and South East London</p>
    ${SITE.hours ? `<p class="small">${esc(SITE.hours)}</p>` : ''}
    <hr>
    <ul class="ticks ticks--tight">
      <li>${ICON.check}<span>£1,000 Checkatrade guarantee*</span></li>
      <li>${ICON.check}<span>10 years on Checkatrade, ${REVIEW_TOTAL} reviews</span></li>
      <li>${ICON.check}<span>Free estimates, insurance work undertaken</span></li>
      ${SITE.showFmb ? `<li>${ICON.check}<span>Federation of Master Builders member</span></li>` : ''}
    </ul>
    <p class="small">*Terms and conditions apply.</p>
  </div>
</div></section>`,
});

// Projects: real photos. Captions describe what is visible; confirm job details with the client.
const GALLERY = ['kitchen-teal-skylight', 'exterior-extension', 'roof-repair-workman', 'bathroom-green-fitout', 'hallway-bifold-garden', 'roof-pitched', 'kitchen-progress', 'hallway-radiator-cover', 'roof-flat', 'hallway-radiator'];
add({
  path: '/projects/', title: 'Our Projects | Step & Co Builders & Roofers',
  desc: 'Photos of recent building, refurbishment and roofing projects by Step & Co in Bromley and South East London.',
  crumbs: [['Home', '/'], ['Projects', '/projects/']],
  body: `
${pageHero({ eyebrow: 'Projects', h1: 'Our recent projects', lead: 'A look at recent building and roofing work in Bromley and South East London.' })}
<section class="section"><div class="wrap">
  <div class="gallery">${GALLERY.map((n) => `<figure>${pic(n, { sizes: '(min-width: 900px) 340px, (min-width: 600px) 45vw, 100vw' })}<figcaption>${esc(PHOTOS[n].cap)}</figcaption></figure>`).join('')}</div>
  <p class="center"><a class="btn btn--primary" href="/contact/">Talk about your project</a></p>
</div></section>`,
});

// Guides
(function guides() {
  const idx = `${pageHero({ eyebrow: 'Guides', h1: 'Building and roofing guides', lead: 'Plain answers to the questions we hear most: costs, planning permission and what to expect.' })}
<section class="section"><div class="wrap"><div class="grid grid--3">
${GUIDES.map((g) => card(`/guides/${g.slug}/`, g.h1, firstSentence(g.intro), null, 'Read the guide')).join('')}
</div></div></section>${ctaBand()}`;
  add({ path: '/guides/', title: 'Building & Roofing Guides | Costs & Planning | Step & Co', desc: 'Plain-English guides from Bromley builders and roofers: loft conversion, extension and garage conversion costs, planning permission and roof repairs.', body: idx, crumbs: [['Home', '/'], ['Guides', '/guides/']] });
  for (const g of GUIDES) {
    const rel = (g.related || []).map((slug) => SERVICES.find((x) => x.slug === slug)).filter(Boolean);
    const body = `
${pageHero({ eyebrow: 'Guide', eyebrowHref: '/guides/', h1: g.h1, lead: g.intro })}
${sectionsBlock(g.sections)}
${g.sources && g.sources.length ? `<section class="section"><div class="wrap narrow"><h2>Sources</h2><ul class="ticks">${g.sources.map(([t, u]) => `<li>${ICON.check}<span><a href="${u}" rel="noopener" target="_blank">${esc(t)}</a></span></li>`).join('')}</ul></div></section>` : ''}
${faqBlock(g.faqs)}
<section class="section section--sand"><div class="wrap narrow"><h2>Related services</h2><ul class="chips">${rel.map((r) => `<li><a href="${svcPath(r)}">${esc(r.name)}</a></li>`).join('')}</ul>${areasLinks()}</div></section>
${ctaBand('Want a real price for your job?', 'Guides give a rough idea. A visit gives you a proper written quote. Estimates are free.')}`;
    add({ path: `/guides/${g.slug}/`, title: g.title, desc: g.desc, body, crumbs: [['Home', '/'], ['Guides', '/guides/'], [g.h1, `/guides/${g.slug}/`]],
      schema: [{ '@type': 'Article', headline: g.h1, description: g.desc, dateModified: TODAY, author: { '@id': ID_BIZ }, publisher: { '@id': ID_BIZ }, mainEntityOfPage: url(`/guides/${g.slug}/`) }, faqSchema(g.faqs)] });
  }
})();

// Policies
const policy = (p, title, h, inner) => add({ path: p, title: `${title} | Step & Co`, desc: `${title} for stepandcoltd.com.`, robots: 'noindex,follow', crumbs: [['Home', '/'], [title, p]], body: `<section class="section"><div class="wrap narrow prose"><h1>${esc(h)}</h1>${inner}</div></section>` });
policy('/privacy-policy/', 'Privacy Policy', 'Privacy policy', `
<p>${esc(SITE.legalName)} ("we", "us") is based in Bromley, Kent. This page explains how we use your personal information when you use this website or contact us.</p>
<h2>What we collect</h2><p>If you send us an enquiry, we collect your name, phone number, email address, postcode and the details you give us about your job. If you accept cookies, we also collect basic visit data (such as pages viewed) through Google Analytics.</p>
<h2>How we use it</h2><p>We use your details to reply to your enquiry, arrange visits, give quotes and carry out work. We do not sell your information. Enquiry forms are processed by Formspree, which passes them to us.</p>
<h2>How long we keep it</h2><p>We keep enquiry details for as long as we need them to deal with your request and for our business and legal records.</p>
<h2>Your rights</h2><p>You can ask to see, correct or delete the personal information we hold about you. You can also complain to the Information Commissioner's Office (ico.org.uk).</p>
<h2>Contact</h2><p>Email <a href="mailto:${SITE.email}">${SITE.email}</a> or call <a href="tel:${SITE.phoneTel}">${SITE.phone}</a>.</p>`);
policy('/cookie-policy/', 'Cookie Policy', 'Cookie policy', `
<p>Cookies are small files saved on your device. This site works without them. If you click Accept on our cookie banner, we use Google Analytics (through Google Tag Manager) to count visits and see which pages people use. If you click Decline, analytics cookies are not used.</p>
<p>You can change your choice at any time with the "Cookie settings" link in the footer. You can also block or delete cookies in your browser settings.</p>
<p>Questions? Email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>`);

// Thank-you (form redirect target) and 404
write('thank-you.html', page({ path: '/thank-you.html', title: 'Thank you | Step & Co', desc: 'Thanks for your enquiry.', robots: 'noindex,follow',
  body: `<section class="section"><div class="wrap narrow center"><p class="tick-big">${ICON.check}</p><h1>Thanks, we have got your message</h1><p>One of the team will be in touch shortly to talk through your job and arrange a quote.</p><p>Need to speak to someone sooner? Call <a href="tel:${SITE.phoneTel}">${SITE.phone}</a>.</p><p><a class="btn btn--primary" href="/">Back to the home page</a></p></div></section>` }));
write('404.html', page({ path: '/404.html', title: 'Page not found | Step & Co', desc: 'Page not found.', robots: 'noindex,follow',
  body: `<section class="section"><div class="wrap narrow center"><h1>Page not found</h1><p>Sorry, we could not find that page.</p><p><a class="btn btn--primary" href="/">Go to the home page</a> <a class="btn btn--ghost" href="tel:${SITE.phoneTel}">Call ${SITE.phone}</a></p></div></section>` }));

// ---------- old URL redirects (GitHub Pages cannot do 301s; meta refresh + canonical is the next best) ----------
const REDIRECTS = {
  'Services.html': '/services/', 'Service-Roofing.html': '/roofing/', 'Service-Extensions.html': '/construction/',
  'Service-General-Building.html': '/building/', 'Service-Refurbishments.html': '/refurbishment/',
  'Service-Kitchens-Bathrooms.html': '/refurbishment/kitchen-refurbishment/', 'Service-Carpentry.html': '/building/carpentry/',
  'Portfolio.html': '/projects/', 'Reviews.html': '/reviews/', 'Contact.html': '/contact/',
  'Privacy-Policy.html': '/privacy-policy/', 'Cookie-Policy.html': '/cookie-policy/', 'Thank-You.html': '/thank-you.html',
};
for (const [from, to] of Object.entries(REDIRECTS)) {
  write(from, `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="${SITE.domain}${to}"><meta http-equiv="refresh" content="0; url=${to}"><meta name="robots" content="noindex,follow"><script>location.replace(${JSON.stringify(to)});</script></head><body><p>This page has moved to <a href="${to}">${SITE.domain}${to}</a>.</p></body></html>\n`);
}

// ---------- static assets ----------
for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) fs.cpSync(path.join(ROOT, 'assets', f), path.join(OUT, 'assets', f), { recursive: true });
fs.copyFileSync(path.join(OUT, 'assets/favicon.ico'), path.join(OUT, 'favicon.ico'));
const FONTS = path.join(OUT, 'assets/fonts');
fs.mkdirSync(FONTS, { recursive: true });
const nm = path.join(ROOT, 'node_modules');
fs.copyFileSync(path.join(nm, '@fontsource-variable/work-sans/files/work-sans-latin-wght-normal.woff2'), path.join(FONTS, 'work-sans-latin-wght-normal.woff2'));
for (const w of [500, 600, 700]) fs.copyFileSync(path.join(nm, `@fontsource/zilla-slab/files/zilla-slab-latin-${w}-normal.woff2`), path.join(FONTS, `zilla-slab-latin-${w}-normal.woff2`));

const indexable = pages.filter((p) => (p.robots || 'index,follow').startsWith('index'));
const prio = (p) => (p.path === '/' ? '1.0' : /^\/(construction|refurbishment|building|roofing|services)\/$/.test(p.path) ? '0.9' : p.path.split('/').length === 4 ? '0.8' : '0.6');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `  <url><loc>${url(p.path)}</loc><lastmod>${TODAY}</lastmod><priority>${prio(p)}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
console.log(`Built ${pages.length + 2} pages (+${Object.keys(REDIRECTS).length} redirects), ${indexable.length} in sitemap -> ${OUT}`);
