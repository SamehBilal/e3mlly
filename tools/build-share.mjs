// Share pages: WhatsApp, Messenger, Facebook and X read a link's <meta> tags without running JavaScript and never
// see what's after "#", so each product, collection and moment gets a small static page with its own title,
// description and photo, which then sends people on to the store (#/p/<id> …). Also writes sitemap.xml.
// Run after changing the catalogue:  node tools/build-share.mjs
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { PRODUCTS, CATEGORIES, RECIPIENTS } from '../assets/js/data.js';

const SITE = 'https://samehbilal.github.io/e3mlly/';
const root = fileURLToPath(new URL('..', import.meta.url));
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const egp = (n) => `EGP ${Number(n).toLocaleString('en-US')}`;
const clip = (s, n = 300) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);

function page({ path, hash, title, desc, image, alt, type = 'website', extra = '' }) {
	const up = '../'.repeat(path.split('/').filter(Boolean).length);
	const url = SITE + path, img = SITE + image;
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#E8452C">
<meta property="og:site_name" content="e3mlly">
<meta property="og:type" content="${type}">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="ar_EG">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:secure_url" content="${img}">
<meta property="og:image:alt" content="${esc(alt || title)}">
${extra}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="icon" href="${up}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}assets/icons/apple-touch-icon.png">
<script>location.replace('${up}#/${hash}')</script>
</head>
<body style="font:16px/1.5 system-ui,sans-serif;text-align:center;padding:3rem 1rem;background:#F7F3EC;color:#1c1b19">
<p><a href="${up}#/${hash}" style="color:#E8452C">${esc(title)}</a></p>
</body>
</html>
`;
}

const pages = [];
for (const p of PRODUCTS) pages.push({
	path: `p/${p.id}/`, hash: `p/${p.id}`, type: 'product',
	title: `${p.name.en} — ${p.brand} · e3mlly`,
	desc: clip(`From ${egp(p.price)}. ${p.desc.en} Gift-wrapped with your card and delivered as a surprise — even anonymously. ${p.name.ar} — من ${p.price} جنيه.`),
	image: `assets/img/${p.id}.jpg`, alt: p.name.en,
	extra: `<meta property="product:price:amount" content="${p.price}">\n<meta property="product:price:currency" content="EGP">\n`
});
for (const r of RECIPIENTS) pages.push({
	path: `for/${r.id}/`, hash: `shop?for=${r.id}`,
	title: `Gifts ${r.name.en.toLowerCase()} · e3mlly`, desc: clip(`${r.ids.length} gifts. ${r.about.en}`), image: `assets/img/${r.ids[0]}.jpg`
});
for (const c of CATEGORIES) {
	const n = PRODUCTS.filter((p) => p.cats.includes(c.id)).length;
	pages.push({
		path: `moment/${c.id}/`, hash: `shop?cat=${c.id}`,
		title: `${c.name.en} gifts — ${c.line.en} · e3mlly`, desc: clip(`${n} gifts for ${c.name.en.toLowerCase()}, wrapped in the paper you choose with a printed card in your words, delivered as a surprise. ${c.name.ar} — ${c.line.ar}.`),
		image: c.cover ? `assets/img/${c.cover}.jpg` : 'assets/og/e3mlly.png'
	});
}
pages.push({ path: 'finder/', hash: 'finder', title: 'Gift finder — describe them, we pick the gift · e3mlly', desc: 'Tell us their age, what they love, the occasion and your budget in one sentence — get real gifts picked for them, with the reasons why. اوصفه في جملة وخد هدايا مختارة له.', image: 'assets/og/e3mlly.png' });
pages.push({ path: 'shop/', hash: 'shop', title: `All gifts — ${PRODUCTS.length} real, branded gifts · e3mlly`, desc: `Every gift we sell, from a EGP 199 deck of UNO to a Polaroid — wrapped by hand, with your card, delivered as a surprise. Next-day in Cairo & Giza.`, image: 'assets/og/e3mlly.png' });

for (const dir of ['p', 'for', 'moment', 'finder', 'shop']) await rm(root + dir, { recursive: true, force: true });
for (const pg of pages) { await mkdir(root + pg.path, { recursive: true }); await writeFile(root + pg.path + 'index.html', page(pg)); }

const today = new Date().toISOString().slice(0, 10);
await writeFile(root + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...pages.map((p) => p.path)].map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await writeFile(root + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${pages.length} share pages + sitemap.xml`);
