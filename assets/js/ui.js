/* Pieces more than one page draws: the gift card (a taped note, like the love notes board), the envelope it slides
   out of, the wrapped box, a product tile and a product card. */
import { L, t, esc, money } from './core.js';
import { WRAPS, catById } from './data.js';

export const spark = (cls = '') => `<svg class="spark ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z"/></svg>`;

/* the card: c = { design, font, msg, to, from, anon } */
export function giftCard(c = {}, cls = '') {
	const from = c.anon ? L('a secret admirer ✦', 'معجب سري ✦') : c.from;
	const msg = c.msg || L('Write something they’ll keep…', 'اكتب حاجة يحتفظ بيها…');
	return `<figure class="gcard gcard--${esc(c.design || 'note')} gfont--${esc(c.font || 'hand')} ${c.msg ? '' : 'is-empty'} ${cls}">
		${c.to ? `<small class="gcard__to">${L('To', 'إلى')} ${esc(c.to)}</small>` : ''}
		<p dir="auto">${esc(msg)}</p>
		${from ? `<footer>— ${esc(from)}</footer>` : ''}
	</figure>`;
}

/* the envelope from the notes page: a back, a slip that rises out of it, a front with a seal */
export const envelope = (inner, id = '') => `<div class="env" ${id ? `id="${id}"` : ''}>
	<div class="env__back"></div>
	<div class="env__slip">${inner}</div>
	<div class="env__front"><span class="env__seal">♥</span></div>
</div>`;

/* a wrapped box in the chosen paper, with a bow */
export function giftBox(wrapId = 'kraft', emoji = '🎁') {
	const w = WRAPS.find((x) => x.id === wrapId) || WRAPS[0];
	return `<div class="box box--${w.id}" style="--wa:${w.a};--wb:${w.b}" aria-hidden="true">
		<div class="box__lid"></div><div class="box__body"><span class="box__peek">${emoji}</span></div>
		<div class="box__bow"><i></i><i></i></div>
	</div>`;
}

export const tile = (p, cls = '') => `<div class="tile ${cls}" style="--bg:${p.bg}" aria-hidden="true"><span>${p.emoji}</span>${spark('tile__spark')}</div>`;

export const productCard = (p, extra = '') => `<a class="pcard" href="#/p/${p.id}">
	${tile(p)}
	<div class="pcard__body">
		<span class="pcard__cats">${p.cats.slice(0, 2).map((c) => `<i>${catById(c).emoji} ${t(catById(c).name)}</i>`).join('')}</span>
		<h3>${esc(t(p.name))}</h3>
		<p class="pcard__row"><b>${money(p.price)}</b>${p.text.length ? `<small>✎ ${L('Personalise', 'باسمه')}</small>` : ''}</p>
		${extra}
	</div>
</a>`;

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
