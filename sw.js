/* e3mlly's service worker: makes the store installable and lets it open with no connection.
   Pages, scripts and styles: network first (so a new version shows at once), the saved copy when offline.
   Photos, icons and fonts: from the saved copy first, fetched and saved the first time they're needed. */
const VERSION = 'e3-v1';
const SHELL = [
	'./', 'index.html', 'manifest.webmanifest', 'assets/css/app.css',
	'assets/js/app.js', 'assets/js/core.js', 'assets/js/data.js', 'assets/js/engine.js', 'assets/js/icons.js', 'assets/js/share.js', 'assets/js/ui.js',
	...['cart', 'done', 'finder', 'home', 'open', 'orders', 'product', 'saved', 'shop'].map((p) => `assets/js/pages/${p}.js`),
	'assets/icons/favicon.svg', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png'
];

self.addEventListener('install', (e) => {
	e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
	e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const save = (req, res) => { if (res.ok || res.type === 'opaque') caches.open(VERSION).then((c) => c.put(req, res.clone())); return res; };

self.addEventListener('fetch', (e) => {
	const req = e.request;
	if (req.method !== 'GET') return;
	const url = new URL(req.url);
	const same = url.origin === location.origin;
	const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
	if (!same && !fonts) return; // WhatsApp, Wikimedia and the rest go straight to the network

	const fresh = req.mode === 'navigate' || /\.(js|css|html|webmanifest)$/.test(url.pathname) || url.pathname.endsWith('/');
	if (same && fresh) {
		e.respondWith(fetch(req).then((res) => save(req, res)).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
		return;
	}
	e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => save(req, res))));
});
