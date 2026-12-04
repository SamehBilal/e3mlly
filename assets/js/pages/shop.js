/* The shop as a collection page: breadcrumb, title and an intro you can expand, who-it's-for tabs, then one bar of
   filters (occasion, interest, price) with the sort and the count, and the grid. Everything lives in the URL
   (#/shop?for=him&cat=birthday&i=tech&max=2000&sort=low) so a filtered page can be shared. */
import { L, t, $, esc } from '../core.js';
import { CATEGORIES, INTERESTS, PRODUCTS, RECIPIENTS, catById, recById } from '../data.js';
import { productCard } from '../ui.js';
import { icon } from '../icons.js';

const prices = () => [['', L('Any price', 'أي سعر')], ['500', L('Under EGP 500', 'أقل من ٥٠٠')], ['1000', L('Under EGP 1,000', 'أقل من ١٠٠٠')], ['2000', L('Under EGP 2,000', 'أقل من ٢٠٠٠')], ['5000', L('Under EGP 5,000', 'أقل من ٥٠٠٠')]];

/* the page's subject: a recipient, a moment, or the whole shop */
const subject = (q) => {
	const r = recById(q.for), c = catById(q.cat);
	if (r) return { icon: r.icon, name: t(r.name), about: t(r.about) };
	if (c) {
		const n = PRODUCTS.filter((p) => p.cats.includes(c.id)).length;
		return { icon: c.icon, name: t(c.name), about: `${t(c.line)}. ${L(`${n} gifts picked for this moment — every one wrapped in the paper you choose, with a printed card in your words, delivered to them as a surprise or to you ready to give. Many can carry a name, initials or a date.`, `${n} هدية مختارة للمناسبة دي — كلها بتتغلف في الورق اللي تختاره، مع كارت مطبوع بكلامك، وبتوصلهم مفاجأة أو توصلك جاهزة. وكتير منها ممكن يتكتب عليه اسم أو حروف أو تاريخ.`)}` };
	}
	return { icon: 'bag', name: L('All gifts', 'كل الهدايا'), about: L(`Every gift we sell — ${PRODUCTS.length} real, branded things people actually want, from a EGP 199 deck of UNO to a Polaroid. Each one is wrapped by hand, comes with a card you write, and can go straight to them as a surprise, signed by you or by “a secret admirer”.`, `كل الهدايا اللي عندنا — ${PRODUCTS.length} حاجة حقيقية بماركتها الناس عايزاها فعلاً، من كوتشينة أونو بـ١٩٩ جنيه لحد بولارويد. كل واحدة بتتغلف بالإيد، ومعاها كارت إنت بتكتبه، وممكن تروحله على طول مفاجأة، بإمضتك أو «معجب سري».`) };
};

const sel = (id, label, opts, v) => `<label class="fbar__sel"><span>${label}</span><select id="${id}">${opts.map(([val, n]) => `<option value="${val}"${String(val) === String(v || '') ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;

export default {
	title: (_, q) => subject(q).name,
	meta: (_, q) => { const r = recById(q.for), c = catById(q.cat); const id = r ? r.ids[0] : c?.cover; return { desc: subject(q).about, image: id ? `assets/img/${id}.jpg` : undefined }; },
	render(_, q) {
		const s = subject(q);
		return `<section class="wrap coll">
			<nav class="crumbs" aria-label="${L('Breadcrumb', 'المسار')}"><a href="#/">${L('Home', 'الرئيسية')}</a><span>/</span>${q.for || q.cat ? `<a href="#/shop">${L('Shop', 'المتجر')}</a><span>/</span>` : ''}<b>${esc(s.name)}</b></nav>
			<div class="coll__head">
				${icon(s.icon, 'ic--xl', true)}
				<div>
					<h1>${esc(s.name)}</h1>
					<div class="coll__about" id="about"><p>${esc(s.about)}</p></div>
					<button type="button" class="coll__more" id="more" aria-expanded="false">${L('Read more', 'اقرأ أكتر')}</button>
				</div>
			</div>
			<div class="whotabs" role="group" aria-label="${L('Who it’s for', 'لمين')}">
				<a href="#/shop${q.cat ? `?cat=${q.cat}` : ''}" class="${q.for ? '' : 'is-on'}">${icon('gift')}${L('Everyone', 'الكل')}</a>
				${RECIPIENTS.map((r) => `<a href="#/shop?for=${r.id}${q.cat ? `&cat=${q.cat}` : ''}" class="${r.id === q.for ? 'is-on' : ''}">${icon(r.icon)}${t(r.name)}</a>`).join('')}
			</div>
			<div class="fbar">
				${icon('filter')}
				${sel('f-cat', L('Occasion', 'المناسبة'), [['', L('Any occasion', 'أي مناسبة')], ...CATEGORIES.map((c) => [c.id, t(c.name)])], q.cat)}
				${sel('f-i', L('Into', 'بيحب'), [['', L('Anything', 'أي حاجة')], ...INTERESTS.map((x) => [x.id, t(x.name)])], q.i)}
				${sel('f-max', L('Price', 'السعر'), prices(), q.max)}
				<span class="fbar__gap"></span>
				${sel('f-sort', L('Sort by', 'ترتيب'), [['', L('Featured', 'المميز')], ['low', L('Price, low to high', 'السعر: من الأقل')], ['high', L('Price, high to low', 'السعر: من الأعلى')], ['custom', L('Personalised first', 'اللي بالاسم الأول')]], q.sort)}
				<p class="fbar__count" id="count" aria-live="polite"></p>
			</div>
			<div class="grid" id="grid"></div>
			<div class="empty" id="empty" hidden>${icon('jar', 'ic--xl', true)}<p>${L('Nothing matches all of that.', 'مفيش حاجة تطابق كل ده.')}</p><a class="btn btn--main" href="#/finder">${L('Ask the gift finder instead', 'اسأل المقترح')}</a></div>
		</section>`;
	},
	after(main, _, q) {
		const draw = () => {
			const r = recById(q.for);
			let list = PRODUCTS.filter((p) => (!r || r.ids.includes(p.id)) && (!q.cat || p.cats.includes(q.cat)) && (!q.i || p.interests.includes(q.i)) && (!q.max || p.price <= +q.max));
			if (q.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
			if (q.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
			if (q.sort === 'custom') list = [...list].sort((a, b) => b.text.length - a.text.length);
			$('#grid', main).innerHTML = list.map((p) => productCard(p)).join('');
			$('#count', main).textContent = L(`${list.length} gifts`, `${list.length} هدية`);
			$('#empty', main).hidden = list.length > 0;
		};
		/* the selects rewrite the URL quietly, so back/forward and sharing keep the filter */
		const keys = { 'f-cat': 'cat', 'f-i': 'i', 'f-max': 'max', 'f-sort': 'sort' };
		for (const [id, k] of Object.entries(keys)) $('#' + id, main).onchange = (e) => {
			q[k] = e.target.value;
			const p = new URLSearchParams(Object.entries(q).filter(([, v]) => v));
			if (k === 'cat') { location.hash = `#/shop${p.size ? '?' + p : ''}`; return; } // the title and intro change too
			history.replaceState(null, '', `#/shop${p.size ? '?' + p : ''}`);
			draw();
		};
		const about = $('#about', main), more = $('#more', main);
		requestAnimationFrame(() => { if (about.scrollHeight <= about.clientHeight + 2) more.hidden = true; });
		more.onclick = () => { const open = about.classList.toggle('is-open'); more.setAttribute('aria-expanded', open); more.textContent = open ? L('Read less', 'اقرأ أقل') : L('Read more', 'اقرأ أكتر'); };
		draw();
	}
};
