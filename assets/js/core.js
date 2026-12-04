/* Shared helpers: language, escaping, money, the cart and the orders (both kept in this browser's localStorage). */
import { PRODUCTS, WRAPS, ADDONS, DELIVERY, byId } from './data.js';

const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window: the session still works */ } };

export let LANG = read('e3.lang', 'en');
export const setLang = (l) => { LANG = l; write('e3.lang', l); applyLang(); };
export const applyLang = () => { document.documentElement.lang = LANG; document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr'; };

/* L('english', 'عربي') for UI strings; t({ en, ar }) for data */
export const L = (en, ar) => (LANG === 'ar' ? ar : en);
export const t = (v) => (v == null ? '' : typeof v === 'string' ? v : v[LANG] ?? v.en ?? '');
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const num = (n) => (LANG === 'ar' ? Number(n).toLocaleString('ar-EG') : Number(n).toLocaleString('en-US'));
export const money = (n) => (LANG === 'ar' ? `${num(n)} ج.م` : `EGP ${num(n)}`);
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- the cart: each line is one product with everything chosen for it ---------- */
export const cart = {
	all: () => read('e3.cart', []),
	save(lines) { write('e3.cart', lines); dispatchEvent(new Event('cart')); },
	add(line) { const all = cart.all(); all.push({ ...line, key: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }); cart.save(all); },
	remove(key) { cart.save(cart.all().filter((l) => l.key !== key)); },
	update(key, patch) { cart.save(cart.all().map((l) => (l.key === key ? { ...l, ...patch } : l))); },
	clear() { cart.save([]); },
	count: () => cart.all().reduce((s, l) => s + (l.qty || 1), 0)
};

/* what one cart line costs: the product, its option deltas and the wrap, times the quantity; add-ons ride once */
/* favourites: product ids saved with the heart on a card */
export const favs = {
	all: () => read('e3.favs', []),
	has: (id) => favs.all().includes(id),
	toggle(id) { const a = favs.all(); const on = !a.includes(id); write('e3.favs', on ? [...a, id] : a.filter((x) => x !== id)); dispatchEvent(new Event('cart')); return on; }
};

export function linePrice(l) {
	const p = byId(l.product);
	if (!p) return 0;
	let each = p.price;
	for (const o of p.opts) { const v = o.values.find((x) => x[0] === l.opts?.[o.id]); if (v) each += v[1]; }
	each += WRAPS.find((w) => w.id === l.wrap)?.price || 0;
	const add = (l.addons || []).reduce((s, id) => s + (ADDONS.find((a) => a.id === id)?.price || 0), 0);
	return each * (l.qty || 1) + add;
}
export const deliveryFee = (l) => DELIVERY.find((d) => d.id === l.delivery?.mode)?.fee ?? 0;

/* ---------- orders ---------- */
export const orders = {
	all: () => read('e3.orders', []),
	get: (id) => orders.all().find((o) => o.id === id),
	place(o) { const all = orders.all(); all.unshift(o); write('e3.orders', all); },
	newId: () => 'E3-' + Math.random().toString(36).slice(2, 7).toUpperCase()
};

/* a shareable link the recipient opens to read the card: the card travels in the hash, so it works on any phone */
export const openLink = (card) => {
	const b = btoa(unescape(encodeURIComponent(JSON.stringify(card))));
	return `${location.origin}${location.pathname}#/open/${b}`;
};
export const readOpenLink = (b) => { try { return JSON.parse(decodeURIComponent(escape(atob(b)))); } catch { return null; } };

export const PRODUCT_COUNT = PRODUCTS.length;
