/* The shell: header, footer, language switch, cart count and a hash router (#/shop?cat=kids, #/p/starmap …),
   so the whole store is static files and runs on GitHub Pages. */
import { L, t, LANG, setLang, applyLang, cart, num, $ } from './core.js';
import { CATEGORIES } from './data.js';
import home from './pages/home.js';
import shop from './pages/shop.js';
import product from './pages/product.js';
import finder from './pages/finder.js';
import cartPage from './pages/cart.js';
import done from './pages/done.js';
import ordersPage from './pages/orders.js';
import open from './pages/open.js';

const ROUTES = { '': home, shop, p: product, finder, cart: cartPage, done, orders: ordersPage, open };

applyLang();
document.body.innerHTML = `
<a class="skip" href="#main">${L('Skip to content', 'تخطى للمحتوى')}</a>
<header class="hd" id="hd"></header>
<main id="main" tabindex="-1"></main>
<footer class="ft" id="ft"></footer>`;

function header() {
	const n = cart.count();
	$('#hd').innerHTML = `<div class="hd__in wrap">
		<a class="logo" href="#/" aria-label="e3mlly">e3mlly <small>اعملّي</small></a>
		<nav class="hd__nav" aria-label="${L('Main', 'الرئيسية')}">
			<a href="#/shop" data-nav="shop">${L('Shop', 'المتجر')}</a>
			<a href="#/finder" data-nav="finder">${L('Gift finder', 'دوّرلي على هدية')}</a>
			<a href="#/shop?cat=couples">${L('Couples', 'للحبايب')}</a>
			<a href="#/shop?cat=kids">${L('Kids', 'للأطفال')}</a>
			<a href="#/shop?cat=family">${L('Family visit', 'زيارة عائلية')}</a>
			<a href="#/orders" data-nav="orders">${L('My orders', 'طلباتي')}</a>
		</nav>
		<div class="hd__end">
			<button class="hd__lang" type="button" id="lang" aria-label="${L('Switch to Arabic', 'Switch to English')}">${LANG === 'ar' ? 'EN' : 'ع'}</button>
			<a class="hd__cart" href="#/cart" aria-label="${L(`Cart, ${n} items`, `السلة، ${num(n)}`)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-1.5-3-5-4-5.5-1.5S9 8 12 8c3 0 6-1 5.5-1.5S13.5 5 12 8"/></svg><b ${n ? '' : 'hidden'}>${num(n)}</b></a>
		</div>
	</div>`;
	$('#lang').onclick = () => { setLang(LANG === 'ar' ? 'en' : 'ar'); header(); footer(); route(); };
}

function footer() {
	$('#ft').innerHTML = `<div class="wrap ft__in">
		<div><a class="logo" href="#/">e3mlly <small>اعملّي</small></a>
			<p>${L('Gift ideas, gift-wrapping and surprises — from one sentence about someone you love.', 'أفكار هدايا وتغليف ومفاجآت — من جملة واحدة عن حد بتحبه.')}</p></div>
		<div><h4>${L('Shop by', 'تسوق حسب')}</h4>${CATEGORIES.map((c) => `<a href="#/shop?cat=${c.id}">${c.emoji} ${t(c.name)}</a>`).join('')}</div>
		<div><h4>${L('Help', 'مساعدة')}</h4><a href="#/finder">${L('Gift finder', 'دوّرلي على هدية')}</a><a href="#/orders">${L('Track an order', 'تتبع طلب')}</a><a href="#/?s=faq">${L('FAQ', 'أسئلة')}</a></div>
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
	for (const a of document.querySelectorAll('[data-nav]')) a.toggleAttribute('aria-current', a.dataset.nav === name);
	page.after?.(main, rest, q);
	document.body.dataset.page = name || 'home';
	const to = q.s && document.getElementById(q.s);
	if (to) requestAnimationFrame(() => to.scrollIntoView({ behavior: 'smooth' }));
	else scrollTo({ top: 0, behavior: 'instant' });
}

addEventListener('hashchange', route);
addEventListener('cart', header);
header();
footer();
route();
