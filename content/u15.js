/* Unit 15: Minerals and Ceramics — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u15 = {
  id: 'u15', unit: 'Unit 15', title: 'Minerals and Ceramics', arTitle: 'المعادن والسيراميك',
  intro: {
    ar: 'من الرمل للزجاج، ومن الطين للطوب: هالوحدة بتشرح الفرق بين mineral و rock، وكيف السخونة بتحوّل المواد لسيراميك (vitrified)، وأنواع الزجاج الثلاثة: annealed و toughened و laminated — وليش زجاج السيارة الأمامي مش أي زجاج.',
    audio: 'audio/u15_intro.mp3'
  },
  sections: [
    {
      id: 'minerals', title: 'A. Mineral and ceramic engineering materials', arTitle: 'المعادن ومواد السيراميك', poster: 'minerals',
      paras: [
        {
          en: 'A mineral is a natural, inorganic material — one that is not living — which is found in the ground, often within rocks. Minerals are quite pure. Rocks, on the other hand, can be mixtures of several minerals, and may also contain previously organic material. Examples of minerals include different types of ore, from which metal can be extracted, such as iron ore.',
          ar: 'المعدن (mineral) مادة طبيعية غير عضوية (inorganic) — يعني مش كائن حي — بتتلاقى بالأرض، غالبًا ضمن الصخور. المعادن نقية نسبيًا. أما الصخور (rocks)، فممكن تكون خليط من عدة معادن، وممكن تحتوي مواد كانت عضوية سابقًا. من أمثلة المعادن أنواع الخامات (ore) اللي بينستخرج منها المعدن، زي خام الحديد (iron ore).',
          simple: 'معدن = مادة نقية من باطن الأرض، مش حية. صخر = خليط معادن. خام = معدن بنستخرج منه فلز زي الحديد.',
          audio: 'audio/u15_s01.mp3',
          keys: ['mineral', 'inorganic', 'rocks', 'pure', 'ore', 'extracted', 'iron ore']
        },
        {
          en: 'Non-metallic minerals include diamond, an extremely hard form of carbon, which is used as an abrasive — a very hard and rough material — in cutting tools; it is frequently referred to as industrial diamond when used in engineering. They also include silicon, found in sand as silica (silicon dioxide), which can be heated to high temperatures to make glass.',
          ar: 'المعادن اللامعدنية (non-metallic) بتشمل: الألماس (diamond)، وهو شكل قاسي جدًا من الكربون، بيُستخدم كمادة كاشطة (abrasive) — قاسية وخشنة جدًا — بأدوات القص، وبيتسمّى ألماس صناعي (industrial diamond) لما يُستخدم بالهندسة. وبتشمل كمان السيليكون (silicon)، الموجود بالرمل على شكل سيليكا (silica — ثاني أكسيد السيليكون)، واللي ممكن تسخينه لدرجات حرارة عالية لصناعة الزجاج.',
          simple: 'ألماس = أقسى مادة، مش بس للخواتم — للقص والكشط بالمصانع. رمل = سيليكا = لو سخّنتها كتير بتعمل زجاج.',
          audio: 'audio/u15_s02.mp3',
          keys: ['diamond', 'carbon', 'abrasive', 'cutting tools', 'industrial diamond', 'silicon', 'silica', 'glass']
        },
        {
          en: 'Generally, inorganic, non-metallic materials that have been formed by heating are called ceramics. Glass is therefore a ceramic. When materials are heated to extremely high temperatures to form ceramics that are glasslike — with a structure like that of glass — we say that they are vitrified. Ceramic materials are used to make construction materials such as bricks. These are made from clay, and are then fired in a kiln — heated to a high temperature in an industrial oven. Clay can also be vitrified, for example to make waterproof pipes.',
          ar: 'عمومًا، المواد غير العضوية واللامعدنية اللي اتشكّلت بالتسخين اسمها سيراميك (ceramics). إذن الزجاج سيراميك. ولما تنُسخَّن المواد لدرجات حرارة عالية جدًا عشان تتشكّل سيراميك زجاجي الشكل (glasslike) — يعني تركيبته زي تركيبة الزجاج — بنقول إنها مُزججة (vitrified). مواد السيراميك بتنستخدم لمواد بناء زي الطوب (bricks)، اللي بينعمل من الطين (clay) وبعدين بيُحرق بفرن (fired in a kiln) — يعني يتسخّن لدرجة حرارة عالية بفرن صناعي. والطين كمان ممكن يتزجّج — مثلًا لصناعة أنابيب مقاومة للمي (waterproof pipes).',
          simple: 'سيراميك = أي مادة غير عضوية غير معدنية اتشكّلت بالنار. طوب = طين محروق بفرن. vitrified = اتسخّن لحد ما صار زي الزجاج — زي الأنابيب المعزولة ضد المي.',
          audio: 'audio/u15_s03.mp3',
          keys: ['ceramics', 'glasslike', 'vitrified', 'bricks', 'clay', 'fired', 'kiln', 'waterproof pipes']
        }
      ]
    },
    {
      id: 'glass', title: 'B. Glass', arTitle: 'الزجاج', poster: 'glasstypes',
      paras: [
        {
          en: 'Sheets of glass, which are obviously flat and thin, are called float glass. This refers to the manufacturing technique where molten glass is floated on molten tin, to produce flat sheets. Usually, after float glass has been formed, it is annealed — it is left to cool slowly. But if it is left in this state, and the glass later gets broken, it breaks into dangerous, sharp pieces. So for most engineering and architectural uses, annealed glass is unsuitable. We need to use what we call safety glass.',
          ar: 'ألواح الزجاج (sheets)، اللي هي واضح إنها مسطّحة ورفيعة، اسمها زجاج مصقول (float glass). الاسم من تقنية التصنيع: الزجاج المنصهر (molten) بيطفو على قصدير منصهر، فبينتج ألواح مسطّحة. عادةً بعد ما يتشكّل، الزجاج بيُبرَّد ببطء (annealed). بس لو اتترك بهالحالة وبعدين انكسر، بينكسر لقطع خطيرة وحادة. فلمعظم الاستخدامات الهندسية والمعمارية، الزجاج المبرَّد مش مناسب — منحتاج اللي منسمّيه زجاج أمان (safety glass).',
          simple: 'float glass = زجاج مسطّح انعمل بطفوه على قصدير سائل. annealed = تبريد بطيء عادي — بس لما ينكسر: شظايا حادة خطيرة. الحل؟ زجاج أمان.',
          audio: 'audio/u15_s04.mp3',
          keys: ['float glass', 'molten', 'tin', 'annealed', 'sharp pieces', 'safety glass']
        },
        {
          en: 'One type of safety glass is toughened glass, also called tempered glass. As the term suggests, the glass is tempered — heated and kept hot for a certain time, to change its structure. Then if tempered glass is broken, it shatters — it breaks into tiny pieces. These are a lot safer than the long, sharp pieces produced when annealed glass breaks. The disadvantage of toughened glass is that it cannot withstand impacts from small objects, such as flying stones. So that makes it unsuitable for vehicle windscreens.',
          ar: 'نوع من زجاج الأمان هو الزجاج المقوّى (toughened)، واسمه كمان الزجاج المُقسّى (tempered). زي ما الاسم بيوحي، الزجاج بيُقسّى — بيتسخّن وبيضل سخون لفترة معيّنة عشان يتغيّر تركيبه. وبعدين لو انكسر الزجاج المقسّى، بيتهشّم (shatters) — بينكسر لقطع صغيرة جدًا. هاي أأمن بكتير من القطع الطويلة الحادة اللي بتنتج من الزجاج المبرَّد. عيب الزجاج المقوّى إنه ما بيتحمّل (withstand) الصدمات من أجسام صغيرة زي الحجارة المتطايرة — فهاد بيخليه مش مناسب للزجاج الأمامي للسيارات (windscreens).',
          simple: 'زجاج الموبايل وزجاج باب المحل: مقسّى — بينكسر لحبيبات صغيرة مش حادة. بس حجر صغير طاير ممكن يكسّره كله — عشان هيك مش للسيارات.',
          audio: 'audio/u15_s05.mp3',
          keys: ['toughened glass', 'tempered glass', 'shatters', 'tiny pieces', 'withstand impacts', 'windscreens']
        },
        {
          en: 'So in cases where impacts are a problem, another type of safety glass — laminated glass — is generally used. This is made by laminating glass with a polymer: making a glass and polymer “sandwich”, with a sheet of polymer in the middle and sheets of glass at either side. The advantage is not just that it is very strong. The layers of glass are bonded to the polymer — they are stuck to it — so if the glass does break, the broken pieces are held together and do not fly.',
          ar: 'فبالحالات اللي الصدمات فيها مشكلة، بيُستخدم نوع تاني من زجاج الأمان: الزجاج المغلّف (laminated glass). بينعمل بتغليف الزجاج ببوليمر (polymer): يعني "ساندويش" زجاج وبوليمر — لوح بوليمر بالنص وألواح زجاج عالطرفين. الميزة مش بس إنه قوي جدًا: طبقات الزجاج ملتصقة (bonded) بالبوليمر — ملزوقة فيه — فلو انكسر الزجاج، القطع المكسّرة بتضل متماسكة ومش بتتطاير.',
          simple: 'زجاج السيارة الأمامي = ساندويش: زجاج–بوليمر–زجاج. لو انضرب بحجر، بتشقق بس القطع بتضل لازقة بالطبقة الوسطى — ما بتطير بوشك.',
          audio: 'audio/u15_s06.mp3',
          keys: ['laminated glass', 'polymer', 'sandwich', 'bonded', 'held together']
        }
      ]
    }
  ],
  examples: [
    { title: 'زجاج الخليل من رمل غزة', ar: 'الزجاج بينعمل أساسًا من رمل — سيليكا بتتسخّن لدرجة عالية جدًا. وصناعة الزجاج بالخليل مشهورة من مئات السنين: نفس المبدأ، رمل منصهر يتشكّل زجاج. الرمل العادي اللي بتلاقيه بالشارع هو نفس المادة الخام لزجاج شباك بيتكم.', sol: 'sand (silica) + heat = glass', audio: 'audio/u15_ex1.mp3' },
    { title: 'حجر على زجاج سيارة', ar: 'ليش حجر صغير طاير بيعمل "زيز" بزجاج السيارة الأمامي بس ما بيفرقعه؟ لأنه laminated: طبقة البوليمر بالنص بتمسك القطع. أما نفس الحجر على زجاج شباك البيت العادي (annealed)؟ شظايا حادة خطيرة. ولو كان toughened؟ كان تهشّم كامل لحبيبات.', sol: 'laminated للزجاج الأمامي', audio: 'audio/u15_ex2.mp3' },
    { title: 'الطوب من الطين', ar: 'الطين لما ينحرق بفرن (kiln) بيتحوّل لمادة سيراميك قاسية = طوبة. ولو سخّنا الطين أكثر لدرجة التزجيج (vitrified)، بتطلع أنابيب ما بتسرّب مي — زي أنابيب الصرف القديمة. نفس الطين، فرق درجة الحرارة بس.', sol: 'clay + kiln = brick', audio: 'audio/u15_ex3.mp3' },
    { title: 'قرص القص بالألماس', ar: 'ديسك القص اللي بيقص حديد وحجر عليه حبيبات ألماس صناعي (industrial diamond). الألماس أقسى مادة طبيعية — فبيشتغل كاشط (abrasive) ياكل أي سطح. مش كل ألماس خواتم!', sol: 'diamond = abrasive', audio: 'audio/u15_ex4.mp3' }
  ],
  terms: [
    ['mineral', 'معدن', 'مادة طبيعية غير عضوية من باطن الأرض'], ['inorganic', 'غير عضوي', 'مش من كائن حي'],
    ['organic', 'عضوي', 'من كائن حي'], ['rock', 'صخر', 'خليط معادن'],
    ['pure', 'نقي', 'غير مخلوط'], ['ore', 'خام', 'معدن يُستخرج منه فلز'],
    ['extracted', 'مستخرَج', 'مُخرج من الأرض'], ['iron ore', 'خام حديد', 'مصدر الحديد'],
    ['diamond', 'ألماس', 'أقسى شكل كربون'], ['carbon', 'كربون', 'عنصر C'],
    ['abrasive', 'كاشط', 'مادة قاسية خشنة للقص'], ['industrial diamond', 'ألماس صناعي', 'ألماس لأدوات القص'],
    ['silicon', 'سيليكون', 'عنصر Si'], ['silica', 'سيليكا', 'ثاني أكسيد السيليكون بالرمل'],
    ['ceramics', 'سيراميك', 'مواد غير عضوية غير معدنية مُشكّلة بالحرارة'], ['glasslike', 'زجاجي الشكل', 'تركيبه زي الزجاج'],
    ['vitrified', 'مُزجَّج', 'مسخّن لحد صار زجاجي'], ['bricks', 'طوب', 'طين محروق'],
    ['clay', 'طين', 'مادة الطوب والفخار'], ['fired', 'محروق', 'مسخّن بفرن'],
    ['kiln', 'فرن حرق', 'فرن صناعي عالي الحرارة'], ['waterproof', 'مقاوم للمي', 'لا يمرّر مي'],
    ['float glass', 'زجاج مصقول', 'ألواح مسطحة على قصدير منصهر'], ['molten', 'منصهر', 'سائل من الحرارة'],
    ['annealed', 'مبرَّد ببطء', 'تبريد عادي — شظايا حادة'], ['safety glass', 'زجاج أمان', 'بينكسر بأمان'],
    ['toughened glass', 'زجاج مقوّى', 'مقسّى بالحرارة'], ['tempered glass', 'زجاج مقسّى', 'اسم آخر للمقوّى'],
    ['shatters', 'يتهشّم', 'ينكسر لقطع صغيرة'], ['withstand impacts', 'يتحمّل الصدمات', 'يقاوم الضربات'],
    ['windscreen', 'زجاج أمامي للسيارة', 'واجهة السيارة الزجاجية'], ['laminated glass', 'زجاج مغلّف', 'ساندويش زجاج-بوليمر-زجاج'],
    ['polymer', 'بوليمر', 'مادة بلاستيكية لاصقة'], ['bonded', 'ملتصق', 'ملزوق بطبقة أخرى']
  ],
  questions: [
    { q: 'A mineral is a natural, ______ material.', opts: ['organic', 'inorganic', 'living', 'man-made'], a: 1, why: 'معدن = غير عضوي، مش حي.' },
    { q: 'Rocks can be mixtures of several ______.', opts: ['metals', 'minerals', 'glasses', 'polymers'], a: 1, why: 'الصخر خليط معادن.' },
    { q: 'An ore is a mineral from which ______ can be extracted.', opts: ['glass', 'metal', 'clay', 'polymer'], a: 1, why: 'خام = مصدر فلز زي iron ore.' },
    { q: 'Diamond is an extremely hard form of ______.', opts: ['silicon', 'carbon', 'iron', 'tin'], a: 1, why: 'ألماس = كربون.' },
    { q: 'In cutting tools, diamond is used as a(n) ______.', opts: ['lubricant', 'abrasive', 'plasticizer', 'retarder'], a: 1, why: 'كاشط قاسي وخشن.' },
    { q: 'Diamond used in engineering is called ______ diamond.', opts: ['jewelry', 'industrial', 'soft', 'organic'], a: 1, why: 'industrial diamond.' },
    { q: 'Silicon is found in sand as ______.', opts: ['silica (silicon dioxide)', 'carbon', 'iron ore', 'clay'], a: 0, why: 'رمل = سيليكا SiO2.' },
    { q: 'Heating silica to high temperatures makes ______.', opts: ['brick', 'glass', 'steel', 'concrete'], a: 1, why: 'سيليكا + حرارة = زجاج.' },
    { q: 'Inorganic, non-metallic materials formed by heating are called ______.', opts: ['metals', 'polymers', 'ceramics', 'minerals'], a: 2, why: 'سيراميك = مشكّلة بالحرارة.' },
    { q: 'Materials heated to become glasslike are said to be ______.', opts: ['annealed', 'vitrified', 'laminated', 'cast'], a: 1, why: 'vitrified = مُزجَّج.' },
    { q: 'Bricks are made from clay fired in a ______.', opts: ['kiln', 'mould', 'tank', 'press'], a: 0, why: 'فرن حرق = kiln.' },
    { q: 'Vitrified clay is used to make ______ pipes.', opts: ['flexible', 'waterproof', 'steel', 'short'], a: 1, why: 'مزجّج = مقاوم للمي.' },
    { q: 'Float glass is floated on molten ______.', opts: ['water', 'tin', 'iron', 'sand'], a: 1, why: 'قصدير منصهر.' },
    { q: 'Annealed glass breaks into ______ pieces.', opts: ['tiny safe', 'dangerous sharp', 'no', 'powder'], a: 1, why: 'شظايا حادة خطيرة.' },
    { q: 'Tempered glass is another name for ______ glass.', opts: ['float', 'annealed', 'toughened', 'laminated'], a: 2, why: 'toughened = tempered.' },
    { q: 'When toughened glass breaks, it ______ into tiny pieces.', opts: ['melts', 'shatters', 'bends', 'floats'], a: 1, why: 'shatters = يتهشّم.' },
    { q: 'A windscreen needs to hold its fragments together after impacts from ______ such as airborne stones.', opts: ['large objects', 'small objects', 'water', 'sunlight'], a: 1, why: 'حجارة صغيرة متطايرة بتكسّره.' },
    { q: 'Laminated glass is a “sandwich” of glass and ______.', opts: ['tin', 'polymer', 'sand', 'clay'], a: 1, why: 'بوليمر بالنص.' },
    { q: 'In laminated glass, broken pieces are ______.', opts: ['flying', 'held together', 'melted', 'sharp'], a: 1, why: 'ملتصقة بالبوليمر.' }
  ],
  exam: [
    { q: 'Minerals are found ______.', opts: ['in factories', 'in the ground', 'in wood', 'in glass'], a: 1 },
    { q: 'Minerals are quite ______.', opts: ['mixed', 'pure', 'organic', 'soft'], a: 1 },
    { q: 'Rocks may contain previously ______ material.', opts: ['metallic', 'organic', 'liquid', 'glass'], a: 1 },
    { q: 'Iron ore is an example of a(n) ______.', opts: ['rock only', 'ore', 'ceramic', 'polymer'], a: 1 },
    { q: 'Industrial diamond is used in ______.', opts: ['rings', 'cutting tools', 'windows', 'pipes'], a: 1 },
    { q: 'Silica is silicon ______.', opts: ['monoxide', 'dioxide', 'carbide', 'metal'], a: 1 },
    { q: 'Glass is a type of ______.', opts: ['metal', 'ceramic', 'mineral ore', 'polymer'], a: 1 },
    { q: 'Vitrified means heated until ______.', opts: ['melted fully', 'glasslike', 'soft', 'wet'], a: 1 },
    { q: 'Bricks are fired in a(n) ______.', opts: ['industrial oven (kiln)', 'open fire', 'fridge', 'mould only'], a: 0 },
    { q: 'Float glass is made by floating molten glass on molten ______.', opts: ['lead', 'tin', 'copper', 'water'], a: 1 },
    { q: 'Unprotected annealed glass is ______ where sharp breakage fragments would be a safety hazard.', opts: ['perfect', 'unsuitable', 'mandatory', 'cheap only'], a: 1 },
    { q: 'Heating followed by rapid cooling changes the internal stress ______ of thermally tempered glass.', opts: ['color', 'structure', 'weight', 'size'], a: 1 },
    { q: 'Windscreens are made of ______ glass.', opts: ['annealed', 'toughened', 'laminated', 'float only'], a: 2 },
    { q: 'The middle layer of laminated glass is ______.', opts: ['glass', 'polymer', 'tin', 'air'], a: 1 }
  ]
};
