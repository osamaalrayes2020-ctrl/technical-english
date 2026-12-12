/* Unit 30: Load, Stress and Strain — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u30 = {
  id: 'u30', unit: 'Unit 30', title: 'Load, Stress and Strain', arTitle: 'الحِمل والإجهاد والانفعال',
  intro: {
    ar: 'هالوحدة بتعلّمك أهم 3 كلمات بأي هندسة: الحِمل (load)، الإجهاد (stress)، والانفعال (strain). ليش كبل سميك بيشيل وأرفع بينقطع بنفس الوزن؟ وشو الفرق بين حمل ميت وحمل حي؟ كلها أسئلة امتحان أكيدة.',
    audio: 'audio/u30_intro.mp3'
  },
  sections: [
    {
      id: 'load', title: 'A. Load', arTitle: 'الحِمل',
      paras: [
        {
          en: 'When engineers design a machine or structure, they need to know what forces will be exerted on it. In engineering, forces are called loads. Usually, several different loads act on the components in a machine, or the members of a structure. A component or member designed to carry a load is called a load-bearing component.',
          ar: 'لما المهندسين يصمّموا آلة أو منشأة، لازم يعرفوا شو القوى اللي راح تُمارَس عليها. بالهندسة، القوى اسمها أحمال (loads). عادةً بأثّر أكثر من حمل مختلف على مكوّنات الآلة، أو على أعضاء (members) المنشأة. والمكوّن أو العضو المصمّم يشيل حمل اسمه مكوّن حامل للحمل (load-bearing).',
          simple: 'باختصار: أي قوة/وزن بأثّر على منشأة = حِمل. والقطعة اللي شايلاه = load-bearing. زي عمود البيت: شايل وزن السقف، فهو load-bearing member.',
          audio: 'audio/u30_s01.mp3',
          keys: ['exerted on', 'loads', 'components', 'members', 'load-bearing']
        },
        {
          en: 'To predict what will happen when components are loaded, engineers calculate the magnitude of each load, and work out its direction — for example, vertically downwards. Load is therefore a vector quantity: a measurement with both a magnitude and a direction. This is different from a scalar quantity, which has a magnitude only.',
          ar: 'عشان يتوقّعوا شو راح يصير لما تتحمّل المكوّنات، المهندسين بحسبوا مقدار (magnitude) كل حمل، وبحدّدوا اتجاهه — مثلًا عموديًا لتحت. إذن الحِمل كمية متجهة (vector): قياس إله مقدار واتجاه. وهاد بختلف عن الكمية القياسية (scalar) اللي إلها مقدار بس.',
          simple: 'الحِمل إله حجمين: قديش (مقدار) + وين رايح (اتجاه). زي السهم. أما الكمية القياسية زي الحرارة: رقم بس بدون اتجاه.',
          audio: 'audio/u30_s02.mp3',
          keys: ['magnitude', 'direction', 'vector', 'scalar']
        }
      ]
    },
    {
      id: 'stress', title: 'B. Stress and Strain', arTitle: 'الإجهاد والانفعال',
      paras: [
        {
          en: 'In a test, a thick cable is used to pick up a heavy object. The cable stretches slightly, but lifts the weight. A second test uses a thinner cable — one with only half the cross-sectional area of the thick cable. This time, the cable stretches, then breaks.',
          ar: 'بتجربة، استخدموا كبل سميك عشان يرفعوا جسم تقيل. الكبل تمدّد شوي، بس رفع الوزن. تجربة ثانية بكبل أرفع — مساحة مقطعه العرضي (cross-sectional area) نص مساحة الكبل السميك. هالمرة الكبل تمدّد، وبعدين انقطع.',
          simple: 'نفس الوزن، كبلين: السميك صمد، الرفيع انقطع. السر مش بالوزن — بالمساحة اللي موزّع عليها الوزن.',
          audio: 'audio/u30_s03.mp3',
          keys: ['thick cable', 'stretches', 'cross-sectional area', 'breaks']
        },
        {
          en: 'Why did the thinner cable fail? Not due to a higher load, as the weight was the same. The failure was due to stress. Stress is force per unit of area, and is measured in newtons per square metre, or pascals (1 N/m² = 1 Pa). The thinner cable was therefore stressed twice as much as the thick cable, as the same load was concentrated into a cross-sectional area that was 50% smaller.',
          ar: 'ليش الكبل الأرفع فشل؟ مش بسبب حمل أعلى — الوزن نفسه. الفشل كان بسبب الإجهاد (stress). الإجهاد = القوة على وحدة المساحة، وبيتقاس بنيوتن لكل متر مربع، يعني باسكال (1 N/m² = 1 Pa). يعني الكبل الأرفع اتجهّد الضعف، لأن نفس الحمل تركّز بمساحة مقطع أصغر بـ 50%.',
          simple: 'stress = قوة ÷ مساحة. نفس القوة على مساحة أنص = إجهاد مضاعف. زي ما توقف بكعب عالي على رجل حدا (مساحة صغيرة = وجع كبير) مقارنة بطقم رياضي.',
          audio: 'audio/u30_s04.mp3',
          keys: ['fail', 'stress', 'force per unit of area', 'pascals', 'concentrated']
        },
        {
          en: 'Why did the thick cable stretch but not break? When objects are stressed, they deform — that is, they change size, if only slightly. In the tests, the cable extended: it increased in length. Extension can be measured as a change in an object’s length compared with its original length before stress was applied. This measurement is called strain.',
          ar: 'وليش الكبل السميك تمدّد وما انقطع؟ لما الأجسام تتجهّد، بتتشوّه (deform) — يعني بتغيّر حجمها ولو شوي. بالتجارب، الكبل استطال (extended): زاد طوله. الاستطالة بتتقاس كتغيّر بطول الجسم مقارنة بطوله الأصلي قبل تطبيق الإجهاد. هاد القياس اسمه الانفعال (strain).',
          simple: 'stress بيعمل deform. إذا التشوّه زيادة طول = extension، وقياسها نسبة للطول الأصلي = strain. strain = التغيّر بالطول ÷ الطول الأصلي.',
          audio: 'audio/u30_s05.mp3',
          keys: ['deform', 'extended', 'extension', 'original length', 'strain']
        },
        {
          en: 'According to a law called Young’s Modulus of Elasticity, stress is proportional to strain. In other words, a percentage increase in stress will cause the same percentage increase in strain. However, this is only true up to a point called the limit of proportionality. If a material is overstressed beyond this limit, it will start to become strained by a higher proportion. Stress and strain will therefore become disproportional.',
          ar: 'حسب قانون اسمه معامل يونغ للمرونة (Young’s Modulus of Elasticity)، الإجهاد يتناسب طرديًا مع الانفعال (proportional). يعني زيادة الإجهاد بنسبة معيّنة بتسبّب نفس النسبة زيادة بالانفعال. بس هاد صحيح بس لحد نقطة اسمها حد التناسب (limit of proportionality). إذا المادة اتجهّدت أكثر من هاد الحد (overstressed)، بتبلّش تتنفعل بنسبة أعلى — وبتصير العلاقة بين الإجهاد والانفعال غير متناسبة (disproportional).',
          simple: 'زي ما تسحب لاستك: بالبداية كل سحبة زيادة بنفس المقدار (متناسب). بعد حد معيّن، اللاستك ببلّش يستطيل بسهولة أكتر بكتير — هون تجاوزت حد التناسب.',
          audio: 'audio/u30_s06.mp3',
          keys: ['Young’s Modulus', 'proportional to', 'limit of proportionality', 'overstressed', 'disproportional']
        }
      ]
    },
    {
      id: 'types', title: 'Types of load', arTitle: 'أنواع الأحمال', poster: 'loadtypes',
      paras: [
        {
          en: 'A dead load never changes, such as the self-weight of a structure — its own weight. A live load has a magnitude that can be different at different times, usually imposed on a structure by something that is not part of it.',
          ar: 'الحمل الميت (dead load) ما بيتغيّر أبدًا، زي الوزن الذاتي (self-weight) للمنشأة — وزنها هي نفسها. أما الحمل الحي (live load) مقداره بيتغيّر من وقت لوقت، وعادةً بيفرضه على المنشأة اشي مش جزء منها.',
          simple: 'ميت = ثابت دايمًا (وزن السقف نفسه). حي = بيتغيّر (ناس واقفة على البلكونة، كراسي، خزان مي فاضي/مليان).',
          audio: 'audio/u30_s07.mp3',
          keys: ['dead load', 'self-weight', 'live load', 'imposed on']
        },
        {
          en: 'A static load remains still — it does not move. A dynamic load is a moving load, such as one which produces a sudden shock that lasts for only a brief moment; this is called an impulse.',
          ar: 'الحمل الساكن (static load) بضلّ ثابت — ما بتحرّك. الحمل الديناميكي (dynamic load) حمل متحرّك، زي اللي بينتج صدمة فجأية بتدوم لحظة قصيرة بس — وهاد اسمه نبضة/دفعة (impulse).',
          simple: 'ساكن: شنطتك محطوطة على الطاولة. ديناميكي: نفس الشنطة وقعت على الطاولة — لحظة الوقوع في shock = impulse.',
          audio: 'audio/u30_s08.mp3',
          keys: ['static load', 'dynamic load', 'sudden shock', 'impulse']
        },
        {
          en: 'A point load is concentrated — it acts on a small area. A uniformly distributed load (UDL) is spread evenly over a reasonably large area.',
          ar: 'الحمل النقطي (point load) مركّز (concentrated) — بأثّر على مساحة صغيرة. أما الحمل الموزّع بانتظام (uniformly distributed load - UDL) منتشر بالتساوي على مساحة كبيرة نسبيًا.',
          simple: 'نقطي: مسمار تحت رجليك — كل الوزن بنقطة. موزّع: فرشة على الأرض — الوزن منتشر. نفس الوزن، فرق كبير بالإجهاد!',
          audio: 'audio/u30_s09.mp3',
          keys: ['point load', 'concentrated', 'uniformly distributed load', 'spread evenly']
        }
      ]
    }
  ],
  examples: [
    { title: 'المطرقة على الطاولة', ar: 'حطّيت مطرقة بهدوء على طاولة = حمل ساكن (static) موزّع على مساحة رأس المطرقة. ضربت فيها = حمل ديناميكي (dynamic) مع نبضة (impulse)، والقوة بتتركّز على حافة رأس المطرقة = حمل نقطي (point load). نفس المطرقة! الفرق بطريقة التطبيق بس.', sol: 'ساكن+موزّع ↔ ديناميكي+نقطي', audio: 'audio/u30_ex1.mp3' },
    { title: 'خزان المي على السطح', ar: 'خزان المي فوق سطح بيتكم = حمل ميت (dead load) لأنه ثابت ما بيتغيّر. أما العيلة واقفة بالبلكونة وقت العزيمة = حمل حي (live load) — مقداره بيتغيّر حسب عدد الناس. المهندس بحسب الاتنين قبل ما يصمّم.', sol: 'dead = وزن ذاتي ثابت، live = متغيّر حسب الاستخدام', audio: 'audio/u30_ex2.mp3' },
    { title: 'احسبها بنفسك: stress', ar: 'كبل مساحة مقطعه 100 mm² شايل 1000 N. الإجهاد = 1000 ÷ 100 = 10 N/mm² يعني 10 MPa. كبل تاني مساحته 50 mm² بنفس الوزن: 1000 ÷ 50 = 20 N/mm² = الضعف تمامًا. هيك بنفهم ليش الكبل الأرفع انقطع بالقصة.', sol: 'stress = F/A = 10 MPa و 20 MPa', audio: 'audio/u30_ex3.mp3' },
    { title: 'اللاستك وحد التناسب', ar: 'اسحب لاستك شوي: كل سحبة صغيرة بزيد طوله بنفس النسبة — stress يتناسب مع strain. كمّل سحب: فجأة بصير يستطيل بسهولة وبشكل أكبر من المتوقّع. تجاوزت limit of proportionality. لو كمّلت بينقطع.', sol: 'متناسب قبل الحد، غير متناسب بعده', audio: 'audio/u30_ex4.mp3' }
  ],
  terms: [
    ['load', 'حِمل', 'قوة مؤثرة على منشأة أو مكوّن'], ['exerted on', 'مُمارَسة على', 'قوة بتنحط على جسم'],
    ['strain', 'انفعال', 'التغيّر بالطول ÷ الطول الأصلي'], ['bearing', 'تحمّل', 'شايل حمل'],
    ['proportional to', 'يتناسب مع', 'علاقة طردية بنفس النسبة'], ['stress', 'إجهاد', 'القوة ÷ المساحة (N/m² = Pa)'],
    ['structure', 'منشأة', 'بناء أو جسم مُصمَّم'], ['component', 'مكوّن', 'قطعة من آلة'],
    ['member', 'عضو', 'جزء من منشأة'], ['load-bearing', 'حامل للحمل', 'مصمّم يشيل حمل'],
    ['magnitude', 'مقدار', 'حجم الكمية'], ['direction', 'اتجاه', 'وين بتؤثر القوة'],
    ['vector', 'كمية متجهة', 'مقدار + اتجاه'], ['scalar', 'كمية قياسية', 'مقدار بس'],
    ['deform', 'يتشوّه', 'يتغيّر حجمه تحت إجهاد'], ['extension', 'استطالة', 'زيادة بالطول'],
    ['cross-sectional area', 'مساحة المقطع العرضي', 'مساحة القطعة المقطوعة عرضيًا'],
    ['pascal (Pa)', 'باسكال', 'وحدة قياس الإجهاد N/m²'],
    ['Young’s Modulus', 'معامل يونغ', 'قانون: stress يتناسب مع strain'],
    ['limit of proportionality', 'حد التناسب', 'النقطة اللي بعدها العلاقة بتبطّل متناسبة'],
    ['overstressed', 'إجهاد زائد', 'تجاوز حد التناسب'], ['disproportional', 'غير متناسب', 'مش بنفس النسبة'],
    ['dead load', 'حمل ميت', 'ثابت ما بيتغيّر زي الوزن الذاتي'], ['self-weight', 'الوزن الذاتي', 'وزن المنشأة نفسها'],
    ['live load', 'حمل حي', 'بيتغيّر حسب الاستخدام'], ['static load', 'حمل ساكن', 'ثابت مش متحرّك'],
    ['dynamic load', 'حمل ديناميكي', 'متحرّك أو صدمة'], ['impulse', 'نبضة/دفعة', 'صدمة لحظية قصيرة'],
    ['point load', 'حمل نقطي', 'مركّز على مساحة صغيرة'],
    ['uniformly distributed load (UDL)', 'حمل موزّع بانتظام', 'منتشر بالتساوي على مساحة كبيرة'],
    ['concentrated', 'مركّز', 'متجمّع بمساحة صغيرة'], ['failure', 'فشل', 'انهيار أو انقطاع']
  ],
  questions: [
    { q: 'In engineering, forces are called ______.', opts: ['stresses', 'loads', 'strains', 'vectors'], a: 1, why: 'القوى المؤثرة على منشأة = loads (أحمال).' },
    { q: 'A component designed to carry a load is called ______.', opts: ['a scalar member', 'a load-bearing member', 'a dynamic part', 'a cross-section'], a: 1, why: 'load-bearing = حامل للحمل.' },
    { q: 'Load is a vector quantity because it has ______.', opts: ['magnitude only', 'direction only', 'both magnitude and direction', 'weight only'], a: 2, why: 'vector = مقدار + اتجاه. scalar = مقدار بس.' },
    { q: 'The thinner cable broke because ______.', opts: ['the load was higher', 'stress was doubled (same force on half the area)', 'it had no strain', 'the weight changed direction'], a: 1, why: 'نفس القوة ÷ نص المساحة = إجهاد مضاعف.' },
    { q: 'Stress is measured in ______.', opts: ['newtons', 'pascals (N/m²)', 'meters', 'kilograms'], a: 1, why: 'Pa = N/m².' },
    { q: 'Stress = ______.', opts: ['force × area', 'force per unit of area', 'area per force', 'mass × gravity'], a: 1, why: 'stress = F/A.' },
    { q: 'Strain is the change in length compared with ______.', opts: ['the width', 'the original length', 'the area', 'the load'], a: 1, why: 'strain = ΔL ÷ الطول الأصلي.' },
    { q: 'When objects are stressed, they ______.', opts: ['evaporate', 'deform', 'disappear', 'shrink always'], a: 1, why: 'deform = يتشوّه حتى لو شوي.' },
    { q: 'In the linear elastic range, stress is ______ to strain.', opts: ['opposite', 'proportional', 'unrelated', 'equal always'], a: 1, why: 'متناسب طردي حتى حد التناسب.' },
    { q: 'Beyond the limit of proportionality, stress and strain become ______.', opts: ['equal', 'zero', 'disproportional', 'static'], a: 2, why: 'بعد الحد بتصير الزيادة غير متناسبة.' },
    { q: 'The self-weight of a structure is a ______.', opts: ['live load', 'dead load', 'dynamic load', 'impulse'], a: 1, why: 'dead load = ثابت ما بيتغيّر زي الوزن الذاتي.' },
    { q: 'People standing on a balcony are a ______.', opts: ['dead load', 'live load', 'self-weight', 'scalar'], a: 1, why: 'live load = بيتغيّر حسب الاستخدام.' },
    { q: 'A hammer striking a nail applies a ______.', opts: ['static load', 'uniformly distributed load', 'dynamic load with an impulse', 'dead load'], a: 2, why: 'ضربة = dynamic + impulse لحظية.' },
    { q: 'A hammer laid flat on a table applies a ______.', opts: ['point load', 'uniformly distributed load', 'impulse', 'dynamic load'], a: 1, why: 'وزن منتشر على مساحة = UDL.' },
    { q: 'A nail point under your foot is a ______.', opts: ['UDL', 'dead load', 'point load', 'live load'], a: 2, why: 'point load = مركّز على مساحة صغيرة.' },
    { q: 'An impulse is a shock that lasts ______.', opts: ['forever', 'a brief moment', 'one hour', 'until unloaded'], a: 1, why: 'impulse = صدمة لحظية.' },
    { q: '“The load exerted on the surface” means the load ______ the surface.', opts: ['far from', 'put on', 'under', 'inside'], a: 1, why: 'exerted on = مُمارَسة/موضوعة على.' },
    { q: 'Same force, smaller area → stress becomes ______.', opts: ['smaller', 'the same', 'higher', 'zero'], a: 2, why: 'stress = F/A، المساحة أصغر = إجهاد أعلى.' },
    { q: 'A cable of 50 mm² carries 1000 N. The stress is ______.', opts: ['5 N/mm²', '10 N/mm²', '20 N/mm²', '50 N/mm²'], a: 2, why: '1000÷50 = 20 N/mm² = 20 MPa.' },
    { q: 'Which one is a scalar quantity?', opts: ['load', 'force', 'temperature', 'weight as a vector'], a: 2, why: 'الحرارة رقم بس بدون اتجاه = scalar.' }
  ],
  exam: [
    { q: 'Forces exerted on a structure are called ______.', opts: ['strains', 'loads', 'stresses', 'impulses'], a: 1 },
    { q: 'A vector has ______.', opts: ['magnitude only', 'direction only', 'magnitude and direction', 'no measurement'], a: 2 },
    { q: '1 Pa = ______.', opts: ['1 N', '1 N/m²', '1 kg', '1 m/N'], a: 1 },
    { q: 'The thinner cable failed because the same load was concentrated into an area ______ smaller.', opts: ['10%', '25%', '50%', '100%'], a: 2 },
    { q: 'Deformation measured against the original length is called ______.', opts: ['stress', 'strain', 'load', 'impulse'], a: 1 },
    { q: 'Stress and strain stay proportional only up to the ______.', opts: ['breaking point', 'limit of proportionality', 'dead load', 'cross-section'], a: 1 },
    { q: 'Which load represents the permanent self-weight of the structure?', opts: ['live', 'dynamic', 'dead', 'impulse'], a: 2 },
    { q: 'Which load is imposed by something not part of the structure and varies with time?', opts: ['dead', 'live', 'static', 'self-weight'], a: 1 },
    { q: 'A sudden shock lasting a brief moment is an ______.', opts: ['impulse', 'extension', 'UDL', 'exertion'], a: 0 },
    { q: 'A load concentrated on a small area is a ______.', opts: ['UDL', 'point load', 'dead load', 'scalar'], a: 1 },
    { q: 'A load spread evenly over a large area is a ______.', opts: ['point load', 'UDL', 'dynamic load', 'strain'], a: 1 },
    { q: 'A cable of 100 mm² carries 1000 N. Stress = ______.', opts: ['5 MPa', '10 MPa', '20 MPa', '100 MPa'], a: 1 },
    { q: 'Overstressed beyond the limit, the material becomes strained by a ______ proportion.', opts: ['lower', 'higher', 'zero', 'negative'], a: 1 },
    { q: 'A book resting motionless on a shelf is a ______ load.', opts: ['dynamic', 'static', 'impulse', 'live'], a: 1 }
  ]
};
