/* My orders: everything ordered from this device, newest first, each with where it is now. */
import { L, t, esc, money, orders } from '../core.js';
import { byId } from '../data.js';
import { track } from './done.js';
import { icon } from '../icons.js';

export default {
	title: () => L('My orders', 'طلباتي'),
	render() {
		const all = orders.all();
		const fmt = (ms) => new Date(ms).toLocaleString(L('en-GB', 'ar-EG'), { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
		return `<section class="wrap phead"><p class="eyebrow">${L('On this device', 'على الجهاز ده')}</p><h1>${L('My orders', 'طلباتي')}</h1></section>
		<section class="wrap orders">${all.length ? all.map((o) => `<article class="order">
			<header><a href="#/done/${o.id}"><b>${esc(o.id)}</b></a><span>${fmt(o.at)}</span><b>${money(o.total)}</b></header>
			<p class="order__items">${o.lines.map((l) => `${icon(byId(l.product).icon)}${esc(t(byId(l.product).name))}${l.delivery.mode === 'surprise' ? ` → ${esc(l.delivery.name)}` : ''}`).join(' · ')}</p>
			${track(o)}
		</article>`).join('') : `<div class="empty">${icon('box', 'ic--xl', true)}<p>${L('No orders yet.', 'لسه مفيش طلبات.')}</p><a class="btn btn--main" href="#/finder">${L('Find a gift', 'دوّر على هدية')}</a></div>`}</section>`;
	}
};
