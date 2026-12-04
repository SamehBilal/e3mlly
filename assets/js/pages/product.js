/* One gift, made yours in five steps: the options and engraving, the wrapping, the card, how it travels, and extras.
   The left side is a live preview — the gift, the wrapped box, the card — and the price, all updating as you choose.
   #/p/<id>?edit=<cart key> reopens a cart line to change it. */
import { L, t, esc, $, $$, money, cart, favs, linePrice, deliveryFee } from '../core.js';
import { byId, catById, WRAPS, CARDS, FONTS, DELIVERY, ADDONS, CITIES, PRODUCTS, commonsUrl } from '../data.js';
import { tile, tag, giftBox, giftCard, productCard, chip, toast } from '../ui.js';
import { icon } from '../icons.js';
import { waLink, orderText, share } from '../share.js';

const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); };
const ph = (v) => esc(t(v));
const step = (n, h, inner, id = '') => `<section class="step"${id ? ` id="${id}"` : ''}><h2><span>0${n}</span>${h}</h2>${inner}</section>`;

let s = null; // what's being chosen for this gift

export default {
	title: ([id]) => t(byId(id)?.name) || L('Gift', 'هدية'),
	meta: ([id]) => { const p = byId(id); return p && { desc: `${p.brand} · ${money(p.price)} — ${t(p.desc)} ${L('Gift-wrapped with your card, delivered as a surprise.', 'متغلفة ومعاها كارتك، وبتوصل مفاجأة.')}`, image: p.img }; },
	render([id], q) {
		const p = byId(id);
		if (!p) return `<section class="wrap phead"><h1>${L('That gift wandered off.', 'الهدية دي مش موجودة.')}</h1><a class="btn btn--main" href="#/shop">${L('Back to the shop', 'ارجع للمتجر')}</a></section>`;
		const old = q.edit && cart.all().find((l) => l.key === q.edit);
		s = old ? structuredClone(old) : {
			product: p.id, qty: 1,
			opts: Object.fromEntries(p.opts.map((o) => [o.id, o.values[0][0]])),
			text: {}, wrap: 'kraft', addons: [],
			card: { design: p.cats.includes('kids') || p.cats.includes('baby') ? 'confetti' : p.cats.includes('couples') ? 'bold' : 'classic', font: 'serif', msg: '', to: '', from: '', anon: false },
			delivery: { mode: 'surprise', name: '', phone: '', city: 'Cairo', address: '', date: tomorrow(), window: 'day', reveal: true }
		};
		const d = s.delivery;
		const also = PRODUCTS.filter((x) => x.id !== p.id && x.cats.some((c) => p.cats.includes(c))).slice(0, 4);

		return `<nav class="crumbs wrap" aria-label="${L('Breadcrumb', 'المسار')}"><a href="#/shop">${L('Shop', 'المتجر')}</a> / <a href="#/shop?cat=${p.cats[0]}">${t(catById(p.cats[0]).name)}</a> / <span>${esc(t(p.name))}</span></nav>
		<div class="pdp wrap">
			<aside class="pdp__preview" aria-label="${L('Preview', 'معاينة')}">
				<div class="stage">
					${tile(p)}
					<div class="stage__wrap" id="pv-box">${giftBox(s.wrap)}</div>
					<div id="pv-card"></div>
				</div>
				<div class="sum">
					<dl id="pv-sum"></dl>
					<p class="sum__total"><span>${L('Total', 'الإجمالي')}</span><b id="pv-total"></b></p>
					<div class="qty" role="group" aria-label="${L('Quantity', 'الكمية')}"><button type="button" data-q="-1" aria-label="${L('One less', 'أقل')}">−</button><output id="qty">${s.qty}</output><button type="button" data-q="1" aria-label="${L('One more', 'أكتر')}">+</button></div>
					<div class="pdp__buy"><button class="btn btn--main btn--block" type="button" id="add">${icon('bag')}${old ? L('Save changes', 'احفظ التعديل') : L('Add to cart', 'أضف للسلة')}</button><button type="button" class="pcard__fav pdp__fav${favs.has(p.id) ? ' is-on' : ''}" data-fav="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="${L('Save', 'احفظ')}">${icon('heart')}</button></div>
					<p class="err" id="err" role="alert" hidden></p>
					<a class="btn btn--wa btn--block" id="wa" href="#" target="_blank" rel="noopener">${icon('whatsapp')}${L('Order on WhatsApp', 'اطلب على واتساب')}</a>
					<p class="pdp__wa">${L('Same gift, same choices — we confirm on chat.', 'نفس الهدية ونفس الاختيارات — بنأكد معاك على الشات.')}</p>
				</div>
			</aside>

			<div class="pdp__steps">
				<header class="pdp__head">
					<p class="pdp__brand">${esc(p.brand)}<button type="button" class="pdp__share" id="share">${icon('share')}${L('Share', 'شارك')}</button></p>
					<h1>${esc(t(p.name))}</h1>
					<p class="pdp__price">${tag(money(p.price))}<span class="pdp__cats">${p.cats.map((c) => `<a href="#/shop?cat=${c}">${icon(catById(c).icon)}${t(catById(c).name)}</a>`).join('')}</span></p>
					<p class="lede">${esc(t(p.desc))}</p>
					<p class="credit">${L('Photo', 'الصورة')}: <a href="${commonsUrl(p.photo.file)}" target="_blank" rel="noopener">${esc(p.photo.by)}</a>, ${esc(p.photo.lic)} · Wikimedia Commons</p>
				</header>

				${step(1, L('Make it yours', 'خليها بتاعته'), `
					${p.opts.map((o) => `<fieldset class="field"><legend>${t(o.name)}</legend><div class="chips" data-opt="${o.id}">${o.values.map(([v, delta]) => chip(`data-v="${esc(v)}"`, `${esc(v)}${delta ? ` <small>+${money(delta)}</small>` : ''}`, s.opts[o.id] === v)).join('')}</div></fieldset>`).join('')}
					${p.text.map((x) => `<label class="field"><span>${t(x.name)} <small>${L('optional', 'اختياري')}</small></span>
						${x.long ? `<textarea data-text="${x.id}" rows="3" maxlength="400" placeholder="${ph(x.ph)}">${esc(s.text[x.id] || '')}</textarea>` : `<input data-text="${x.id}" maxlength="${x.max || 40}" placeholder="${ph(x.ph)}" value="${esc(s.text[x.id] || '')}">`}</label>`).join('')}
					${!p.opts.length && !p.text.length ? `<p class="muted">${L('This one comes just as it is — perfect already.', 'دي بتيجي زي ما هي — كاملة كده.')}</p>` : ''}`)}

				${step(2, L('Wrap it', 'غلّفها'), `<div class="wraps" role="radiogroup" aria-label="${L('Wrapping paper', 'ورق التغليف')}">${WRAPS.map((w) => `<button type="button" role="radio" class="wrapopt${w.id === s.wrap ? ' is-on' : ''}" aria-checked="${w.id === s.wrap}" data-wrap="${w.id}">${giftBox(w.id)}<span>${t(w.name)}</span><small>${w.price ? '+' + money(w.price) : L('free', 'مجاناً')}</small></button>`).join('')}</div>`)}

				${step(3, L('Write the card', 'اكتب الكارت'), `
					<fieldset class="field"><legend>${L('Card', 'شكل الكارت')}</legend><div class="cards" role="radiogroup" data-card="design">${CARDS.map((c) => `<button type="button" role="radio" class="cardopt cardopt--${c.id}${c.id === s.card.design ? ' is-on' : ''}" aria-checked="${c.id === s.card.design}" data-v="${c.id}"><i></i>${t(c.name)}</button>`).join('')}</div></fieldset>
					<fieldset class="field"><legend>${L('Writing', 'الخط')}</legend><div class="chips" data-card="font">${FONTS.map((f) => chip(`data-v="${f.id}"`, t(f.name), f.id === s.card.font)).join('')}</div></fieldset>
					<div class="two">
						<label class="field"><span>${L('To', 'إلى')}</span><input data-c="to" maxlength="40" value="${esc(s.card.to)}" placeholder="${L('Nour', 'نور')}"></label>
						<label class="field"><span>${L('From', 'من')}</span><input data-c="from" maxlength="40" value="${esc(s.card.from)}" placeholder="${L('Your name', 'اسمك')}"${s.card.anon ? ' disabled' : ''}></label>
					</div>
					<label class="field"><span>${L('Your message', 'رسالتك')} <small id="left"></small></span><textarea data-c="msg" rows="4" maxlength="240" placeholder="${L('Write it the way you’d say it…', 'اكتبها زي ما هتقولها…')}">${esc(s.card.msg)}</textarea></label>
					<div class="ideas"><small>${L('Stuck? Try one:', 'مش عارف تكتب إيه؟ جرب:')}</small>${[
						L('Just because.', 'من غير مناسبة.'), L('You deserve something nice today.', 'تستاهل حاجة حلوة النهارده.'),
						L('Guess who?', 'خمن مين؟'), L('Thank you for everything — truly.', 'شكراً على كل حاجة — بجد.'),
						L('Happy birthday! The best is yet to come.', 'كل سنة وانت طيب! اللي جاي أحلى.')].map((x) => `<button type="button" class="chip chip--sm">${x}</button>`).join('')}</div>
					<label class="switch"><input type="checkbox" id="anon"${s.card.anon ? ' checked' : ''}><span></span><div><b>${icon('mask')}${L('Send it anonymously', 'ابعتها من غير اسم')}</b><small>${L('The card is signed “a secret admirer”, and we never say your name.', 'الكارت هيتمضي «معجب سري»، ومش هنقول اسمك أبداً.')}</small></div></label>`)}

				${step(4, L('How does it get there?', 'توصل إزاي؟'), `
					<div class="ways ways--pick" role="radiogroup">${DELIVERY.map((x) => `<button type="button" role="radio" class="way${x.id === d.mode ? ' is-on' : ''}" aria-checked="${x.id === d.mode}" data-mode="${x.id}"><span class="way__e">${icon(x.icon, "ic--lg", true)}</span><b>${t(x.name)}</b><small>${t(x.line)}</small><i>${x.fee ? money(x.fee) : L('Free', 'مجاناً')}</i></button>`).join('')}</div>
					<div id="dl-surprise" class="dl"${d.mode === 'surprise' ? '' : ' hidden'}>
						<p class="hint">${icon('gift')}${L('Their details — we call them only to arrange the drop-off, never to say who it’s from.', 'بياناتهم — هنكلمهم بس عشان ميعاد التسليم، عمرنا ما هنقول من مين.')}</p>
						<div class="two">
							<label class="field"><span>${L('Their name', 'اسمه')} *</span><input data-d="name" autocomplete="off" value="${esc(d.name)}"></label>
							<label class="field"><span>${L('Their phone', 'تليفونه')} *</span><input data-d="phone" type="tel" inputmode="tel" autocomplete="off" value="${esc(d.phone)}" placeholder="01xxxxxxxxx"></label>
						</div>
					</div>
					<div id="dl-addr" class="dl"${d.mode === 'pickup' ? ' hidden' : ''}>
						<div class="two">
							<label class="field"><span>${L('City', 'المدينة')}</span><select data-d="city">${CITIES.map((c) => `<option value="${c.id}"${c.id === d.city ? ' selected' : ''}>${t(c.name)}</option>`).join('')}</select></label>
							<label class="field"><span>${L('Delivery day', 'يوم التوصيل')}</span><input data-d="date" type="date" min="${tomorrow()}" value="${esc(d.date)}"></label>
						</div>
						<label class="field"><span><span id="addr-who">${d.mode === 'self' ? L('Your address', 'عنوانك') : L('Their address', 'عنوانه')}</span> *</span><textarea data-d="address" rows="2" placeholder="${L('Street, building, floor, apartment, landmark', 'الشارع، العمارة، الدور، الشقة، علامة مميزة')}">${esc(d.address)}</textarea></label>
						<fieldset class="field"><legend>${L('Time', 'الوقت')}</legend><div class="chips" data-d-chip="window">${[['morning', L('Morning', 'الصبح')], ['day', L('Afternoon', 'الضهر')], ['evening', L('Evening', 'بالليل')]].map(([v, n]) => chip(`data-v="${v}"`, n, d.window === v)).join('')}</div></fieldset>
					</div>
					<div id="dl-pickup" class="dl"${d.mode === 'pickup' ? '' : ' hidden'}><p class="hint">${icon('store')}${L('Ready 24 hours after you order, wrapped with the card on top. We’ll text you the pickup point.', 'جاهزة بعد ٢٤ ساعة من الطلب، متغلفة والكارت فوقيها. هنبعتلك مكان الاستلام في رسالة.')}</p></div>`)}

				${step(5, L('Little extras', 'حاجات زيادة'), `<div class="addons">${ADDONS.map((a) => `<label class="addon"><input type="checkbox" value="${a.id}"${s.addons.includes(a.id) ? ' checked' : ''}><span class="addon__e">${icon(a.icon, "", true)}</span><b>${t(a.name)}</b><small>+${money(a.price)}</small></label>`).join('')}</div>`)}
			</div>
		</div>
		${also.length ? `<section class="block"><div class="wrap"><header class="bhead"><p class="eyebrow">${L('Also for this moment', 'برضه للمناسبة دي')}</p></header><div class="grid">${also.map((x) => productCard(x)).join('')}</div></div></section>` : ''}`;
	},
	after(main, [id], q) {
		const p = byId(id);
		if (!p) return;
		const d = s.delivery;

		const paint = () => {
			$('#pv-card', main).innerHTML = giftCard(s.card, 'gcard--pv');
			$('#pv-box', main).innerHTML = giftBox(s.wrap);
			const lines = [
				...p.opts.map((o) => [t(o.name), esc(s.opts[o.id])]),
				...p.text.filter((x) => s.text[x.id]).map((x) => [t(x.name), `“${esc(s.text[x.id])}”`]),
				[L('Wrap', 'التغليف'), t(WRAPS.find((w) => w.id === s.wrap).name)],
				[L('Delivery', 'التوصيل'), `${t(DELIVERY.find((x) => x.id === d.mode).name)}${s.card.anon && d.mode === 'surprise' ? ` · ${icon('mask')}` : ''}`],
				...s.addons.map((a) => ['+', t(ADDONS.find((x) => x.id === a).name)])
			];
			$('#pv-sum', main).innerHTML = lines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('');
			$('#pv-total', main).textContent = money(linePrice(s) + deliveryFee(s));
			$('#qty', main).textContent = s.qty;
			$('#left', main).textContent = `${240 - s.card.msg.length}`;
		};

		/* chips: options, card design/font, delivery time */
		main.addEventListener('click', (e) => {
			const b = e.target.closest('button');
			if (!b) return;
			const group = b.closest('[data-opt],[data-card],[data-d-chip]');
			if (group && (b.classList.contains('chip') || b.classList.contains('cardopt'))) {
				if (group.dataset.opt) s.opts[group.dataset.opt] = b.dataset.v;
				if (group.dataset.card) s.card[group.dataset.card] = b.dataset.v;
				if (group.dataset.dChip) d[group.dataset.dChip] = b.dataset.v;
				for (const c of group.children) { c.classList.toggle('is-on', c === b); c.setAttribute(c.getAttribute('role') === 'radio' ? 'aria-checked' : 'aria-pressed', c === b); }
			} else if (b.dataset.wrap) {
				s.wrap = b.dataset.wrap;
				for (const c of $$('[data-wrap]', main)) { c.classList.toggle('is-on', c === b); c.setAttribute('aria-checked', c === b); }
			} else if (b.dataset.mode) {
				d.mode = b.dataset.mode;
				for (const c of $$('[data-mode]', main)) { c.classList.toggle('is-on', c === b); c.setAttribute('aria-checked', c === b); }
				$('#dl-surprise', main).hidden = d.mode !== 'surprise';
				$('#dl-addr', main).hidden = d.mode === 'pickup';
				$('#dl-pickup', main).hidden = d.mode !== 'pickup';
				$('#addr-who', main).textContent = d.mode === 'self' ? L('Your address', 'عنوانك') : L('Their address', 'عنوانه');
			} else if (b.dataset.q) {
				s.qty = Math.max(1, Math.min(10, s.qty + +b.dataset.q));
			} else if (b.closest('.ideas')) {
				s.card.msg = b.textContent;
				$('[data-c="msg"]', main).value = s.card.msg;
			} else return;
			paint();
		});

		main.addEventListener('input', (e) => {
			const el = e.target;
			if (el.dataset.text) s.text[el.dataset.text] = el.value;
			else if (el.dataset.c) s.card[el.dataset.c] = el.value;
			else if (el.dataset.d) d[el.dataset.d] = el.value;
			else if (el.id === 'anon') { s.card.anon = el.checked; $('[data-c="from"]', main).disabled = el.checked; }
			else if (el.closest('.addons')) s.addons = $$('.addons input:checked', main).map((x) => x.value);
			else return;
			paint();
		});

		$('#add', main).onclick = () => {
			const miss = [];
			if (d.mode === 'surprise') { if (!d.name.trim()) miss.push(L('their name', 'اسمه')); if (!/^\+?[\d\s-]{8,}$/.test(d.phone.trim())) miss.push(L('a phone number', 'رقم تليفون')); }
			if (d.mode !== 'pickup' && !d.address.trim()) miss.push(L('the address', 'العنوان'));
			const err = $('#err', main);
			if (miss.length) {
				err.hidden = false;
				err.textContent = L('Almost — we still need ', 'فاضل ') + miss.join(L(' and ', ' و'));
				$('#dl-surprise:not([hidden]) input, #dl-addr textarea', main)?.focus();
				return;
			}
			err.hidden = true;
			if (q.edit) { cart.update(q.edit, s); toast(L('Saved', 'اتحفظ')); location.hash = '#/cart'; }
			else { cart.add(s); toast(L('In your cart', 'في السلة')); location.hash = '#/cart'; }
		};

		$('#wa', main).onclick = (e) => { e.currentTarget.href = waLink(orderText([s])); };
		$('#share', main).onclick = () => share({ title: t(p.name), text: L(`Look at this gift: ${t(p.name)}`, `شوف الهدية دي: ${t(p.name)}`) });

		paint();
	}
};
