/* What the recipient opens (the QR on their card): a sealed envelope on a dark table. Tap the seal and the card
   rises out — signed by the sender, or by "a secret admirer". The card travels inside the link itself. */
import { L, t, $, readOpenLink, REDUCE } from '../core.js';
import { byId } from '../data.js';
import { giftCard, envelope, giftBox, spark } from '../ui.js';

export default {
	title: () => L('Something for you', 'حاجة عشانك'),
	render([b]) {
		const c = readOpenLink(b || '');
		if (!c) return `<section class="wrap phead"><h1>${L('This card got lost in the mail.', 'الكارت ده تاه في البوسطة.')}</h1><a class="btn btn--lime" href="#/">e3mlly</a></section>`;
		const p = byId(c.p);
		return `<section class="opener">
			${spark('s1')}${spark('s2')}${spark('s3')}
			<p class="eyebrow">${c.to ? L(`For ${c.to}`, `لـ${c.to}`) : L('For you', 'ليك')}</p>
			<h1>${c.from ? L(`${c.from} sent you something.`, `${c.from} بعتلك حاجة.`) : L('Someone is thinking of you.', 'فيه حد بيفكر فيك.')}</h1>
			<div class="opener__stage">
				${p ? `<div class="opener__box">${giftBox(c.wrap, p.emoji)}</div>` : ''}
				${envelope(giftCard(c), 'open-env')}
			</div>
			<button class="btn btn--lime" type="button" id="open">💌 ${L('Open the card', 'افتح الكارت')}</button>
			<p class="opener__after" id="after" hidden>${c.from ? '' : L('They wanted to stay a mystery ✦', 'حب يفضل سر ✦')}
				<a class="btn btn--ghost btn--sm" href="#/finder">${L('Send a surprise back', 'ابعت مفاجأة إنت كمان')} →</a></p>
		</section>`;
	},
	after(main) {
		const env = $('#open-env', main), btn = $('#open', main);
		if (!env) return;
		const open = () => {
			env.classList.add('is-open');
			btn.hidden = true;
			$('#after', main).hidden = false;
			if (!REDUCE) for (let i = 0; i < 24; i++) {
				const s = document.createElement('i');
				s.className = 'burst';
				s.style.cssText = `--a:${i * 15}deg;--c:${['#a3ff6a', '#a85ff7', '#ff7aa8', '#fdc830'][i % 4]}`;
				env.append(s);
			}
		};
		btn.onclick = open;
		env.querySelector('.env__seal').onclick = open;
	}
};
