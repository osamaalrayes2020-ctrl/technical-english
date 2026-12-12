/* Unit 5 (11 in book): Material types — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u5mat = {
  id: 'u5mat', unit: 'Unit 11', title: 'Material Types', arTitle: 'أنواع المواد',
  intro: {
    ar: 'المواد الهندسية بتنقسم لمعادن (metals) ولافلزات (non-metals)، والمعادن لحديدية (ferrous) ولاحديدية (non-ferrous). ومن ناحية التركيب الكيميائي: عناصر (elements)، مركّبات (compounds) ومخاليط (mixtures) زي السبائك (alloys). وأخيرًا المواد المركّبة (composites): قالب (matrix) مع تقوية (reinforcement) — من طوب الطين والقش للخرسانة المسلحة والفيبر غلاس.',
    audio: 'audio/u5mat_intro.mp3'
  },
  sections: [
    {
      id: 'metalsnon', title: 'A. Metals and non-metals', arTitle: 'معادن ولافلزات', poster: 'matclass',
      paras: [
        {
          en: 'Engineering materials can be divided into: metals — examples of metallic materials are iron (Fe) and copper (Cu) — and non-metals — examples of non-metallic materials are carbon (C) and silicon (Si). As iron is such a widely used material, metals can be divided into: ferrous metals — those that contain iron — and non-ferrous metals — those that do not contain iron.',
          ar: 'المواد الهندسية بتنقسم لـ: معادن (metals) — أمثلة على المواد المعدنية (metallic): الحديد (Fe) والنحاس (Cu) — ولافلزات (non-metals) — أمثلة على المواد اللافلزية (non-metallic): الكربون (C) والسيليكون (Si). ولأنو الحديد مادة مستخدمة بكثرة، المعادن بتنقسم لـ: معادن حديدية (ferrous) — اللي فيها حديد — ومعادن لاحديدية (non-ferrous) — اللي ما فيها حديد.',
          simple: 'لاحظ: الكربون بيدخل بصناعة الحديد بس هو non-metal! ferrous = فيه Fe.',
          audio: 'audio/u5mat_s01.mp3',
          keys: ['metals', 'non-metals', 'metallic', 'non-metallic', 'ferrous metals', 'non-ferrous metals', 'silicon']
        }
      ]
    },
    {
      id: 'ecm', title: 'B. Elements, compounds and mixtures', arTitle: 'عناصر، مركّبات، مخاليط', poster: 'matclass',
      paras: [
        {
          en: 'With regard to the chemical composition of materials — the chemicals they contain, and how those chemicals are combined — three main categories can be used. Elements are pure materials in their most basic form. They cannot be broken down into different constituents ("ingredients"). Examples of elements widely used in engineering materials are iron, carbon and aluminium (Al).',
          ar: 'بالنسبة للتركيب الكيميائي (chemical composition) للمواد — المواد الكيميائية اللي فيها وكيف متحدة — في تلات فئات رئيسية. العناصر (elements) مواد نقية (pure) بأبسط صورة إلها، وما بتتفكك لمكوّنات (constituents — "مكونات") مختلفة. أمثلة على عناصر مستخدمة بكثرة بالمواد الهندسية: الحديد والكربون والألمنيوم (Al).',
          simple: 'عنصر = مادة نقية ما بتتفكك — زي ما المقادير المنفردة بالمطبخ.',
          audio: 'audio/u5mat_s02.mp3',
          keys: ['chemical composition', 'elements', 'pure materials', 'constituents', 'broken down']
        },
        {
          en: 'Compounds consist of two or more elements that are chemically bound — that is, combined by a chemical reaction. An everyday example is water, which is a compound of hydrogen (H) and oxygen (O).',
          ar: 'المركّبات (compounds) بتتكوّن من عنصرين أو أكثر متحدين كيميائيًا (chemically bound) — يعني مترابطين بتفاعل كيميائي. مثال يومي: المي، مركّب من هيدروجين (H) وأكسجين (O).',
          simple: 'مركّب = عناصر اتلحمت بتفاعل كيميائي — المي H2O: ما بتقدر تفصلها بغربال.',
          audio: 'audio/u5mat_s03.mp3',
          keys: ['compounds', 'chemically bound', 'chemical reaction', 'hydrogen', 'oxygen', 'water']
        },
        {
          en: 'Mixtures consist of two or more elements or compounds which are mixed together, but which are not chemically bound. In engineering, common examples are alloys — that is, metals which have other metals and/or non-metals mixed with them. A common example is steel, which is an iron-carbon alloy, and can include other alloying metals — metals which are added to alloys, in small quantities relative to the main metal. Examples of widely used alloying metals are chromium (Cr), manganese (Mn) and tungsten (W).',
          ar: 'المخاليط (mixtures) بتتكوّن من عنصرين أو مركّبين أو أكثر مخلوطين مع بعض، بس مش متحدين كيميائيًا. بالهندسة، أمثلة شائعة هي السبائك (alloys): معادن مخلوط معها معادن و/أو لافلزات تانية. مثال شائع: الصلب — سبيكة حديد-كربون، وممكن يضاف فيها معادن سبائكية تانية (alloying metals) — معادن بتنضاف للسبائك بكميات صغيرة نسبة للمعدن الرئيسي. أمثلة على معادن سبائكية مستخدمة بكثرة: الكروم (Cr) والمنغنيز (Mn) والتنغستن (W).',
          simple: 'مخلوط = مواد مخلوطة بس مش متفاعلة — السبيكة خلطة معادن. المعدن السبائكي = رشّة صغيرة، مش المكوّن الأكبر.',
          audio: 'audio/u5mat_s04.mp3',
          keys: ['mixtures', 'alloys', 'iron-carbon alloy', 'alloying metals', 'small quantities', 'main metal', 'chromium', 'manganese', 'tungsten']
        }
      ]
    },
    {
      id: 'composites', title: 'C. Composite materials', arTitle: 'المواد المركّبة', poster: 'composite',
      paras: [
        {
          en: 'When you think of examples of hi-tech materials, composite materials come to mind — such as carbon-fiber, used in aerospace and Formula 1 cars. But although we think of composites as hi-tech and highly expensive, that is not always true. The earliest examples of composite materials were bricks made from mud and straw. Or, to use the correct composite terms, from straw reinforcement — the structural network that reinforces the material inside — and a mud matrix — the material surrounding the reinforcement.',
          ar: 'لما بتفكّر بأمثلة مواد عالية التقنية (hi-tech)، بتخطر عبالك المواد المركّبة (composite materials) — زي ألياف الكربون (carbon-fiber) المستخدمة بالفضاء (aerospace) وسيارات فورمولا 1. بس مع إنو منفتكر المركّبات عالية التقنية وغالية، هاد مش دايمًا صحيح: أقدم أمثلة المواد المركّبة كانت الطوب المصنوع من طين وقش (mud and straw). أو بالمصطلحات الصحيحة: تقوية من القش (straw reinforcement) — الشبكة الإنشائية اللي بتقوّي المادة من جوا — وقالب من الطين (mud matrix) — المادة المحيطة بالتقوية.',
          simple: 'أقدم composite بالتاريخ = طوب الطين والقش! القش = reinforcement، الطين = matrix.',
          audio: 'audio/u5mat_s05.mp3',
          keys: ['composite materials', 'carbon-fiber', 'aerospace', 'mud and straw', 'reinforcement', 'matrix']
        },
        {
          en: 'These terms explain what a composite material is: a matrix with a reinforcing material inside it. A modern, everyday example is fiberglass — correctly called glass-reinforced plastic (GRP) — which has a plastic matrix reinforced with glass fibers. Reinforced concrete is another composite: steel bars reinforce the concrete. This works thanks to a fortunate coincidence: concrete and steel have practically the same coefficient of thermal expansion — as atmospheric temperature varies, the concrete and the steel reinforcement expand and contract at the same rate, allowing uniform movement. Using a reinforcing material with a different coefficient of expansion would not be feasible; for example, aluminum-reinforced concrete would quickly disintegrate.',
          ar: 'هاي المصطلحات بتشرح شو هي المادة المركّبة: قالب (matrix) وبداخله مادة تقوية (reinforcing). مثال حديث يومي: الفيبر غلاس — وصحّ اسمه بلاستيك مقوّى بالزجاج (glass-reinforced plastic - GRP) — قالبه بلاستيك مقوّى بألياف زجاج (glass fibers). والخرسانة المسلحة (reinforced concrete) كمان مركّب: قضبان حديد بتقوّي الخرسانة. وهاد بينجح بفضل مصادفة محظوظة: الخرسانة والحديد عندهم عمليًا نفس معامل التمدد الحراري (coefficient of thermal expansion) — لما تتغير حرارة الجو، الاتنين بيتمددوا وبينكمشوا بنفس المعدل، فالحركة بتكون موحدة (uniform). استخدام مادة تقوية بمعامل تمدد مختلف مش ممكن (feasible): مثلًا خرسانة مسلحة بالألمنيوم رح تتفكك (disintegrate) بسرعة.',
          simple: 'ليش حديد تسليح مش ألمنيوم؟ الحديد والخرسانة بيتمددوا مع الحرارة بنفس المقدار — الألمنيوم لأ، فبيفكّك الخرسانة.',
          audio: 'audio/u5mat_s06.mp3',
          keys: ['fiberglass', 'glass-reinforced plastic (GRP)', 'reinforced concrete', 'steel bars', 'coefficient of thermal expansion', 'expand and contract', 'uniform movement', 'feasible', 'disintegrate']
        }
      ]
    }
  ],
  examples: [
    { title: 'طوب الجدود', ar: 'البيوت القديمة اتبنت بطوب من طين مخلوط بقش. القش شبكة تقوية (reinforcement) بتمسك الطوب من جوا ويمنع التشقق، والطين قالب (matrix) بيحميها. نفس المبدأ بالضبط بكربون فايبر الفورمولا 1 — بس بمواد أغلى.', sol: 'قش + طين = أقدم composite', audio: 'audio/u5mat_ex1.mp3' },
    { title: 'ليش التسليح حديد مش ألمنيوم؟', ar: 'الخرسانة والحديد بيتمددوا وينكمشوا مع الحرارة بنفس المعدل (نفس coefficient of thermal expansion) — فبيتحركوا مع بعض بدون فكاك. جرّب تحط ألمنيوم مكان الحديد: تمدد مختلف = الخرسانة بتتفكك (disintegrate) بسرعة.', sol: 'نفس التمدد = حركة موحدة', audio: 'audio/u5mat_ex2.mp3' },
    { title: 'خزان الفيبر على السطح', ar: 'خزانات المي وقوارب الصيد من GRP: قالب بلاستيك (matrix) مقوّى بألياف زجاج (glass fibers). البلاستيك لحاله ضعيف وبينثني، والألياف لحالها بتتمزق — مع بعض: خفيف وقوي وما بيصدأ.', sol: 'بلاستيك + ألياف زجاج = GRP', audio: 'audio/u5mat_ex3.mp3' },
    { title: 'عنصر، مركّب، سبيكة، مركّب؟', ar: 'بالخرسانة المسلحة الواحدة في كل الأنواع: عناصر (حديد، أكسجين)، مركّبات (مي، أكسيد الحديد = الصدأ)، سبيكة (الحديد نفسه = حديد + كربون)، ومادة مركّبة (الخرسانة المسلحة كاملة).', sol: 'الأربعة موجودة بعمود واحد', audio: 'audio/u5mat_ex4.mp3' }
  ],
  terms: [
    ['metals', 'معادن', 'حديد ونحاس...'], ['non-metals', 'لافلزات', 'كربون وسيليكون...'],
    ['metallic', 'معدني', 'من معدن'], ['non-metallic', 'لافلزي', 'ليس من معدن'],
    ['ferrous metals', 'معادن حديدية', 'تحتوي حديد'], ['non-ferrous metals', 'معادن لاحديدية', 'لا تحتوي حديد'],
    ['chemical composition', 'تركيب كيميائي', 'المواد وطريقة اتحادها'], ['elements', 'عناصر', 'مواد نقية لا تتفكك'],
    ['pure', 'نقي', 'بأبسط صورة'], ['constituents', 'مكوّنات', '"مقادير" المادة'],
    ['broken down', 'تتفكك', 'تنقسم لمكونات'], ['compounds', 'مركّبات', 'عناصر متحدة كيميائيًا'],
    ['chemically bound', 'متحد كيميائيًا', 'مرتبط بتفاعل'], ['mixtures', 'مخاليط', 'مخلوطة بدون تفاعل'],
    ['alloys', 'سبائك', 'مخاليط معادن'], ['iron-carbon alloy', 'سبيكة حديد-كربون', 'الصلب'],
    ['alloying metals', 'معادن سبائكية', 'إضافات بكميات صغيرة'], ['main metal', 'معدن رئيسي', 'النسبة الأكبر'],
    ['composite materials', 'مواد مركّبة', 'matrix + reinforcement'], ['carbon-fiber', 'ألياف كربون', 'فضاء وفورمولا 1'],
    ['hi-tech', 'عالي التقنية', 'تكنولوجيا متقدمة'], ['reinforcement', 'تقوية', 'شبكة داخلية مقوّية'],
    ['matrix', 'قالب', 'المادة المحيطة بالتقوية'], ['reinforce', 'يقوّي/يسلّح', 'يضيف قوة'],
    ['fiberglass / GRP', 'فيبر غلاس', 'بلاستيك مقوّى بالزجاج'], ['glass fibers', 'ألياف زجاج', 'تقوية الـ GRP'],
    ['reinforced concrete', 'خرسانة مسلحة', 'خرسانة + حديد'], ['steel bars', 'قضبان حديد', 'حديد التسليح'],
    ['coefficient of thermal expansion', 'معامل التمدد الحراري', 'مقدار التمدد بالحرارة'], ['expand and contract', 'يتمدد وينكمش', 'مع الحرارة'],
    ['uniform movement', 'حركة موحدة', 'بنفس المعدل'], ['feasible', 'ممكن/عملي', 'قابل للتنفيذ'],
    ['disintegrate', 'يتفكك', 'ينهار لقطع'], ['coincidence', 'مصادفة', 'اتفاق محظوظ']
  ],
  questions: [
    { q: 'Iron and copper are examples of ______ materials.', opts: ['non-metallic', 'metallic', 'plastic', 'wooden'], a: 1, why: 'معادن.' },
    { q: 'Carbon is classified as ______.', opts: ['a metal', 'a non-metal', 'an alloy', 'a composite'], a: 1, why: 'لافلزات.' },
    { q: 'Ferrous metals contain ______.', opts: ['carbon', 'iron', 'copper', 'silicon'], a: 1, why: 'حديد.' },
    { q: 'Copper is a ______ metal.', opts: ['ferrous', 'non-ferrous', 'precious only', 'heavy'], a: 1, why: 'ما فيه حديد.' },
    { q: 'Elements cannot be broken down into different ______.', opts: ['colors', 'constituents', 'prices', 'shapes'], a: 1, why: 'مكوّنات.' },
    { q: 'Water is a ______ of hydrogen and oxygen.', opts: ['mixture', 'compound', 'alloy', 'element'], a: 1, why: 'اتحاد كيميائي.' },
    { q: 'In a compound, elements are ______ bound.', opts: ['chemically', 'loosely', 'never', 'magnetically'], a: 0, why: 'بتفاعل كيميائي.' },
    { q: 'Mixtures are NOT ______ bound.', opts: ['chemically', 'physically', 'strongly', 'partly'], a: 0, why: 'مخلوطة بس.' },
    { q: 'Alloys are common engineering ______.', opts: ['compounds', 'mixtures', 'elements', 'gases'], a: 1, why: 'مخاليط معادن.' },
    { q: 'Steel is an ______ alloy.', opts: ['iron-carbon', 'copper-zinc', 'iron-copper', 'aluminium-tin'], a: 0, why: 'حديد + كربون.' },
    { q: 'Alloying metals are added in ______ quantities.', opts: ['huge', 'small', 'equal', 'zero'], a: 1, why: 'نسبة للمعدن الرئيسي.' },
    { q: 'The earliest composites were bricks of mud and ______.', opts: ['straw', 'sand', 'iron', 'glass'], a: 0, why: 'طين وقش.' },
    { q: 'In a composite, the reinforcement is the ______ network inside.', opts: ['outer', 'structural', 'painted', 'soft'], a: 1, why: 'شبكة إنشائية داخلية.' },
    { q: 'The matrix is the material ______ the reinforcement.', opts: ['inside', 'surrounding', 'below only', 'replacing'], a: 1, why: 'محيطة بالتقوية.' },
    { q: 'GRP = glass-reinforced ______.', opts: ['plastic', 'plaster', 'paper', 'plywood'], a: 0, why: 'فيبر غلاس.' },
    { q: 'Concrete and steel have similar coefficients of thermal ______.', opts: ['conductivity', 'expansion', 'resistance', 'mass'], a: 1, why: 'تمدد حراري.' },
    { q: 'Aluminum-reinforced concrete would quickly ______.', opts: ['harden', 'disintegrate', 'float', 'shine'], a: 1, why: 'تمدد مختلف.' },
    { q: 'Steel used in reinforced concrete is a ______.', opts: ['element', 'compound', 'alloy', 'composite'], a: 2, why: 'سبيكة حديد-كربون.' }
  ],
  exam: [
    { q: 'A non-ferrous metal is not based on ______.', opts: ['iron', 'carbon', 'copper', 'zinc'], a: 0 },
    { q: 'Carbon in steel is still a ______ material.', opts: ['metallic', 'non-metallic', 'ferrous', 'liquid'], a: 1 },
    { q: 'An element is a ______ material in its most basic form.', opts: ['mixed', 'pure', 'cheap', 'soft'], a: 1 },
    { q: 'H and O are chemically bound in ______.', opts: ['air', 'water', 'oil', 'steel'], a: 1 },
    { q: 'Alloys are mixtures, not ______.', opts: ['compounds', 'metals', 'materials', 'solids'], a: 0 },
    { q: 'An alloying metal is added in a relatively ______ quantity.', opts: ['large', 'small', 'total', 'fixed'], a: 1 },
    { q: 'Steel is not a single ______.', opts: ['alloy', 'element', 'material', 'mixture'], a: 1 },
    { q: 'Carbon-fiber is used in aerospace and ______ cars.', opts: ['Formula 1', 'family', 'toy', 'taxi'], a: 0 },
    { q: 'Straw in old bricks is the ______.', opts: ['matrix', 'reinforcement', 'binder', 'paint'], a: 1 },
    { q: 'Mud in old bricks is the ______.', opts: ['matrix', 'reinforcement', 'fiber', 'core'], a: 0 },
    { q: 'GRP has a ______ matrix reinforced with glass fibers.', opts: ['plastic', 'metal', 'wood', 'concrete'], a: 0 },
    { q: 'Steel and concrete expand and contract at approximately the same ______.', opts: ['rate', 'time', 'place', 'cost'], a: 0 },
    { q: 'A composite = matrix + ______.', opts: ['element', 'reinforcement', 'oxide', 'gas'], a: 1 }
  ]
};
