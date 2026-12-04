/* The shop: every gift, narrowed by occasion, interest and price, sorted how you like. Filters live in the URL
   (#/shop?cat=kids&i=science&max=1000&sort=low) so a filtered page can be shared. */
import { L, t, $, money } from '../core.js';
import { CATEGORIES, INTERESTS, PRODUCTS, catById } from '../data.js';
import { productCard, chip } from '../ui.js';

const prices = () => [[0, L('Any price', 'أي سعر')], [500, '≤ 500'], [1000, '≤ 1,000'], [2000, '≤ 2,000']];

export default {
	title: (_, q) => (q.cat && catById(q.cat) ? t(catById(q.cat).name) : L('Shop', 'المتجر')),
	render(_, q) {
		const c = catById(q.cat);
		return `<section class="phead wrap">
			<p class="eyebrow">${c ? `${c.emoji} ${L('Gifts for', 'هدايا')}` : L('The whole shelf', 'الرف كله')}</p>
			<h1>${c ? t(c.name) : L('All gifts', 'كل الهدايا')}</h1>
			<p class="lede">${c ? t(c.line) : L('Every gift we wrap, engrave and deliver.', 'كل هدية بنغلفها ونحفرها ونوصلها.')}</p>
		</section>
		<section class="wrap shop">
			<div class="filters" role="group" aria-label="${L('Filters', 'فلاتر')}">
				<div class="filters__row" data-f="cat">${chip('data-v=""', L('All', 'الكل'), !c)}${CATEGORIES.map((x) => chip(`data-v="${x.id}"`, `${x.emoji} ${t(x.name)}`, x.id === q.cat)).join('')}</div>
				<details class="filters__more"${q.i ? ' open' : ''}><summary>${L('Into something?', 'بيحب حاجة معينة؟')}</summary>
					<div class="filters__row" data-f="i">${INTERESTS.map((x) => chip(`data-v="${x.id}"`, `${x.emoji} ${t(x.name)}`, x.id === q.i)).join('')}</div>
				</details>
				<div class="filters__bar">
					<div class="filters__row" data-f="max">${prices().map(([v, n]) => chip(`data-v="${v || ''}"`, n, String(v || '') === (q.max || ''))).join('')}</div>
					<label class="sel">${L('Sort', 'ترتيب')} <select id="sort">
						<option value="">${L('Featured', 'المميز')}</option>
						<option value="low"${q.sort === 'low' ? ' selected' : ''}>${L('Price: low to high', 'السعر: من الأقل')}</option>
						<option value="high"${q.sort === 'high' ? ' selected' : ''}>${L('Price: high to low', 'السعر: من الأعلى')}</option>
						<option value="custom"${q.sort === 'custom' ? ' selected' : ''}>${L('Personalisable first', 'اللي بتتعمل بالاسم الأول')}</option>
					</select></label>
				</div>
			</div>
			<p class="shop__count" id="count" aria-live="polite"></p>
			<div class="grid" id="grid"></div>
			<div class="empty" id="empty" hidden><p>🫙 ${L('Nothing matches all of that.', 'مفيش حاجة تطابق كل ده.')}</p><a class="btn btn--lime" href="#/finder">✦ ${L('Ask the gift finder instead', 'اسأل المقترح')}</a></div>
		</section>`;
	},
	after(main, _, q) {
		const draw = () => {
			let list = PRODUCTS.filter((p) => (!q.cat || p.cats.includes(q.cat)) && (!q.i || p.interests.includes(q.i)) && (!q.max || p.price <= +q.max));
			if (q.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
			if (q.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
			if (q.sort === 'custom') list = [...list].sort((a, b) => b.text.length - a.text.length);
			$('#grid', main).innerHTML = list.map((p) => productCard(p)).join('');
			$('#count', main).textContent = L(`${list.length} gifts`, `${list.length} هدية`) + (q.max ? ` · ≤ ${money(+q.max)}` : '');
			$('#empty', main).hidden = list.length > 0;
		};
		/* chips and the sort rewrite the URL quietly, so back/forward and sharing keep the filter */
		const sync = () => {
			const p = new URLSearchParams(Object.entries(q).filter(([, v]) => v));
			history.replaceState(null, '', `#/shop${p.size ? '?' + p : ''}`);
			draw();
		};
		main.querySelector('.filters').addEventListener('click', (e) => {
			const b = e.target.closest('.chip');
			if (!b) return;
			const f = b.closest('[data-f]').dataset.f;
			q[f] = q[f] === b.dataset.v && f === 'i' ? '' : b.dataset.v; // an interest chip toggles off
			for (const c of b.parentElement.children) { const on = c.dataset.v === (q[f] || ''); c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); }
			if (f === 'cat') { const c = catById(q.cat); main.querySelector('.phead h1').textContent = c ? t(c.name) : L('All gifts', 'كل الهدايا'); main.querySelector('.phead .lede').textContent = c ? t(c.line) : ''; }
			sync();
		});
		$('#sort', main).onchange = (e) => { q.sort = e.target.value; sync(); };
		draw();
	}
};
