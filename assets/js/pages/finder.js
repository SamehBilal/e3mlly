/* The gift finder: one sentence about them (read into the chips below), or tap the chips yourself — who, age,
   interests, budget, occasion, vibe. Suggestions re-rank on every change, each with a match and the reasons for it. */
import { L, t, esc, $, $$, money } from '../core.js';
import { INTERESTS, VIBES, CATEGORIES } from '../data.js';
import { WHO, BUDGETS, parse, suggest } from '../engine.js';
import { tile, chip, spark } from '../ui.js';
import { icon } from '../icons.js';

const ages = () => [[1, L('Baby', 'بيبي')], [5, '3–6'], [9, '7–12'], [15, L('Teen', 'مراهق')], [30, L('Adult', 'كبير')], [65, '60+']];

export default {
	title: () => L('Gift finder', 'دوّرلي على هدية'),
	meta: () => ({ desc: L('Describe them in one sentence — age, what they love, the occasion, your budget — and get real gifts picked for them, with the reasons why.', 'اوصفه في جملة — سنه وبيحب إيه والمناسبة وميزانيتك — وخد هدايا حقيقية مختارة له، ومعاها السبب.') }),
	render(_, q) {
		return `<section class="finder wrap">
			<header class="finder__head">
				<p class="eyebrow">${L('The gift finder', 'مقترح الهدايا')}</p>
				<h1>${L('Tell us about them.', 'احكيلنا عنه.')}<br><em>${L('We’ll do the thinking.', 'واحنا نفكر.')}</em></h1>
			</header>
			<div class="finder__ask">
				${spark('s1')}
				<label for="sentence">${L('In one sentence', 'في جملة واحدة')}</label>
				<textarea id="sentence" rows="2" placeholder="${esc(L('e.g. My mom, 60, loves her garden and Arabic coffee', 'مثلاً: ماما عندها ٦٠ سنة وبتحب الزرع والقهوة العربي'))}">${esc(q.q || '')}</textarea>
				<p class="finder__read" id="read" aria-live="polite"></p>
			</div>
			<div class="finder__grid">
				<form class="finder__form" id="form" onsubmit="return false">
					<fieldset><legend>${L('Who’s it for?', 'لمين؟')}</legend><div class="chips" data-k="who">${WHO.map((w) => chip(`data-v="${w.id}"`, `${icon(w.icon)}${t(w.name)}`)).join('')}</div></fieldset>
					<fieldset><legend>${L('How old?', 'عنده كام سنة؟')}</legend>
						<div class="chips" data-k="age">${ages().map(([v, n]) => chip(`data-v="${v}"`, n)).join('')}
							<label class="age"><span class="sr">${L('Exact age', 'السن بالظبط')}</span><input id="age" type="number" min="0" max="110" inputmode="numeric" placeholder="${L('or type', 'أو اكتب')}"></label></div></fieldset>
					<fieldset><legend>${L('What are they into?', 'بيحب إيه؟')} <small>${L('pick a few', 'اختار كذا حاجة')}</small></legend><div class="chips" data-k="interests" data-multi>${INTERESTS.map((x) => chip(`data-v="${x.id}"`, `${icon(x.icon)}${t(x.name)}`)).join('')}</div></fieldset>
					<fieldset><legend>${L('Budget (EGP)', 'الميزانية (جنيه)')}</legend><div class="chips" data-k="budget">${BUDGETS.map((b) => chip(`data-v="${b.id}"`, t(b.name))).join('')}</div></fieldset>
					<fieldset><legend>${L('The occasion', 'المناسبة')}</legend><div class="chips" data-k="cat">${CATEGORIES.map((c) => chip(`data-v="${c.id}"`, `${icon(c.icon)}${t(c.name)}`)).join('')}</div></fieldset>
					<fieldset><legend>${L('The feeling', 'الإحساس')}</legend><div class="chips" data-k="vibe">${VIBES.map((v) => chip(`data-v="${v.id}"`, `${icon(v.icon)}${t(v.name)}`)).join('')}</div></fieldset>
					<button type="button" class="btn btn--ghost btn--sm" id="reset">${icon('close')}${L('Start over', 'من الأول')}</button>
				</form>
				<div class="finder__out">
					<h2 id="out-h"></h2>
					<ol class="sugg" id="sugg" aria-live="polite"></ol>
				</div>
			</div>
		</section>`;
	},
	after(main, _, q) {
		const st = { interests: [] };

		/* show the state on the chips */
		const mark = () => {
			for (const g of $$('[data-k]', main)) {
				const k = g.dataset.k;
				for (const c of $$('.chip', g)) {
					const v = c.dataset.v;
					const on = k === 'interests' ? st.interests.includes(v)
						: k === 'budget' ? BUDGETS.find((b) => b.id === v).range.join() === st.budget?.join()
						: k === 'age' ? st.age != null && ageBand(st.age) === +v
						: st[k] === v;
					c.classList.toggle('is-on', on);
					c.setAttribute('aria-pressed', on);
				}
			}
			$('#age', main).value = st.age ?? '';
		};
		const ageBand = (a) => (a <= 2 ? 1 : a <= 6 ? 5 : a <= 12 ? 9 : a <= 19 ? 15 : a < 60 ? 30 : 65);

		const run = () => {
			const any = st.who || st.age != null || st.interests.length || st.budget || st.cat || st.vibe;
			const list = suggest(st, 6);
			$('#out-h', main).textContent = any ? L('Our best guesses', 'أحسن اقتراحاتنا') : L('Popular to start with', 'الأشهر عشان تبدأ');
			$('#sugg', main).innerHTML = list.map(({ p, why, match }, i) => `<li class="sg" style="--d:${i * 60}ms">
				<a href="#/p/${p.id}" class="sg__tile">${tile(p)}</a>
				<div class="sg__body">
					${any ? `<span class="sg__match" style="--m:${match}%"><i></i>${match}% ${L('match', 'مناسبة')}</span>` : ''}
					<h3><a href="#/p/${p.id}"><small>${esc(p.brand)}</small>${esc(t(p.name))}</a></h3>
					<p class="sg__desc">${esc(t(p.desc))}</p>
					${any && why.length ? `<ul class="sg__why">${why.slice(0, 4).map((w) => `<li>${icon('check')}${esc(w)}</li>`).join('')}</ul>` : ''}
					<p class="sg__row"><b>${money(p.price)}</b><a class="btn btn--sm btn--main" href="#/p/${p.id}">${L('Make it theirs', 'خصصها')} →</a></p>
				</div>
			</li>`).join('');
		};

		/* the sentence fills the chips, and says what it understood */
		const read = () => {
			const s = $('#sentence', main).value;
			if (!s.trim()) { $('#read', main).innerHTML = ''; return; }
			const r = parse(s);
			Object.assign(st, { who: r.who ?? st.who, age: r.age ?? st.age, budget: r.budget ?? st.budget, cat: r.cat ?? st.cat });
			st.interests = [...new Set([...st.interests, ...r.interests])];
			if (r.secret && !st.vibe) st.vibe = 'sentimental';
			const got = [
				r.who && icon(WHO.find((w) => w.id === r.who).icon) + t(WHO.find((w) => w.id === r.who).name),
				r.age != null && L(`age ${r.age}`, `سن ${r.age}`),
				...r.interests.map((i) => { const x = INTERESTS.find((y) => y.id === i); return `${icon(x.icon)}${t(x.name)}`; }),
				r.budget && (r.budget[1] >= 99999 ? L('fancy', 'فخم') : `≤ ${money(r.budget[1])}`)
			].filter(Boolean);
			$('#read', main).innerHTML = got.length ? `${L('Heard:', 'فهمنا:')} ${got.map((g) => `<i>${g}</i>`).join('')}` : L('Tell us a little more — their age or what they love.', 'قولنا شوية كمان — سنه أو بيحب إيه.');
			mark();
			run();
		};

		$('#form', main).addEventListener('click', (e) => {
			const c = e.target.closest('.chip');
			if (!c) return;
			const k = c.closest('[data-k]').dataset.k, v = c.dataset.v;
			if (k === 'interests') st.interests = st.interests.includes(v) ? st.interests.filter((x) => x !== v) : [...st.interests, v];
			else if (k === 'budget') { const r = BUDGETS.find((b) => b.id === v).range; st.budget = st.budget?.join() === r.join() ? undefined : r; }
			else if (k === 'age') st.age = st.age != null && ageBand(st.age) === +v ? undefined : +v;
			else st[k] = st[k] === v ? undefined : v;
			mark();
			run();
		});
		$('#age', main).addEventListener('input', (e) => { st.age = e.target.value === '' ? undefined : +e.target.value; mark(); run(); });
		let tm;
		$('#sentence', main).addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(read, 350); });
		$('#reset', main).onclick = () => { for (const k of Object.keys(st)) delete st[k]; st.interests = []; $('#sentence', main).value = ''; $('#read', main).innerHTML = ''; mark(); run(); };

		if (q.q) read(); else run();
	}
};
