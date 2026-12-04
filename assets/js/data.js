/* The catalogue: who a gift is for (categories), what people are into (interests), and the products.
   Every product carries what the gift finder scores on: categories, an age range, interests, a vibe and a price (EGP).
   Text is { en, ar }; the shell picks the language. */

export const CATEGORIES = [
	{ id: 'couples', emoji: '💞', color: '#ff7aa8', name: { en: 'Couples', ar: 'للحبايب' }, line: { en: 'For the one who gets you', ar: 'للي فاهمك من غير كلام' } },
	{ id: 'kids', emoji: '🧸', color: '#fdc830', name: { en: 'Kids', ar: 'للأطفال' }, line: { en: 'Big smiles, small hands', ar: 'ضحكة كبيرة وإيدين صغيرة' } },
	{ id: 'family', emoji: '🏡', color: '#a3ff6a', name: { en: 'Family visit', ar: 'زيارة عائلية' }, line: { en: 'Never walk in empty-handed', ar: 'متدخلش إيدك فاضية' } },
	{ id: 'friends', emoji: '🤝', color: '#8fd1ef', name: { en: 'Friends', ar: 'للصحاب' }, line: { en: 'For your favourite people', ar: 'لأقرب الناس ليك' } },
	{ id: 'birthday', emoji: '🎂', color: '#a85ff7', name: { en: 'Birthday', ar: 'عيد ميلاد' }, line: { en: 'Another trip around the sun', ar: 'سنة جديدة وفرحة جديدة' } },
	{ id: 'baby', emoji: '🍼', color: '#ffc9a8', name: { en: 'New baby', ar: 'مولود جديد' }, line: { en: 'Welcome to the world', ar: 'نورت الدنيا' } },
	{ id: 'thanks', emoji: '🙏', color: '#f5f1e9', name: { en: 'Thank you', ar: 'شكراً' }, line: { en: 'Say it with something', ar: 'قولها بهدية' } },
	{ id: 'wellness', emoji: '🌿', color: '#7fd8b0', name: { en: 'Get well', ar: 'ألف سلامة' }, line: { en: 'Feel better soon', ar: 'تقوم بالسلامة' } }
];

export const INTERESTS = [
	['tech', '💻', 'Tech', 'تكنولوجيا'], ['gaming', '🎮', 'Gaming', 'ألعاب فيديو'], ['reading', '📚', 'Reading', 'قراية'],
	['art', '🎨', 'Art & crafts', 'رسم وفنون'], ['music', '🎧', 'Music', 'مزيكا'], ['cooking', '🍳', 'Cooking & food', 'طبخ وأكل'],
	['coffee', '☕', 'Coffee & tea', 'قهوة وشاي'], ['fitness', '🏋️', 'Sports & fitness', 'رياضة'], ['travel', '✈️', 'Travel', 'سفر'],
	['fashion', '👗', 'Fashion', 'موضة'], ['beauty', '💄', 'Beauty & care', 'عناية وجمال'], ['plants', '🪴', 'Plants', 'زرع'],
	['home', '🛋️', 'Home & decor', 'ديكور وبيت'], ['movies', '🎬', 'Movies', 'أفلام'], ['outdoors', '⛺', 'Outdoors', 'خروجات وطبيعة'],
	['science', '🔭', 'Science & space', 'علوم وفضاء'], ['toys', '🧩', 'Toys & puzzles', 'ألعاب وألغاز'], ['photography', '📷', 'Photography', 'تصوير'],
	['wellness', '🧘', 'Wellness', 'راحة واسترخاء'], ['animals', '🦖', 'Animals & dinos', 'حيوانات وديناصورات']
].map(([id, emoji, en, ar]) => ({ id, emoji, name: { en, ar } }));

export const VIBES = [
	{ id: 'sentimental', emoji: '🥹', name: { en: 'Sentimental', ar: 'تلمس القلب' } },
	{ id: 'fun', emoji: '🤪', name: { en: 'Fun', ar: 'تضحّك' } },
	{ id: 'practical', emoji: '🧰', name: { en: 'Practical', ar: 'مفيدة' } },
	{ id: 'luxury', emoji: '✨', name: { en: 'Fancy', ar: 'فخمة' } }
];

/* opts: choices that change the product (price delta in EGP); text: things we print, engrave or embroider */
export const PRODUCTS = [
	{ id: 'starmap', emoji: '🌌', bg: '#1d2440', price: 650, cats: ['couples'], age: [16, 99], interests: ['art', 'home', 'science'], vibe: 'sentimental',
		name: { en: 'The night we met — star map', ar: 'خريطة نجوم ليلة ما اتقابلنا' },
		desc: { en: 'The exact sky over your city on the date that mattered, printed on cotton paper and framed.', ar: 'السما بالظبط فوق مدينتكم في اليوم اللي فرق معاكم، مطبوعة على ورق قطن ومتبروزة.' },
		opts: [{ id: 'size', name: { en: 'Size', ar: 'المقاس' }, values: [['A4', 0], ['A3', 180]] }, { id: 'frame', name: { en: 'Frame', ar: 'البرواز' }, values: [['Black', 0], ['Oak', 90], ['Gold', 140]] }],
		text: [{ id: 'date', name: { en: 'The date', ar: 'التاريخ' }, ph: '13 · 07 · 2019' }, { id: 'place', name: { en: 'The place', ar: 'المكان' }, ph: 'Alexandria' }, { id: 'caption', name: { en: 'A line under it', ar: 'جملة تحتها' }, ph: { en: 'Where it all began', ar: 'هنا بدأت الحكاية' } }] },
	{ id: 'datejar', emoji: '🫙', bg: '#ff7aa8', price: 380, cats: ['couples', 'friends'], age: [18, 99], interests: ['cooking', 'movies', 'travel', 'outdoors'], vibe: 'fun',
		name: { en: 'Date-night jar · 52 ideas', ar: 'برطمان خروجات · ٥٢ فكرة' },
		desc: { en: 'A whole year of dates folded into little scrolls — pull one out every Friday.', ar: 'سنة كاملة من الخروجات في ورق صغير ملفوف — اسحبوا واحدة كل جمعة.' },
		opts: [{ id: 'mix', name: { en: 'Mix', ar: 'النوع' }, values: [['Cosy at home', 0], ['Out & about', 0], ['Half & half', 0]] }],
		text: [{ id: 'label', name: { en: 'Name on the jar', ar: 'الاسم على البرطمان' }, ph: { en: 'Sara & Omar', ar: 'سارة وعمر' } }] },
	{ id: 'bracelets', emoji: '💫', bg: '#a85ff7', price: 890, cats: ['couples'], age: [14, 99], interests: ['fashion'], vibe: 'sentimental',
		name: { en: 'Matching engraved bracelets', ar: 'أساور متشابهة محفورة' },
		desc: { en: 'Two sterling-silver bracelets, one secret engraved on the inside of each.', ar: 'أسورتين فضة، وسر صغير محفور من جوه كل واحدة.' },
		opts: [{ id: 'metal', name: { en: 'Metal', ar: 'المعدن' }, values: [['Silver', 0], ['Rose gold', 220], ['Gold plated', 260]] }],
		text: [{ id: 'his', name: { en: 'Engraving #1', ar: 'الحفر ١' }, ph: { en: 'Forever', ar: 'للأبد' } }, { id: 'hers', name: { en: 'Engraving #2', ar: 'الحفر ٢' }, ph: { en: 'Always', ar: 'دايماً' } }] },
	{ id: 'instant', emoji: '📸', bg: '#a3ff6a', price: 3200, cats: ['couples', 'friends', 'birthday'], age: [10, 99], interests: ['photography', 'travel', 'art'], vibe: 'fun',
		name: { en: 'Instant camera kit', ar: 'كاميرا فورية بالطقم' },
		desc: { en: 'Camera, 40 shots, a mini album and washi tape. Memories you can hold.', ar: 'كاميرا و٤٠ صورة وألبوم صغير وشريط لاصق ملون. ذكريات تتمسك باليد.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Mint', 0], ['Lilac', 0], ['Black', 0]] }, { id: 'film', name: { en: 'Film', ar: 'الأفلام' }, values: [['40 shots', 0], ['80 shots', 420]] }], text: [] },
	{ id: 'openwhen', emoji: '💌', bg: '#f5f1e9', price: 290, cats: ['couples', 'friends'], age: [12, 99], interests: ['reading'], vibe: 'sentimental',
		name: { en: '“Open when…” letters', ar: 'جوابات «افتحه لما…»' },
		desc: { en: 'Eight sealed envelopes for eight moments: when you miss me, when you can’t sleep, when you win…', ar: 'تمن جوابات متقفلة لتمن لحظات: لما توحشني، لما متعرفش تنام، لما تكسب…' },
		opts: [{ id: 'count', name: { en: 'Envelopes', ar: 'عدد الجوابات' }, values: [['8', 0], ['12', 110]] }],
		text: [{ id: 'first', name: { en: 'Your first letter', ar: 'أول جواب' }, ph: { en: 'Open when you miss me…', ar: 'افتحه لما أوحشك…' }, long: true }] },
	{ id: 'fondue', emoji: '🫕', bg: '#ffc9a8', price: 1150, cats: ['couples', 'family'], age: [18, 99], interests: ['cooking'], vibe: 'fun',
		name: { en: 'Chocolate fondue for two', ar: 'فوندو شوكولاتة لاتنين' },
		desc: { en: 'Ceramic pot, Belgian chocolate, forks and a box of things to dip.', ar: 'حلة سيراميك وشوكولاتة بلجيكي وشوك وعلبة حاجات تتغمس.' },
		opts: [{ id: 'choc', name: { en: 'Chocolate', ar: 'الشوكولاتة' }, values: [['Dark', 0], ['Milk', 0], ['Both', 120]] }], text: [] },
	{ id: 'spa2', emoji: '🛁', bg: '#7fd8b0', price: 1400, cats: ['couples', 'wellness'], age: [18, 99], interests: ['wellness', 'beauty'], vibe: 'luxury',
		name: { en: 'Spa night for two', ar: 'ليلة سبا لاتنين' },
		desc: { en: 'Bath salts, oils, face masks, two robes and a playlist card.', ar: 'أملاح حمام وزيوت وماسكات وروبين وكارت عليه بلاي ليست.' },
		opts: [{ id: 'scent', name: { en: 'Scent', ar: 'الريحة' }, values: [['Lavender', 0], ['Rose', 0], ['Eucalyptus', 0]] }],
		text: [{ id: 'robes', name: { en: 'Initials on the robes', ar: 'الحروف على الروب' }, ph: 'S · O' }] },
	{ id: 'robot', emoji: '🤖', bg: '#a3ff6a', price: 950, cats: ['kids', 'birthday'], age: [7, 14], interests: ['science', 'tech', 'toys'], vibe: 'fun',
		name: { en: 'Build-a-robot STEM kit', ar: 'طقم تركيب روبوت' },
		desc: { en: 'A little robot they build, wire and program themselves — with a picture guide.', ar: 'روبوت صغير يركبه ويوصله ويبرمجه بنفسه — مع كتيب بالصور.' },
		opts: [{ id: 'level', name: { en: 'Level', ar: 'المستوى' }, values: [['Starter (7+)', 0], ['Explorer (10+)', 350]] }],
		text: [{ id: 'name', name: { en: 'Robot’s name sticker', ar: 'اسم الروبوت' }, ph: { en: 'Bolt', ar: 'بُرغي' } }] },
	{ id: 'storybook', emoji: '📖', bg: '#fdc830', price: 520, cats: ['kids', 'baby', 'birthday'], age: [1, 9], interests: ['reading', 'animals'], vibe: 'sentimental',
		name: { en: 'A storybook where they’re the hero', ar: 'قصة هو بطلها' },
		desc: { en: 'Hardcover, illustrated, with their name and look woven into every page.', ar: 'غلاف مقوى ورسومات، واسمه وشكله في كل صفحة.' },
		opts: [{ id: 'story', name: { en: 'Story', ar: 'الحكاية' }, values: [['Space adventure', 0], ['Under the sea', 0], ['The lost dinosaur', 0]] }, { id: 'lang', name: { en: 'Language', ar: 'اللغة' }, values: [['Arabic', 0], ['English', 0]] }],
		text: [{ id: 'child', name: { en: 'Child’s name', ar: 'اسم الطفل' }, ph: { en: 'Fahd', ar: 'فهد' } }, { id: 'dedication', name: { en: 'Dedication', ar: 'إهداء' }, ph: { en: 'For our little explorer', ar: 'لمستكشفنا الصغير' }, long: true }] },
	{ id: 'planets', emoji: '🪐', bg: '#1d2440', price: 340, cats: ['kids'], age: [3, 12], interests: ['science', 'home'], vibe: 'fun',
		name: { en: 'Glow-in-the-dark solar system', ar: 'مجموعة شمسية بتنور في الضلمة' },
		desc: { en: 'Nine planets and 200 stars for the ceiling. Bedtime, but cosmic.', ar: 'تسع كواكب و٢٠٠ نجمة للسقف. نوم بس فضائي.' }, opts: [], text: [] },
	{ id: 'artcase', emoji: '🖍️', bg: '#ff7aa8', price: 610, cats: ['kids', 'friends', 'birthday'], age: [5, 99], interests: ['art'], vibe: 'practical',
		name: { en: 'Art studio in a case', ar: 'مرسم في شنطة' },
		desc: { en: '120 pieces: watercolours, pencils, pastels and a sketchbook, in a case that clicks shut.', ar: '١٢٠ قطعة: ألوان مية وأقلام وباستيل وكراسة رسم، في شنطة بتتقفل.' },
		opts: [], text: [{ id: 'name', name: { en: 'Name on the case', ar: 'الاسم على الشنطة' }, ph: { en: 'Mariam', ar: 'مريم' } }] },
	{ id: 'dino', emoji: '🦖', bg: '#7fd8b0', price: 420, cats: ['kids', 'baby'], age: [0, 8], interests: ['toys', 'animals'], vibe: 'sentimental',
		name: { en: 'Plush dino, name embroidered', ar: 'ديناصور قطيفة باسمه' },
		desc: { en: 'Soft, huggable and safe from day one — with their name stitched on its tummy.', ar: 'طري وآمن من أول يوم — واسمه متطرز على بطنه.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Green', 0], ['Lilac', 0], ['Blue', 0]] }],
		text: [{ id: 'name', name: { en: 'Name to embroider', ar: 'الاسم للتطريز' }, ph: { en: 'Abdulrahman', ar: 'عبدالرحمن' } }] },
	{ id: 'chef', emoji: '👩‍🍳', bg: '#ffc9a8', price: 560, cats: ['kids'], age: [5, 12], interests: ['cooking'], vibe: 'practical',
		name: { en: 'Little chef set', ar: 'طقم الشيف الصغير' },
		desc: { en: 'Real, kid-safe tools, an apron and a recipe book they can actually cook from.', ar: 'أدوات حقيقية آمنة للأطفال ومريلة وكتاب وصفات يقدر يطبخ منه بجد.' },
		opts: [], text: [{ id: 'apron', name: { en: 'Name on the apron', ar: 'الاسم على المريلة' }, ph: { en: 'Chef Laila', ar: 'الشيف ليلى' } }] },
	{ id: 'city', emoji: '🏙️', bg: '#8fd1ef', price: 1250, cats: ['kids', 'birthday'], age: [6, 14], interests: ['toys'], vibe: 'fun',
		name: { en: 'City builder · 500 bricks', ar: 'ابني مدينتك · ٥٠٠ قطعة' },
		desc: { en: 'A bakery, a fire station and a tram that really rolls.', ar: 'مخبز ومطافي وترام بيمشي بجد.' }, opts: [], text: [] },
	{ id: 'dates', emoji: '🌴', bg: '#e9c995', price: 780, cats: ['family', 'thanks'], age: [18, 99], interests: ['cooking'], vibe: 'practical',
		name: { en: 'Premium dates & nuts tray', ar: 'صينية تمر ومكسرات فاخرة' },
		desc: { en: 'Stuffed Medjool, Siwa dates and roasted nuts on a wooden tray they’ll keep.', ar: 'تمر مجدول محشي وتمر سيوي ومكسرات محمصة على صينية خشب تفضل معاهم.' },
		opts: [{ id: 'size', name: { en: 'Tray', ar: 'الصينية' }, values: [['Medium', 0], ['Large', 340]] }], text: [] },
	{ id: 'sweets', emoji: '🍯', bg: '#fdc830', price: 650, cats: ['family', 'thanks', 'birthday'], age: [5, 99], interests: ['cooking'], vibe: 'luxury',
		name: { en: 'Baklava & kunafa box', ar: 'علبة بقلاوة وكنافة' },
		desc: { en: 'Baked the morning it leaves us, in a box nice enough to bring to anyone’s mother.', ar: 'متخبوزة الصبح قبل ما تخرج من عندنا، في علبة تليق بأي زيارة.' },
		opts: [{ id: 'weight', name: { en: 'Weight', ar: 'الوزن' }, values: [['1 kg', 0], ['2 kg', 560]] }], text: [] },
	{ id: 'coffeeset', emoji: '🫖', bg: '#a85ff7', price: 1350, cats: ['family', 'thanks'], age: [25, 99], interests: ['coffee', 'home'], vibe: 'luxury',
		name: { en: 'Brass Arabic coffee set', ar: 'طقم قهوة عربي نحاس' },
		desc: { en: 'A dallah, six cups and a bag of cardamom coffee, all in a lined box.', ar: 'دلة وست فناجين وكيس قهوة بالهيل، في علبة مبطنة.' }, opts: [], text: [] },
	{ id: 'candles', emoji: '🕯️', bg: '#f5f1e9', price: 450, cats: ['family', 'thanks', 'wellness', 'friends'], age: [16, 99], interests: ['home', 'wellness'], vibe: 'practical',
		name: { en: 'Scented candle trio', ar: 'تلات شمعات معطرة' },
		desc: { en: 'Oud, jasmine and fig — hand-poured soy wax, 40 hours each.', ar: 'عود وياسمين وتين — شمع صويا مصبوب باليد، ٤٠ ساعة لكل واحدة.' }, opts: [], text: [] },
	{ id: 'board', emoji: '🪵', bg: '#e9c995', price: 720, cats: ['family', 'thanks'], age: [20, 99], interests: ['home', 'cooking'], vibe: 'sentimental',
		name: { en: 'Olive-wood board, family name', ar: 'لوح زيتون باسم العيلة' },
		desc: { en: 'A serving board cut from one piece of olive wood, their family name burnt in.', ar: 'لوح تقديم من حتة خشب زيتون واحدة، واسم العيلة محروق عليه.' },
		opts: [], text: [{ id: 'family', name: { en: 'Family name', ar: 'اسم العيلة' }, ph: { en: 'The Bilals · est. 2014', ar: 'عيلة بلال · من ٢٠١٤' } }] },
	{ id: 'herbs', emoji: '🪴', bg: '#a3ff6a', price: 390, cats: ['family', 'wellness', 'friends'], age: [10, 99], interests: ['plants', 'cooking'], vibe: 'practical',
		name: { en: 'Kitchen herb garden', ar: 'جنينة أعشاب للمطبخ' },
		desc: { en: 'Basil, mint and parsley in three ceramic pots. Just add water and a window.', ar: 'ريحان ونعناع وبقدونس في تلات أصص. محتاجة مية وشباك بس.' }, opts: [], text: [] },
	{ id: 'gamenight', emoji: '🎲', bg: '#8fd1ef', price: 840, cats: ['family', 'kids', 'friends'], age: [8, 99], interests: ['toys', 'gaming'], vibe: 'fun',
		name: { en: 'Game-night bundle', ar: 'شنطة سهرة ألعاب' },
		desc: { en: 'Three board games everyone from 8 to 80 can play, plus a snack bowl.', ar: 'تلات ألعاب يلعبها الكل من ٨ لـ٨٠، وطبق تسالي.' }, opts: [], text: [] },
	{ id: 'beans', emoji: '☕', bg: '#e9c995', price: 520, cats: ['friends', 'thanks', 'birthday'], age: [16, 99], interests: ['coffee'], vibe: 'practical',
		name: { en: 'Specialty coffee tasting box', ar: 'بوكس تذوق قهوة مختصة' },
		desc: { en: 'Four single-origin roasts with tasting notes and a pour-over cone.', ar: 'أربع أنواع بن من مصادر مختلفة، مع ورقة تذوق وقمع تقطير.' },
		opts: [{ id: 'grind', name: { en: 'Grind', ar: 'الطحنة' }, values: [['Whole bean', 0], ['Filter', 0], ['Espresso', 0]] }], text: [] },
	{ id: 'keyboard', emoji: '⌨️', bg: '#1d2440', price: 2400, cats: ['friends', 'birthday'], age: [12, 99], interests: ['tech', 'gaming'], vibe: 'luxury',
		name: { en: 'Retro mechanical keyboard', ar: 'كيبورد ميكانيكي ريترو' },
		desc: { en: 'Round typewriter keys, hot-swap switches and that satisfying clack.', ar: 'زراير مدورة زي الآلة الكاتبة، وصوت الكليك اللي بيريح.' },
		opts: [{ id: 'layout', name: { en: 'Layout', ar: 'اللغة' }, values: [['English', 0], ['Arabic / English', 150]] }, { id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Cream', 0], ['Olive', 0], ['Black', 0]] }],
		text: [{ id: 'key', name: { en: 'One custom keycap', ar: 'زرار مخصوص' }, ph: '♥' }] },
	{ id: 'speaker', emoji: '📻', bg: '#ff7aa8', price: 1650, cats: ['friends', 'birthday', 'couples'], age: [12, 99], interests: ['music', 'tech'], vibe: 'fun',
		name: { en: 'Record-player speaker', ar: 'سماعة على شكل جرامافون' },
		desc: { en: 'A Bluetooth speaker dressed as a turntable — the platter spins while it plays.', ar: 'سماعة بلوتوث على شكل جرامافون — الأسطوانة بتلف وهي شغالة.' }, opts: [], text: [] },
	{ id: 'books', emoji: '📚', bg: '#f5f1e9', price: 1100, cats: ['friends', 'birthday'], age: [12, 99], interests: ['reading'], vibe: 'sentimental',
		name: { en: 'Book club · 3 months', ar: 'نادي كتاب · ٣ شهور' },
		desc: { en: 'A hand-picked novel every month, wrapped, with a bookmark and a little treat.', ar: 'رواية مختارة كل شهر، متغلفة، مع فاصل وحاجة حلوة.' },
		opts: [{ id: 'genre', name: { en: 'Taste', ar: 'النوع' }, values: [['Arabic novels', 0], ['Mystery', 0], ['Fantasy', 0], ['Surprise me', 0]] }], text: [] },
	{ id: 'yoga', emoji: '🧘', bg: '#7fd8b0', price: 690, cats: ['wellness', 'friends'], age: [14, 99], interests: ['fitness', 'wellness'], vibe: 'practical',
		name: { en: 'Yoga & recovery kit', ar: 'طقم يوجا واستشفاء' },
		desc: { en: 'Cork block, strap, massage ball and a 30-day stretch card.', ar: 'بلوك فلين وحزام وكورة مساج وكارت إطالات لـ٣٠ يوم.' }, opts: [], text: [] },
	{ id: 'scratchmap', emoji: '🗺️', bg: '#fdc830', price: 430, cats: ['friends', 'couples'], age: [10, 99], interests: ['travel', 'home'], vibe: 'fun',
		name: { en: 'Scratch-off travel map', ar: 'خريطة سفر بتتخربش' },
		desc: { en: 'Scratch the gold off every country you’ve been to. Comes in a tube.', ar: 'اخربش الدهب من على كل بلد زرتها. جاية في أنبوبة.' }, opts: [], text: [] },
	{ id: 'keepsake', emoji: '👣', bg: '#ffc9a8', price: 560, cats: ['baby'], age: [0, 1], interests: ['art'], vibe: 'sentimental',
		name: { en: 'Newborn keepsake box', ar: 'صندوق ذكريات المولود' },
		desc: { en: 'Clay hand- and footprint kit, a first-curl envelope and a growth journal.', ar: 'طقم صلصال لطبعة الإيد والرجل، وظرف لأول خصلة شعر، ودفتر نمو.' },
		opts: [], text: [{ id: 'baby', name: { en: 'Baby’s name', ar: 'اسم البيبي' }, ph: { en: 'Fahd', ar: 'فهد' } }, { id: 'born', name: { en: 'Birth date', ar: 'تاريخ الميلاد' }, ph: '04 · 12 · 2026' }] },
	{ id: 'babybundle', emoji: '🧺', bg: '#f5f1e9', price: 980, cats: ['baby'], age: [0, 2], interests: ['fashion'], vibe: 'practical',
		name: { en: 'Organic cotton baby bundle', ar: 'طقم بيبي قطن عضوي' },
		desc: { en: 'Swaddle, two onesies, a beanie and socks — softest thing you’ll ever touch.', ar: 'لفة وبادي اتنين وطاقية وشراب — أنعم حاجة هتلمسها.' },
		opts: [{ id: 'size', name: { en: 'Size', ar: 'المقاس' }, values: [['0–3 months', 0], ['3–6 months', 0], ['6–12 months', 0]] }], text: [] },
	{ id: 'mobile', emoji: '🎠', bg: '#8fd1ef', price: 720, cats: ['baby'], age: [0, 2], interests: ['music', 'toys'], vibe: 'sentimental',
		name: { en: 'Musical cloud mobile', ar: 'موبايل سحاب بمزيكا' },
		desc: { en: 'Felt clouds and stars that turn slowly to a lullaby.', ar: 'سحاب ونجوم من اللباد بتلف براحة على تهويدة.' }, opts: [], text: [] },
	{ id: 'getwell', emoji: '🧸', bg: '#7fd8b0', price: 850, cats: ['wellness'], age: [5, 99], interests: ['wellness', 'reading'], vibe: 'sentimental',
		name: { en: 'Get-well comfort basket', ar: 'سلة ألف سلامة' },
		desc: { en: 'Herbal teas, honey, fuzzy socks, a puzzle book and a little bear.', ar: 'أعشاب وعسل وشراب صوف وكتاب ألغاز ودبدوب صغير.' }, opts: [], text: [] },
	{ id: 'blanket', emoji: '🛌', bg: '#a85ff7', price: 1900, cats: ['wellness', 'couples'], age: [12, 99], interests: ['wellness', 'home'], vibe: 'luxury',
		name: { en: 'Weighted blanket', ar: 'بطانية تقيلة للنوم' },
		desc: { en: 'Seven kilos of calm. Like a hug that lasts all night.', ar: 'سبعة كيلو هدوء. زي حضن طول الليل.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Sage', 0], ['Charcoal', 0], ['Cream', 0]] }], text: [] },
	{ id: 'cakekit', emoji: '🧁', bg: '#ff7aa8', price: 480, cats: ['birthday', 'kids'], age: [4, 99], interests: ['cooking'], vibe: 'fun',
		name: { en: 'Bake-your-own cake kit', ar: 'طقم اعمل التورتة بنفسك' },
		desc: { en: 'Pre-measured mix, sprinkles, candles and a topper with their name.', ar: 'خلطة متوزنة ورشة ملونة وشمع وتوبر باسمه.' },
		opts: [{ id: 'flavor', name: { en: 'Flavour', ar: 'الطعم' }, values: [['Chocolate', 0], ['Vanilla', 0], ['Red velvet', 40]] }],
		text: [{ id: 'topper', name: { en: 'Topper text', ar: 'الكلام على التوبر' }, ph: { en: 'Happy 8th, Yusuf!', ar: 'كل سنة وانت طيب يا يوسف' } }] },
	{ id: 'gamercrate', emoji: '🕹️', bg: '#a3ff6a', price: 620, cats: ['birthday', 'friends'], age: [10, 40], interests: ['gaming'], vibe: 'fun',
		name: { en: 'Gamer snack crate', ar: 'صندوق سناكس الجيمرز' },
		desc: { en: 'Snacks from six countries, energy drinks, a pixel mug and a store gift card.', ar: 'سناكس من ست دول ومشروبات طاقة ومج بكسل وكارت شحن.' }, opts: [], text: [] }
];

/* added to any gift, chosen at checkout */
export const ADDONS = [
	{ id: 'flowers', emoji: '💐', price: 350, name: { en: 'Fresh flowers', ar: 'ورد طبيعي' } },
	{ id: 'balloons', emoji: '🎈', price: 220, name: { en: 'Balloon bunch', ar: 'بلالين' } },
	{ id: 'chocs', emoji: '🍫', price: 260, name: { en: 'Chocolate box', ar: 'علبة شوكولاتة' } },
	{ id: 'teddy', emoji: '🧸', price: 300, name: { en: 'Little teddy', ar: 'دبدوب صغير' } },
	{ id: 'confetti', emoji: '🎊', price: 60, name: { en: 'Confetti pop inside', ar: 'كونفيتي جوه البوكس' } }
];

/* how the box itself looks */
export const WRAPS = [
	{ id: 'kraft', price: 0, a: '#c9a57a', b: '#8a6a45', name: { en: 'Kraft & twine', ar: 'ورق كرافت ودوبارة' } },
	{ id: 'midnight', price: 60, a: '#0f0f0f', b: '#a3ff6a', name: { en: 'Midnight & lime', ar: 'أسود وليموني' } },
	{ id: 'lavender', price: 60, a: '#a85ff7', b: '#f5f1e9', name: { en: 'Lavender pleat', ar: 'بنفسجي مكسّر' } },
	{ id: 'blush', price: 60, a: '#ff7aa8', b: '#fffdf8', name: { en: 'Blush & cream', ar: 'بمبي وكريمي' } },
	{ id: 'clear', price: 120, a: '#d8f3ff', b: '#ff7aa8', name: { en: 'Clear bubble box', ar: 'بوكس شفاف بفقاعة' } }
];

/* the card that rides on top: paper, ink colour and tape */
export const CARDS = [
	{ id: 'note', name: { en: 'Taped note', ar: 'ورقة بلزق' } },
	{ id: 'love', name: { en: 'Love letter', ar: 'جواب حب' } },
	{ id: 'doodle', name: { en: 'Kids doodle', ar: 'شخابيط أطفال' } },
	{ id: 'night', name: { en: 'Midnight', ar: 'نص الليل' } },
	{ id: 'botanic', name: { en: 'Botanical', ar: 'ورق شجر' } }
];

export const FONTS = [
	{ id: 'hand', name: { en: 'Handwritten', ar: 'خط إيد' } },
	{ id: 'clean', name: { en: 'Clean', ar: 'بسيط' } },
	{ id: 'script', name: { en: 'Fancy', ar: 'مزخرف' } }
];

/* how it gets there */
export const DELIVERY = [
	{ id: 'surprise', emoji: '🎁', fee: 60, name: { en: 'Surprise them', ar: 'فاجئه' }, line: { en: 'We deliver straight to them — you can stay anonymous.', ar: 'بنوصلها ليه على طول — وممكن متقولش انت مين.' } },
	{ id: 'self', emoji: '📦', fee: 50, name: { en: 'Send it to me, wrapped', ar: 'ابعتها لي متغلفة' }, line: { en: 'Arrives at your door gift-ready, so you hand it over yourself.', ar: 'توصلك جاهزة ومتغلفة، وانت اللي تديها بإيدك.' } },
	{ id: 'pickup', emoji: '🏪', fee: 0, name: { en: 'I’ll pick it up', ar: 'هعدي آخدها' }, line: { en: 'Collect it wrapped from our studio, ready in 24 hours.', ar: 'استلمها متغلفة من عندنا بعد ٢٤ ساعة.' } }
];

export const CITIES = [
	['Cairo', 'القاهرة'], ['Giza', 'الجيزة'], ['Alexandria', 'الإسكندرية'], ['Mansoura', 'المنصورة'], ['Tanta', 'طنطا'],
	['Zagazig', 'الزقازيق'], ['Ismailia', 'الإسماعيلية'], ['Port Said', 'بورسعيد'], ['Suez', 'السويس'], ['Asyut', 'أسيوط'], ['Luxor', 'الأقصر'], ['Aswan', 'أسوان'], ['Hurghada', 'الغردقة']
].map(([en, ar]) => ({ id: en, name: { en, ar } }));

/* card messages the envelope on the home page reads out */
export const SAMPLE_NOTES = [
	{ en: 'You make ordinary Tuesdays feel like a holiday. ♥', ar: 'انت بتخلي التلات العادي شبه العيد. ♥', by: { en: 'someone who notices', ar: 'حد واخد باله' }, card: 'love' },
	{ en: 'Happy 8th birthday, space captain! 🚀', ar: 'كل سنة وانت طيب يا كابتن الفضاء! 🚀', by: { en: 'Uncle Sameh', ar: 'عمو سامح' }, card: 'doodle' },
	{ en: 'Thank you for always opening your door to us.', ar: 'شكراً إن بابكم دايماً مفتوح لينا.', by: { en: 'the whole family', ar: 'العيلة كلها' }, card: 'botanic' },
	{ en: 'Guess who? Hint: I still owe you a coffee.', ar: 'خمن مين؟ تلميح: لسه عليا ليك قهوة.', by: { en: 'a secret admirer ✦', ar: 'معجب سري ✦' }, card: 'night' },
	{ en: 'Get well soon — the office is too quiet without you.', ar: 'تقوم بالسلامة — المكتب هادي أوي من غيرك.', by: { en: 'Team 3B', ar: 'فريق ٣ب' }, card: 'note' }
];

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const catById = (id) => CATEGORIES.find((c) => c.id === id);
