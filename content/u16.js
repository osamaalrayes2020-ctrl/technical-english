/* Unit 16: Concrete — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u16 = {
  id: 'u16', unit: 'Unit 16', title: 'Concrete', arTitle: 'الخرسانة',
  intro: {
    ar: 'الخرسانة أكثر مادة بناء مستخدمة بالعالم. هالوحدة بتشرح الخلطة (mix design)، نسبة المي للأسمنت، الإضافات زي الملدّن (plasticizer)، الشدّات (formwork)، والفرق بين الصبّ بالموقع (in-situ) والمسبقة الصب (precast) وسابقة الإجهاد (prestressed).',
    audio: 'audio/u16_intro.mp3'
  },
  sections: [
    {
      id: 'mix', title: 'A. Concrete mix design', arTitle: 'تصميم الخلطة الخرسانية', poster: 'mixdesign',
      paras: [
        {
          en: 'Cement is a key material in construction. It consists of a very fine powder. When water is added to cement, a chemical reaction occurs, and the cement begins to set — it starts to become solid. The most widely used cement-based material is concrete, which is made from cement, fine aggregate (sand), coarse aggregate (gravel) and water. After concrete has set, it needs time to reach its structural strength — the strength needed to perform effectively. Generally, engineers consider that this strength is reached after 28 days, a point called 28-day strength.',
          ar: 'الأسمنت مادة أساسية بالبناء، وهو مسحوق ناعم جدًا. لما تنضاف المي للأسمنت بيصير تفاعل كيميائي، والأسمنت بيبلّش يشتدّ (set) — يعني يصير صلب. أكثر مادة أسمنتية مستخدمة هي الخرسانة، وبتتكوّن من: أسمنت + ركام ناعم (رمل) + ركام خشن (حصى) + مي. بعد ما تشتدّ الخرسانة، بتحتاج وقت توصل لمقاومتها الإنشائية (structural strength) — القوة اللي بتخليها تؤدي دورها بفعالية. عمومًا المهندسين بيعتبروا إنها بتوصلها بعد 28 يوم — نقطة اسمها مقاومة الـ 28 يوم (28-day strength).',
          simple: 'خرسانة = أسمنت + رمل + حصى + مي. بتشتدّ بسرعة، بس قوتها الكاملة بعد 28 يوم. عشان هيك بياخذوا مكعبات خرسانية وبيكسروها بعد 28 يوم يتأكدوا.',
          audio: 'audio/u16_s01.mp3',
          keys: ['cement', 'set', 'concrete', 'fine aggregate', 'coarse aggregate', 'structural strength', '28-day strength']
        },
        {
          en: 'Concrete mix designs, which are specified by engineers, state the proportions of cement, fine aggregate and coarse aggregate to be used. For example, a 1:2:4 mix consists of one part cement, two parts fine aggregate and four parts coarse aggregate. For mixing precise quantities — known as batching — proportions are measured by weight. Mix designs also specify the water-cement ratio: the amount of water relative to the amount of cement. Excess water reduces the strength of concrete, so water is kept to a minimum. But as drier concrete is more difficult to work with, an additive called a plasticizer is often used to help the concrete flow more easily. Other additives can also be used — for example, a retarder may be added to delay setting, giving workers more time to pour the concrete.',
          ar: 'تصميم الخلطات الخرسانية (mix designs)، اللي بيحدّدها المهندسون، بتبيّن نِسَب الأسمنت والركام الناعم والركام الخشن المطلوبة. مثلًا خلطة 1:2:4 (واحد-اتنين-أربعة) بتتكوّن من جزء أسمنت، جزأين ركام ناعم، وأربع أجزاء ركام خشن. ولخلط كميات دقيقة — واسمها الخلط بالوزن (batching) — النِّسَب بتتقاس بالوزن. تصميم الخلطة كمان بيحدّد نسبة المي للأسمنت (water-cement ratio): كمية المي نسبة لكمية الأسمنت. المي الزايدة بتقلّل مقاومة الخرسانة، فكمية المي بتنحفظ بالحد الأدنى. بس لأن الخرسانة النشفة أصعب بالتشغيل، بيستخدموا إضافة اسمها الملدّن (plasticizer) بتخلي الخرسانة تسيل أسهل. وفي إضافات تانية — مثلًا المؤخّر (retarder) بينضاف عشان يأخّر الشكّ، وبعطّي العمال وقت أطول يصبّوا (pour) الخرسانة.',
          simple: 'زي وصفة طبخ: 1 أسمنت : 2 رمل : 4 حصى، وكلها بالوزن = batching. مي زايدة = خرسانة أضعف. عجينة نشفة؟ نحط ملدّن مش مي زيادة. بدنا وقت أطول قبل ما تشتد؟ مؤخّر retarder.',
          audio: 'audio/u16_s02.mp3',
          keys: ['mix designs', 'proportions', 'batching', 'water-cement ratio', 'plasticizer', 'additive', 'retarder', 'pour']
        }
      ]
    },
    {
      id: 'rc', title: 'B. Reinforced concrete', arTitle: 'الخرسانة المسلحة', poster: 'prestress',
      paras: [
        {
          en: 'Reinforced concrete (RC) structures contain steel bars. Steel reinforcement is needed mainly because concrete is weak in tension — bad at resisting stretching forces. As steel is strong in tension, reinforcing bars overcome this weakness. In order to form the different parts of structures, formwork — sometimes also called shuttering — is used. This consists of moulds of the required size and shape, made from steel or timber, which are used to contain the concrete until it has set.',
          ar: 'منشآت الخرسانة المسلحة (RC) بتحتوي قضبان حديد. التسليح الحديدي مطلوب أساسًا لأن الخرسانة ضعيفة بالشد (weak in tension) — يعني سيئة بمقاومة قوى السحب. ولأن الحديد قوي بالشد، قضبان التسليح (reinforcing bars) بتغلب هالضعف. وعشان نعمل أجزاء المنشآت المختلفة، منستخدم الشدّة (formwork — وأحيانًا اسمها shuttering): قوالب (moulds) بالحجم والشكل المطلوب، مصنوعة من حديد أو خشب، بتحتوي الخرسانة لحد ما تشتدّ.',
          simple: 'خرسانة = قوية ضغط، ضعيفة شد. حديد = قوي شد. الاتنين مع بعض = خرسانة مسلحة. والشدّة زي قالب الكيك: بتحط فيه الخلطة السايلة لحد ما تتماسك بالشكل المطلوب.',
          audio: 'audio/u16_s03.mp3',
          keys: ['reinforced concrete', 'weak in tension', 'reinforcing bars', 'formwork', 'shuttering', 'moulds']
        },
        {
          en: 'When wet concrete is cast in its final position, it is called in-situ concrete. Instead of being cast in-situ, reinforced concrete elements can also be precast — cast at a factory, then delivered to the construction site ready for assembly. Sometimes, precast concrete is also prestressed. With prestressing, tension is applied to the reinforcing bars by machine, usually before the concrete is poured. The bars are held in tension while wet concrete is poured around them. After the concrete has fully set, the bars become trapped in tension. This increases the concrete’s ability to resist bending forces.',
          ar: 'لما الخرسانة السائلة بتنصبّ (cast) بمكانها النهائي، اسمها خرسانة مصبوبة بالموقع (in-situ). وبدل الصب بالموقع، عناصر الخرسانة المسلحة ممكن تكون مسبقة الصب (precast) — بتنصبّ بالمصنع، وبعدين بتتوصّل للموقع جاهزة للتركيب (assembly). وأحيانًا الخرسانة المسبقة الصب بتكون كمان سابقة الإجهاد (prestressed): بالإجهاد المسبق، بيتم شد قضبان التسليح بماكينة، عادةً قبل صب الخرسانة. القضبان بتنمسك مشدودة بينما الخرسانة السائلة بتنصبّ حواليها. وبعد ما تشتد الخرسانة تمامًا، القضبان بتصير "محبوسة" (trapped) تحت شد. هاد بيزيد قدرة الخرسانة على مقاومة قوى الانحناء.',
          simple: 'in-situ = صب بالموقع زي سقف بيتكم. precast = جاهز من المصنع زي البلوك والكمرات الجاهزة. prestressed = بيشدّوا الحديد قبل الصب، وبعد ما تشتد الخرسانة بيفلتوه — فبضلّ ضاغط على الخرسانة وبيخليها تقاوم الانحناء. زي ما تشد مطّاطة وتثبتها: بتضل قوة مخزّنة.',
          audio: 'audio/u16_s04.mp3',
          keys: ['in-situ', 'cast', 'precast', 'assembly', 'prestressed', 'trapped in tension', 'bending forces']
        }
      ]
    }
  ],
  examples: [
    { title: 'وصفة الكنافة = batching', ar: 'لما الحلواني بيعمل كنافة، بيعيّن كل مكوّن بالوزن: كيلو عجينة، نص كيلو جبنة... لو غلط بالنِّسَب بتطلع الكنافة بايظة. نفس الإشي بالخرسانة: خلطة 1:2:4 بالوزن = batching، وأي زيادة مي بتخفف المقاومة — زي ما مي زايدة بالعجينة بتخربها.', sol: 'النسب بالوزن = batching', audio: 'audio/u16_ex1.mp3' },
    { title: 'قالب الكيك = formwork', ar: 'قالب الكيك بيمسك الخليط السايل لحد ما يتماسك بالفرن، وبعدين بتشيله. الشدّة (formwork/shuttering) نفس الفكرة: قوالب خشب أو حديد بتمسك الخرسانة السائلة لحد تشتد، وبعدين بتتفك. شكل القالب = شكل العمود أو الكمرة.', sol: 'formwork = قالب مؤقت', audio: 'audio/u16_ex2.mp3' },
    { title: 'البيت مقابل البلوك الجاهز', ar: 'سقف بيتكم انصبّ مكانه = in-situ. أما البلوكة؟ اتعملت بمصنع ووصلت جاهزة = precast. الجاهز أسرع وأدق، بس محتاج نقل وتركيب. والمصبوب بالموقع بينعمل بأي شكل، بس محتاج شدّة ووقت شكّ.', sol: 'in-situ بالموقع · precast بالمصنع', audio: 'audio/u16_ex3.mp3' },
    { title: 'المطّاطة المشدودة = prestressing', ar: 'شدّ مطّاطة وثبّتها حوالين كومة كروت: الكروت بتصير مضغوطة ومتماسكة، وأصعب تتقوّس. بالـ prestressed concrete بيشدّوا حديد التسليح قبل الصب، والخرسانة بعد ما تشتد بتحبس الحديد مشدود — قوة مخزّنة بتقاوم الانحناء.', sol: 'شد مسبق = مقاومة انحناء أعلى', audio: 'audio/u16_ex4.mp3' }
  ],
  terms: [
    ['cement', 'أسمنت', 'مسحوق ناعم يتفاعل مع المي'], ['set', 'يشتدّ', 'يبدأ يصير صلب'],
    ['concrete', 'خرسانة', 'أسمنت + ركام + مي'], ['fine aggregate', 'ركام ناعم', 'الرمل'],
    ['coarse aggregate', 'ركام خشن', 'الحصى'], ['gravel', 'حصى', 'أحجار صغيرة'],
    ['structural strength', 'المقاومة الإنشائية', 'القوة المطلوبة للأداء'], ['28-day strength', 'مقاومة الـ28 يوم', 'المقاومة المعتمدة بعد 28 يوم'],
    ['mix design', 'تصميم الخلطة', 'نسب مكونات الخرسانة'], ['proportions', 'نِسَب', 'كميات نسبية لكل مكوّن'],
    ['batching', 'الخلط بالوزن', 'قياس الكميات بالوزن'], ['water-cement ratio', 'نسبة المي للأسمنت', 'مي ÷ أسمنت، أقل = أقوى'],
    ['plasticizer', 'ملدّن', 'إضافة بتسهّل سيولة الخرسانة'], ['additive', 'إضافة', 'مادة كيميائية مضافة'],
    ['retarder', 'مؤخّر شكّ', 'إضافة بتأخّر الاشتداد'], ['pour', 'يصبّ', 'يضع الخرسانة بالقالب'],
    ['reinforced concrete', 'خرسانة مسلحة', 'خرسانة + حديد'], ['weak in tension', 'ضعيفة بالشد', 'سيئة بمقاومة السحب'],
    ['reinforcing bars', 'قضبان التسليح', 'حديد داخل الخرسانة'], ['formwork', 'شدّة', 'قوالب مؤقتة للخرسانة'],
    ['shuttering', 'شدّة/إغلاق', 'اسم آخر للـ formwork'], ['moulds', 'قوالب', 'أشكال تحتوي الخرسانة'],
    ['in-situ concrete', 'خرسانة مصبوبة بالموقع', 'تنصبّ بمكانها النهائي'], ['cast', 'يصبّ/يُسبك', 'يوضع بمكانه النهائي'],
    ['precast', 'مسبق الصب', 'مصنوع بالمصنع وجاهز'], ['assembly', 'تركيب', 'تجميع العناصر بالموقع'],
    ['prestressed', 'سابق الإجهاد', 'حديد مشدود قبل/بعد الصب'], ['trapped in tension', 'محبوس بالشد', 'حديد مشدود داخل خرسانة متصلبة']
  ],
  questions: [
    { q: 'Concrete is made from cement, fine aggregate, coarse aggregate and ______.', opts: ['steel', 'water', 'plasticizer', 'lime'], a: 1, why: 'المكوّنات الأربعة الأساسية.' },
    { q: 'Fine aggregate is ______.', opts: ['gravel', 'sand', 'cement', 'steel'], a: 1, why: 'ناعم = رمل. خشن = حصى.' },
    { q: 'Coarse aggregate is ______.', opts: ['sand', 'gravel', 'water', 'plasticizer'], a: 1, why: 'خشن = حصى (gravel).' },
    { q: 'When water is added to cement, the cement begins to ______.', opts: ['evaporate', 'set', 'rust', 'pour'], a: 1, why: 'set = يشتدّ (تفاعل كيميائي).' },
    { q: 'A common reference age for testing concrete strength is ______.', opts: ['7 hours', '2 days', '28 days', '1 year'], a: 2, why: '28-day strength = نقطة معتمدة.' },
    { q: 'A 1:2:4 mix means one part cement, two parts fine aggregate and four parts ______.', opts: ['water', 'coarse aggregate', 'steel', 'sand'], a: 1, why: '1 أسمنت : 2 رمل : 4 حصى.' },
    { q: 'Batching means proportions are measured by ______.', opts: ['volume', 'weight', 'color', 'time'], a: 1, why: 'خلط دقيق = بالوزن.' },
    { q: 'Excess water ______ the strength of concrete.', opts: ['increases', 'reduces', 'does not change', 'doubles'], a: 1, why: 'مي زايدة = مقاومة أقل.' },
    { q: 'A plasticizer helps concrete ______.', opts: ['set faster', 'flow more easily', 'dry harder', 'cost less'], a: 1, why: 'ملدّن = سيولة أسهل بدون مي زايدة.' },
    { q: 'A retarder is added to ______.', opts: ['delay setting', 'speed setting', 'add strength', 'add color'], a: 0, why: 'مؤخّر = وقت أطول للصب.' },
    { q: 'Concrete is weak in ______.', opts: ['compression', 'tension', 'weight', 'setting'], a: 1, why: 'ضعيفة شد، قوية ضغط.' },
    { q: 'Reinforcing bars overcome concrete’s weakness in ______.', opts: ['compression', 'tension', 'shear only', 'setting'], a: 1, why: 'الحديد قوي بالشد.' },
    { q: 'Formwork is also called ______.', opts: ['shuttering', 'batching', 'prestressing', 'gravel'], a: 0, why: 'شدّة = formwork = shuttering.' },
    { q: 'Formwork contains the concrete until it has ______.', opts: ['dried fully', 'set', 'been poured twice', 'cooled'], a: 1, why: 'لحد ما تشتدّ.' },
    { q: 'Concrete cast in its final position is ______.', opts: ['precast', 'in-situ', 'prestressed', 'batched'], a: 1, why: 'in-situ = بالموقع.' },
    { q: 'In the unit example, precast elements are cast ______.', opts: ['on site', 'at a factory', 'underwater', 'by hand only'], a: 1, why: 'مسبقة الصب = بالمصنع.' },
    { q: 'In the unit pretensioning example, tension is applied to the ______.', opts: ['formwork', 'reinforcing bars', 'gravel', 'water'], a: 1, why: 'شد الحديد قبل/بعد الصب.' },
    { q: 'After the concrete sets, prestressed bars become ______.', opts: ['loose', 'trapped in tension', 'removed', 'rusted'], a: 1, why: 'محبوسة مشدودة = قوة مخزّنة.' },
    { q: 'Prestressing increases resistance to ______.', opts: ['bending forces', 'fire', 'water', 'color fading'], a: 0, why: 'الهدف: مقاومة الانحناء.' }
  ],
  exam: [
    { q: 'Cement is a very fine ______.', opts: ['liquid', 'powder', 'gravel', 'bar'], a: 1 },
    { q: 'Setting starts when ______ is added.', opts: ['gravel', 'water', 'steel', 'sand only'], a: 1 },
    { q: 'The standard strength point is the ______ strength.', opts: ['7-hour', '28-day', '1-year', '100-day'], a: 1 },
    { q: 'In a 1:2:4 mix, “4” stands for ______.', opts: ['cement', 'fine aggregate', 'coarse aggregate', 'water'], a: 2 },
    { q: 'Batching is measuring by ______.', opts: ['weight', 'volume', 'eye', 'trucks'], a: 0 },
    { q: 'The water-cement ratio should be kept ______.', opts: ['maximum', 'to a minimum', 'random', 'high'], a: 1 },
    { q: 'A plasticizer is a(n) ______.', opts: ['additive', 'aggregate', 'mould', 'bar'], a: 0 },
    { q: 'A retarder gives workers more time to ______.', opts: ['demolish', 'pour', 'paint', 'drill'], a: 1 },
    { q: 'RC contains ______.', opts: ['plastic', 'steel bars', 'glass', 'timber only'], a: 1 },
    { q: 'Formwork is made from steel or ______.', opts: ['timber', 'glass', 'gravel', 'sand'], a: 0 },
    { q: 'In-situ concrete is cast ______.', opts: ['at a factory', 'in its final position', 'in trucks', 'off site'], a: 1 },
    { q: 'Precast concrete is delivered ready for ______.', opts: ['demolition', 'assembly', 'painting', 'batching'], a: 1 },
    { q: 'In the pretensioning example, the bars are held ______ while concrete is poured.', opts: ['in compression', 'in tension', 'loose', 'cold'], a: 1 },
    { q: 'Trapped tension increases resistance to ______.', opts: ['bending', 'fire', 'sound', 'weight'], a: 0 }
  ]
};
