/* Saved: the gifts hearted on this device, to come back to. */
import { L, favs } from '../core.js';
import { byId } from '../data.js';
import { productCard } from '../ui.js';
import { icon } from '../icons.js';

export default {
	title: () => L('Saved gifts', 'الهدايا المحفوظة'),
	meta: () => ({ desc: L('The gifts you hearted, saved on this device.', 'الهدايا اللي حفظتها على الجهاز ده.') }),
	render() {
		const list = favs.all().map(byId).filter(Boolean);
		return `<section class="wrap phead">
			<nav class="crumbs" aria-label="${L('Breadcrumb', 'المسار')}"><a href="#/">${L('Home', 'الرئيسية')}</a><span>/</span>${L('Saved', 'المحفوظ')}</nav>
			<h1>${L('Saved gifts', 'الهدايا المحفوظة')}</h1>
		</section>
		<section class="wrap">${list.length ? `<div class="grid" id="grid">${list.map((p) => productCard(p)).join('')}</div>`
			: `<div class="empty">${icon('heart', 'ic--xl', true)}<p>${L('Nothing saved yet — tap the heart on any gift.', 'لسه مفيش حاجة محفوظة — دوس على القلب في أي هدية.')}</p><a class="btn btn--main" href="#/shop">${L('Browse gifts', 'شوف الهدايا')}</a></div>`}</section>`;
	},
	after(main) {
		/* un-hearting here takes the card away */
		const onFav = () => setTimeout(() => dispatchEvent(new HashChangeEvent('hashchange')), 0);
		main.addEventListener('click', (e) => { if (e.target.closest('[data-fav]')) onFav(); });
	}
};
