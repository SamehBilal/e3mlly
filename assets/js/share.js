/* Links that travel: WhatsApp orders, share links with a proper preview card, and the page's own meta tags.
   WhatsApp and Messenger don't run JavaScript and ignore everything after "#", so every product, collection and
   moment also has a small static page (p/<id>/, for/<id>/, moment/<id>/ — made by tools/build-share.mjs) that
   carries its own title, description and photo, then sends the visitor on to the store. */
import { L, t, money, linePrice, deliveryFee } from './core.js';
import { byId, WRAPS, ADDONS, CITIES } from './data.js';

/* The shop's WhatsApp number, in international form without "+" (e.g. 201012345678).
   Empty = WhatsApp opens its chat picker with the order message ready, so nothing goes to a wrong number. */
export const WHATSAPP = '';

export const SITE = new URL('./', document.baseURI).href;

/* the shareable address of the page at this hash */
export function shareUrl(hash = location.hash) {
	const [path, qs] = hash.replace(/^#\/?/, '').split('?');
	const [name, id] = path.split('/');
	const q = new URLSearchParams(qs || '');
	if (!name) return SITE;
	if (name === 'p' && id) return `${SITE}p/${id}/`;
	if (name === 'shop' && q.get('for') && !q.get('cat')) return `${SITE}for/${q.get('for')}/`;
	if (name === 'shop' && q.get('cat') && !q.get('for')) return `${SITE}moment/${q.get('cat')}/`;
	if (name === 'finder' && !q.get('q')) return `${SITE}finder/`;
	if (name === 'shop' && !qs) return `${SITE}shop/`;
	return `${SITE}#/${path}${qs ? '?' + qs : ''}`;
}

export const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* share with the phone's own sheet when there is one, else straight to WhatsApp */
export async function share({ title, text, url = shareUrl() }) {
	if (navigator.share) { try { await navigator.share({ title, text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
	window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, '_blank', 'noopener');
}

const DEFAULT_DESC = () => L('Tell us who it’s for and what they love — we suggest the gift, wrap it, print your card and deliver it as a surprise, even anonymously. Real brands, next-day delivery in Cairo & Giza.',
	'قولنا الهدية لمين وبيحب إيه — نقترحلك الهدية ونغلفها ونطبع الكارت بكلامك ونوصلها مفاجأة، حتى من غير اسمك. ماركات حقيقية وتوصيل تاني يوم في القاهرة والجيزة.');

const tag = (sel, attr, key) => {
	let el = document.head.querySelector(sel);
	if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.append(el); }
	return el;
};

/* keep the head in step with the page: description, canonical link, Open Graph and Twitter tags */
export function setMeta({ title, desc, image } = {}) {
	const d = (desc || DEFAULT_DESC()).replace(/\s+/g, ' ').trim().slice(0, 300);
	const img = new URL(image || 'assets/og/e3mlly.png', SITE).href;
	const url = shareUrl();
	const set = { 'name="description"': d, 'property="og:title"': title, 'property="og:description"': d, 'property="og:image"': img, 'property="og:url"': url,
		'name="twitter:title"': title, 'name="twitter:description"': d, 'name="twitter:image"': img };
	for (const [k, v] of Object.entries(set)) { const [attr, key] = k.split('='); tag(`meta[${k}]`, attr, key.slice(1, -1)).setAttribute('content', v); }
	let can = document.head.querySelector('link[rel=canonical]');
	if (!can) { can = document.createElement('link'); can.rel = 'canonical'; document.head.append(can); }
	can.href = url;
}

/* one gift as plain text for a WhatsApp message — every choice, so we can quote it back without a call */
export function lineText(l) {
	const p = byId(l.product);
	if (!p) return '';
	const d = l.delivery || {}, city = t(CITIES.find((c) => c.id === d.city)?.name) || d.city || '';
	const where = d.mode === 'surprise' ? L(`Surprise delivery to ${d.name || '…'}`, `مفاجأة لـ${d.name || '…'}`) + (city ? `, ${city}` : '')
		: d.mode === 'self' ? L('Wrapped, delivered to me', 'متغلفة وتوصلّي') + (city ? `, ${city}` : '') : L('I’ll pick it up', 'هعدي آخدها');
	const rows = [
		`*${l.qty || 1}× ${t(p.name)}* (${p.brand}) — ${money(linePrice(l))}`,
		...p.opts.filter((o) => l.opts?.[o.id]).map((o) => `• ${t(o.name)}: ${l.opts[o.id]}`),
		...p.text.filter((x) => l.text?.[x.id]).map((x) => `• ${t(x.name)}: “${l.text[x.id]}”`),
		`• ${L('Wrap', 'التغليف')}: ${t(WRAPS.find((w) => w.id === l.wrap)?.name)}`,
		`• ${L('Delivery', 'التوصيل')}: ${where}${d.mode !== 'pickup' && d.date ? ` · ${d.date}` : ''}`,
		...(l.card?.msg ? [`• ${L('Card', 'الكارت')}: “${l.card.msg}”${l.card.anon ? ` (${L('anonymous', 'من غير اسم')})` : l.card.from ? ` — ${l.card.from}` : ''}`] : l.card?.anon ? [`• ${L('Anonymous', 'من غير اسم')}`] : []),
		...(l.addons?.length ? [`• ${L('Extras', 'إضافات')}: ${l.addons.map((a) => t(ADDONS.find((x) => x.id === a)?.name)).join(', ')}`] : []),
		`${SITE}p/${p.id}/`
	];
	return rows.join('\n');
}

/* the whole order as one message */
export function orderText(lines) {
	const sub = lines.reduce((s, l) => s + linePrice(l), 0), fees = lines.reduce((s, l) => s + deliveryFee(l), 0);
	return [L('Hi e3mlly! I’d like to order:', 'أهلاً اعملّي! عايز أطلب:'), '', lines.map(lineText).join('\n\n'), '',
		`${L('Delivery', 'التوصيل')}: ${fees ? money(fees) : L('Free', 'مجاناً')}`, `*${L('Total', 'الإجمالي')}: ${money(sub + fees)}*`].join('\n');
}
