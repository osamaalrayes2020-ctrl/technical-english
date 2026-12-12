/* Unit 1: Drawings — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u1draw = {
  id: 'u1draw', unit: 'Unit 1', title: 'Drawings', arTitle: 'الرسومات الهندسية',
  intro: {
    ar: 'أغلب معلومات التصميم الهندسي بتنقل بالرسومات، واليوم بتنتج بالحاسوب بأنظمة كاد (CAD). المقياس (scale) عامل أساسي: 1:10 يعني 100 مم حقيقة = 10 مم بالرسم. رسومات الترتيب العام (GA) بمقياس صغير، والتفصيلية (detail) بمقياس كبير أو حتى مكبّرة (2:1). والمخططات التخطيطية (schematics) بتبسّط الدوائر والشبكات. والمناظير: مسقط أفقي (plan)، واجهة (elevation)، مقطع (section)، منظور متفكك (exploded view)، وإسقاطات ثلاثية الأبعاد: منحرف (oblique 45°) ومتساوي القياس (isometric 30°).',
    audio: 'audio/u1draw_intro.mp3'
  },
  sections: [
    {
      id: 'scales', title: 'A. Drawing types and scales', arTitle: 'أنواع الرسومات والمقاييس', poster: 'drawscale',
      paras: [
        {
          en: 'In engineering, most design information is shown on drawings. Today, drawings are generally not drawn by hand. They are produced on computer, using CAD (computer-aided design) systems.',
          ar: 'بالهندسة، أغلب معلومات التصميم بتنعرض عالرسومات. اليوم الرسومات عمومًا مش مرسومة بالإيد: بتنتج عالحاسوب بأنظمة كاد (CAD — التصميم بمساعدة الحاسوب).',
          simple: 'الرسمة الهندسية بتوصّل فكرة التصميم. زمان كانوا يرسموها بالإيد؛ اليوم بنستخدم برنامج رسم اسمه CAD. وإذا شفت dwg فهي اختصار drawing.',
          audio: 'audio/u1draw_s01.mp3',
          keys: ['design information', 'drawings', 'drawn by hand', 'CAD', 'computer-aided design']
        },
        {
          en: 'A key factor on a drawing is the scale — that is, the size of items on the drawing in relation to their real size. When all the items on a drawing are shown relative to their real size, the drawing is drawn to scale, and can be called a scale drawing. An example of a scale is 1:10 (one to ten). At 1:10, an object with a length of 100 mm in real life would measure 10 mm on the drawing.',
          ar: 'عامل أساسي بالرسم هو المقياس (scale) — يعني حجم العناصر بالرسم نسبة لحجمها الحقيقي. لما كل العناصر تكون مرسومة بنسبة لحجمها الحقيقي، الرسم مسموط بمقياس (drawn to scale) وبيتسمّى رسم بمقياس (scale drawing). مثال: 1:10 (واحد لعشرة) — جسم طوله 100 مم بالواقع بيقيس 10 مم عالرسم.',
          simple: 'المقياس بيقولك قديش صغّرنا أو كبّرنا الشي بالرسم. مثلًا، 1:10 يعني كل 1 ملم عالورق بيمثّل 10 ملم بالحقيقة.',
          audio: 'audio/u1draw_s02.mp3',
          keys: ['scale', 'real size', 'drawn to scale', 'scale drawing', '1:10', 'one to ten']
        },
        {
          en: 'Most engineering designs consist of a set of drawings (a number of related drawings). General arrangement (GA) drawings show whole devices or structures, using a small scale — objects on the drawing are small relative to their real size (for example, a 1:100 drawing of an entire building). Detail drawings show parts in detail, using a large scale, such as 1:5 or 1:2. Small parts are sometimes shown in a detail as actual size (1:1), or can be enlarged to bigger than actual size (for example, 2:1).',
          ar: 'أغلب التصاميم الهندسية بتتكوّن من طقم رسومات (set of drawings — عدد رسومات مترابطة). رسومات الترتيب العام (general arrangement - GA) بتبيّن أجهزة أو منشآت كاملة بمقياس صغير — يعني العناصر عالرسم صغيرة نسبة لحجمها الحقيقي (مثلًا رسم 1:100 لبناية كاملة). والرسومات التفصيلية (detail drawings) بتبيّن الأجزاء بالتفصيل بمقياس كبير زي 1:5 أو 1:2. وأحيانًا الأجزاء الصغيرة بتترسم بالحجم الفعلي (actual size - 1:1) أو بتتكبّر لأكبر من الحجم الفعلي (مثلًا 2:1).',
          simple: 'تخيّل إنك عم تكبّر الصورة عالتلفون: رسمة GA بتورجيك المبنى كله، ورسمة detail بتقرّبلك على الشباك أو الوصلة لتشوف التفاصيل.',
          audio: 'audio/u1draw_s03.mp3',
          keys: ['set of drawings', 'general arrangement (GA)', 'small scale', 'detail drawings', 'large scale', 'actual size (1:1)', 'enlarged (2:1)']
        },
        {
          en: 'For electrical circuits, and pipe and duct networks, it is helpful to show designs in a simplified form. In this case, schematic drawings (often referred to as schematics) are used. An everyday example is the map of a train network.',
          ar: 'للدوائر الكهربائية وشبكات المواسير والقنوات (ducts)، مفيد نبيّن التصميم بشكل مبسّط. بهالحالة بتُستخدم الرسومات التخطيطية (schematic drawings — وبتتسمّى schematics). مثال يومي: خريطة شبكة القطارات.',
          simple: 'زي خريطة الباص: أهم شي تعرف أي محطة بتوصّل لأي محطة. الرسم التخطيطي (schematic) بيوضّح التوصيلات، مش الأحجام أو المسافات الحقيقية.',
          audio: 'audio/u1draw_s04.mp3',
          keys: ['electrical circuits', 'pipe and duct networks', 'simplified form', 'schematic drawings', 'schematics']
        }
      ]
    },
    {
      id: 'views', title: 'B. Types of views', arTitle: 'أنواع المناظير', poster: 'viewtypes',
      paras: [
        {
          en: 'Technicians discuss different views shown on drawings — looking at components from above, from the side, etc. A view from above showing the general arrangement of the roof panels is a plan of the whole area. The four sides of the machine are shown on elevations — so one of them shows the front of the machine.',
          ar: 'الفنيون بيتناقشوا بمناظير (views) مختلفة عالرسومات — النظر للمكوّنات من فوق، من الجنب، إلخ. المنظور من فوق اللي بيبيّن الترتيب العام لألواح السقف هو المسقط الأفقي (plan) للمنطقة كلها. وأوجه المكينة الأربعة بتنعرض على واجهات (elevations) — فوحدة منها بتبيّن واجهة المكينة الأمامية.',
          simple: 'لو عم تتطلّع عالبيت من فوق، اللي بتشوفه اسمه plan. ولو واقف قدام الواجهة أو على جنب وبتتطلّع عليها مباشرة، هاد elevation.',
          audio: 'audio/u1draw_s05.mp3',
          keys: ['views', 'from above', 'from the side', 'plan', 'elevations', 'front']
        },
        {
          en: 'A section through the pipe shows the valve inside. An exploded view of the mechanism shows the components spaced out. It is hard to visualize an assembly based on two-dimensional elevations and sections; a three-dimensional view is clearer — either an oblique projection or an isometric projection.',
          ar: 'المقطع (section) خلال الماسورة بيبيّن المحبس (valve) جواها. والمنظور المتفكك (exploded view) للميكانيزم بيبيّن المكوّنات متباعدة (spaced out). وصعب نتخيّل (visualize) تجميعة (assembly) من واجهات ومقاطع ثنائية الأبعاد (two-dimensional)؛ المنظور ثلاثي الأبعاد (three-dimensional) أوضح — إما إسقاط منحرف (oblique projection) أو إسقاط متساوي القياس (isometric projection).',
          simple: 'بدك تشوف اللي جوّا الماسورة؟ اعمل مقطع (section). بدك تعرف كيف القطع بتركب؟ شوفها مفصولة بالترتيب (exploded view). ورسوم oblique وisometric بتبيّن الشكل بثلاثة أبعاد.',
          audio: 'audio/u1draw_s06.mp3',
          keys: ['section', 'valve', 'exploded view', 'components spaced out', 'visualize', 'assembly', 'two-dimensional', 'three-dimensional', 'oblique projection', 'isometric projection']
        }
      ]
    }
  ],
  examples: [
    { title: 'خريطة المواصلات = schematic', ar: 'خريطة خطوط القطار أو الباصات مش مرسومة بمقياس: المسافات مش حقيقية، بس المحطات والتوصيلات واضحة. هاد بالضبط مبدأ الرسم التخطيطي (schematic) بالكهربا والميكانيكا: العلاقات أهم من الأحجام.', sol: 'schematic = مبسّط مش بمقياس', audio: 'audio/u1draw_ex1.mp3' },
    { title: 'مخطط البناية والمفصلة', ar: 'مخطط البناية الكامل (GA) بيكون 1:100: كل سنتيمتر عالورق = متر بالواقع. بس مقطع الشباك أو تفصيلة العمود (detail) بتترسم 1:5 أو 1:2 — وبرغي صغير ممكن يترسم 2:1، يعني مكبّر ضعفين عشان تبين تفاصيله.', sol: 'GA صغير المقياس · detail كبير', audio: 'audio/u1draw_ex2.mp3' },
    { title: 'كهربا البيت', ar: 'مخطط كهربا البيت schematic: فيش ولمبات ومفاتيح برموز وخطوط — مش بأحجامها ولا أماكنها بالملي. ليش؟ لأنو المطلوب يفهم الكهربجي التوصيلات، مش شكل الفيشة الحقيقي.', sol: 'دوائر كهربائية = schematics', audio: 'audio/u1draw_ex3.mp3' },
    { title: 'ورقة تركيب الرف', ar: 'ورقة تركيب رف ايكيا أو مضخة المي مفكوكة: كل قطعة مرسومة بمكانها النسبي متباعدة عن التانية — هاد exploded view. بيبيّن ترتيب التجميع (order of assembly): شو بيركّب قبل شو، بدون ما تضيع بين الواجهات.', sol: 'exploded view = ترتيب التركيب', audio: 'audio/u1draw_ex4.mp3' }
  ],
  terms: [
    ['drawing (dwg)', 'رسم هندسي', 'dwg اختصارها'], ['CAD', 'كاد', 'التصميم بمساعدة الحاسوب'],
    ['computer-aided design', 'تصميم بمساعدة الحاسوب', 'CAD'], ['scale', 'مقياس', 'نسبة الرسم للحقيقة'],
    ['drawn to scale', 'مرسوم بمقياس', 'بنسبة للحجم الحقيقي'], ['scale drawing', 'رسم بمقياس', 'كل العناصر بنسبة'],
    ['1:10 (one to ten)', 'واحد لعشرة', '10مم رسم = 100مم واقع'], ['set of drawings', 'طقم رسومات', 'رسومات مترابطة'],
    ['general arrangement (GA)', 'الترتيب العام', 'الكل بمقياس صغير'], ['detail drawing', 'رسم تفصيلي', 'أجزاء بمقياس كبير'],
    ['actual size (1:1)', 'الحجم الفعلي', 'نفس الحجم الحقيقي'], ['enlarged (2:1)', 'مكبّر', 'أكبر من الحقيقة'],
    ['schematic', 'تخطيطي', 'مبسّط بلا أحجام'], ['electrical circuit', 'دائرة كهربائية', 'توصيلات كهربا'],
    ['duct', 'قناة', 'مجري هواء/كابلات'], ['plan', 'مسقط أفقي', 'منظور من فوق'],
    ['elevation', 'واجهة', 'منظور جانبي'], ['section', 'مقطع', 'قصّة بتبين الداخل'],
    ['exploded view', 'منظور متفكك', 'قطع متباعدة بترتيب التركيب'], ['assembly', 'تجميعة', 'قطع مركّبة مع بعض'],
    ['visualize', 'يتخيّل', 'يشوف بباله'], ['two-dimensional (2D)', 'ثنائي الأبعاد', 'مسطّح'],
    ['three-dimensional (3D)', 'ثلاثي الأبعاد', 'بعمق'], ['oblique projection', 'إسقاط منحرف', 'وجه قدام + خطوط 45°'],
    ['isometric projection', 'إسقاط متساوي القياس', 'زاوية قدام + خطوط 30°'], ['valve', 'محبس', 'صمام داخل ماسورة'],
    ['components', 'مكوّنات', 'قطع'], ['spaced out', 'متباعدة', 'مفرّقة عن بعض'],
    ['cross-section', 'مقطع عرضي', 'قصّة عرضية'], ['whole', 'كامل', 'كل الجهاز/المنشأة']
  ],
  questions: [
    { q: 'Most design information is shown on ______.', opts: ['drawings', 'songs', 'receipts', 'maps only'], a: 0, why: 'الرسومات.' },
    { q: 'CAD = computer-aided ______.', opts: ['drawing', 'design', 'duct', 'detail'], a: 1, why: 'تصميم بمساعدة الحاسوب.' },
    { q: 'The scale relates drawing size to ______ size.', opts: ['paper', 'real', 'screen', 'ink'], a: 1, why: 'الحجم الحقيقي.' },
    { q: 'At 1:10, 100 mm in real life = ______ mm on the drawing.', opts: ['100', '10', '1000', '1'], a: 1, why: 'تقسيم عشرة.' },
    { q: 'GA drawings show whole structures at a ______ scale.', opts: ['large', 'small', '1:1', 'enlarged'], a: 1, why: 'مقياس صغير.' },
    { q: 'Detail drawings use a ______ scale such as 1:5 or 1:2.', opts: ['tiny', 'large', 'zero', 'negative'], a: 1, why: 'مقياس كبير.' },
    { q: 'Actual size is written as ______.', opts: ['1:1', '2:1', '1:100', '10:10'], a: 0, why: 'نفس الحجم.' },
    { q: '2:1 means the part is drawn ______ than actual size.', opts: ['smaller', 'bigger', 'equal', 'lighter'], a: 1, why: 'مكبّر ضعفين.' },
    { q: 'Electrical circuits are usually shown as ______ drawings.', opts: ['schematic', 'scale', 'exploded', 'detail'], a: 0, why: 'تخطيطية مبسطة.' },
    { q: 'A map of a train network is an everyday ______.', opts: ['elevation', 'schematic', 'section', 'GA'], a: 1, why: 'مخطط تخطيطي.' },
    { q: 'A view from above is a ______.', opts: ['plan', 'section', 'elevation', 'oblique'], a: 0, why: 'مسقط أفقي.' },
    { q: 'The four sides of a machine appear on ______.', opts: ['plans', 'elevations', 'schematics', 'details'], a: 1, why: 'واجهات.' },
    { q: 'A ______ through the pipe shows the valve inside.', opts: ['section', 'plan', 'schematic', 'scale'], a: 0, why: 'مقطع.' },
    { q: 'An exploded view shows components ______.', opts: ['welded', 'spaced out', 'hidden', 'painted'], a: 1, why: 'متباعدة بترتيب التركيب.' },
    { q: 'Elevations and sections are ______-dimensional.', opts: ['two', 'three', 'four', 'one'], a: 0, why: 'ثنائية الأبعاد.' },
    { q: 'An oblique projection shows one ______ at the front, lines at 45°.', opts: ['corner', 'face', 'valve', 'scale'], a: 1, why: 'وجه أمامي.' },
    { q: 'An isometric projection shows one ______ at the front, lines at 30°.', opts: ['face', 'corner', 'plan', 'pipe'], a: 1, why: 'زاوية أمامية.' },
    { q: 'It is hard to ______ an assembly from 2D views only.', opts: ['visualize', 'weld', 'paint', 'weigh'], a: 0, why: 'يتخيّل.' }
  ],
  exam: [
    { q: 'dwg is the abbreviation of ______.', opts: ['drawing', 'design', 'duct', 'dimension'], a: 0 },
    { q: 'Drawings today are produced on computer using ______ systems.', opts: ['CAD', 'GPS', 'LED', 'USB'], a: 0 },
    { q: 'A drawing where all items are relative to real size is a ______ drawing.', opts: ['schematic', 'scale', 'free', 'rough'], a: 1 },
    { q: '1:100 would suit a drawing of an entire ______.', opts: ['screw', 'building', 'nut', 'valve'], a: 1 },
    { q: 'A small screw may be shown enlarged at ______.', opts: ['2:1', '1:100', '1:50', '0:1'], a: 0 },
    { q: 'GA stands for general ______.', opts: ['arrangement', 'assembly', 'angle', 'axis'], a: 0 },
    { q: 'Schematics simplify circuits and ______ networks.', opts: ['pipe and duct', 'roof and wall', 'nut and bolt', 'paint'], a: 0 },
    { q: 'A plan shows the object from ______.', opts: ['above', 'inside', 'behind only', 'below only'], a: 0 },
    { q: 'The front of the machine appears on an ______.', opts: ['elevation', 'exploded view', 'oblique', 'arc'], a: 0 },
    { q: 'An exploded view shows the order of ______.', opts: ['assembly', 'payment', 'painting', 'failure'], a: 0 },
    { q: 'Oblique projection lines are at ______ degrees from horizontal.', opts: ['45', '30', '90', '15'], a: 0 },
    { q: 'Isometric projection lines are at ______ degrees from horizontal.', opts: ['30', '45', '60', '90'], a: 0 },
    { q: 'A section reveals what is ______ the object.', opts: ['inside', 'above', 'beside', 'under only'], a: 0 }
  ]
};
