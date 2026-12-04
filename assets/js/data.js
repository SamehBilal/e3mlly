/* The catalogue: who a gift is for (moments), what people are into (interests), and the products.
   Products are real, branded items. Prices are approximate Egyptian retail prices (EGP) for this prototype.
   Photos come from Wikimedia Commons under free licences (credited per product in `photo`) and are saved in
   assets/img/ by tools/fetch-photos.mjs; swap in your own product shots any time.
   The gift finder scores on: cats, age, interests, vibe and price. Text is { en, ar }. */

export const CATEGORIES = [
	{ id: 'couples', icon: 'hearts', color: '#ffd9d2', name: { en: 'Couples', ar: 'للحبايب' }, line: { en: 'For the one who gets you', ar: 'للي فاهمك من غير كلام' }, cover: 'pandora' },
	{ id: 'kids', icon: 'teddy', color: '#ffe9a8', name: { en: 'Kids', ar: 'للأطفال' }, line: { en: 'Big smiles, small hands', ar: 'ضحكة كبيرة وإيدين صغيرة' }, cover: 'hotwheels' },
	{ id: 'family', icon: 'house', color: '#dde8d5', name: { en: 'Family visit', ar: 'زيارة عائلية' }, line: { en: 'Never walk in empty-handed', ar: 'متدخلش إيدك فاضية' }, cover: 'dates' },
	{ id: 'friends', icon: 'cheers', color: '#d8e6f5', name: { en: 'Friends', ar: 'للصحاب' }, line: { en: 'For your favourite people', ar: 'لأقرب الناس ليك' }, cover: 'jbl' },
	{ id: 'birthday', icon: 'cake', color: '#efe6f7', name: { en: 'Birthday', ar: 'عيد ميلاد' }, line: { en: 'Another trip around the sun', ar: 'سنة جديدة وفرحة جديدة' }, cover: 'instax' },
	{ id: 'baby', icon: 'bottle', color: '#ffe3cc', name: { en: 'New baby', ar: 'مولود جديد' }, line: { en: 'Welcome to the world', ar: 'نورت الدنيا' }, cover: 'booties' },
	{ id: 'eid', icon: 'moon', color: '#f3e3c3', name: { en: 'Ramadan & Eid', ar: 'رمضان والعيد' }, line: { en: 'Light up the season', ar: 'نوّر الموسم' }, cover: 'fanous' },
	{ id: 'thanks', icon: 'flower', color: '#e9e2d4', name: { en: 'Thank you', ar: 'شكراً' }, line: { en: 'Say it with something', ar: 'قولها بهدية' }, cover: 'godiva' },
	{ id: 'wellness', icon: 'leaf', color: '#d7efe6', name: { en: 'Get well', ar: 'ألف سلامة' }, line: { en: 'Feel better soon', ar: 'تقوم بالسلامة' }, cover: 'lush' }
];

export const INTERESTS = [
	['tech', 'laptop', 'Tech', 'تكنولوجيا'], ['gaming', 'gamepad', 'Gaming', 'ألعاب فيديو'], ['reading', 'book', 'Reading', 'قراية'],
	['art', 'palette', 'Art & crafts', 'رسم وفنون'], ['music', 'headphones', 'Music', 'مزيكا'], ['cooking', 'chocolate', 'Food & sweets', 'أكل وحلويات'],
	['coffee', 'coffee', 'Coffee & tea', 'قهوة وشاي'], ['fitness', 'sneaker', 'Sports & fitness', 'رياضة'], ['travel', 'plane', 'Travel', 'سفر'],
	['fashion', 'ring', 'Fashion & jewellery', 'موضة ومجوهرات'], ['beauty', 'bath', 'Beauty & care', 'عناية وجمال'], ['plants', 'plant', 'Plants', 'زرع'],
	['home', 'sofa', 'Home & decor', 'ديكور وبيت'], ['writing', 'pen', 'Writing & journaling', 'كتابة'], ['outdoors', 'tent', 'Outdoors', 'خروجات وطبيعة'],
	['science', 'telescope', 'Science & puzzles', 'علوم وألغاز'], ['toys', 'puzzle', 'Toys', 'ألعاب'], ['photography', 'camera', 'Photography', 'تصوير'],
	['wellness', 'lotus', 'Wellness', 'راحة واسترخاء'], ['cars', 'car', 'Cars', 'عربيات']
].map(([id, icon, en, ar]) => ({ id, icon, name: { en, ar } }));

export const VIBES = [
	{ id: 'sentimental', icon: 'heart', name: { en: 'Sentimental', ar: 'تلمس القلب' } },
	{ id: 'fun', icon: 'smile', name: { en: 'Fun', ar: 'تضحّك' } },
	{ id: 'practical', icon: 'tools', name: { en: 'Practical', ar: 'مفيدة' } },
	{ id: 'luxury', icon: 'diamond', name: { en: 'Fancy', ar: 'فخمة' } }
];

const c = (file, by, lic) => ({ file, by, lic });

/* opts: choices that change the product (price delta in EGP); text: what we engrave, emboss or embroider */
export const PRODUCTS = [
	{ id: 'instax', brand: 'Fujifilm', icon: 'camera', bg: '#e9e2f3', price: 5499, cats: ['couples', 'friends', 'birthday'], age: [10, 99], interests: ['photography', 'travel', 'art'], vibe: 'fun',
		name: { en: 'Instax Mini 12 instant camera', ar: 'كاميرا إنستاكس ميني ١٢' },
		desc: { en: 'Point, shoot, and the photo slides out a minute later. Automatic exposure and a selfie mirror — nobody gets a bad shot.', ar: 'وجّه واضغط والصورة تطلع بعد دقيقة. ضبط إضاءة أوتوماتيك ومراية سيلفي — مفيش صورة وحشة.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Lilac Purple', 0], ['Pastel Blue', 0], ['Blossom Pink', 0], ['Mint Green', 0], ['Clay White', 0]] }, { id: 'film', name: { en: 'Film', ar: 'أفلام' }, values: [['No extra film', 0], ['+10 shots', 450], ['+20 shots', 850]] }],
		text: [], photo: c('Fujifilm_Instax_Mini_12_-_Instant_Film_Camera_(52950271338).jpg', 'Tony Webster', 'CC BY 2.0') },
	{ id: 'polaroid', brand: 'Polaroid', icon: 'polaroid', bg: '#efe8dc', price: 9999, cats: ['couples', 'friends', 'birthday'], age: [14, 99], interests: ['photography', 'art'], vibe: 'luxury',
		name: { en: 'Polaroid Now instant camera', ar: 'كاميرا بولارويد ناو' },
		desc: { en: 'The classic square Polaroid look with autofocus and a double-exposure mode. Comes with one pack of colour film.', ar: 'شكل البولارويد المربع الكلاسيكي مع فوكس أوتوماتيك ووضع تعريض مزدوج. معاها علبة فيلم ألوان.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['White', 0], ['Black', 0]] }, { id: 'film', name: { en: 'Extra film', ar: 'فيلم زيادة' }, values: [['None', 0], ['+1 pack (8 shots)', 1100]] }],
		text: [], photo: c('Polaroid_Now_-_2.jpg', 'Kyu3a', 'CC BY-SA 4.0') },
	{ id: 'pandora', brand: 'Pandora', icon: 'ring', bg: '#f3e4e1', price: 4250, cats: ['couples', 'birthday'], age: [14, 99], interests: ['fashion'], vibe: 'sentimental',
		name: { en: 'Moments charm bracelet', ar: 'أسورة مومنتس بالتشارمز' },
		desc: { en: 'Sterling-silver snake-chain bracelet with the heart clasp. Start the story with a charm — they’ll add the rest.', ar: 'أسورة فضة بقفل القلب. ابدأ الحكاية بتشارم — وهي تكمل الباقي.' },
		opts: [{ id: 'size', name: { en: 'Size', ar: 'المقاس' }, values: [['16 cm', 0], ['17 cm', 0], ['18 cm', 0], ['19 cm', 0]] }, { id: 'charm', name: { en: 'First charm', ar: 'أول تشارم' }, values: [['None', 0], ['Heart', 1950], ['Initial letter', 1950], ['Star', 1950]] }],
		text: [], photo: c('PandoraBracelet.jpg', 'PageantUpdater', 'CC BY-SA 3.0') },
	{ id: 'airtag', brand: 'Apple', icon: 'pin', bg: '#e6ecf2', price: 1899, cats: ['couples', 'friends', 'thanks'], age: [12, 99], interests: ['tech', 'travel'], vibe: 'practical',
		name: { en: 'AirTag, engraved', ar: 'إيرتاج محفور' },
		desc: { en: 'Never lose keys, a bag or luggage again — and we engrave up to four letters or an emoji on the back.', ar: 'متضيعش المفاتيح أو الشنطة تاني — وبنحفر لحد أربع حروف أو إيموجي على ضهره.' },
		opts: [{ id: 'pack', name: { en: 'Pack', ar: 'العدد' }, values: [['1 AirTag', 0], ['4 AirTags', 4600]] }],
		text: [{ id: 'engrave', name: { en: 'Engraving (max 4)', ar: 'الحفر (٤ بالكتير)' }, ph: 'N ♥ O', max: 4 }], photo: c('Apple_AirTag_(51334123725).jpg', 'ajay_suresh', 'CC BY 2.0') },
	{ id: 'kindle', brand: 'Amazon', icon: 'book', bg: '#e4ebe6', price: 8999, cats: ['friends', 'birthday', 'couples', 'thanks'], age: [10, 99], interests: ['reading', 'travel'], vibe: 'practical',
		name: { en: 'Kindle Paperwhite (16 GB)', ar: 'كيندل بيبروايت (١٦ جيجا)' },
		desc: { en: 'A glare-free 7" screen you can read in the sun, weeks of battery, and it doesn’t mind a splash at the beach.', ar: 'شاشة ٧ بوصة متعكسش النور، تقرا عليها في الشمس، وبطارية أسابيع، ومش بتتضايق من شوية مية على البحر.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Black', 0], ['Jade', 0], ['Raspberry', 0]] }, { id: 'case', name: { en: 'Cover', ar: 'جراب' }, values: [['No cover', 0], ['Fabric cover', 1200]] }],
		text: [], photo: c('2023_Amazon_Kindle_Paperwhite_(1).jpg', 'Jacek Halicki', 'CC BY-SA 4.0') },
	{ id: 'switchlite', brand: 'Nintendo', icon: 'gamepad', bg: '#e8e8e8', price: 9499, cats: ['kids', 'friends', 'birthday'], age: [7, 99], interests: ['gaming'], vibe: 'fun',
		name: { en: 'Switch Lite', ar: 'نينتندو سويتش لايت' },
		desc: { en: 'The handheld Switch: plays the whole Switch library on the go. Light enough for a bag, tough enough for a kid.', ar: 'السويتش اللي في الإيد: بيشغل كل ألعاب السويتش في أي مكان. خفيف للشنطة وجامد للعيال.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Grey', 0], ['Turquoise', 0], ['Coral', 0], ['Blue', 0]] }, { id: 'game', name: { en: 'Add a game', ar: 'لعبة معاها' }, values: [['No game', 0], ['Mario Kart 8 Deluxe', 2600], ['Animal Crossing', 2600]] }],
		text: [], photo: c('Nintendo_Switch_Lite_Grey_-_01.jpg', 'DYVER', 'CC BY-SA 4.0') },
	{ id: 'jbl', brand: 'JBL', icon: 'speaker', bg: '#dfe7f3', price: 6499, cats: ['friends', 'birthday', 'couples'], age: [12, 99], interests: ['music', 'outdoors', 'tech'], vibe: 'fun',
		name: { en: 'Flip portable speaker', ar: 'سماعة فليب المحمولة' },
		desc: { en: 'Big JBL sound in a bottle-sized speaker. Waterproof, dustproof, 12 hours of play — beach, roof, wherever.', ar: 'صوت JBL الكبير في سماعة قد الإزازة. ضد المية والتراب، ١٢ ساعة تشغيل — بحر، سطوح، في أي حتة.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Black', 0], ['Blue', 0], ['Red', 0], ['Teal', 0]] }],
		text: [], photo: c('JBL_Flip_bluetooth_speaker.jpg', 'Gpkp', 'CC BY-SA 4.0') },
	{ id: 'fitbit', brand: 'Fitbit', icon: 'watch', bg: '#e5eee9', price: 7999, cats: ['friends', 'wellness', 'birthday'], age: [12, 99], interests: ['fitness', 'wellness', 'tech'], vibe: 'practical',
		name: { en: 'Versa smartwatch', ar: 'ساعة فيرسا الذكية' },
		desc: { en: 'Steps, sleep, heart rate and workouts on the wrist, with days of battery between charges.', ar: 'الخطوات والنوم ونبض القلب والتمارين على إيدك، وبطارية أيام بين كل شحن.' },
		opts: [{ id: 'band', name: { en: 'Band', ar: 'الأستيك' }, values: [['Black', 0], ['Mist grey', 0], ['Peach', 0]] }],
		text: [], photo: c('Fitbit_Versa_Lite_No_-_3.jpg', 'Kyu3', 'CC BY-SA 4.0') },
	{ id: 'anker', brand: 'Anker', icon: 'plug', bg: '#e3e6ea', price: 1099, cats: ['friends', 'thanks'], age: [12, 99], interests: ['tech', 'travel'], vibe: 'practical',
		name: { en: 'PowerCore 10,000 mAh power bank', ar: 'باور بانك باوركور ١٠٠٠٠ مللي' },
		desc: { en: 'Two full phone charges in a pocket-sized brick. The gift people thank you for every single day.', ar: 'شحنتين كاملين للموبايل في حتة قد الجيب. الهدية اللي هيشكرك عليها كل يوم.' },
		opts: [], text: [], photo: c('Anker_power_bank_and_cable.jpg', 'Saucy', 'CC BY 4.0') },
	{ id: 'moleskine', brand: 'Moleskine', icon: 'notebook', bg: '#e9e2d4', price: 1150, cats: ['friends', 'thanks', 'birthday'], age: [12, 99], interests: ['writing', 'art', 'reading'], vibe: 'sentimental',
		name: { en: 'Classic notebook, initials embossed', ar: 'نوتة كلاسيك بالحروف الأولى' },
		desc: { en: 'The hard-cover notebook with the elastic band and the back pocket — with their initials pressed into the cover.', ar: 'النوتة أم غلاف مقوى والأستيك والجيب اللي ورا — وحروف اسمه مطبوعة بالضغط على الغلاف.' },
		opts: [{ id: 'size', name: { en: 'Size', ar: 'المقاس' }, values: [['Pocket', 0], ['Large', 350]] }, { id: 'paper', name: { en: 'Pages', ar: 'الصفحات' }, values: [['Ruled', 0], ['Dotted', 0], ['Plain', 0]] }],
		text: [{ id: 'initials', name: { en: 'Initials (max 3)', ar: 'الحروف (٣ بالكتير)' }, ph: 'S.B', max: 3 }], photo: c('Moleskine_Ruled_Pocket_Notebook_(430658172).jpg', 'Mack Male', 'CC BY-SA 2.0') },
	{ id: 'rubik', brand: 'Rubik’s', icon: 'cube', bg: '#f1ece3', price: 450, cats: ['kids', 'friends'], age: [7, 99], interests: ['science', 'toys'], vibe: 'fun',
		name: { en: 'Rubik’s Cube 3×3', ar: 'مكعب روبيك ٣×٣' },
		desc: { en: '43 quintillion combinations and one right answer. The puzzle that never gets old.', ar: '٤٣ كوينتليون احتمال وحل واحد صح. اللغز اللي عمره ما بيقدم.' },
		opts: [], text: [], photo: c('Rubiks_cube_by_keqs.jpg', 'Lars Karlsson (Keqs)', 'CC BY-SA 3.0') },
	{ id: 'hotwheels', brand: 'Hot Wheels', icon: 'car', bg: '#fbe6c8', price: 549, cats: ['kids', 'birthday'], age: [3, 12], interests: ['cars', 'toys'], vibe: 'fun',
		name: { en: '5-car gift pack', ar: 'علبة ٥ عربيات' },
		desc: { en: 'Five 1:64 die-cast cars, picked at random so every pack is a surprise.', ar: 'خمس عربيات معدن مقاس ١:٦٤، متنقية عشوائي فكل علبة مفاجأة.' },
		opts: [{ id: 'pack', name: { en: 'Pack', ar: 'العلبة' }, values: [['5 cars', 0], ['10 cars', 500]] }], text: [], photo: c('Tesla_Hot_Wheels_and_Matchbox_cars.jpg', 'Hans Herrington', 'CC0') },
	{ id: 'crayola', brand: 'Crayola', icon: 'crayon', bg: '#fff1c9', price: 499, cats: ['kids'], age: [3, 12], interests: ['art'], vibe: 'practical',
		name: { en: 'Crayons, 64 colours', ar: 'ألوان شمع ٦٤ لون' },
		desc: { en: 'The big box with the built-in sharpener. 64 colours, all non-toxic, all with the right names.', ar: 'العلبة الكبيرة أم برّاية. ٦٤ لون، كلها آمنة.' },
		opts: [{ id: 'pad', name: { en: 'Add', ar: 'إضافة' }, values: [['Crayons only', 0], ['+ A3 sketch pad', 220]] }],
		text: [{ id: 'name', name: { en: 'Name sticker on the box', ar: 'ستيكر باسمه على العلبة' }, ph: { en: 'Mariam', ar: 'مريم' } }], photo: c('Crayola_crayons.jpg', 'Conrad 7', 'CC0') },
	{ id: 'teddy', brand: 'e3mlly', icon: 'teddy', bg: '#f2e6da', price: 650, cats: ['baby', 'kids', 'couples', 'wellness'], age: [0, 99], interests: ['toys'], vibe: 'sentimental',
		name: { en: 'Classic teddy bear, 40 cm', ar: 'دبدوب كلاسيك ٤٠ سم' },
		desc: { en: 'Soft, safe from birth, and made to be hugged for years — with a name embroidered on its ribbon.', ar: 'طري وآمن من أول يوم، ومعمول يتحضن سنين — واسم متطرز على الشريطة.' },
		opts: [{ id: 'size', name: { en: 'Size', ar: 'المقاس' }, values: [['40 cm', 0], ['70 cm', 550]] }],
		text: [{ id: 'name', name: { en: 'Name on the ribbon', ar: 'الاسم على الشريطة' }, ph: { en: 'Fahd', ar: 'فهد' } }], photo: c('2023_Pluszowy_miś.jpg', 'Jacek Halicki', 'CC BY-SA 4.0') },
	{ id: 'booties', brand: 'Handmade', icon: 'sock', bg: '#fbe9df', price: 450, cats: ['baby'], age: [0, 1], interests: ['fashion'], vibe: 'sentimental',
		name: { en: 'Hand-knitted baby booties', ar: 'جزمة بيبي تريكو شغل إيد' },
		desc: { en: 'Soft merino booties knitted by hand, with a ribbon tie so they stay on little feet. Comes in a keepsake pouch.', ar: 'جزمة صوف ميرينو ناعمة متشغلة باليد، بشريطة عشان متقعش من الرجلين الصغيرين. في كيس للذكرى.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Cream', 0], ['Blush', 0], ['Sky', 0], ['Sage', 0]] }, { id: 'size', name: { en: 'Size', ar: 'المقاس' }, values: [['0–3 months', 0], ['3–6 months', 0], ['6–12 months', 0]] }],
		text: [{ id: 'name', name: { en: 'Name on the pouch', ar: 'الاسم على الكيس' }, ph: { en: 'Baby Laila', ar: 'البيبي ليلى' } }], photo: c('Knit_baby_booties_-_Flickr_-_normanack.jpg', 'normanack', 'CC BY 2.0') },
	{ id: 'brio', brand: 'BRIO', icon: 'train', bg: '#e9efe0', price: 2400, cats: ['baby', 'kids', 'birthday'], age: [2, 7], interests: ['toys'], vibe: 'fun',
		name: { en: 'Wooden railway starter set', ar: 'طقم قطر خشب للمبتدئين' },
		desc: { en: 'Beech-wood tracks, a bridge and a magnetic train that grows with every set you add. Made to be handed down.', ar: 'قضبان من خشب الزان وكوبري وقطر بمغناطيس، وبيكبر مع كل طقم تزوده. معمول يتورث.' },
		opts: [{ id: 'size', name: { en: 'Set', ar: 'الطقم' }, values: [['Starter (18 pieces)', 0], ['Deluxe (33 pieces)', 1600]] }], text: [], photo: c('Brio_train_tracks_•_2.jpg', 'woodleywonderworks', 'CC BY 2.0') },
	{ id: 'ferrero', brand: 'Ferrero Rocher', icon: 'chocolate', bg: '#f1e2c4', price: 699, cats: ['family', 'thanks', 'couples', 'birthday', 'eid'], age: [5, 99], interests: ['cooking'], vibe: 'luxury',
		name: { en: 'Ferrero Rocher, 24 pieces', ar: 'فيريرو روشيه ٢٤ قطعة' },
		desc: { en: 'Whole hazelnut, wafer, milk chocolate and gold foil. The box every host is happy to open.', ar: 'بندقة كاملة وويفر وشوكولاتة باللبن وورق دهب. العلبة اللي أي حد يفرح يفتحها.' },
		opts: [{ id: 'size', name: { en: 'Box', ar: 'العلبة' }, values: [['24 pieces', 0], ['48 pieces', 650]] }], text: [], photo: c('2023_Ferrero_Rocher_(1).jpg', 'Jacek Halicki', 'CC BY-SA 4.0') },
	{ id: 'godiva', brand: 'Godiva', icon: 'gift', bg: '#efe1cc', price: 2350, cats: ['thanks', 'family', 'couples', 'eid'], age: [12, 99], interests: ['cooking'], vibe: 'luxury',
		name: { en: 'Gold Collection, 24 pieces', ar: 'جولد كوليكشن ٢٤ قطعة' },
		desc: { en: 'Belgian pralines, truffles and ganaches in the gold box with the ribbon. Fancy without trying.', ar: 'برالين وترافل وجاناش بلجيكي في العلبة الدهب أم شريطة. فخامة من غير مجهود.' },
		opts: [{ id: 'size', name: { en: 'Box', ar: 'العلبة' }, values: [['24 pieces', 0], ['36 pieces', 1100]] }], text: [], photo: c('Godiva_Chocolate.jpg', 'Yoichi Kurono', 'CC0') },
	{ id: 'dates', brand: 'Siwa Farms', icon: 'palm', bg: '#eadac3', price: 899, cats: ['family', 'thanks', 'eid'], age: [5, 99], interests: ['cooking'], vibe: 'practical',
		name: { en: 'Medjool dates gift box, 1 kg', ar: 'علبة تمر مجدول ١ كيلو' },
		desc: { en: 'Big, soft Medjool dates in a wooden gift box — the classic Ramadan and family-visit gift.', ar: 'تمر مجدول كبير وطري في علبة خشب — هدية رمضان والزيارات الكلاسيكية.' },
		opts: [{ id: 'fill', name: { en: 'Filling', ar: 'الحشو' }, values: [['Plain', 0], ['Stuffed with nuts', 300], ['Chocolate-dipped', 400]] }], text: [], photo: c('Medjool_dates_as_luxury_item.jpg', 'Chiswick Chap', 'CC BY-SA 4.0') },
	{ id: 'fanous', brand: 'Khan el-Khalili', icon: 'lantern', bg: '#f0dfbd', price: 850, cats: ['eid', 'family', 'kids'], age: [3, 99], interests: ['home'], vibe: 'sentimental',
		name: { en: 'Handmade brass Ramadan fanous', ar: 'فانوس رمضان نحاس شغل يدوي' },
		desc: { en: 'Hand-cut brass and coloured glass from the workshops of Khan el-Khalili, wired for a warm LED.', ar: 'نحاس مخرّم وإزاز ملون من ورش خان الخليلي، بلمبة LED دافية.' },
		opts: [{ id: 'size', name: { en: 'Height', ar: 'الطول' }, values: [['30 cm', 0], ['50 cm', 650]] }],
		text: [{ id: 'name', name: { en: 'Name on a brass tag', ar: 'اسم على تاج نحاس' }, ph: { en: 'Ramadan Kareem, Laila', ar: 'رمضان كريم يا ليلى' } }], photo: c('Fanous_Ramadan_(cropped).jpg', 'Ibrahim.ID', 'CC BY-SA 3.0') },
	{ id: 'lush', brand: 'Lush', icon: 'bath', bg: '#e1efe6', price: 1350, cats: ['wellness', 'couples', 'friends', 'thanks'], age: [12, 99], interests: ['beauty', 'wellness'], vibe: 'sentimental',
		name: { en: 'Bath bomb gift set', ar: 'طقم باث بومب' },
		desc: { en: 'Six handmade bath bombs that fizz, colour the water and smell like a holiday. A whole evening off, in a box.', ar: 'ست باث بومب معمولة باليد بتفور وتلون المية وريحتها إجازة. ليلة راحة كاملة في علبة.' },
		opts: [{ id: 'count', name: { en: 'Set', ar: 'الطقم' }, values: [['6 bath bombs', 0], ['12 bath bombs', 1100]] }], text: [], photo: c('Lush_bath_bombs.jpg', 'Brammers', 'CC BY-SA 3.0') },
	{ id: 'ukulele', brand: 'Ultnice', icon: 'guitar', bg: '#f1e4d0', price: 1250, cats: ['friends', 'kids', 'birthday'], age: [8, 99], interests: ['music'], vibe: 'fun',
		name: { en: 'Pocket travel ukulele', ar: 'يوكوليلي جيب للسفر' },
		desc: { en: 'A real four-string ukulele that fits in a backpack, with a soft bag and a beginner chord chart.', ar: 'يوكوليلي حقيقي بأربع أوتار يدخل في الشنطة، مع جراب وورقة كوردات للمبتدئين.' },
		opts: [], text: [], photo: c('17_inch_pocket_ukulele_branded_"ultnice".jpg', 'Zapyon', 'CC BY-SA 4.0') },
	{ id: 'frenchpress', brand: 'Bodum', icon: 'coffee', bg: '#ece3d6', price: 1450, cats: ['family', 'friends', 'thanks'], age: [16, 99], interests: ['coffee', 'home'], vibe: 'practical',
		name: { en: 'Chambord French press, 8 cups', ar: 'فرنش برس شامبور ٨ فناجين' },
		desc: { en: 'The 1950s design coffee people still swear by: borosilicate glass, a chrome frame and a proper mesh filter.', ar: 'تصميم الخمسينات اللي محبين القهوة لسه بيحلفوا بيه: إزاز مقاوم للحرارة وإطار كروم وفلتر شبك.' },
		opts: [{ id: 'beans', name: { en: 'Add coffee', ar: 'قهوة معاها' }, values: [['No coffee', 0], ['250 g specialty beans', 480]] }], text: [], photo: c('Bodum_French_Press.jpg', 'Kreegah', 'CC BY-SA 3.0') },
	{ id: 'snakeplant', brand: 'e3mlly Garden', icon: 'plant', bg: '#dfe9d8', price: 550, cats: ['family', 'wellness', 'friends', 'thanks'], age: [10, 99], interests: ['plants', 'home', 'wellness'], vibe: 'practical',
		name: { en: 'Snake plant in a ceramic pot', ar: 'نبات الصبار الثعباني في أصيص سيراميك' },
		desc: { en: 'The plant that survives everyone. Cleans the air, needs water twice a month, and looks good doing it.', ar: 'النبتة اللي بتعيش مع أي حد. بتنضف الهوا، ومحتاجة مية مرتين في الشهر، وشكلها حلو.' },
		opts: [{ id: 'pot', name: { en: 'Pot', ar: 'الأصيص' }, values: [['White', 0], ['Terracotta', 0], ['Black', 0]] }], text: [], photo: c('Young_snake_plant_(Sansevieria)_in_pot.jpg', '999real', 'CC0') },
	{ id: 'twinings', brand: 'Twinings', icon: 'teapot', bg: '#e6eadf', price: 450, cats: ['wellness', 'thanks', 'family'], age: [12, 99], interests: ['coffee', 'wellness'], vibe: 'practical',
		name: { en: 'Gunpowder green tea tin', ar: 'علبة شاي أخضر جن باودر' },
		desc: { en: 'Tightly rolled green tea leaves that open up in the pot — light, smoky and kind on a bad day.', ar: 'ورق شاي أخضر ملفوف بيفتح في البراد — خفيف ومدخن ولطيف في اليوم الوحش.' },
		opts: [{ id: 'honey', name: { en: 'Add', ar: 'إضافة' }, values: [['Tea only', 0], ['+ Sidr honey jar', 390]] }], text: [], photo: c('Twinings_Gunpowder_tea_in_tin.jpg', 'unknown photographer', 'Public domain') },
	{ id: 'uno', brand: 'Mattel', icon: 'cards', bg: '#fde2d8', price: 199, cats: ['kids', 'friends', 'family'], age: [7, 99], interests: ['toys'], vibe: 'fun',
		name: { en: 'UNO card game', ar: 'كوتشينة أونو' },
		desc: { en: '108 cards, 2–10 players and at least one family argument. The cheapest guaranteed fun there is.', ar: '١٠٨ كارت، من ٢ لـ١٠ لاعيبة، وخناقة عائلية واحدة على الأقل. أرخص ضحك مضمون.' },
		opts: [], text: [], photo: c('Uno.jpg', 'Cburnett', 'Public domain') },
	{ id: 'jenga', brand: 'Hasbro', icon: 'blocks', bg: '#f2e5d2', price: 799, cats: ['friends', 'family', 'kids'], age: [6, 99], interests: ['toys'], vibe: 'fun',
		name: { en: 'Jenga classic', ar: 'جنجا الكلاسيكية' },
		desc: { en: '54 hardwood blocks, one shaky tower, everyone holding their breath.', ar: '٥٤ قطعة خشب، برج بيتهز، والكل حابس نفسه.' },
		opts: [], text: [], photo: c('Jenga_2.jpg', '3steph14', 'CC BY-SA 4.0') },
	{ id: 'casio', brand: 'Casio', icon: 'watch', bg: '#e4e4e4', price: 1299, cats: ['friends', 'kids', 'birthday'], age: [10, 99], interests: ['fashion', 'tech'], vibe: 'fun',
		name: { en: 'F-91W digital watch, engraved', ar: 'ساعة F-91W ديجيتال محفورة' },
		desc: { en: 'The most famous cheap watch in the world: 7-year battery, alarm, stopwatch, backlight — and a message on the back.', ar: 'أشهر ساعة رخيصة في الدنيا: بطارية ٧ سنين ومنبه وستوب ووتش وإضاءة — ورسالة على ضهرها.' },
		opts: [{ id: 'finish', name: { en: 'Finish', ar: 'اللون' }, values: [['Black', 0], ['Gold tone (A168)', 900]] }],
		text: [{ id: 'back', name: { en: 'Engraving on the back (max 20)', ar: 'الحفر على الضهر (٢٠ حرف)' }, ph: { en: 'Right on time ♥', ar: 'في معادك دايماً' }, max: 20 }], photo: c('Casio_F-91W_watch_(2023)_(front_closeup_-_time)_(minor_retouch).jpg', 'Multicherry', 'CC BY-SA 4.0') },
	{ id: 'rayban', brand: 'Ray-Ban', icon: 'sunglasses', bg: '#ece6dc', price: 8500, cats: ['couples', 'friends', 'birthday'], age: [16, 99], interests: ['fashion', 'travel', 'outdoors'], vibe: 'luxury',
		name: { en: 'Classic sunglasses', ar: 'نضارة شمس كلاسيك' },
		desc: { en: 'Iconic frames with G-15 lenses, in the case with the cloth. Sized to fit most faces.', ar: 'الإطار الأيقوني بعدسات G-15، في الجراب ومعاها المنديل. مقاس يناسب أغلب الوشوش.' },
		opts: [{ id: 'style', name: { en: 'Style', ar: 'الموديل' }, values: [['Wayfarer', 0], ['Aviator', 600], ['Round', 0]] }], text: [], photo: c('2023_Okulary_przeciwsłoneczne_Ray-Ban_(1).jpg', 'Jacek Halicki', 'CC BY-SA 4.0') },
	{ id: 'wallet', brand: 'Handmade', icon: 'wallet', bg: '#eadfd2', price: 950, cats: ['couples', 'friends', 'thanks', 'birthday'], age: [16, 99], interests: ['fashion'], vibe: 'sentimental',
		name: { en: 'Leather bi-fold wallet, initials stamped', ar: 'محفظة جلد بالحروف الأولى' },
		desc: { en: 'Full-grain leather, hand-stitched, with six card slots — and their initials pressed into the corner.', ar: 'جلد طبيعي متخيط باليد، ست جيوب كروت — وحروف اسمه مطبوعة في الركن.' },
		opts: [{ id: 'color', name: { en: 'Leather', ar: 'الجلد' }, values: [['Tan', 0], ['Dark brown', 0], ['Black', 0]] }],
		text: [{ id: 'initials', name: { en: 'Initials (max 3)', ar: 'الحروف (٣ بالكتير)' }, ph: 'O.K', max: 3 }], photo: c('Leather_bi-fold_wallet_by_Eugene_Pik_(2021)_04.jpg', 'Eugenepik', 'CC BY-SA 4.0') },
	{ id: 'stanley', brand: 'Stanley', icon: 'tumbler', bg: '#e2ebe9', price: 2800, cats: ['friends', 'birthday', 'wellness'], age: [12, 99], interests: ['fitness', 'outdoors', 'wellness'], vibe: 'fun',
		name: { en: 'Quencher H2.0 tumbler, 40 oz', ar: 'كوباية كوينشر H2.0 حجم ٤٠ أونصة' },
		desc: { en: 'The tumbler everyone wants: ice for two days, fits a car cup holder, handle and straw included — with their name on it.', ar: 'الكوباية اللي الكل عايزها: الثلج يفضل يومين، بتدخل في حامل العربية، بإيد وشفاطة — واسمه عليها.' },
		opts: [{ id: 'color', name: { en: 'Colour', ar: 'اللون' }, values: [['Cream', 0], ['Rose quartz', 0], ['Charcoal', 0], ['Fog', 0]] }],
		text: [{ id: 'name', name: { en: 'Name laser-engraved', ar: 'الاسم محفور ليزر' }, ph: { en: 'Nour', ar: 'نور' }, max: 14 }], photo: c('Stanley_Quencher_in_a_shop.jpg', 'ishmael daro', 'CC BY 2.0') },
	{ id: 'victorinox', brand: 'Victorinox', icon: 'knife', bg: '#f3dfdc', price: 1900, cats: ['friends', 'family', 'thanks'], age: [18, 99], interests: ['outdoors', 'travel'], vibe: 'practical',
		name: { en: 'Swiss Army knife, Spartan', ar: 'سكينة الجيش السويسري سبارتن' },
		desc: { en: '12 tools in the red handle — blades, can and bottle openers, corkscrew. Engraved on the scale, it lasts a lifetime.', ar: '١٢ أداة في الإيد الحمرا — أمواس وفتاحة علب وإزاز وبريمة. محفورة على الجنب، بتعيش العمر كله.' },
		opts: [], text: [{ id: 'engrave', name: { en: 'Engraving (max 12)', ar: 'الحفر (١٢ حرف)' }, ph: { en: 'Dad · 2026', ar: 'بابا · ٢٠٢٦' }, max: 12 }], photo: c('Swiss_army_knife_closed_20050612.jpg', 'Jonas Bergsten', 'Public domain') },
	{ id: 'monopoly', brand: 'Hasbro', icon: 'dice', bg: '#dfece2', price: 1100, cats: ['family', 'kids', 'friends'], age: [8, 99], interests: ['toys'], vibe: 'fun',
		name: { en: 'Monopoly classic', ar: 'مونوبولي الكلاسيكية' },
		desc: { en: 'Buy, build, bankrupt your cousins. The board game for long family nights.', ar: 'اشتري وابني وفلّس ولاد عمك. لعبة السهرات العائلية الطويلة.' },
		opts: [], text: [], photo: c('Monopoly_board_game.jpg', 'Yahya', 'CC BY-SA 4.0') }
];

/* added to any gift, chosen on the product page */
export const ADDONS = [
	{ id: 'flowers', icon: 'flower', price: 350, name: { en: 'Fresh flowers', ar: 'ورد طبيعي' } },
	{ id: 'balloons', icon: 'balloon', price: 220, name: { en: 'Balloon bunch', ar: 'بلالين' } },
	{ id: 'chocs', icon: 'chocolate', price: 260, name: { en: 'Chocolate bar trio', ar: 'تلات ألواح شوكولاتة' } },
	{ id: 'photo', icon: 'frame', price: 180, name: { en: 'A printed photo of you two', ar: 'صورة ليكم مطبوعة' } },
	{ id: 'confetti', icon: 'party', price: 60, name: { en: 'Confetti inside the box', ar: 'كونفيتي جوه البوكس' } }
];

/* the wrapping: paper colour (a) and ribbon colour (b) */
export const WRAPS = [
	{ id: 'kraft', price: 0, a: '#c9a57a', b: '#e8452c', name: { en: 'Kraft & red ribbon', ar: 'كرافت وشريطة حمرا' } },
	{ id: 'ribbon', price: 60, a: '#fffdf8', b: '#e8452c', name: { en: 'Ivory & red', ar: 'أوف وايت وأحمر' } },
	{ id: 'plum', price: 60, a: '#5b2a86', b: '#ffd66b', name: { en: 'Plum & gold', ar: 'بنفسجي ودهبي' } },
	{ id: 'dots', price: 60, a: '#e8452c', b: '#ffd66b', name: { en: 'Red polka dot', ar: 'أحمر منقّط' } },
	{ id: 'night', price: 90, a: '#1d1530', b: '#d9b45a', name: { en: 'Midnight & gold', ar: 'كحلي ودهبي' } }
];

/* the printed card */
export const CARDS = [
	{ id: 'classic', name: { en: 'Classic', ar: 'كلاسيك' } },
	{ id: 'bold', name: { en: 'Bold red', ar: 'أحمر' } },
	{ id: 'minimal', name: { en: 'Minimal', ar: 'بسيط' } },
	{ id: 'midnight', name: { en: 'Midnight', ar: 'نص الليل' } },
	{ id: 'confetti', name: { en: 'Confetti', ar: 'كونفيتي' } }
];

export const FONTS = [
	{ id: 'serif', name: { en: 'Elegant', ar: 'أنيق' } },
	{ id: 'modern', name: { en: 'Modern', ar: 'عصري' } },
	{ id: 'script', name: { en: 'Script', ar: 'مزخرف' } }
];

/* how it gets there */
export const DELIVERY = [
	{ id: 'surprise', icon: 'mask', fee: 60, name: { en: 'Surprise them', ar: 'فاجئه' }, line: { en: 'We deliver straight to them — your name on the card, or not.', ar: 'بنوصلها ليه على طول — باسمك على الكارت أو من غير.' } },
	{ id: 'self', icon: 'box', fee: 50, name: { en: 'Send it to me, wrapped', ar: 'ابعتها لي متغلفة' }, line: { en: 'Arrives at your door gift-ready, so you hand it over yourself.', ar: 'توصلك جاهزة ومتغلفة، وانت اللي تديها بإيدك.' } },
	{ id: 'pickup', icon: 'store', fee: 0, name: { en: 'I’ll pick it up', ar: 'هعدي آخدها' }, line: { en: 'Collect it wrapped from our studio, ready in 24 hours.', ar: 'استلمها متغلفة من عندنا بعد ٢٤ ساعة.' } }
];

/* shop by recipient: hand-picked collections, each with an intro for its page */
export const RECIPIENTS = [
	{ id: 'him', icon: 'tie', name: { en: 'For him', ar: 'ليه' }, ids: ['airtag', 'kindle', 'switchlite', 'jbl', 'fitbit', 'anker', 'moleskine', 'casio', 'rayban', 'wallet', 'stanley', 'victorinox', 'frenchpress', 'polaroid', 'rubik'],
		about: { en: 'Finding a gift for him is easier when it’s made for him. A wallet or a Casio with his initials, a Swiss Army knife with his name on the side, a Kindle for the long commute, or an AirTag engraved for the keys he always loses. Every one arrives wrapped, with a card in your words — signed by you, or kept a secret.', ar: 'الهدية بتبقى أسهل لما تكون معمولة عشانه. محفظة أو كاسيو بحروف اسمه، مطواة سويسري باسمه، كيندل للمشوار الطويل، أو إيرتاج محفور للمفاتيح اللي دايماً بيضيعها. كلها بتوصل متغلفة، مع كارت بكلامك — بإمضتك أو سر.' } },
	{ id: 'her', icon: 'handbag', name: { en: 'For her', ar: 'ليها' }, ids: ['instax', 'pandora', 'polaroid', 'kindle', 'lush', 'fitbit', 'moleskine', 'snakeplant', 'twinings', 'godiva', 'ferrero', 'stanley', 'rayban', 'ukulele', 'frenchpress'],
		about: { en: 'For the woman who has everything except this. A Pandora charm that marks the moment, an Instax for the trip, a Lush box for the long week, or a Stanley with her name on it. Add flowers or a printed photo of you two, choose the paper and the ribbon, and write the card.', ar: 'للي عندها كل حاجة ما عدا دي. تشارم باندورا يفكرها باللحظة، إنستاكس للرحلة، بوكس لاش للأسبوع الطويل، أو ستانلي باسمها. ضيف ورد أو صورة ليكم، اختار الورق والشريطة، واكتب الكارت.' } },
	{ id: 'kids', icon: 'kite', name: { en: 'For kids', ar: 'للأطفال' }, ids: ['hotwheels', 'crayola', 'teddy', 'brio', 'rubik', 'uno', 'jenga', 'switchlite', 'ukulele', 'monopoly'],
		about: { en: 'Toys that get played with past the first week: Hot Wheels tracks, BRIO trains, Crayola sets, a teddy with their name stitched on, and the games the whole family ends up joining. We check the age on every gift, so the finder never suggests something too small or too grown-up.', ar: 'لعب بتتلعب بعد أول أسبوع: تراكات هوت ويلز، قطر بريو، ألوان كرايولا، دبدوب باسمه، والألعاب اللي العيلة كلها بتدخل فيها. بنراعي السن في كل هدية، فالمقترح عمره ما هيقترح حاجة صغيرة أو كبيرة عليه.' } },
	{ id: 'parents', icon: 'glasses', name: { en: 'For parents', ar: 'للأهل' }, ids: ['dates', 'fanous', 'godiva', 'frenchpress', 'twinings', 'snakeplant', 'kindle', 'casio', 'monopoly', 'ferrero', 'lush', 'victorinox'],
		about: { en: 'For the people who say “don’t get me anything”. Siwa dates and a Khan el-Khalili fanous for the season, good tea and a French press for slow mornings, a plant that’s hard to kill, and Godiva for the visit. Delivered to their door, wrapped, with your card on top.', ar: 'للناس اللي بتقول «متجيبليش حاجة». تمر سيوة وفانوس من خان الخليلي للموسم، شاي حلو وفرنش بريس للصبح الرايق، زرعة صعب تموت، وجوديفا للزيارة. بتوصل لحد بابهم، متغلفة، والكارت بتاعك فوقيها.' } }
];

export const CITIES = [
	['Cairo', 'القاهرة'], ['Giza', 'الجيزة'], ['Alexandria', 'الإسكندرية'], ['Mansoura', 'المنصورة'], ['Tanta', 'طنطا'],
	['Zagazig', 'الزقازيق'], ['Ismailia', 'الإسماعيلية'], ['Port Said', 'بورسعيد'], ['Suez', 'السويس'], ['Asyut', 'أسيوط'], ['Luxor', 'الأقصر'], ['Aswan', 'أسوان'], ['Hurghada', 'الغردقة']
].map(([en, ar]) => ({ id: en, name: { en, ar } }));

for (const p of PRODUCTS) p.img = `assets/img/${p.id}.jpg`;

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const catById = (id) => CATEGORIES.find((c) => c.id === id);
export const commonsUrl = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
export const recById = (id) => RECIPIENTS.find((r) => r.id === id);
