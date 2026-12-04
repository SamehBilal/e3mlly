/* Home: the hero with an envelope reading out sample cards, who-it's-for notes on a board, the one-sentence finder,
   how it works, trending gifts, the three ways a gift travels, and questions. */
import { L, t, esc, $, REDUCE } from '../core.js';
import { CATEGORIES, PRODUCTS, DELIVERY, SAMPLE_NOTES, byId } from '../data.js';
import { giftCard, envelope, productCard, sec, head, spark } from '../ui.js';

let stop = null;
const rnd = (a, b) => (a + Math.random() * (b - a)).toFixed(1);

export default {
	render() {
		const marquee = [L('Gifts that say it for you', 'هدايا بتقول اللي جواك'), L('Stay anonymous if you like', 'وممكن تفضل سر'), L('A card in your own words', 'كارت بكلامك انت'), L('Wrapped by hand', 'متغلفة باليد')];
		const trending = ['starmap', 'robot', 'sweets', 'instant', 'storybook', 'openwhen', 'coffeeset', 'dino'].map(byId);
		return `
		<section class="hero wrap">
			<div class="hero__text">
				<p class="eyebrow">${L('Gifts · Ideas · Surprises', 'هدايا · أفكار · مفاجآت')}</p>
				<h1>${L('A little gift.', 'هدية صغيرة.')}<br><em>${L('Big feelings.', 'ومعنى كبير.')}</em></h1>
				<p class="lede">${L('Tell us who it’s for and what they love — we’ll suggest the gift, you write the card, and we deliver it as a surprise. Your name on it, or not.', 'قولنا الهدية لمين وبيحب إيه — نقترح عليك الهدية، وانت تكتب الكارت، واحنا نوصلها مفاجأة. باسمك أو من غير اسم.')}</p>
				<ul class="tags" aria-label="${L('Features', 'المميزات')}">
					<li>${L('Gift finder', 'اقتراح هدايا')}</li><li>${L('Anonymous delivery', 'توصيل سري')}</li><li>${L('Custom cards', 'كروت بكلامك')}</li><li>${L('Engraving', 'حفر وتطريز')}</li>
				</ul>
				<div class="btns">
					<a class="btn btn--lime" href="#/finder">✦ ${L('Find a gift for someone', 'دوّرلي على هدية')}</a>
					<a class="btn btn--ghost" href="#/shop">${L('Browse all gifts', 'كل الهدايا')} →</a>
				</div>
			</div>
			<div class="hero__art">
				${spark('s1')}${spark('s2')}${spark('s3')}
				<span class="hero__label">${L('Hi, this is<br>for you', 'أهلاً، دي<br>عشانك')}</span>
				${envelope('', 'hero-env')}
				<button class="btn btn--sm btn--ghost" type="button" id="another">💌 ${L('Read another card', 'اقرا كارت تاني')}</button>
			</div>
		</section>

		<div class="marquee" aria-hidden="true"><div>${Array(4).fill(marquee.map((m) => `<span>${m}</span><i>◆</i>`).join('')).join('')}</div></div>

		${sec('block--cream', `${head(L('Who’s it for?', 'الهدية لمين؟'), L('Pick a moment, we’ll fill the table.', 'اختار المناسبة، واحنا نملا الترابيزة.'))}
			<div class="board">${CATEGORIES.map((c) => `<a class="cnote" href="#/shop?cat=${c.id}" style="--tilt:${rnd(-4, 4)}deg;--c:${c.color}">
				<span class="cnote__emoji">${c.emoji}</span>
				<b>${t(c.name)}</b>
				<small>${t(c.line)}</small>
				<i class="cnote__count">${PRODUCTS.filter((p) => p.cats.includes(c.id)).length} ${L('gifts', 'هدية')}</i>
			</a>`).join('')}</div>`)}

		${sec('block--finder', `<div class="ftease">
			<div>
				<p class="eyebrow">${L('The gift finder', 'مقترح الهدايا')}</p>
				<h2>${L('Describe them in one sentence.', 'اوصفه في جملة واحدة.')}</h2>
				<p class="lede">${L('Age, what they’re into, your budget — however it comes out. We’ll match it to the shelf.', 'السن، بيحب إيه، ميزانيتك — زي ما تيجي. واحنا نطابقها مع الرف.')}</p>
			</div>
			<form class="ftease__form" id="ask">
				<label class="sr" for="ask-q">${L('Who is it for?', 'الهدية لمين؟')}</label>
				<textarea id="ask-q" rows="3" placeholder="${esc(L('My 8 year old nephew who loves dinosaurs and space, under 1000 pounds…', 'ابن أختي عنده ٨ سنين وبيحب الديناصورات والفضاء، أقل من ١٠٠٠ جنيه…'))}"></textarea>
				<div class="ftease__eg">${[L('My wife, loves coffee and reading', 'مراتي بتحب القهوة والقراية'), L('Visiting my in-laws this Friday', 'رايح أزور نسايبي الجمعة'), L('A friend who’s sick, 400 pounds', 'صاحبي عيان، ٤٠٠ جنيه'), L('New baby girl', 'بيبي بنت لسه مولودة')].map((e) => `<button type="button" class="chip">${e}</button>`).join('')}</div>
				<button class="btn btn--lime" type="submit">✦ ${L('Suggest gifts', 'اقترح عليا')}</button>
			</form>
		</div>`)}

		${sec('block--cream', `${head(L('How it works', 'بتشتغل إزاي'), L('Four steps, one happy face.', 'أربع خطوات، ووش فرحان.'))}
			<ol class="steps">
				${[[L('Find it', 'لاقيها'), L('Browse by moment or let the finder suggest from their age and interests.', 'تصفح حسب المناسبة أو خلّي المقترح يختار من سنه واهتماماته.')],
					[L('Make it theirs', 'خليها بتاعته'), L('Engrave a name, pick the colour, choose the wrapping paper and the bow.', 'احفر اسم، اختار اللون، وورق التغليف والفيونكة.')],
					[L('Write the card', 'اكتب الكارت'), L('Your words, your font, your card design — signed by you or by “a secret admirer”.', 'كلامك وخطك وشكل الكارت — بإمضتك أو «معجب سري».')],
					[L('We deliver', 'واحنا نوصل'), L('Straight to them as a surprise, to you gift-ready, or for pickup.', 'ليه على طول كمفاجأة، أو ليك جاهزة، أو تعدي تاخدها.')]]
					.map(([h, p], i) => `<li><span class="steps__n">0${i + 1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}
			</ol>`)}

		${sec('', `${head(L('Loved this week', 'الأكثر حباً الأسبوع ده'), L('What people are sending right now.', 'اللي الناس بتبعته دلوقتي.'))}
			<div class="grid">${trending.map((p) => productCard(p)).join('')}</div>
			<p class="center"><a class="btn btn--ghost" href="#/shop">${L('See all gifts', 'كل الهدايا')} →</a></p>`)}

		${sec('block--cream', `${head(L('Three ways to give', 'تلات طرق للإهداء'), L('You choose how the moment happens.', 'انت اللي تختار اللحظة تحصل إزاي.'))}
			<div class="ways">${DELIVERY.map((d) => `<article class="way"><span class="way__e">${d.emoji}</span><h3>${t(d.name)}</h3><p>${t(d.line)}</p></article>`).join('')}</div>`)}

		${sec('', `${head('FAQ', L('Good questions', 'أسئلة حلوة'))}
			<div class="faq" id="faq">${[
				[L('Will they find out it was me?', 'هيعرف إنه أنا؟'), L('Only if you want. Tick “send anonymously” and the card is signed “a secret admirer”. The courier won’t say your name either.', 'لو انت عايز بس. علّم على «ابعتها من غير اسم» والكارت هيتمضي «معجب سري». والمندوب مش هيقول اسمك.')],
				[L('How does the gift finder choose?', 'المقترح بيختار إزاي؟'), L('It scores every gift on age fit, their interests, your budget, the occasion and the vibe you want — and tells you why each one made the list.', 'بيدي كل هدية نقط على السن والاهتمامات والميزانية والمناسبة والإحساس اللي عايزه — ويقولك ليه كل واحدة اتختارت.')],
				[L('Can I see the card before it goes?', 'أقدر أشوف الكارت قبل ما يتبعت؟'), L('Yes — the preview updates as you type, and after you order you get the same link the recipient will open.', 'أيوه — المعاينة بتتغير وانت بتكتب، وبعد الطلب بتاخد نفس اللينك اللي هيفتحه.')],
				[L('How do I pay?', 'بدفع إزاي؟'), L('Cash or card on delivery, or an InstaPay transfer once we confirm by phone. We never ask for card numbers on the site.', 'كاش أو كارت عند الاستلام، أو تحويل إنستاباي بعد ما نأكد معاك بالتليفون. عمرنا ما هنطلب رقم كارت على الموقع.')],
				[L('How fast is delivery?', 'التوصيل بياخد قد إيه؟'), L('Next day in Cairo and Giza, 2–3 days elsewhere. Pick a date and we’ll hold it until then.', 'تاني يوم في القاهرة والجيزة، ٢–٣ أيام في باقي المحافظات. اختار يوم واحنا نستنى لحد ساعتها.')]
			].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`)}`;
	},
	leave() { stop?.(); stop = null; },
	after(main) {
		/* the envelope: one card out at a time; "another" slips it back and pulls the next, and it turns by itself until touched */
		const slip = $('#hero-env .env__slip', main);
		let i = Math.floor(Math.random() * SAMPLE_NOTES.length);
		const draw = () => { const n = SAMPLE_NOTES[i % SAMPLE_NOTES.length]; slip.innerHTML = giftCard({ design: n.card, msg: t(n), from: t(n.by) }); };
		const next = () => {
			i++;
			if (REDUCE) return draw();
			slip.classList.add('is-in');
			setTimeout(() => { draw(); requestAnimationFrame(() => slip.classList.remove('is-in')); }, 380);
		};
		draw();
		const timer = REDUCE ? 0 : setInterval(() => { if (!document.hidden) next(); }, 7000);
		stop = () => clearInterval(timer);
		$('#another', main).onclick = () => { clearInterval(timer); next(); };

		/* the one-sentence finder hands its text to the finder page */
		const q = $('#ask-q', main);
		for (const b of main.querySelectorAll('.ftease__eg .chip')) b.onclick = () => { q.value = b.textContent; q.focus(); };
		$('#ask', main).onsubmit = (e) => { e.preventDefault(); location.hash = `#/finder?q=${encodeURIComponent(q.value.trim())}`; };
		q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#ask', main).requestSubmit(); } });
	}
};
