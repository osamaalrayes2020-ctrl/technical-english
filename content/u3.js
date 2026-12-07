/* Unit 3: Design Solutions — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u3 = {
  id: 'u3', unit: 'Unit 3', title: 'Design Solutions', arTitle: 'حلول التصميم',
  intro: {
    ar: 'قبل ما يرسم المهندس أي منتج، بيحرّر وثيقة أهداف اسمها design brief: الوظيفة (function)، القيود (constraints)، أهداف المقارنة (comparative targets)، الميزات (features) والميزانية (budget). وبعدين بيحسب الأحمال بأسوأ سيناريو (worst-case scenario) وبيزيد معامل أمان (factor of safety) — وبهالوحدة كمان عبارة belt and braces وقانون ميرفي.',
    audio: 'audio/u3_intro.mp3'
  },
  sections: [
    {
      id: 'brief', title: 'A. Design objectives', arTitle: 'أهداف التصميم', poster: 'briefcards',
      paras: [
        {
          en: 'A design brief for the proposed product should be drawn up by the project engineer. This should consist of a detailed list of technical objectives which the design team must work to, in order to produce a design solution. Key elements of the brief are: function — the product\'s intended use (what it is designed to do), including performance targets (strength, power, durability, etc.); constraints — limits on the design (for example, it must not exceed a maximum size or weight limit); and comparative targets — how well the product should perform, compared with existing models (competing products already on the market, or the current model that the new product will replace).',
          ar: 'موجز التصميم (design brief) للمنتج المقترح (proposed) لازم يتحرّر (drawn up) من مهندس المشروع. هو عبارة عن قائمة مفصلة بأهداف فنية (technical objectives) بيشتغل عليها فريق التصميم لإنتاج حل تصميمي (design solution). عناصره الأساسية: الوظيفة (function) — الاستخدام المقصود للمنتج (شو مصمم يعمل)، متضمنًا أهداف الأداء (performance targets: قوة، قدرة، متانة...)؛ القيود (constraints) — حدود على التصميم (مثلًا ما يتجاوز exceed حد أقصى للحجم أو الوزن)؛ وأهداف المقارنة (comparative targets) — قديش المنتج لازم يكون أداؤه كويس مقارنة بالنماذج الموجودة (existing models: منتجات منافسة بالسوق، أو الموديل الحالي اللي المنتج الجديد رح يستبدله).',
          simple: 'design brief = ورقة المتطلبات قبل التصميم: شو بدّه يعمل (function)، شو حدوده (constraints)، ولازم يكون أحسن من مين (comparative targets).',
          audio: 'audio/u3_s01.mp3',
          keys: ['design brief', 'proposed', 'drawn up', 'design solution', 'function', 'performance targets', 'constraints', 'exceed', 'comparative targets', 'existing models']
        },
        {
          en: 'Design features are specific things the new design must have (for example, rechargeable batteries, or a lid with a lock). The budget is the cost limits that must not be exceeded, in order to make the design cost-effective.',
          ar: 'الميزات التصميمية (design features) أشياء محددة لازم تكون بالتصميم الجديد (مثلًا بطاريات قابلة للشحن rechargeable، أو غطاء فيه قفل). والميزانية (budget) هي حدود التكلفة اللي ما لازم تتجاوزها، عشان يطلع التصميم اقتصادي (cost-effective).',
          simple: 'features = مواصفات إلزامية. budget = سقف التكلفة. cost-effective = أداء كويس بسعر معقول.',
          audio: 'audio/u3_s02.mp3',
          keys: ['design features', 'rechargeable batteries', 'lid with a lock', 'budget', 'cost-effective']
        }
      ]
    },
    {
      id: 'calculations', title: 'B. Design calculations', arTitle: 'حسابات التصميم', poster: 'safetyfactor',
      paras: [
        {
          en: 'Design information is shown on drawings, and written in specifications — documents which describe the materials, sizes and technical requirements of components. In order to specify this detailed information, an engineer must evaluate — that is, identify and calculate — the loads (forces) that key components will have to carry. To do this, the engineer needs to determine (identify) the different loads, then quantify them — that is, calculate them in number form. Usually, each load is quantified based on a worst-case scenario — in other words, the engineer will allow for the maximum load, such as an aircraft making a very hard landing, or a bridge being hit by extremely high winds.',
          ar: 'معلومات التصميم بتظهر على الرسومات (drawings)، وبتتكتب بالمواصفات (specifications) — وثائق بتصف مواد ومقاسات ومتطلبات فنية للمكوّنات. عشان يحدد هالمعلومات، المهندس لازم يقيّم (evaluate) — يعني يحدد ويحسب — الأحمال (loads: قوى) اللي المكوّنات الأساسية رح تحملها. أول شي بيحدد (determine) الأحمال المختلفة، وبعدين يكمّمها (quantify) — يعني يحسبها بأرقام. عادة كل حمل بينحسب على أساس أسوأ سيناريو (worst-case scenario): يعني المهندس بيحسب الحمل الأقصى، زي طائرة بتعمل هبوط قاسي جدًا، أو جسر بتضربه رياح عالية جدًا.',
          simple: 'حدد الأحمال (determine) → حوّلها أرقام (quantify) → واحسب على أسوأ حالة ممكنة (worst-case)، مش على يوم عادي.',
          audio: 'audio/u3_s03.mp3',
          keys: ['specifications', 'evaluate', 'loads', 'determine', 'quantify', 'worst-case scenario', 'maximum load', 'allow for']
        },
        {
          en: 'After maximum loads have been quantified, an engineer will apply a factor of safety. This is an extra margin to make the component strong enough to carry loads that are higher than the worst-case scenario. For example, a factor of 1.5 increases the load a component can carry by 50%. After this has been factored in, the engineer will then size the components — that is, calculate their required size. Engineers are sometimes criticized because they overdesign things (add excessive factors of safety), which increases costs. However, according to Murphy\'s Law, "Anything that can go wrong, will." This suggests that belt and braces — an expression often used in engineering, based on the safest method of holding up trousers — is a sensible approach.',
          ar: 'بعد ما تتكمّم الأحمال القصوى، المهندس بيطبّق معامل أمان (factor of safety): هامش إضافي بيخلّي المكوّن قوي كفاية يحمل أحمال أعلى من أسوأ سيناريو. مثلًا معامل 1.5 بيزيد الحمل اللي المكوّن بيتحمّله 50%. بعد ما ينحسب هاد (factored in)، المهندس بيحدد مقاسات المكوّنات (size) — يعني بيحسب أبعادها المطلوبة. المهندسين أحيانًا بينتقدهم الناس لأنهم بيبالغوا بالتصميم (overdesign — بيحطوا معاملات أمان مفرطة)، وهاد بيزيد التكلفة. بس حسب قانون ميرفي (Murphy\'s Law): "أي شي ممكن يروح غلط، رح يروح غلط" — وهاد بيخلي أسلوب الحزام والحمالات (belt and braces — تعبير شائع بالهندسة، من أأمن طريقة لتثبيت البنطلون: حزام وحمالات مع بعض) أسلوب منطقي (sensible).',
          simple: 'factor of safety 1.5 = صمّم لـ 150% من أسوأ حمل. overdesign = مبالغة مكلفة، بس "belt and braces" = أمان مضاعف منطقي.',
          audio: 'audio/u3_s04.mp3',
          keys: ['factor of safety', 'extra margin', 'factored in', 'size', 'overdesign', "Murphy's Law", 'belt and braces', 'sensible']
        }
      ]
    }
  ],
  examples: [
    { title: 'كرسي بلاستيك جديد', ar: 'شركة بدها تصمم كرسي بلاستيك. الـ design brief: function = جلوس شخص، performance = يتحمل 120 كغ ويعمر 5 سنين. constraints = وزنه أقل من 3 كغ. comparative targets = أرخص 20% من كراسي السوق. features = قابل للتكديس. budget = تكلفة إنتاج أقل من 20 شيكل.', sol: 'brief كامل قبل أول رسمة', audio: 'audio/u3_ex1.mp3' },
    { title: 'جسر والعاصفة', ar: 'مهندس الجسر ما بيحسب على يوم عادي — بيحسب worst-case scenario: أعلى رياح متوقعة بمية سنة + أقصى حمولة سيارات. لو حسب على المتوسط، أول عاصفة بتجيب الجسر.', sol: 'التصميم على الأسوأ مش على المعتاد', audio: 'audio/u3_ex2.mp3' },
    { title: 'ليش الرافعة أقوى من حمولتها؟', ar: 'رافعة مكتوب عليها 10 طن بتتصمم فعليًا لتحمل 15 طن — factor of safety = 1.5. الهامش الإضافي بيغطي أخطاء المواد واللحام والصدمات المفاجئة اللي ما انحسبت.', sol: '1.5 = أسوأ حمل + 50%', audio: 'audio/u3_ex3.mp3' },
    { title: 'مولد احتياطي = belt and braces', ar: 'مستشفى عندها كهربا شبكة + مولد + مولد احتياطي للمولد. مبالغة؟ حسب Murphy\'s Law: أي شي ممكن يخرب رح يخرب — فلما الشبكة تفصل والمولد يعطّل وقت عملية، الاحتياطي بيشتغل. هاد belt and braces: نظامين أمان مع بعض.', sol: 'أمان مضاعف لما الفشل ممنوع', audio: 'audio/u3_ex4.mp3' }
  ],
  terms: [
    ['design brief', 'موجز التصميم', 'وثيقة أهداف فنية'], ['proposed', 'مقترح', 'المنتج الجديد المخطط'],
    ['drawn up', 'مُحرَّر', 'مكتوب رسميًا'], ['design solution', 'حل تصميمي', 'نتيجة عمل الفريق'],
    ['function', 'وظيفة', 'الاستخدام المقصود'], ['performance targets', 'أهداف أداء', 'قوة/قدرة/متانة'],
    ['constraints', 'قيود', 'حدود على التصميم'], ['exceed', 'يتجاوز', 'أكبر من الحد'],
    ['comparative targets', 'أهداف مقارنة', 'مقابل النماذج المنافسة'], ['existing models', 'نماذج موجودة', 'منافسة أو حالية'],
    ['design features', 'ميزات تصميمية', 'خصائص إلزامية'], ['rechargeable batteries', 'بطاريات قابلة للشحن', 'مثال feature'],
    ['budget', 'ميزانية', 'سقف التكلفة'], ['cost-effective', 'اقتصادي', 'أداء مقابل سعر معقول'],
    ['specifications', 'مواصفات', 'وثائق المواد والمقاسات'], ['evaluate', 'يقيّم', 'يحدد ويحسب'],
    ['loads', 'أحمال', 'قوى على المكوّنات'], ['determine', 'يحدد', 'يتعرف على'],
    ['quantify', 'يكمّم', 'يحسب بأرقام'], ['worst-case scenario', 'أسوأ سيناريو', 'أقصى حمل متوقع'],
    ['allow for', 'يحسب حساب', 'يراعي بالحسبان'], ['maximum load', 'حمل أقصى', 'قمة التحميل'],
    ['factor of safety', 'معامل أمان', 'هامش قوة إضافي'], ['margin', 'هامش', 'زيادة احتياطية'],
    ['factored in', 'مُدخَل بالحساب', 'منضاف للمعادلة'], ['size', 'يحدد المقاس', 'يحسب الأبعاد'],
    ['overdesign', 'مبالغة بالتصميم', 'أمان مفرط ومكلف'], ['excessive', 'مفرط', 'زيادة عن اللازم'],
    ["Murphy's Law", 'قانون ميرفي', 'ما يمكن أن يسوء سيسوء'], ['belt and braces', 'حزام وحمالات', 'أمان مضاعف'],
    ['sensible', 'منطقي', 'عقلاني'], ['durability', 'متانة', 'عمر طويل']
  ],
  questions: [
    { q: 'A design brief is drawn up by the ______ engineer.', opts: ['site', 'project', 'sales', 'safety'], a: 1, why: 'مهندس المشروع.' },
    { q: 'The brief is a detailed list of technical ______.', opts: ['drawings', 'objectives', 'prices', 'names'], a: 1, why: 'أهداف فنية.' },
    { q: 'Function means the product\'s intended ______.', opts: ['price', 'use', 'color', 'weight'], a: 1, why: 'شو مصمم يعمل.' },
    { q: 'Strength, power and durability are ______ targets.', opts: ['performance', 'sales', 'budget', 'size'], a: 0, why: 'أهداف أداء.' },
    { q: 'Constraints are ______ on the design.', opts: ['bonuses', 'limits', 'features', 'wishes'], a: 1, why: 'حدود.' },
    { q: 'A design must not ______ the maximum weight limit.', opts: ['meet', 'exceed', 'reach', 'match'], a: 1, why: 'يتجاوز.' },
    { q: 'Comparative targets compare with ______ models.', opts: ['future', 'existing', 'broken', 'imaginary'], a: 1, why: 'نماذج موجودة بالسوق.' },
    { q: 'Rechargeable batteries are an example of a design ______.', opts: ['constraint', 'feature', 'budget', 'load'], a: 1, why: 'ميزة مطلوبة.' },
    { q: 'The budget is the ______ limits.', opts: ['cost', 'time', 'size', 'color'], a: 0, why: 'حدود تكلفة.' },
    { q: 'Cost-effective means good performance at reasonable ______.', opts: ['size', 'cost', 'speed', 'weight'], a: 1, why: 'اقتصادي.' },
    { q: 'Specifications describe materials, sizes and technical ______.', opts: ['wishes', 'requirements', 'ads', 'rumors'], a: 1, why: 'متطلبات.' },
    { q: 'To evaluate loads means to identify and ______ them.', opts: ['ignore', 'calculate', 'hide', 'paint'], a: 1, why: 'تحديد + حساب.' },
    { q: 'To quantify means to calculate in ______ form.', opts: ['word', 'number', 'color', 'picture'], a: 1, why: 'بأرقام.' },
    { q: 'Loads are based on the ______-case scenario.', opts: ['best', 'worst', 'average', 'lucky'], a: 1, why: 'الأسوأ.' },
    { q: 'A factor of safety of 1.5 adds ______ to carrying capacity.', opts: ['15%', '50%', '5%', '100%'], a: 1, why: '+50%.' },
    { q: 'To size components means to calculate their required ______.', opts: ['color', 'size', 'price', 'name'], a: 1, why: 'أبعادها.' },
    { q: 'Overdesign increases ______.', opts: ['safety only', 'costs', 'speed', 'beauty'], a: 1, why: 'تكلفة أعلى.' },
    { q: 'Belt and braces means a ______ safety approach.', opts: ['single', 'double', 'zero', 'cheap'], a: 1, why: 'أمان مضاعف.' }
  ],
  exam: [
    { q: 'Proposed means ______.', opts: ['finished', 'suggested', 'rejected', 'sold'], a: 1 },
    { q: 'Drawn up means officially ______.', opts: ['written', 'drawn in pencil', 'erased', 'spoken'], a: 0 },
    { q: 'The brief lists technical ______ for the design team.', opts: ['objectives', 'jokes', 'salaries', 'holidays'], a: 0 },
    { q: 'Function = what the product is designed to ______.', opts: ['cost', 'do', 'weigh', 'hide'], a: 1 },
    { q: 'Constraints could limit size or ______.', opts: ['weight', 'taste', 'smell', 'luck'], a: 0 },
    { q: 'Existing models include ______ products on the market.', opts: ['competing', 'fake', 'future', 'free'], a: 0 },
    { q: 'A lid with a lock is a design ______.', opts: ['load', 'feature', 'budget', 'constraint'], a: 1 },
    { q: 'The budget must not be ______.', opts: ['exceeded', 'drawn', 'loaded', 'quantified'], a: 0 },
    { q: 'Evaluate = identify and ______.', opts: ['calculate', 'forget', 'sell', 'weld'], a: 0 },
    { q: 'A hard aircraft landing is a ______-case scenario.', opts: ['best', 'worst', 'normal', 'daily'], a: 1 },
    { q: 'A factor of safety makes the component carry loads ______ than worst-case.', opts: ['lower', 'higher', 'equal', 'unrelated'], a: 1 },
    { q: '"Anything that can go wrong, will" is ______\'s Law.', opts: ["Murphy's", "Newton's", "Ohm's", "Moore's"], a: 0 },
    { q: 'Overdesign = adding ______ factors of safety.', opts: ['excessive', 'zero', 'tiny', 'perfect'], a: 0 }
  ]
};
