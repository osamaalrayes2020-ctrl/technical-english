/* Unit 13: Non-ferrous metals — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u13 = {
  id: 'u13', unit: 'Unit 13', title: 'Non-ferrous Metals', arTitle: 'المعادن اللاحديدية',
  intro: {
    ar: 'المعادن اللاحديدية (non-ferrous) = معادن بدون حديد: ألمنيوم ونحاس وفضة وذهب. هالوحدة بتشرح استخداماتها الهندسية (الدوراليومين بالطائرات، النحاس بالأسلاك، brass و bronze)، وكيف نحمي الحديد من الصدأ بتطليته (plating): الجلفنة بالزنك (galvanizing) والتطلية الكهربائية (electroplating) والأنودة (anodizing) للألمنيوم.',
    audio: 'audio/u13_intro.mp3'
  },
  sections: [
    {
      id: 'nonferrous', title: 'A. Common non-ferrous engineering metals', arTitle: 'المعادن اللاحديدية الشائعة', poster: 'nonferrous',
      paras: [
        {
          en: 'Non-ferrous metals are metals that do not contain iron. Aluminium is widely used, often in alloy forms. An example is duralumin, an alloy used in aircraft manufacturing, which also contains copper (4.4%) and magnesium (1.5%). Aluminium can also be alloyed with titanium to produce very strong, lightweight metals. Copper is an excellent electrical conductor, which makes it ideal for use in electric wires. Good ductility also makes it suitable for pipes. Copper is widely used in alloys, notably brass (copper and zinc) and bronze (copper and tin, and sometimes lead).',
          ar: 'المعادن اللاحديدية (non-ferrous) هي معادن ما فيها حديد. الألمنيوم (aluminium) مستخدم بكثرة، وغالبًا بصيغة خلائط (alloy forms). مثال: الدوراليومين (duralumin) خليط بيُستخدم بصناعة الطائرات، وبيحتوي كمان نحاس (copper) بنسبة 4.4% ومغنيسيوم (magnesium) 1.5%. الألمنيوم ممكن ينخلط كمان مع التيتانيوم (titanium) لإنتاج معادن قوية جدًا وخفيفة الوزن (lightweight). النحاس موصل كهربائي ممتاز (excellent electrical conductor) — مثالي للأسلاك الكهربائية، وليونته الجيدة (ductility) بتخلّيه مناسب للأنابيب (pipes). والنحاس بيُستخدم بكثرة بالخلائط، أشهرها البراس (brass: نحاس وزنك zinc) والبرونز (bronze: نحاس وقصدير tin، وأحيانًا رصاص lead).',
          simple: 'ألمنيوم خفيف → طائرات (دوراليومين = Al + 4.4% نحاس + 1.5% مغنيسيوم). نحاس موصل ولين → أسلاك وأنابيب. brass = Cu+Zn · bronze = Cu+Sn.',
          audio: 'audio/u13_s01.mp3',
          keys: ['non-ferrous', 'aluminium', 'duralumin', 'aircraft', 'copper', 'magnesium', 'titanium', 'electrical conductor', 'ductility', 'brass', 'bronze']
        },
        {
          en: 'Silver is a precious metal — a reference to its high cost. It is a better electrical conductor than any other material, so it is often used for electronic connections. Another precious metal — gold — is also an excellent conductor, and is highly corrosion-resistant. The chemical symbols: aluminium = Al, copper = Cu, magnesium = Mg, titanium = Ti, zinc = Zn, tin = Sn, lead = Pb, silver = Ag and gold = Au.',
          ar: 'الفضة (silver) معدن ثمين (precious) — يعني غالي. وهي أفضل موصل كهربائي بين كل المواد، عشان هيك بتُستخدم كتير بوصلات الإلكترونيات (electronic connections). ومعدن ثمين تاني — الذهب (gold) — كمان موصل ممتاز، وعالي المقاومة للتآكل (corrosion-resistant). الرموز الكيميائية: ألمنيوم Al، نحاس Cu، مغنيسيوم Mg، تيتانيوم Ti، زنك Zn، قصدير Sn، رصاص Pb، فضة Ag، ذهب Au.',
          simple: 'أفضل موصل كهربا بالعالم = فضة (مش نحاس!) — بس غالية فبتنحط بلمسات وصغيرة بالإلكترونيات. الذهب: موصل + ما بيتآكل.',
          audio: 'audio/u13_s02.mp3',
          keys: ['silver', 'precious metal', 'electronic connections', 'gold', 'corrosion-resistant', 'chemical symbols']
        }
      ]
    },
    {
      id: 'plating', title: 'B. Plating with non-ferrous metals', arTitle: 'التطلية بالمعادن اللاحديدية', poster: 'electroplate',
      paras: [
        {
          en: 'Non-ferrous metals can be used to protect steel from corrosion by plating it — that is, covering it with a thin layer of metal. An example is galvanizing (zinc plating). Steel can be hot-dip galvanized, by placing it in molten (liquid) zinc. It can also be electro-galvanized, which is a type of electroplating. With this technique, the steel component is placed in a liquid (often an acid) — called the electrolyte — and connected to the negative terminal (−) of an electrical supply, to become the cathode (the negative side). A piece of zinc is also placed in the electrolyte, and is connected to the positive terminal (+) of the supply. This then becomes the anode (the positive side).',
          ar: 'المعادن اللاحديدية ممكن تحمي الحديد من التآكل بتطليته (plating) — يعني تغطيته بطبقة رفيعة من معدن. مثال: الجلفنة (galvanizing = تطلية زنك). الحديد ممكن يتجلفن بالغمس الحار (hot-dip): بوضعه بزنك منصهر (molten — سائل). وممكن يتجلفن كهربائيًا (electro-galvanized) — نوع من التطلية الكهربائية (electroplating). بها التقنية، قطعة الحديد بتتحط بسائل (غالبًا حامض) اسمه المنحل الكهربائي (electrolyte) وبتتوصّل بالقطب السالب (−) لمصدر كهربا فبتصير الكاثود (cathode — الجهة السالبة). وقطعة زنك بتتحط بالمنحل وبتتوصّل بالقطب الموجب (+) فبتصير الأنود (anode — الجهة الموجبة).',
          simple: 'جلفنة = طبقة زنك على حديد. غمس حار = تغمسها بزنك مصهور. كهربائية = حوض حامض: الحديد على (−) والزنك على (+).',
          audio: 'audio/u13_s03.mp3',
          keys: ['plating', 'galvanizing', 'zinc plating', 'hot-dip galvanized', 'molten', 'electro-galvanized', 'electroplating', 'electrolyte', 'negative terminal', 'cathode', 'positive terminal', 'anode']
        },
        {
          en: 'An electric current then flows between the pieces of metal, through the electrolyte. This causes a chemical reaction, which deposits zinc on the cathode, plating the component. A related process, called anodizing, is used to protect aluminium. The component to be anodized is connected to the positive terminal (to become the anode) and placed in an electrolyte, with a cathode. As electricity flows, aluminium oxide is deposited on the anode. As this is harder than aluminium metal, it provides protection.',
          ar: 'تيار كهربائي (electric current) بيمشي بين قطعتي المعدن عبر المنحل الكهربائي. هاد بيسبب تفاعل كيميائي بيرسّب (deposits) زنك على الكاثود — متطليًا القطعة. عملية قريبة اسمها الأنودة (anodizing) بتُستخدم لحماية الألمنيوم. القطعة المراد أنودتها بتتوصّل بالقطب الموجب (فبتصير الأنود) وبتتحط بمنحل كهربائي مع كاثود. ومع مرور الكهربا، أكسيد الألمنيوم (aluminium oxide) بيترسّب على الأنود. ولأنو أصلب من معدن الألمنيوم نفسه، بيعطي حماية.',
          simple: 'جلفنة: الزنك بيروح عالقطعة (كاثود). أنودة: القطعة نفسها أنود، وبيتكوّن عليها أكسيد ألمنيوم أصلب منها — درع ملوّن زي إطارات الشبابيك.',
          audio: 'audio/u13_s04.mp3',
          keys: ['electric current', 'deposits', 'anodizing', 'aluminium oxide', 'harder', 'protection']
        }
      ]
    }
  ],
  examples: [
    { title: 'ليش أسلاك البيت نحاس؟', ar: 'النحاس موصل كهربائي ممتاز ولين (ductile) — بينسحب لأسلاك رفيعة طويلة بدون ما ينكسر، وبينثني بالجدار. الفضة أحسن منه توصيلًا بس غالية. والألمنيوم أرخص بس توصيله أقل وبيتشقق مع الثني.', sol: 'توصيل + ليونة = نحاس', audio: 'audio/u13_ex1.mp3' },
    { title: 'جسم الطائرة دوراليومين', ar: 'ألمنيوم لحاله خفيف بس طري. زوّد 4.4% نحاس و 1.5% مغنيسيوم وصار عندك duralumin: خفيف وقوي — مثالي لجسم وأجنحة الطائرات. الخلطة الصغيرة بتغيّر الخواص كليًا.', sol: 'Al + 4.4% Cu + 1.5% Mg = دوراليومين', audio: 'audio/u13_ex2.mp3' },
    { title: 'ليش البراغي "مجلفنة"؟', ar: 'البراغي والشبك المجلفن مغموسة بزنك منصهر (hot-dip). طبقة الزنك الرفيعة بتحمي الحديد من الصدأ بهوا البحر. الزنك بيضحّي بنفسه: بيتآكل قبل الحديد.', sol: 'طبقة زنك = حماية من الصدأ', audio: 'audio/u13_ex3.mp3' },
    { title: 'إطار الألمنيوم الملوّن', ar: 'إطارات الشبابيك الألمنيوم الدهبي أو الفضي معمولة بالأنودة (anodizing): القطعة بتتوصّل بالقطب الموجب بحوض إلكتروليت، وبيتكوّن عليها أكسيد ألمنيوم أصلب من المعدن نفسه — حماية ولون يدوم.', sol: 'أكسيد أنودي = أصلب من الألمنيوم', audio: 'audio/u13_ex4.mp3' }
  ],
  terms: [
    ['non-ferrous metals', 'معادن لاحديدية', 'لا تحتوي حديد'], ['aluminium (Al)', 'ألمنيوم', 'خفيف، أساس الطائرات'],
    ['duralumin', 'دوراليومين', 'Al + 4.4% Cu + 1.5% Mg'], ['aircraft manufacturing', 'صناعة الطائرات', 'استعمال الدوراليومين'],
    ['magnesium (Mg)', 'مغنيسيوم', 'معدن خفيف بالخلائط'], ['titanium (Ti)', 'تيتانيوم', 'قوي وخفيف'],
    ['lightweight', 'خفيف الوزن', 'ثقل قليل'], ['copper (Cu)', 'نحاس', 'موصل ممتاز'],
    ['electrical conductor', 'موصل كهربائي', 'يمرر التيار'], ['electric wires', 'أسلاك كهربائية', 'استعمال النحاس'],
    ['ductility', 'ليونة', 'قابلية السحب دون كسر'], ['pipes', 'أنابيب', 'من ليونة النحاس'],
    ['brass', 'براس (نحاس أصفر)', 'نحاس + زنك'], ['bronze', 'برونز', 'نحاس + قصدير (ورصاص)'],
    ['zinc (Zn)', 'زنك', 'للجلفنة والبراس'], ['tin (Sn)', 'قصدير', 'مع النحاس = برونز'],
    ['lead (Pb)', 'رصاص', 'أحيانًا بالبرونز'], ['silver (Ag)', 'فضة', 'أفضل موصل كهربائي'],
    ['gold (Au)', 'ذهب', 'موصل ومقاوم للتآكل'], ['precious metal', 'معدن ثمين', 'غالي الثمن'],
    ['electronic connections', 'وصلات إلكترونية', 'لمسات فضة/ذهب'], ['corrosion-resistant', 'مقاوم للتآكل', 'لا يصدأ'],
    ['plating', 'تطلية', 'طبقة معدنية رفيعة'], ['galvanizing', 'جلفنة', 'تطلية زنك'],
    ['hot-dip galvanized', 'مجلفن بالغمس الحار', 'غمس بزنك منصهر'], ['molten', 'منصهر', 'سائل بالحرارة'],
    ['electroplating', 'تطلية كهربائية', 'ترسيب بتيار'], ['electrolyte', 'منحل كهربائي', 'سائل ناقل (حامض)'],
    ['cathode', 'كاثود', 'القطب السالب'], ['anode', 'أنود', 'القطب الموجب'],
    ['negative terminal', 'قطب سالب (−)', 'جهة الكاثود'], ['positive terminal', 'قطب موجب (+)', 'جهة الأنود'],
    ['electric current', 'تيار كهربائي', 'يسبب الترسيب'], ['deposit', 'يرسّب', 'يثبّت معدن على السطح'],
    ['anodizing', 'أنودة', 'حماية الألمنيوم بأكسيده'], ['aluminium oxide', 'أكسيد الألمنيوم', 'أصلب من المعدن']
  ],
  questions: [
    { q: 'Non-ferrous metals are not based on ______.', opts: ['iron', 'copper', 'zinc', 'tin'], a: 0, why: 'بدون حديد.' },
    { q: 'Duralumin is used in ______ manufacturing.', opts: ['car', 'aircraft', 'ship', 'bridge'], a: 1, why: 'الطائرات.' },
    { q: 'Duralumin contains 4.4% copper and 1.5% ______.', opts: ['zinc', 'magnesium', 'tin', 'lead'], a: 1, why: 'مغنيسيوم.' },
    { q: 'Aluminium alloyed with titanium gives very strong, ______ metals.', opts: ['heavy', 'lightweight', 'cheap', 'rusty'], a: 1, why: 'خفيفة الوزن.' },
    { q: 'Copper is ideal for electric wires because it is an excellent electrical ______.', opts: ['insulator', 'conductor', 'magnet', 'resistor'], a: 1, why: 'موصل ممتاز.' },
    { q: 'Good ductility makes copper suitable for ______.', opts: ['pipes', 'nails', 'glass', 'engines'], a: 0, why: 'أنابيب.' },
    { q: 'Brass = copper + ______.', opts: ['tin', 'zinc', 'lead', 'silver'], a: 1, why: 'نحاس وزنك.' },
    { q: 'Bronze = copper + ______ (sometimes lead).', opts: ['zinc', 'tin', 'iron', 'gold'], a: 1, why: 'نحاس وقصدير.' },
    { q: 'At room temperature, the most electrically conductive of these metals is ______.', opts: ['copper', 'silver', 'aluminium', 'gold'], a: 1, why: 'الفضة.' },
    { q: 'Gold is highly ______-resistant.', opts: ['corrosion', 'heat', 'wear', 'shock'], a: 0, why: 'ما بيتآكل.' },
    { q: 'Plating means covering with a ______ layer of metal.', opts: ['thick', 'thin', 'hot', 'double'], a: 1, why: 'طبقة رفيعة.' },
    { q: 'Galvanizing is ______ plating.', opts: ['tin', 'zinc', 'silver', 'copper'], a: 1, why: 'زنك.' },
    { q: 'Hot-dip galvanizing uses ______ zinc.', opts: ['solid', 'molten', 'powdered', 'gaseous'], a: 1, why: 'منصهر سائل.' },
    { q: 'In electroplating, the steel component becomes the ______.', opts: ['anode', 'cathode', 'electrolyte', 'terminal'], a: 1, why: 'على القطب السالب.' },
    { q: 'The zinc piece is connected to the ______ terminal.', opts: ['negative', 'positive', 'earth', 'neutral'], a: 1, why: 'موجب = أنود.' },
    { q: 'The liquid in electroplating is called the ______.', opts: ['electrode', 'electrolyte', 'oxide', 'alloy'], a: 1, why: 'منحل كهربائي.' },
    { q: 'Anodizing protects ______.', opts: ['steel', 'aluminium', 'copper', 'zinc'], a: 1, why: 'أكسيد ألمنيوم صلب.' },
    { q: 'In anodizing, the component is connected to the ______ terminal.', opts: ['negative', 'positive', 'neutral', 'earth'], a: 1, why: 'أنود.' }
  ],
  exam: [
    { q: 'Al is the symbol for ______.', opts: ['silver', 'aluminium', 'gold', 'lead'], a: 1 },
    { q: 'Cu is the symbol for ______.', opts: ['cobalt', 'copper', 'carbon', 'chromium'], a: 1 },
    { q: 'A precious metal has a high ______.', opts: ['cost', 'weight', 'melting point', 'size'], a: 0 },
    { q: 'Silver is often used for electronic ______.', opts: ['cases', 'connections', 'screens', 'batteries'], a: 1 },
    { q: 'Brass and bronze are both alloys of ______.', opts: ['iron', 'copper', 'zinc', 'aluminium'], a: 1 },
    { q: 'Plating protects steel from ______.', opts: ['heat', 'corrosion', 'bending', 'noise'], a: 1 },
    { q: 'Molten means ______.', opts: ['solid', 'liquid', 'gas', 'frozen'], a: 1 },
    { q: 'Electro-galvanizing is a type of ______.', opts: ['welding', 'electroplating', 'anodizing', 'casting'], a: 1 },
    { q: 'In this electroplating cell, the cathode is the ______ side.', opts: ['positive', 'negative', 'neutral', 'hot'], a: 1 },
    { q: 'In this electroplating cell, the anode is the ______ side.', opts: ['positive', 'negative', 'cold', 'soft'], a: 0 },
    { q: 'Current deposits zinc on the ______.', opts: ['anode', 'cathode', 'electrolyte', 'supply'], a: 1 },
    { q: 'Anodizing forms an aluminium ______ layer on the anode.', opts: ['metal', 'oxide', 'zinc', 'paint'], a: 1 },
    { q: 'Aluminium oxide is ______ than aluminium metal.', opts: ['softer', 'harder', 'heavier', 'cheaper'], a: 1 }
  ]
};
