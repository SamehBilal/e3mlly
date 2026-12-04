/* After ordering: the order number, where it is now (it moves along with time), and for each surprise the link the
   recipient will open — so you can see exactly what they'll see, or send it to them yourself later. */
import { L, t, esc, $, money, orders, openLink } from '../core.js';
import { byId } from '../data.js';
import { tile, toast } from '../ui.js';
import { lineSummary } from './cart.js';
import { icon } from '../icons.js';

export const STAGES = () => [
	['receipt', L('Order placed', 'الطلب وصل')], ['scissors', L('Being made', 'بيتعمل')], ['bow', L('Wrapped', 'اتغلف')],
	['truck', L('On its way', 'في الطريق')], ['party', L('Delivered', 'وصل')]
];
/* a demo store has no courier: the order walks one stage every couple of minutes */
export const stageOf = (o) => Math.min(4, Math.floor((Date.now() - o.at) / 120000));

export const cardFor = (l) => ({ ...l.card, from: l.card.anon ? '' : l.card.from, to: l.card.to || (l.delivery.mode === 'surprise' ? l.delivery.name : ''), p: l.product, wrap: l.wrap });

export const track = (o) => {
	const n = stageOf(o);
	return `<ol class="track" aria-label="${L('Order progress', 'حالة الطلب')}">${STAGES().map(([e, s], i) => `<li class="${i < n ? 'is-done' : i === n ? 'is-now' : ''}"${i === n ? ' aria-current="step"' : ''}><span>${icon(e)}</span><small>${s}</small></li>`).join('')}</ol>`;
};

export default {
	title: () => L('Thank you', 'شكراً'),
	render([id]) {
		const o = orders.get(id);
		if (!o) return `<section class="wrap phead"><h1>${L('We couldn’t find that order on this device.', 'مش لاقيين الطلب ده على الجهاز ده.')}</h1><a class="btn btn--main" href="#/orders">${L('My orders', 'طلباتي')}</a></section>`;
		const surprises = o.lines.filter((l) => l.delivery.mode === 'surprise');
		return `<section class="wrap done">
			<div class="confetti" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--x:${Math.random() * 100}%;--d:${(Math.random() * 1.2).toFixed(2)}s;--c:${['#a3ff6a', '#a85ff7', '#ff7aa8', '#fdc830', '#8fd1ef'][i % 5]};--r:${Math.round(Math.random() * 360)}deg"></i>`).join('')}</div>
			<p class="eyebrow">${L('Order', 'طلب')} ${esc(o.id)}</p>
			<h1>${L('It’s happening.', 'خلاص، هتحصل.')}<br><em>${L('Someone’s day just got better.', 'يوم حد لسه اتحسن.')}</em></h1>
			<p class="lede">${L(`We’ll call ${esc(o.buyer.name)} on ${esc(o.buyer.phone)} to confirm. Total ${money(o.total)}, paid ${o.pay === 'instapay' ? 'by InstaPay after the call' : o.pay === 'card' ? 'by card on delivery' : 'in cash on delivery'}.`,
				`هنكلم ${esc(o.buyer.name)} على ${esc(o.buyer.phone)} نأكد. الإجمالي ${money(o.total)}، ${o.pay === 'instapay' ? 'إنستاباي بعد المكالمة' : o.pay === 'card' ? 'كارت عند الاستلام' : 'كاش عند الاستلام'}.`)}</p>
			${track(o)}
			<ul class="lines lines--done">${o.lines.map((l) => {
				const p = byId(l.product);
				return `<li class="line">${tile(p)}<div class="line__body"><h3>${esc(t(p.name))}</h3><p class="line__meta">${lineSummary(l).map((x) => `<i>${x}</i>`).join('')}</p></div></li>`;
			}).join('')}</ul>
			${surprises.length ? `<section class="reveal">
				<h2>${icon('letter', 'ic--h')}${L('What they’ll open', 'اللي هيفتحه')}</h2>
				<p>${L('The courier hands over the gift with a printed card and a QR code to this page — an envelope that opens to your message.', 'المندوب بيسلم الهدية مع كارت مطبوع وكود QR للصفحة دي — ظرف بيتفتح على رسالتك.')}${surprises.some((l) => l.card.anon) ? ` ${L('Anonymous ones stay anonymous.', 'واللي من غير اسم هتفضل من غير اسم.')}` : ''}</p>
				${surprises.map((l, i) => `<div class="reveal__row"><span>${icon(byId(l.product).icon)}${L('For', 'لـ')} ${esc(l.delivery.name)}${l.card.anon ? ` · ${icon('mask')}` : ''}</span>
					<a class="btn btn--sm btn--ghost" href="${openLink(cardFor(l))}" target="_blank" rel="noopener">${icon('eye')}${L('Preview', 'شوف')}</a>
					<button class="btn btn--sm btn--main" type="button" data-copy="${i}">${L('Copy link', 'انسخ اللينك')}</button></div>`).join('')}
			</section>` : ''}
			<div class="btns"><a class="btn btn--ghost" href="#/orders">${L('My orders', 'طلباتي')}</a><a class="btn btn--ghost" href="#/finder">${L('Send another', 'ابعت هدية تانية')}</a></div>
		</section>`;
	},
	after(main, [id]) {
		const o = orders.get(id);
		if (!o) return;
		const surprises = o.lines.filter((l) => l.delivery.mode === 'surprise');
		main.addEventListener('click', async (e) => {
			const b = e.target.closest('[data-copy]');
			if (!b) return;
			try { await navigator.clipboard.writeText(openLink(cardFor(surprises[+b.dataset.copy]))); toast(L('Link copied', 'اتنسخ')); }
			catch { toast(L('Couldn’t copy — use Preview and copy the address', 'مقدرناش ننسخ — افتح «شوف» وانسخ العنوان')); }
		});
	}
};
