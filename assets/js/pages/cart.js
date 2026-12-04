/* The cart and checkout on one page: each gift with what was chosen for it (edit or remove), then who's paying and how.
   Payment is on delivery or by InstaPay after a confirmation call — the site never takes card numbers. */
import { L, t, esc, $, money, cart, orders, linePrice, deliveryFee } from '../core.js';
import { byId, WRAPS, DELIVERY, ADDONS, CITIES } from '../data.js';
import { tile, giftCard, toast } from '../ui.js';
import { icon } from '../icons.js';
import { waLink, orderText } from '../share.js';

export const lineSummary = (l) => {
	const p = byId(l.product), d = l.delivery;
	const city = t(CITIES.find((c) => c.id === d.city)?.name);
	const where = d.mode === 'surprise' ? `${L('To', 'إلى')} ${esc(d.name)} · ${city}` : d.mode === 'self' ? `${L('To you', 'ليك')} · ${city}` : L('Pickup', 'استلام');
	return [
		...p.opts.map((o) => esc(l.opts[o.id])),
		...p.text.filter((x) => l.text[x.id]).map((x) => `“${esc(l.text[x.id])}”`),
		t(WRAPS.find((w) => w.id === l.wrap).name),
		...(l.addons || []).map((a) => icon(ADDONS.find((x) => x.id === a).icon) + t(ADDONS.find((x) => x.id === a).name)),
		`${icon(DELIVERY.find((x) => x.id === d.mode).icon)}${where}${d.mode !== 'pickup' && d.date ? ` · ${esc(d.date)}` : ''}`,
		...(l.card.anon && d.mode === 'surprise' ? [`${icon('mask')}${L('Anonymous', 'من غير اسم')}`] : [])
	];
};

export default {
	title: () => L('Your cart', 'السلة'),
	meta: () => ({ desc: L('Your gifts, wrapped and carded — pay on delivery or order on WhatsApp.', 'هداياك متغلفة ومعاها الكارت — ادفع عند الاستلام أو اطلب على واتساب.') }),
	render() {
		const lines = cart.all();
		if (!lines.length) return `<section class="wrap phead empty-cart">
			<p class="eyebrow">${L('Your cart', 'السلة')}</p><h1>${L('Nothing wrapped yet.', 'لسه مفيش حاجة.')}</h1>
			<p class="lede">${L('Let’s find something they’ll love.', 'يلا نلاقي حاجة هيحبها.')}</p>
			<div class="btns"><a class="btn btn--main" href="#/finder">${L('Gift finder', 'دوّرلي على هدية')}</a><a class="btn btn--ghost" href="#/shop">${L('Browse the shop', 'المتجر')}</a></div></section>`;
		const sub = lines.reduce((s, l) => s + linePrice(l), 0);
		const fees = lines.reduce((s, l) => s + deliveryFee(l), 0);
		const needYou = lines.some((l) => l.delivery.mode !== 'surprise');
		return `<section class="wrap phead"><p class="eyebrow">${L('Almost there', 'قربنا')}</p><h1>${L('Your cart', 'السلة')}</h1></section>
		<div class="wrap checkout">
			<ul class="lines">${lines.map((l) => {
				const p = byId(l.product);
				return `<li class="line">
					<a href="#/p/${p.id}?edit=${l.key}" class="line__tile">${tile(p)}</a>
					<div class="line__body">
						<h3>${esc(t(p.name))} ${l.qty > 1 ? `<small>× ${l.qty}</small>` : ''}</h3>
						<p class="line__meta">${lineSummary(l).map((x) => `<i>${x}</i>`).join('')}</p>
						<details class="line__card"><summary>${icon('letter')}${L('The card', 'الكارت')}</summary>${giftCard(l.card)}</details>
						<p class="line__acts"><a href="#/p/${p.id}?edit=${l.key}">${icon('pencil')}${L('Edit', 'تعديل')}</a><button type="button" data-rm="${l.key}">${icon('close')}${L('Remove', 'شيل')}</button></p>
					</div>
					<b class="line__price">${money(linePrice(l))}</b>
				</li>`;
			}).join('')}</ul>

			<form class="pay" id="pay" novalidate>
				<h2>${L('Checkout', 'الدفع')}</h2>
				<label class="field"><span>${L('Your name', 'اسمك')} *</span><input name="name" autocomplete="name" required></label>
				<label class="field"><span>${L('Your phone', 'تليفونك')} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="01xxxxxxxxx"></label>
				<label class="field"><span>${L('Email', 'الإيميل')} <small>${L('for the receipt, optional', 'للفاتورة، اختياري')}</small></span><input name="email" type="email" autocomplete="email"></label>
				${needYou ? '' : `<p class="hint">${icon('lock')}${L('Your details stay with us. The people receiving the gifts never see them.', 'بياناتك عندنا بس. اللي هيستلموا الهدايا مش هيشوفوها.')}</p>`}
				<fieldset class="field"><legend>${L('Pay', 'الدفع')}</legend>
					${[['cod', 'cash', L('Cash on delivery', 'كاش عند الاستلام')], ['card', 'card', L('Card on delivery', 'كارت عند الاستلام')], ['instapay', 'bolt', L('InstaPay after we call you', 'إنستاباي بعد ما نكلمك')]]
						.map(([v, e, n], i) => `<label class="radio"><input type="radio" name="pay" value="${v}"${i ? '' : ' checked'}><span>${icon(e)}${n}</span></label>`).join('')}
				</fieldset>
				<label class="field"><span>${L('Anything we should know?', 'عايز تقولنا حاجة؟')}</span><textarea name="note" rows="2" placeholder="${L('e.g. call me, not them, if the door’s closed', 'مثلاً: كلمني أنا مش هو لو محدش فتح')}"></textarea></label>
				<dl class="totals">
					<div><dt>${L('Gifts', 'الهدايا')}</dt><dd>${money(sub)}</dd></div>
					<div><dt>${L('Delivery', 'التوصيل')}</dt><dd>${fees ? money(fees) : L('Free', 'مجاناً')}</dd></div>
					<div class="totals__all"><dt>${L('Total', 'الإجمالي')}</dt><dd>${money(sub + fees)}</dd></div>
				</dl>
				<p class="err" id="err" role="alert" hidden></p>
				<button class="btn btn--main btn--block" type="submit">${icon('gift')}${L('Place order', 'اطلب')}</button>
				<p class="or"><span>${L('or', 'أو')}</span></p>
				<a class="btn btn--wa btn--block" id="wa" href="#" target="_blank" rel="noopener">${icon('whatsapp')}${L('Order on WhatsApp', 'اطلب على واتساب')}</a>
			</form>
		</div>`;
	},
	after(main) {
		main.addEventListener('click', (e) => {
			const b = e.target.closest('[data-rm]');
			if (!b) return;
			cart.remove(b.dataset.rm);
			toast(L('Removed', 'اتشالت'));
			dispatchEvent(new HashChangeEvent('hashchange')); // draw the page again, fresh
		});
		const form = $('#pay', main);
		if (!form) return;
		/* the same order, as a chat message — with whatever's filled in so far */
		$('#wa', main).onclick = (e) => {
			const f = Object.fromEntries(new FormData(form));
			const pay = { cod: L('Cash on delivery', 'كاش عند الاستلام'), card: L('Card on delivery', 'كارت عند الاستلام'), instapay: 'InstaPay' }[f.pay];
			const who = [f.name && `${L('Name', 'الاسم')}: ${f.name}`, f.phone && `${L('Phone', 'التليفون')}: ${f.phone}`, `${L('Pay', 'الدفع')}: ${pay}`, f.note && `${L('Note', 'ملاحظة')}: ${f.note}`].filter(Boolean);
			e.currentTarget.href = waLink(`${orderText(cart.all())}\n\n${who.join('\n')}`);
		};
		form.onsubmit = (e) => {
			e.preventDefault();
			const f = Object.fromEntries(new FormData(form));
			const miss = [];
			if (!f.name.trim()) miss.push(L('your name', 'اسمك'));
			if (!/^\+?[\d\s-]{8,}$/.test(f.phone.trim())) miss.push(L('a phone number', 'رقم تليفون'));
			if (miss.length) { const err = $('#err', main); err.hidden = false; err.textContent = L('We still need ', 'فاضل ') + miss.join(L(' and ', ' و')); return; }
			const lines = cart.all();
			const sub = lines.reduce((s, l) => s + linePrice(l), 0), fees = lines.reduce((s, l) => s + deliveryFee(l), 0);
			const id = orders.newId();
			orders.place({ id, at: Date.now(), lines, buyer: { name: f.name, phone: f.phone, email: f.email }, pay: f.pay, note: f.note, sub, fees, total: sub + fees });
			cart.clear();
			location.hash = `#/done/${id}`;
		};
	}
};
