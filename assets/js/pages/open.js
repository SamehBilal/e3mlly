/* What the recipient opens (the QR on their card): a wrapped box under the night sky. Tap it and the lid lifts off,
   confetti bursts, and the card rises out — signed by the sender, or by "your secret admirer".
   The card travels inside the link itself, so nothing is stored anywhere. */
import { L, $, readOpenLink, REDUCE } from '../core.js';
import { giftCard, giftBox, spark } from '../ui.js';
import { icon } from '../icons.js';

export default {
	title: () => L('Something for you', 'حاجة عشانك'),
	render([b]) {
		const c = readOpenLink(b || '');
		if (!c) return `<section class="wrap phead"><h1>${L('This card got lost on the way.', 'الكارت ده تاه في السكة.')}</h1><a class="btn btn--main" href="#/">e3mlly</a></section>`;
		return `<section class="opener" id="opener">
			${spark('s1')}${spark('s2')}${spark('s3')}
			<p class="eyebrow">${c.to ? L(`For ${c.to}`, `لـ${c.to}`) : L('For you', 'ليك')}</p>
			<h1>${c.from ? L(`${c.from} sent you something.`, `${c.from} بعتلك حاجة.`) : L('Someone is thinking of you.', 'فيه حد بيفكر فيك.')}</h1>
			<div class="opener__stage">
				${giftCard(c)}
				<button type="button" class="opener__tap" id="tap" aria-label="${L('Open the gift', 'افتح الهدية')}">${giftBox(c.wrap || 'ribbon')}</button>
			</div>
			<button class="btn btn--main" type="button" id="open">${icon('gift')}${L('Open it', 'افتحها')}</button>
			<p class="opener__after" id="after" hidden>${c.from ? L('Say thank you — they’d love that.', 'قوله شكراً — هيفرح.') : L('They wanted to stay a mystery', 'حب يفضل سر') + icon('sparkle')}
				<a class="btn btn--ghost btn--sm" href="#/finder" style="color:#fff">${L('Send a surprise back', 'ابعت مفاجأة إنت كمان')} →</a></p>
		</section>`;
	},
	after(main) {
		const box = $('#opener', main);
		if (!box) return;
		const open = () => {
			if (box.classList.contains('is-open')) return;
			box.classList.add('is-open');
			$('#open', main).hidden = true;
			$('#after', main).hidden = false;
			if (!REDUCE) {
				const stage = $('.opener__stage', main);
				for (let i = 0; i < 28; i++) {
					const s = document.createElement('i');
					s.className = 'burst';
					s.style.cssText = `--a:${i * (360 / 28)}deg;--c:${['#e8452c', '#ffd66b', '#ffffff', '#b98cf0'][i % 4]}`;
					stage.append(s);
				}
			}
		};
		$('#open', main).onclick = open;
		$('#tap', main).onclick = open;
	}
};
