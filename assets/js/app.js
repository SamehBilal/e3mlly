/* The shell: header, footer, language switch, cart count and a hash router (#/shop?cat=kids, #/p/starmap …),
   so the whole store is static files and runs on GitHub Pages. */
import { L, t, esc, LANG, setLang, applyLang, cart, favs, num, $ } from './core.js';
import { CATEGORIES, RECIPIENTS } from './data.js';
import { icon, ROUGH } from './icons.js';
import { toast } from './ui.js';
import { waLink, setMeta, shareUrl } from './share.js';
import home from './pages/home.js';
import shop from './pages/shop.js';
import product from './pages/product.js';
import finder from './pages/finder.js';
import cartPage from './pages/cart.js';
import done from './pages/done.js';
import ordersPage from './pages/orders.js';
import open from './pages/open.js';
import saved from './pages/saved.js';

const ROUTES = { '': home, shop, p: product, finder, cart: cartPage, done, orders: ordersPage, open, saved };

applyLang();
document.body.innerHTML = `${ROUGH}
<a class="skip" href="#main">${L('Skip to content', 'تخطى للمحتوى')}</a>
<div class="topbar" id="top"></div>
<header class="hd" id="hd"></header>
<main id="main" tabindex="-1"></main>
<footer class="ft" id="ft"></footer>
<a class="wa-float" id="wa-float" href="#" target="_blank" rel="noopener"></a>`;

/* the green button in the corner: a chat with us, about the page you're on */
function waFloat() {
	const a = $('#wa-float');
	a.innerHTML = `${icon('whatsapp')}<span>${L('Order on WhatsApp', 'اطلب على واتساب')}</span>`;
	a.setAttribute('aria-label', L('Chat with us on WhatsApp', 'كلمنا على واتساب'));
	a.onclick = () => { a.href = waLink(`${L('Hi e3mlly! I need help with a gift.', 'أهلاً اعملّي! محتاج مساعدة في هدية.')}\n${shareUrl()}`); };
}

function header() {
	const n = cart.count(), nf = favs.all().length;
	const q = Object.fromEntries(new URLSearchParams(location.hash.split('?')[1] || ''));
	$('#top').innerHTML = `<div class="wrap topbar__in">
		<p class="topbar__start">${icon('truck')}${L('Next-day delivery in Cairo & Giza', 'توصيل تاني يوم في القاهرة والجيزة')}</p>
		<p class="topbar__mid">${icon('mask')}${L('Send it anonymously — we never say who', 'ابعتها من غير اسم — عمرنا ما هنقول مين')}</p>
		<p class="topbar__end"><a href="#/orders">${icon('box')}${L('Track an order', 'تتبع طلب')}</a><button type="button" id="lang" lang="${LANG === 'ar' ? 'en' : 'ar'}">${icon('globe')}${LANG === 'ar' ? 'English' : 'العربية'}</button></p>
	</div>`;
	$('#hd').innerHTML = `<div class="hd__in wrap">
		<form class="hd__search" id="hsearch" role="search">
			<input name="q" type="search" value="${esc(q.q || '')}" placeholder="${esc(L('Describe them — we’ll bring the gifts…', 'اوصفه — واحنا نجيبلك الهدايا…'))}" aria-label="${L('Describe who the gift is for', 'اوصف الهدية لمين')}">
			<button type="submit" aria-label="${L('Find gifts', 'دوّر')}">${icon('search')}</button>
		</form>
		<a class="logo" href="#/" aria-label="e3mlly">${icon('gift', '', true)}e3mlly <small>اعملّي</small></a>
		<div class="hd__end">
			<a class="hd__btn" href="#/orders" data-nav="orders">${icon('user')}<span>${L('My orders', 'طلباتي')}</span></a>
			<a class="hd__btn" href="#/saved" data-nav="saved" aria-label="${L(`Saved, ${nf}`, `المحفوظ، ${num(nf)}`)}">${icon('heart')}<b ${nf ? '' : 'hidden'}>${num(nf)}</b></a>
			<a class="hd__btn hd__cart" href="#/cart" data-nav="cart" aria-label="${L(`Cart, ${n} items`, `السلة، ${num(n)}`)}">${icon('gift')}<b ${n ? '' : 'hidden'}>${num(n)}</b></a>
		</div>
	</div>
	<nav class="hd__cats" aria-label="${L('Shop', 'المتجر')}"><div class="wrap">
		<a href="#/finder" class="is-hot" data-nav="finder">${icon('sparkle')}${L('Gift finder', 'دوّرلي على هدية')}</a>
		<a href="#/shop" data-nav="shop">${icon('bag')}${L('All gifts', 'كل الهدايا')}</a><hr>
		${RECIPIENTS.map((r) => `<a href="#/shop?for=${r.id}" data-for="${r.id}">${icon(r.icon)}${t(r.name)}</a>`).join('')}<hr>
		${CATEGORIES.map((c) => `<a href="#/shop?cat=${c.id}" data-cat="${c.id}">${icon(c.icon)}${t(c.name)}</a>`).join('')}
	</div></nav>`;
	$('#lang').onclick = () => { setLang(LANG === 'ar' ? 'en' : 'ar'); header(); footer(); waFloat(); route(); };
	$('#hsearch').onsubmit = (e) => { e.preventDefault(); const v = e.target.q.value.trim(); location.hash = v ? `#/finder?q=${encodeURIComponent(v)}` : '#/finder'; };
	mark();
}

/* which tab in the header is "here" */
function mark() {
	const raw = location.hash.replace(/^#\/?/, '');
	const [path, qs] = raw.split('?');
	const name = path.split('/')[0];
	const q = Object.fromEntries(new URLSearchParams(qs || ''));
	for (const a of document.querySelectorAll('[data-nav]')) a.toggleAttribute('aria-current', a.dataset.nav === name && !(name === 'shop' && (q.for || q.cat)));
	for (const a of document.querySelectorAll('[data-for]')) a.toggleAttribute('aria-current', name === 'shop' && a.dataset.for === q.for);
	for (const a of document.querySelectorAll('[data-cat]')) a.toggleAttribute('aria-current', name === 'shop' && !q.for && a.dataset.cat === q.cat);
}

function footer() {
	$('#ft').innerHTML = `<div class="wrap ft__in">
		<div><a class="logo" href="#/">${icon('gift', '', true)}e3mlly <small>اعملّي</small></a>
			<p>${L('Gift ideas, gift-wrapping and surprises — from one sentence about someone you love.', 'أفكار هدايا وتغليف ومفاجآت — من جملة واحدة عن حد بتحبه.')}</p></div>
		<div><h4>${L('Shop by', 'تسوق حسب')}</h4>${RECIPIENTS.map((r) => `<a href="#/shop?for=${r.id}">${t(r.name)}</a>`).join('')}${CATEGORIES.map((c) => `<a href="#/shop?cat=${c.id}">${t(c.name)}</a>`).join('')}</div>
		<div><h4>${L('Help', 'مساعدة')}</h4><a href="#/finder">${L('Gift finder', 'دوّرلي على هدية')}</a><a href="#/orders">${L('Track an order', 'تتبع طلب')}</a><a href="#/?s=faq">${L('FAQ', 'أسئلة')}</a><a href="#/saved">${L('Saved gifts', 'الهدايا المحفوظة')}</a></div>
			<div><h4>${L('We accept', 'طرق الدفع')}</h4><p class="ft__pay">${icon('cash')}${L('Cash on delivery', 'كاش عند الاستلام')}</p><p class="ft__pay">${icon('card')}${L('Card on delivery', 'كارت عند الاستلام')}</p><p class="ft__pay">${icon('bolt')}InstaPay</p></div>
	</div><p class="wrap ft__small">© ${new Date().getFullYear()} e3mlly · ${L('Made in Egypt', 'صنع في مصر')} · ${L('Prices are approximate and confirmed by phone. Product photos from Wikimedia Commons, credited on each product.', 'الأسعار تقريبية وبتتأكد بالتليفون. صور المنتجات من ويكيميديا كومنز، ومذكور صاحب كل صورة في صفحة المنتج.')}</p>`;
}

let current = null;
function route() {
	const raw = location.hash.replace(/^#\/?/, '');
	const [path, qs] = raw.split('?');
	const [name, ...rest] = path.split('/');
	const page = ROUTES[name] || home;
	const q = Object.fromEntries(new URLSearchParams(qs || ''));
	current?.leave?.();
	current = page;
	// a fresh <main> each time, so listeners a page put on it leave with it
	const old = $('#main'), main = old.cloneNode(false);
	old.replaceWith(main);
	main.innerHTML = page.render(rest, q);
	document.title = `${page.title ? page.title(rest, q) + ' · ' : ''}e3mlly — ${L('gifts that say it', 'هدايا بتقول اللي جواك')}`;
	setMeta({ title: document.title, ...(page.meta?.(rest, q) || {}) });
	mark();
	page.after?.(main, rest, q);
	document.body.dataset.page = name || 'home';
	const to = q.s && document.getElementById(q.s);
	if (to) requestAnimationFrame(() => to.scrollIntoView({ behavior: 'smooth' }));
	else scrollTo({ top: 0, behavior: 'instant' });
}

addEventListener('hashchange', route);
addEventListener('cart', header);
/* the heart on any product card, anywhere */
addEventListener('click', (e) => {
	const b = e.target.closest('[data-fav]');
	if (!b) return;
	e.preventDefault();
	const on = favs.toggle(b.dataset.fav);
	for (const x of document.querySelectorAll(`[data-fav="${b.dataset.fav}"]`)) { x.setAttribute('aria-pressed', on); x.classList.toggle('is-on', on); }
	toast(on ? L('Saved — find it under the heart', 'اتحفظت — هتلاقيها في القلب') : L('Removed from saved', 'اتشالت من المحفوظ'));
});
header();
footer();
waFloat();
route();

/* installable and works offline: see sw.js */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
