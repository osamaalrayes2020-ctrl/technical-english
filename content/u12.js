/* Unit 12: Steel — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u12 = {
  id: 'u12', unit: 'Unit 12', title: 'Steel', arTitle: 'الصلب',
  intro: {
    ar: 'الصلب أكثر مادة هندسية مستخدمة بالعالم: خليط (alloy) من حديد (Fe) وكربون (C). هالوحدة بتشرح درجات الصلب الكربوني (mild و medium و high carbon)، عائلة الصلب السبائكي (low alloy و HSLA و stainless و tool steels)، وظاهرة التآكل (corrosion): ليش الحديد بيصدأ والألمنيوم لأ.',
    audio: 'audio/u12_intro.mp3'
  },
  sections: [
    {
      id: 'carbons', title: 'A. Carbon steels', arTitle: 'الصلب الكربوني', poster: 'steelgrades',
      paras: [
        {
          en: 'Steel is the most widely used engineering material. Technically, though, this well-known alloy of iron and carbon is not as simple as one might think. Steel comes in a huge range of different grades, each with different characteristics. For the inexperienced, it can be difficult to know where to begin. Note: the chemical symbol for iron is Fe, and carbon is C.',
          ar: 'الصلب (steel) أكثر مادة هندسية مستخدمة. بس تقنيًا، هالخليط المعدني (alloy) المعروف من الحديد والكربون مش بسيط زي ما الواحد بيفتكر. الصلب بيجي بمدى ضخم من الدرجات (grades) المختلفة، كل وحدة إلها خصائص (characteristics) مختلفة. وللي مش خبير، صعب يعرف من وين يبلّش. ملاحظة: الرمز الكيميائي للحديد Fe، وللكربون C.',
          simple: 'صلب = حديد + كربون. "درجات" يعني وصفات مختلفة بنسب مختلفة — كل درجة ليها استعمال.',
          audio: 'audio/u12_s01.mp3',
          keys: ['steel', 'alloy', 'iron and carbon', 'grades', 'characteristics']
        },
        {
          en: 'The first main type, carbon steels, consist of iron and carbon, and contain no significant quantities of other metals. Carbon steels can be divided into three main grades: mild steel — the most widely used grade — is a low carbon steel which contains up to approximately 0.3% carbon; medium carbon steel contains between approximately 0.3% and 0.6% carbon; and high carbon steel contains between approximately 0.6% and 1.4% carbon.',
          ar: 'النوع الرئيسي الأول هو الصلب الكربوني (carbon steels): بيتكوّن من حديد وكربون، وما فيه كميات ملحوظة من معادن تانية. الصلب الكربوني بينقسم لتلات درجات رئيسية: الصلب الطري (mild steel) — الأكثر استخدامًا — صلب واطي الكربون بيحتوي لحد 0.3% كربون تقريبًا؛ الصلب متوسط الكربون (medium carbon) بين 0.3% و 0.6%؛ والصلب عالي الكربون (high carbon) بين 0.6% و 1.4% تقريبًا.',
          simple: 'احفظ السلم: mild لحد 0.3% (حديد تسليح وأبواب) — medium لحد 0.6% — high لحد 1.4% (أدوات قص). كل ما زاد الكربون، زادت الصلابة وقلّت اللدونة.',
          audio: 'audio/u12_s02.mp3',
          keys: ['carbon steels', 'mild steel', 'low carbon', 'medium carbon steel', 'high carbon steel', '0.3%', '0.6%', '1.4%']
        }
      ]
    },
    {
      id: 'alloys', title: 'B. Alloy steels', arTitle: 'الصلب السبائكي', poster: 'alloyfamily',
      paras: [
        {
          en: 'The second main category of steel is alloy steels, which consist of iron, carbon and one or more alloying metals. Specific grades of alloy steel include: low alloy steels, which contain 90% or more iron, and up to approximately 10% of alloying metals such as chromium, nickel, manganese, molybdenum and vanadium; and high strength low alloy steels (HSLA), which contain smaller quantities of the above metals (typically less than 2%).',
          ar: 'الفئة الرئيسية التانية هي الصلب السبائكي (alloy steels): بيتكوّن من حديد وكربون ومعدن سبائكي (alloying metal) واحد أو أكثر. درجات محددة منه: الصلب واطي السبائك (low alloy steels) بيحتوي 90% حديد أو أكثر، ولحد 10% تقريبًا معادن سبائكية زي الكروم (chromium) والنيكل (nickel) والمنغنيز (manganese) والموليبدينوم (molybdenum) والفاناديوم (vanadium)؛ وصلب القوة العالية واطي السبائك (HSLA) بيحتوي كميات أصغر من نفس المعادن (عادة أقل من 2%).',
          simple: 'low alloy = لحد 10% إضافات. HSLA = أقل من 2% إضافات بس قوة عالية — القليل بيعمل فرق كبير.',
          audio: 'audio/u12_s03.mp3',
          keys: ['alloy steels', 'alloying metals', 'low alloy steels', 'HSLA', 'chromium', 'nickel', 'manganese', 'molybdenum', 'vanadium']
        },
        {
          en: 'Stainless steels contain chromium as well as other metals — such as nickel — and do not rust. Tool steels are extremely hard, and are used in cutting tools. They contain tungsten and/or cobalt. A widely used grade of tool steel is high-speed steel, which is used in cutting tools that operate at high temperatures, such as drill bits. Note: the terms carbon steel and alloy steel can cause confusion, as carbon steels are also alloys, and alloy steels also contain carbon.',
          ar: 'الصلب المقاوم للصدأ (stainless steels) بيحتوي كروم ومعادن تانية — زي النيكل — وما بيصدأ (do not rust). صلب الأدوات (tool steels) صلب جدًا (extremely hard) وبيُستخدم بأدوات القص (cutting tools)، وبيحتوي تنغستن (tungsten) و/أو كوبالت (cobalt). درجة مستخدمة بكثرة هي الصلب السريع (high-speed steel): لأدوات قص بتشتغل بحرارة عالية زي ريش الثقب (drill bits). ملاحظة: مصطلحا carbon steel و alloy steel بيعملوا لخبطة، لأنو الصلب الكربوني كمان خليط، والصلب السبائكي كمان فيه كربون.',
          simple: 'stainless = كروم ≥ ~12% → ما بيصدأ. tool steel = تنغستن/كوبالت → قصّاد وبيتحمّل السخونة، زي ريشة الدريل.',
          audio: 'audio/u12_s04.mp3',
          keys: ['stainless steels', 'do not rust', 'tool steels', 'cutting tools', 'tungsten', 'cobalt', 'high-speed steel', 'drill bits']
        }
      ]
    },
    {
      id: 'corrosion', title: 'C. Corrosion', arTitle: 'التآكل', poster: 'rustlayers',
      paras: [
        {
          en: 'One weakness of mild steel is that it corrodes — its surface progressively deteriorates due to a chemical reaction. This reaction takes place between the iron in the steel and the oxygen (O2) in the air, to form iron oxide. When iron corrodes, we say that it rusts. In some metals, such as aluminum (Al), the presence of corrosion is not a problem, as the layer of oxide around the metal remains hard, which prevents it from oxidizing any further. However, when mild steel goes rusty, the rust on the surface comes off continuously, and a new rusty layer forms, progressively "eating into" the metal.',
          ar: 'نقطة ضعف الصلب الطري إنو بيتآكل (corrodes) — سطحه بيتدهور (deteriorates) تدريجيًا نتيجة تفاعل كيميائي. التفاعل بيصير بين الحديد بالصلب والأكسجين (O2) بالهوا، مكوّنًا أكسيد الحديد (iron oxide). لما الحديد يتآكل منقول إنو صدأ (rusts). ببعض المعادن زي الألمنيوم (Al)، وجود التآكل مش مشكلة: طبقة الأكسيد حوالين المعدن بتضلّ صلبة، فبتمنع الأكسدة (oxidizing) لأعمق. بس لما الصلب الطري يصدأ، الصدأ على السطح بيتقشّر (comes off) باستمرار، وطبقة صدأ جديدة بتتكوّن، وتاكل بالمعدن تدريجيًا (eating into).',
          simple: 'ألمنيوم: طبقة أكسيد متماسكة = درع. صلب طري: الصدأ بيتقشّر وبيضل ياكل لجوا — عشان هيك البوابة الحديد بدها دهان.',
          audio: 'audio/u12_s05.mp3',
          keys: ['corrodes', 'deteriorates', 'chemical reaction', 'oxygen', 'iron oxide', 'rusts', 'aluminum', 'layer of oxide', 'oxidizing', 'eating into']
        }
      ]
    }
  ],
  examples: [
    { title: 'بوابة جنب البحر', ar: 'هوا البحر المالح بيسرّع الصدأ. بوابة من mild steel بدون دهان: التفاعل بين الحديد والأكسجين بيكوّن iron oxide، والصدأ بيتقشّر طبقة ورا طبقة وياكل بالمعدن. الحل: دهان حماية دوري، أو صلب ستانلس من الأساس.', sol: 'صدأ = أكسيد حديد متقشّر', audio: 'audio/u12_ex1.mp3' },
    { title: 'ليش مغسلة المطبخ ستانلس؟', ar: 'مغاسل وقدور المطبخ من stainless steel: الكروم فيه بيكوّن طبقة حماية، فما بيصدأ مع المي والأكل. لو كانت mild steel لصدأت بأسابيع. السعر أعلى، بس العمر أطول بكتير.', sol: 'كروم = حماية من الصدأ', audio: 'audio/u12_ex2.mp3' },
    { title: 'ريشة دريل بتسخن', ar: 'لما تثقب حديد بدريل، الريشة بتسخن من الاحتكاك. ريشة عادية بتطرّى وتبوظ. ريشة high-speed steel فيها تنغستن وكوبالت — بتضل صلبة حتى وهي حمرا. من هون اسمها: بتثقب بسرعات عالية.', sol: 'tool steel يتحمّل حرارة القص', audio: 'audio/u12_ex3.mp3' },
    { title: 'شباك الألمنيوم ما بيصدأ', ar: 'شبابيك الألمنيوم جنب البحر بتضل سنين بدون دهان. السر: أول طبقة أكسيد بتتكوّن على السطح بتضل متماسكة وصلبة — درع بيوقّف الأكسدة. بعكس الحديد اللي صدأه بيتقشّر ويكشف سطح جديد ياكل فيه.', sol: 'أكسيد ألمنيوم = درع · صدأ حديد = تقشّر', audio: 'audio/u12_ex4.mp3' }
  ],
  terms: [
    ['steel', 'صلب', 'خليط حديد وكربون'], ['alloy', 'خليط معدني', 'مزيج معدنين أو أكثر'],
    ['iron (Fe)', 'حديد', 'أساس الصلب'], ['carbon (C)', 'كربون', 'العنصر المقوّي'],
    ['grade', 'درجة', 'وصفة بنسب محددة'], ['characteristics', 'خصائص', 'صفات كل درجة'],
    ['carbon steel', 'صلب كربوني', 'حديد + كربون فقط'], ['mild steel', 'صلب طري', 'لحد 0.3% كربون'],
    ['medium carbon steel', 'صلب متوسط الكربون', '0.3-0.6%'], ['high carbon steel', 'صلب عالي الكربون', '0.6-1.4%'],
    ['alloy steel', 'صلب سبائكي', 'حديد+كربون+معادن إضافية'], ['alloying metals', 'معادن سبائكية', 'إضافات تحسّن الخواص'],
    ['low alloy steel', 'صلب واطي السبائك', '≥90% حديد، لحد 10% إضافات'], ['HSLA', 'قوة عالية واطي السبائك', 'أقل من 2% إضافات'],
    ['chromium (Cr)', 'كروم', 'سر الستانلس'], ['nickel (Ni)', 'نيكل', 'معدن سبائكي'],
    ['manganese (Mn)', 'منغنيز', 'معدن سبائكي'], ['molybdenum (Mo)', 'موليبدينوم', 'معدن سبائكي'],
    ['vanadium (V)', 'فاناديوم', 'معدن سبائكي'], ['stainless steel', 'صلب مقاوم للصدأ', 'كروم — لا يصدأ'],
    ['tool steel', 'صلب أدوات', 'صلب جدًا للقص'], ['tungsten (W)', 'تنغستن', 'صلابة بالحرارة'],
    ['cobalt (Co)', 'كوبالت', 'مقوٍّ للصلب'], ['high-speed steel', 'صلب سريع', 'أدوات قص سخنة'],
    ['drill bit', 'ريشة ثقب', 'أداة قص دوارة'], ['corrosion', 'تآكل', 'تدهور كيميائي'],
    ['corrode', 'يتآكل', 'يتدهور بتفاعل'], ['rust', 'صدأ', 'أكسيد حديد بنّي'],
    ['iron oxide', 'أكسيد الحديد', 'ناتج الصدأ'], ['oxygen (O2)', 'أكسجين', 'شريك التفاعل'],
    ['deteriorate', 'يتدهور', 'يفقد جودته'], ['oxide layer', 'طبقة أكسيد', 'درع الألمنيوم'],
    ['oxidize', 'يؤكسد', 'يتفاعل مع الأكسجين'], ['come off', 'يتقشّر', 'ينفصل عن السطح'],
    ['eat into', 'ياكل في', 'يتعمّق بالمعدن'], ['aluminum (Al)', 'ألمنيوم', 'أكسيده يحميه']
  ],
  questions: [
    { q: 'Steel is an alloy of iron and ______.', opts: ['carbon', 'copper', 'zinc', 'lead'], a: 0, why: 'حديد + كربون.' },
    { q: 'Mild steel contains up to about ______ carbon.', opts: ['0.3%', '0.6%', '1.4%', '3%'], a: 0, why: 'واطي الكربون.' },
    { q: 'High carbon steel contains between 0.6% and ______ carbon.', opts: ['0.9%', '1.4%', '2%', '5%'], a: 1, why: 'لحد 1.4%.' },
    { q: 'The most widely used grade of carbon steel is ______.', opts: ['medium', 'mild', 'high', 'tool'], a: 1, why: 'الصلب الطري.' },
    { q: 'The chemical symbol for iron is ______.', opts: ['Ir', 'Fe', 'In', 'Io'], a: 1, why: 'Fe.' },
    { q: 'Alloy steels contain iron, carbon and one or more ______ metals.', opts: ['alloying', 'precious', 'liquid', 'soft'], a: 0, why: 'معادن سبائكية.' },
    { q: 'Low alloy steels contain up to about ______ alloying metals.', opts: ['10%', '50%', '90%', '2%'], a: 0, why: 'لحد ~10%.' },
    { q: 'HSLA steels typically contain less than ______ alloying metals.', opts: ['10%', '2%', '20%', '0.1%'], a: 1, why: 'أقل من 2%.' },
    { q: 'Chromium helps stainless steel resist the tendency to ______.', opts: ['bend', 'rust', 'weld', 'melt'], a: 1, why: 'مقاوم للصدأ.' },
    { q: 'Tool steels contain tungsten and/or ______.', opts: ['cobalt', 'copper', 'lead', 'tin'], a: 0, why: 'كوبالت.' },
    { q: 'High-speed steel is used in cutting tools that operate at high ______.', opts: ['speeds only', 'temperatures', 'pressures', 'voltages'], a: 1, why: 'حرارة عالية زي ريش الثقب.' },
    { q: 'In the presence of moisture, iron in mild steel reacts with ______ in the air.', opts: ['nitrogen', 'oxygen', 'helium', 'argon'], a: 1, why: 'O2 → أكسيد حديد.' },
    { q: 'When iron corrodes, we say it ______.', opts: ['rusts', 'melts', 'bends', 'hardens'], a: 0, why: 'صدأ.' },
    { q: 'In aluminum, the oxide layer remains ______ and stops further oxidizing.', opts: ['soft', 'hard', 'wet', 'hot'], a: 1, why: 'درع متماسك.' },
    { q: 'On mild steel, the rust comes off ______ and a new layer forms.', opts: ['never', 'continuously', 'yearly', 'magically'], a: 1, why: 'تقشّر مستمر ياكل بالمعدن.' },
    { q: 'Mild steel is a ______ carbon steel.', opts: ['high', 'low', 'medium-high', 'zero'], a: 1, why: 'واطي الكربون.' },
    { q: 'Chromium and nickel are used as ______ metals in steel.', opts: ['alloying', 'base', 'scrap', 'liquid'], a: 0, why: 'معادن سبائكية.' },
    { q: 'Tungsten is added to steel to make it ______.', opts: ['softer', 'harder', 'cheaper', 'lighter'], a: 1, why: 'للتقسية مش للتطريية.' }
  ],
  exam: [
    { q: 'Steel comes in a huge range of ______.', opts: ['colors', 'grades', 'smells', 'shapes only'], a: 1 },
    { q: 'Carbon steels contain no significant quantities of other ______.', opts: ['gases', 'metals', 'liquids', 'plastics'], a: 1 },
    { q: 'Medium carbon steel: between 0.3% and ______ carbon.', opts: ['0.6%', '1.4%', '0.1%', '2%'], a: 0 },
    { q: 'The symbol C stands for ______.', opts: ['copper', 'carbon', 'cobalt', 'chromium'], a: 1 },
    { q: 'Cr is the symbol for ______.', opts: ['carbon', 'chromium', 'cobalt', 'copper'], a: 1 },
    { q: 'Low alloy steels contain ______% or more iron.', opts: ['50', '70', '90', '10'], a: 2 },
    { q: 'HSLA = high strength ______ alloy.', opts: ['low', 'long', 'light', 'loose'], a: 0 },
    { q: 'Stainless steel is a type of ______ steel.', opts: ['carbon', 'alloy', 'mild', 'cast'], a: 1 },
    { q: 'Tool steels are extremely ______.', opts: ['soft', 'hard', 'light', 'cheap'], a: 1 },
    { q: 'Corrosion is a surface ______ due to a chemical reaction.', opts: ['shine', 'deterioration', 'color', 'polish'], a: 1 },
    { q: 'Iron oxide forms from iron and ______.', opts: ['water only', 'oxygen', 'carbon', 'salt only'], a: 1 },
    { q: 'Rust progressively ______ the metal.', opts: ['eats into', 'polishes', 'protects', 'cools'], a: 0 },
    { q: 'Aluminum is protected by its hard ______ layer.', opts: ['oxide', 'paint', 'rust', 'oil'], a: 0 }
  ]
};
