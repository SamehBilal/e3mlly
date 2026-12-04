/* Home: the hero is the gift finder itself (one sentence → suggestions), beside a collage of real gifts with the kind
   of match it makes. Then the ribbon, the moments, a worked example of the finder, how it works, trending gifts,
   the three ways a gift travels, and questions. */
import { L, t, esc, $ } from '../core.js';
import { CATEGORIES, PRODUCTS, DELIVERY, INTERESTS, RECIPIENTS, byId } from '../data.js';
import { productCard, tile, tag, sec, head, spark } from '../ui.js';
import { parse, suggest } from '../engine.js';
import { icon } from '../icons.js';

export default {
	render() {
		const ribbon = [L('Gifts that say what you mean', 'هدايا بتقول اللي جواك'), L('Stay anonymous if you like', 'وممكن تفضل سر'), L('A card in your words', 'كارت بكلامك'), L('Engraved, wrapped, delivered', 'محفورة ومتغلفة وواصلة')];
		const trending = ['instax', 'pandora', 'kindle', 'stanley', 'ferrero', 'switchlite', 'fanous', 'airtag'].map(byId).filter(Boolean);
		const eg = L('My sister turns 25, she loves photography and travel, around 6000 pounds', 'أختي هتكمل ٢٥ سنة، بتحب التصوير والسفر، حوالي ٦٠٠٠ جنيه');
		const demo = suggest(parse(eg), 3);
		const heard = parse(eg);
		return `
		<section class="hero wrap">
			<div>
				<p class="eyebrow">${L('Gift finder · Gift shop', 'مقترح هدايا · محل هدايا')}</p>
				<h1>${L('Gifts that say <em>what you mean.</em>', 'هدايا بتقول <em>اللي جواك.</em>')}</h1>
				<p class="lede">${L('Tell us about them in one sentence. We’ll pick from real gifts, engrave them, wrap them, and deliver — with your name on the card, or as a secret.', 'احكيلنا عنه في جملة. هنختار من هدايا حقيقية، ونحفرها ونغلفها ونوصلها — باسمك على الكارت، أو سر.')}</p>
				<form class="ask" id="ask">
					<label class="sr" for="ask-q">${L('Who is the gift for?', 'الهدية لمين؟')}</label>
					<div class="ask__row">
						<textarea id="ask-q" rows="2" placeholder="${esc(L('e.g. my dad, 60, loves coffee and the outdoors…', 'مثلاً: بابا، ٦٠ سنة، بيحب القهوة والخروجات…'))}"></textarea>
						<button class="btn btn--main" type="submit">${L('Find gifts', 'دوّرلي')} ${icon('arrow', 'ic--flip')}</button>
					</div>
					<div class="ask__eg">${[L('My wife, loves reading', 'مراتي بتحب القراية'), L('Visiting family for Eid', 'زيارة عيلة في العيد'), L('8-year-old who loves cars', 'ولد ٨ سنين بيحب العربيات'), L('A friend who’s sick', 'صاحبي عيان')].map((e) => `<button type="button" class="chip chip--sm">${e}</button>`).join('')}</div>
				</form>
				<p class="hero__note">${L('Or just', 'أو')} <a href="#/shop">${L('browse all', 'شوف كل الـ')} ${PRODUCTS.length} ${L('gifts', 'هدية')}</a></p>
			</div>
			<div class="collage" aria-hidden="true">
				${tile(byId('instax'), 'c1')}${tile(byId('godiva'), 'c2')}${tile(byId('kindle'), 'c3')}
				${tag(L('For Nour · 25 · loves photos', 'لنور · ٢٥ · بتحب التصوير'), 't1')}
				${tag(L('Engraved: “N ♥ O”', 'محفور: «N ♥ O»'), 't2')}
				${spark('s1')}${spark('s2')}${spark('s3')}
			</div>
		</section>

		<div class="ribbon" aria-hidden="true"><div>${Array(4).fill(ribbon.map((m) => `<span>${m}</span><i>${icon('sparkle')}</i>`).join('')).join('')}</div></div>

		<section class="perks wrap" aria-label="${L('Why e3mlly', 'ليه اعملّي')}">${[
			['pin', L('No address? No problem.', 'معندكش العنوان؟ ولا يهمك.'), L('Give us their number — we call and arrange it, without saying who.', 'ادينا رقمه — هنكلمه ونرتب، من غير ما نقول مين.')],
			['pencil', L('Make it theirs', 'خليها بتاعته'), L('Names, initials and dates engraved, plus your own card.', 'أسامي وحروف وتواريخ محفورة، وكارت بكلامك.')],
			['mask', L('Stay a secret', 'خليك سر'), L('Signed “your secret admirer” — even the courier won’t tell.', 'بإمضة «معجب سري» — حتى المندوب مش هيقول.')],
			['cash', L('Pay when it arrives', 'ادفع لما توصل'), L('Cash or card on delivery, or InstaPay after a call.', 'كاش أو كارت عند الاستلام، أو إنستاباي بعد مكالمة.')]
		].map(([i, h, p]) => `<div class="perk">${icon(i, 'ic--lg', true)}<div><b>${h}</b><p>${p}</p></div></div>`).join('')}</section>

		${sec('', `${head(L('Shop by who', 'تسوق حسب الشخص'), L('Looking for the <em>perfect gift?</em>', 'بتدوّر على <em>الهدية المظبوطة؟</em>'), L('Start with who it’s for. Every collection is hand-picked, and every gift can be wrapped, carded and sent as a surprise.', 'ابدأ بالهدية لمين. كل مجموعة متختارة بالإيد، وكل هدية بتتغلف ومعاها كارت وتتبعت مفاجأة.'))}
			<div class="whos">${RECIPIENTS.map((r, i) => `<a class="who" href="#/shop?for=${r.id}" style="--spot:${['#ffd66b', '#ffc9bd', '#d8e6f5', '#dde8d5'][i]}">
				${icon(r.icon, 'ic--xl', 'var(--spot)')}<b>${t(r.name)}</b><small>${r.ids.length} ${L('gifts', 'هدية')}</small>
				<span class="who__go">${L('Shop', 'تسوق')} ${icon('arrow', 'ic--flip')}</span>
			</a>`).join('')}</div>`)}

		${sec('block--tint', `${head(L('Shop by moment', 'تسوق حسب المناسبة'), L('What’s the <em>occasion?</em>', 'إيه <em>المناسبة؟</em>'))}
			<div class="moments">${CATEGORIES.map((c) => `<a class="moment" href="#/shop?cat=${c.id}" style="--c:${c.color}">
				<b class="moment__label">${icon(c.icon)}${t(c.name)}</b>
				${byId(c.cover) ? tile(byId(c.cover)) : ''}
				<span class="moment__n">${PRODUCTS.filter((p) => p.cats.includes(c.id)).length} ${L('gifts', 'هدية')}</span>
			</a>`).join('')}</div>`)}

		${sec('block--ink', `<div class="fband">
			<div>
				<p class="eyebrow">${L('How the finder thinks', 'المقترح بيفكر إزاي')}</p>
				<h2>${L('You talk like a person. <em>It listens like one.</em>', 'اتكلم عادي. <em>وهو هيفهمك.</em>')}</h2>
				<p class="lede">${L('It picks out who they are, their age, what they love and your budget — then scores every gift and tells you why each one made the list. Works in English and Arabic.', 'بيطلّع هو مين وسنه وبيحب إيه وميزانيتك — وبعدين يدي كل هدية نقط ويقولك ليه كل واحدة اتختارت. شغال عربي وإنجليزي.')}</p>
				<div class="btns"><a class="btn btn--main" href="#/finder">${L('Try the gift finder', 'جرب المقترح')} ${icon('arrow', 'ic--flip')}</a></div>
			</div>
			<div class="fband__demo">
				<p class="fband__q">“${esc(eg)}”</p>
				<p class="fband__heard">${[heard.age != null && L(`age ${heard.age}`, `سن ${heard.age}`), ...heard.interests.map((i) => t(INTERESTS.find((x) => x.id === i).name)), heard.budget && `≤ ${heard.budget[1]}`].filter(Boolean).map((x) => `<i>${esc(x)}</i>`).join('')}</p>
				<div class="fband__res">${demo.map(({ p, match }) => `<a href="#/p/${p.id}">${tile(p)}<b>${esc(t(p.name))}</b><span>${match}% ${L('match', 'مناسبة')}</span></a>`).join('')}</div>
			</div>
		</div>`)}

		${sec('', `${head(L('How it works', 'بتشتغل إزاي'), L('Four steps to <em>a happy face.</em>', 'أربع خطوات <em>لوش فرحان.</em>'))}
			<ol class="steps">
				${[[L('Find it', 'لاقيها'), L('Pick a moment, or describe them and let the finder suggest.', 'اختار مناسبة، أو اوصفه وخلي المقترح يختار.')],
					[L('Make it theirs', 'خليها بتاعته'), L('Engrave a name, choose the colour, the wrapping and the ribbon.', 'احفر اسم، واختار اللون والتغليف والشريطة.')],
					[L('Write the card', 'اكتب الكارت'), L('Your words on a printed card — signed by you, or by “your secret admirer”.', 'كلامك على كارت مطبوع — بإمضتك، أو «معجب سري».')],
					[L('We deliver', 'واحنا نوصل'), L('To them as a surprise, to you gift-ready, or for pickup.', 'ليه كمفاجأة، أو ليك جاهزة، أو تعدي تاخدها.')]]
					.map(([h, p], i) => `<li>${icon(['search', 'pencil', 'letter', 'truck'][i], 'ic--xl', true)}<span class="steps__n">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}
			</ol>`)}

		${sec('block--tint', `${head(L('What’s trending', 'الأكثر طلباً'), L('What people are <em>sending.</em>', 'اللي الناس <em>بتبعته.</em>'))}
			<div class="grid">${trending.map((p) => productCard(p)).join('')}</div>
			<p class="center"><a class="btn btn--ink" href="#/shop">${L('See all', 'شوف الكل')} ${PRODUCTS.length} ${L('gifts', 'هدية')} ${icon('arrow', 'ic--flip')}</a></p>`)}

		${sec('', `${head(L('Delivery', 'التوصيل'), L('Three ways <em>to give.</em>', 'تلات طرق <em>للإهداء.</em>'))}
			<div class="ways">${DELIVERY.map((d) => `<article class="way${d.id === 'surprise' ? ' way--secret' : ''}"><span class="way__e">${icon(d.icon, 'ic--lg', d.id === 'surprise' ? 'rgba(255,214,107,.25)' : true)}</span><h3>${t(d.name)}</h3><p>${t(d.line)}</p></article>`).join('')}</div>`)}

		${sec('block--tint', `${head('FAQ', L('Good <em>questions.</em>', 'أسئلة <em>حلوة.</em>'))}
			<div class="faq" id="faq">${[
				[L('Will they find out it was me?', 'هيعرف إنه أنا؟'), L('Only if you want. Turn on “send anonymously” and the card is signed “your secret admirer”. The courier won’t say your name either.', 'لو انت عايز بس. شغّل «ابعتها من غير اسم» والكارت هيتمضي «معجب سري». والمندوب مش هيقول اسمك.')],
				[L('Are these real products?', 'المنتجات دي حقيقية؟'), L('Yes — real brands, bought from authorised sellers in Egypt. Prices move with the market; we confirm the final price when we call you.', 'أيوه — ماركات حقيقية من موزعين معتمدين في مصر. الأسعار بتتغير مع السوق، وبنأكد السعر النهائي لما نكلمك.')],
				[L('How does the gift finder choose?', 'المقترح بيختار إزاي؟'), L('It scores every gift on age, interests, your budget, the occasion and the feeling you want — and shows you the reasons.', 'بيدي كل هدية نقط على السن والاهتمامات والميزانية والمناسبة والإحساس — ويوريك الأسباب.')],
				[L('How do I pay?', 'بدفع إزاي؟'), L('Cash or card on delivery, or InstaPay after we confirm by phone. We never ask for card numbers on the site.', 'كاش أو كارت عند الاستلام، أو إنستاباي بعد ما نأكد بالتليفون. عمرنا ما هنطلب رقم كارت على الموقع.')],
				[L('How fast is delivery?', 'التوصيل بياخد قد إيه؟'), L('Next day in Cairo and Giza, 2–3 days elsewhere. Pick a date and we’ll hold it until then.', 'تاني يوم في القاهرة والجيزة، ٢–٣ أيام في باقي المحافظات. اختار يوم واحنا نستنى لحد ساعتها.')]
			].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`)}`;
	},
	after(main) {
		const q = $('#ask-q', main);
		for (const b of main.querySelectorAll('.ask__eg .chip')) b.onclick = () => { q.value = b.textContent; q.focus(); };
		$('#ask', main).onsubmit = (e) => { e.preventDefault(); location.hash = `#/finder?q=${encodeURIComponent(q.value.trim())}`; };
		q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#ask', main).requestSubmit(); } });
	}
};
