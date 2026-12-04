/* The gift finder: score every product against what we know about the person, and say why.
   Inputs (all optional): { who, age, interests[], budget: [lo, hi], cat, vibe }.
   It also reads one free sentence ("my 8 year old nephew loves dinosaurs and space") into those same inputs. */
import { PRODUCTS, INTERESTS, VIBES, catById } from './data.js';
import { t, L, money } from './core.js';

/* who they are → the categories that usually fit */
export const WHO = [
	{ id: 'partner', icon: 'hearts', name: { en: 'My partner', ar: 'شريكي' }, cats: ['couples'] },
	{ id: 'child', icon: 'kite', name: { en: 'A child', ar: 'طفل' }, cats: ['kids', 'birthday'] },
	{ id: 'baby', icon: 'bottle', name: { en: 'A new baby', ar: 'مولود' }, cats: ['baby'] },
	{ id: 'parent', icon: 'glasses', name: { en: 'A parent / elder', ar: 'أب أو أم' }, cats: ['family', 'thanks', 'wellness', 'eid'] },
	{ id: 'host', icon: 'house', name: { en: 'A family I’m visiting', ar: 'عيلة رايح أزورها' }, cats: ['family', 'thanks', 'eid'] },
	{ id: 'friend', icon: 'cheers', name: { en: 'A friend', ar: 'صاحب' }, cats: ['friends', 'birthday'] },
	{ id: 'colleague', icon: 'briefcase', name: { en: 'A colleague', ar: 'زميل شغل' }, cats: ['thanks', 'friends', 'wellness'] }
];

export const BUDGETS = [
	{ id: 'b1', range: [0, 600], name: { en: 'Under 600', ar: 'أقل من ٦٠٠' } },
	{ id: 'b2', range: [500, 1500], name: { en: '600 – 1,500', ar: '٦٠٠ – ١٥٠٠' } },
	{ id: 'b3', range: [1400, 5000], name: { en: '1,500 – 5,000', ar: '١٥٠٠ – ٥٠٠٠' } },
	{ id: 'b4', range: [4500, 99999], name: { en: '5,000+', ar: '+٥٠٠٠' } }
];

/* words → interests, in both languages; matched as substrings so plurals and "يحب الـ…" still hit */
const WORDS = {
	tech: ['tech', 'computer', 'gadget', 'code', 'coding', 'program', 'تكنولوج', 'كمبيوتر', 'برمج'],
	gaming: ['gam', 'playstation', 'ps5', 'xbox', 'fifa', 'جيم', 'بلايستيشن', 'العاب فيديو'],
	reading: ['read', 'book', 'novel', 'قراي', 'قراء', 'كتب', 'كتاب', 'رواي'],
	art: ['art', 'draw', 'paint', 'craft', 'رسم', 'فن', 'تلوين'],
	music: ['music', 'song', 'guitar', 'piano', 'sing', 'مزيك', 'موسيق', 'اغاني', 'أغاني'],
	cooking: ['cook', 'bake', 'food', 'chef', 'kitchen', 'sweet', 'chocolate', 'dessert', 'طبخ', 'أكل', 'اكل', 'حلويات', 'حلو', 'شوكولات', 'مطبخ'],
	coffee: ['coffee', 'tea', 'espresso', 'قهو', 'شاي'],
	fitness: ['sport', 'gym', 'fitness', 'run', 'football', 'yoga', 'رياض', 'كورة', 'جري', 'يوجا'],
	travel: ['travel', 'trip', 'adventure', 'سفر', 'رحل'],
	fashion: ['fashion', 'cloth', 'jewel', 'style', 'watch', 'bracelet', 'sunglass', 'موض', 'لبس', 'اكسسوار', 'إكسسوار', 'ساعات', 'نضار', 'مجوهرات'],
	beauty: ['beauty', 'makeup', 'skin', 'self-care', 'تجميل', 'ميكب', 'بشر', 'عناية'],
	plants: ['plant', 'garden', 'flower', 'زرع', 'نبات', 'ورد', 'جنين'],
	home: ['home', 'decor', 'house', 'interior', 'بيت', 'ديكور'],
	writing: ['writ', 'journal', 'notebook', 'diary', 'poet', 'كتاب', 'يكتب', 'بتكتب', 'نوت', 'مذكرات', 'شعر'],
	outdoors: ['outdoor', 'camp', 'hik', 'beach', 'nature', 'طبيع', 'بحر', 'تخييم'],
	science: ['science', 'space', 'planet', 'robot', 'experiment', 'puzzle', 'brain', 'علوم', 'فضاء', 'كواكب', 'روبوت', 'ألغاز', 'الغاز', 'ذكاء'],
	toys: ['toy', 'lego', 'board game', 'card game', 'dino', 'لعب', 'ليجو', 'ديناصور'],
	photography: ['photo', 'camera', 'تصوير', 'كاميرا'],
	wellness: ['relax', 'pamper', 'spa day', 'spa night', 'calm', 'sleep', 'stress', 'sick', 'استرخ', 'سبا', 'نوم', 'تعبان', 'عيان'],
	cars: ['car', 'racing', 'formula', 'عربي', 'عربيات', 'سيارات', 'سباق']
};
const WHO_WORDS = {
	partner: ['wife', 'husband', 'girlfriend', 'boyfriend', 'fiance', 'fiancee', 'fiancé', 'partner', 'spouse', 'مراتي', 'جوزي', 'خطيب', 'حبيب', 'زوج'],
	baby: ['newborn', 'baby', 'مولود', 'بيبي', 'رضيع'],
	child: ['son', 'daughter', 'nephew', 'niece', 'kid', 'child', 'boy', 'girl', 'ابني', 'بنتي', 'ابن', 'طفل', 'عيل', 'ولد'],
	parent: ['mom', 'mother', 'dad', 'father', 'grandma', 'grandpa', 'grandmother', 'grandfather', 'grandparent', 'mum', 'aunt', 'auntie', 'uncle', 'خالتي', 'عمتي', 'خالي', 'عمي', 'ماما', 'بابا', 'امي', 'أمي', 'ابويا', 'أبويا', 'جد', 'تيتا'],
	host: ['visit', 'visiting', 'host', 'in-law', 'زيار', 'حما', 'نسايب'],
	colleague: ['colleague', 'boss', 'coworker', 'manager', 'teacher', 'زميل', 'مدير', 'مدرس'],
	friend: ['friend', 'bestie', 'buddy', 'sister', 'brother', 'sibling', 'cousin', 'أختي', 'اختي', 'أخويا', 'اخويا', 'أخي', 'اخي', 'صاحب', 'صديق']
};
const BUDGET_WORDS = { cheap: [0, 500], 'under 500': [0, 500], 'رخيص': [0, 500], fancy: [1500, 99999], luxury: [1500, 99999], 'فخم': [1500, 99999] };

/* Arabic-Indic digits → 0-9 */
const digits = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
/* an English word must start a word ("art" not in "party"), and a person must be the whole word ("son" not in "songs");
   Arabic is matched anywhere, so "بيحب الرسم" finds "رسم" */
const has = (s, w, whole) => (/^[\x20-\x7e]+$/.test(w)
	? new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}${whole ? '(?:s|es)?\\b' : ''}`).test(s)
	: s.includes(w));

export function parse(sentence) {
	const s = digits(String(sentence || '').toLowerCase());
	const out = { interests: [] };
	for (const [id, ws] of Object.entries(WORDS)) if (ws.some((w) => has(s, w))) out.interests.push(id);
	for (const [id, ws] of Object.entries(WHO_WORDS)) if (ws.some((w) => has(s, w, true))) { out.who = id; break; }
	const age = s.match(/(\d{1,2})\s*(?:-?\s*)(?:years?|yrs?|yo|y\/o|سن|سنين|سنة|سنه)/) || s.match(/(?:aged?|turns?|turning|عنده|عمره|سنه|سنها|هيتم|هتتم|تمت|تم)\s*(\d{1,2})\b/);
	if (age) out.age = +age[1];
	if (/month|شهر|شهور/.test(s) && !out.age) out.age = 0;
	const money = s.match(/(\d{3,5})\s*(?:egp|le|pounds?|جنيه|ج)/) || s.match(/(?:under|below|less than|max|up to|budget(?: of| is)?|within|أقل من|تحت|لحد|ميزانية|ميزانيتي)\s*(?:egp|le)?\s*(\d{3,5})/);
	if (money) out.budget = [0, +money[1]];
	const near = s.match(/(?:around|about|approx\.?|roughly|~|حوالي|في حدود)\s*(?:egp|le)?\s*(\d{3,5})/);
	if (near) out.budget = [Math.round(near[1] * 0.7), Math.round(near[1] * 1.3)];
	for (const [w, r] of Object.entries(BUDGET_WORDS)) if (s.includes(w)) out.budget = r;
	if (/surprise|anonym|secret|سر|مفاجأ|مفاجئ/.test(s)) out.secret = true;
	if (/birthday|عيد ميلاد/.test(s)) out.cat = 'birthday';
	if (/get well|sick|hospital|عيان|مستشفى|سلامة/.test(s)) out.cat = 'wellness';
	if (/thank|شكر/.test(s)) out.cat = 'thanks';
	if (/ramadan|eid|iftar|رمضان|العيد|عيد الفطر|عيد الأضحى|فطار|عيدية/.test(s)) out.cat = 'eid';
	return out;
}

/* each product gets points, and the reasons that earned them */
export function suggest(q, limit = 6) {
	const whoCats = WHO.find((w) => w.id === q.who)?.cats || [];
	const scored = PRODUCTS.map((p) => {
		let score = 0;
		const why = [];
		// age is a gate more than a bonus: a robot kit is wrong for a baby however much they "like science"
		if (q.age != null && q.age !== '') {
			const a = +q.age;
			if (a < p.age[0] || a > p.age[1]) score -= 40;
			else { score += 6; why.push(L(`Right for age ${a}`, `مناسبة لسن ${a}`)); }
		}
		const hits = (q.interests || []).filter((i) => p.interests.includes(i));
		if (hits.length) {
			score += hits.length * 14;
			why.push(L('Loves ', 'بيحب ') + hits.map((h) => t(INTERESTS.find((x) => x.id === h).name)).join(L(' & ', ' و')));
		}
		if (q.cat && p.cats.includes(q.cat)) { score += 12; why.push(L('Made for ', 'معمولة لـ') + t(catById(q.cat).name)); }
		const wc = p.cats.filter((c) => whoCats.includes(c));
		if (wc.length) { score += 10 + wc.length * 2; if (!q.cat || !wc.includes(q.cat)) why.push(L('A good fit for ', 'تليق بـ') + t(WHO.find((w) => w.id === q.who).name).toLowerCase()); }
		if (q.budget) {
			const [lo, hi] = q.budget;
			if (p.price <= hi && p.price >= lo) { score += 10; why.push(L('In your budget', 'في الميزانية')); }
			else if (p.price > hi) score -= Math.min(30, ((p.price - hi) / Math.max(hi, 1)) * 30);
			else score -= 3;
		}
		if (q.vibe && p.vibe === q.vibe) { score += 8; why.push(t(VIBES.find((v) => v.id === q.vibe).name) + L(' vibe', '')); }
		if (q.secret && p.vibe === 'sentimental') score += 2;
		if (p.text.length) { score += 1; if (why.length < 4) why.push(L('Can be personalised', 'ممكن تتعمل باسمه')); }
		return { p, score, why };
	});
	scored.sort((a, b) => b.score - a.score || a.p.price - b.p.price);
	const top = scored[0]?.score || 1;
	return scored.slice(0, limit).filter((s) => s.score > -10).map((s) => ({ ...s, match: Math.max(35, Math.min(99, Math.round((s.score / Math.max(top, 1)) * 96))) }));
}

export const budgetText = (b) => (b ? (b[1] >= 99999 ? `${money(b[0])}+` : `≤ ${money(b[1])}`) : '');
