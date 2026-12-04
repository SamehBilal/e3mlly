/* Pieces more than one page draws: the product photo, the gift card, the wrapped box, a product card and the
   price tag (a gift tag with a punched hole). */
import { L, t, esc, money, favs } from './core.js';
import { WRAPS, catById } from './data.js';
import { icon } from './icons.js';

export const spark = (cls = '') => `<svg class="spark ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z"/></svg>`;

/* the product's real photo on its tinted backdrop; if the photo can't load, its emoji stands in */
export const tile = (p, cls = '') => `<div class="ph ${cls}" style="--bg:${p.bg}">
	<img src="${esc(p.img)}" alt="${esc(t(p.name))}" loading="lazy" decoding="async" onerror="this.remove()">
	<span class="ph__fb" aria-hidden="true">${icon(p.icon)}</span>
</div>`;

export const tag = (text, cls = '') => `<span class="tag ${cls}"><i aria-hidden="true"></i>${text}</span>`;

/* the card: c = { design, font, msg, to, from, anon } */
export function giftCard(c = {}, cls = '') {
	const from = c.anon ? L('Your secret admirer', 'معجب سري') : c.from;
	const msg = c.msg || L('Your words go here…', 'كلامك هنا…');
	return `<figure class="gcard gcard--${esc(c.design || 'classic')} gfont--${esc(c.font || 'serif')} ${c.msg ? '' : 'is-empty'} ${cls}">
		<span class="gcard__mark" aria-hidden="true">${c.anon ? '?' : icon('sparkle')}</span>
		${c.to ? `<small class="gcard__to">${L('For', 'إلى')} ${esc(c.to)}</small>` : ''}
		<p dir="auto">${esc(msg)}</p>
		${from ? `<footer>— ${esc(from)}</footer>` : ''}
	</figure>`;
}

/* a wrapped box in the chosen paper, with a bow */
export function giftBox(wrapId = 'kraft', cls = '') {
	const w = WRAPS.find((x) => x.id === wrapId) || WRAPS[0];
	return `<div class="box box--${w.id} ${cls}" style="--wa:${w.a};--wb:${w.b}" aria-hidden="true">
		<div class="box__lid"><div class="box__bow"><i></i><i></i><b></b></div></div><div class="box__body"></div>
	</div>`;
}

/* a shop card: photo with a heart, brand, name, what you can add, the price ("from" when options cost more),
   and one clear button into the customiser */
export const productCard = (p, extra = '') => {
	const from = p.opts.some((o) => o.values.some(([, d]) => d > 0));
	const fav = favs.has(p.id);
	return `<article class="pcard">
	<a class="pcard__img" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${tile(p)}</a>
	${p.text.length ? `<span class="pcard__badge">${icon('pencil')}${L('Personalised', 'بالاسم')}</span>` : ''}
	<button type="button" class="pcard__fav${fav ? ' is-on' : ''}" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${L('Save', 'احفظ')} ${esc(t(p.name))}">${icon('heart')}</button>
	<div class="pcard__body">
		<small class="pcard__brand">${esc(p.brand)}</small>
		<h3><a href="#/p/${p.id}">${esc(t(p.name))}</a></h3>
		<p class="pcard__hint">${p.text.length ? `${icon('pencil')}${L('Add a name or a date', 'ضيف اسم أو تاريخ')}` : `${icon('bow')}${L('Gift-wrapped, with your card', 'متغلفة، ومعاها كارتك')}`}</p>
		<p class="pcard__price">${from ? `<small>${L('From', 'من')}</small> ` : ''}<b>${money(p.price)}</b></p>
		${extra}
		<a class="pcard__go" href="#/p/${p.id}">${icon('pencil')}${L('Customise now', 'خصصها دلوقتي')}<span class="pcard__min">${icon('minute')}${L('1 min', 'دقيقة')}</span></a>
	</div>
</article>`;
};

export const chip = (attrs, label, on = false) => `<button type="button" class="chip${on ? ' is-on' : ''}" aria-pressed="${on}" ${attrs}>${label}</button>`;

export const sec = (cls, inner) => `<section class="block ${cls}"><div class="wrap">${inner}</div></section>`;
export const head = (k, h, p = '') => `<header class="bhead"><p class="eyebrow">${k}</p><h2>${h}</h2>${p ? `<p class="lede">${p}</p>` : ''}</header>`;

export function toast(msg) {
	let el = document.querySelector('.toast');
	if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
	el.textContent = msg;
	el.classList.add('is-on');
	clearTimeout(el._t);
	el._t = setTimeout(() => el.classList.remove('is-on'), 2600);
}
