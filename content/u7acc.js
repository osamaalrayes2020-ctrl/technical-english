/* Unit 7: Dimensional accuracy — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u7acc = {
  id: 'u7acc', unit: 'Unit 7', title: 'Dimensional Accuracy', arTitle: 'الدقة البعدية',
  intro: {
    ar: 'مستحيل تنتج قطع بأبعاد دقيقة مية بالمية — كل عملية إنتاج فيها عدم دقة (imprecise) لدرجة معينة، فالأحجام بتتفاوت (vary). عشان هيك المهندسين بيحددوا تسامحات (tolerances): نطاق أحجام مقبولة (range) بانحراف (deviation) مسموح زي 88 ±0.05 مم. التسامح الضيق (tight) صعب والواسع (loose) أسهل — وبيختلف حسب الشغل: مخرطة معدن غير صب خرسانة. والمطابقات (fits): تخلوصية (clearance fit) فيها فجوة بتخلّي القطعة تنزلق أو تدور بحرية (play)، وتداخلية (interference fit) محكمة بالكبس أو بالتسخين والتبريد — زي عجلة القطار عالمحور.',
    audio: 'audio/u7acc_intro.mp3'
  },
  sections: [
    {
      id: 'tolerance', title: 'A. Precision and tolerance', arTitle: 'الدقة والتسامح', poster: 'tolerancebar',
      paras: [
        {
          en: 'It is impossible to produce components with dimensions that are absolutely precise, with sizes exactly the same as those specified in a design. This is because all production processes are imprecise to a certain extent. Therefore, the sizes of several components produced from the same design will vary (differ). Although the variation may only be a few hundredths of a millimetre, sizes will not be 100% accurate (exact) compared with the design.',
          ar: 'مستحيل تنتج مكوّنات بأبعاد دقيقة تمامًا (absolutely precise) — أحجام مطابقة بالضبط للي محدد بالتصميم. لأنو كل عمليات الإنتاج غير دقيقة (imprecise) لدرجة معينة. فأحجام كم قطعة منتجة من نفس التصميم رح تتفاوت (vary — تختلف). ولو كان التفاوت (variation) بس كم جزء من مية بالمليمتر، الأحجام مش رح تكون دقيقة 100% (accurate — exact) مقارنة بالتصميم.',
          simple: 'الدقة المطلقة مستحيلة: كل ماكينة إلها هامش خطأ.',
          audio: 'audio/u7acc_s01.mp3',
          keys: ['absolutely precise', 'specified', 'imprecise', 'vary', 'variation', 'hundredths of a millimetre', 'accurate']
        },
        {
          en: 'Because engineers know that accuracy cannot be perfect, in designs they often specify tolerances — that is, acceptable variations in precision. Instead of giving one precise size, a tolerance specifies a range of acceptable sizes — an allowed amount of variation. This is often given as a deviation (difference) from a precise size.',
          ar: 'لأنو المهندسين عارفين إنو الدقة ما بتكون مثالية، بالتصاميم غالبًا بيحددوا تسامحات (tolerances) — يعني تفاوتات مقبولة بالدقة. بدل حجم دقيق واحد، التسامح بيحدد نطاق (range) أحجام مقبولة — مقدار مسموح من التفاوت. وهاي غالبًا بتنعطى كانحراف (deviation — فرق) عن حجم دقيق.',
          simple: 'tolerance = نطاق مسموح، مش رقم واحد مقدس.',
          audio: 'audio/u7acc_s02.mp3',
          keys: ['tolerances', 'acceptable variations', 'range', 'allowed amount', 'deviation', 'precise size']
        },
        {
          en: 'The drawing shows a shaft with a specified diameter of 88 mm, plus or minus (±) 0.05 mm. This means the diameter may deviate 0.05 mm either side of this size. Therefore, diameters of 87.95 mm and 88.05 mm, which are slightly inaccurate, are still permissible (allowed), as they are within tolerance. However, diameters of 87.94 mm or 88.06 mm are not permissible — they are outside tolerance.',
          ar: 'الرسم بيبيّن عمود (shaft) قطره المحدد 88 مم، زائد أو ناقص (±) 0.05 مم. يعني القطر ممكن ينحرف 0.05 مم لأي جهة من هاد الحجم. فأقطار 87.95 و88.05 مم، رغم إنها غير دقيقة شوي (slightly inaccurate)، لسّا مسموحة (permissible) لأنها ضمن التسامح (within tolerance). بس 87.94 أو 88.06 مم مش مسموحة — خارج التسامح (outside tolerance).',
          simple: '88±0.05 = من 87.95 لـ 88.05 مقبول؛ غير هيك مرفوض.',
          audio: 'audio/u7acc_s03.mp3',
          keys: ['shaft', 'plus or minus (±)', 'either side', 'permissible', 'within tolerance', 'outside tolerance']
        },
        {
          en: 'When the permissible deviation in size is very small, we say it is a tight tolerance (or a close tolerance). A large permissible deviation is a loose tolerance. Machining a metal component to a tolerance of ±0.1 mm is relatively easy, so this tolerance is loose. But ±0.01 mm is a tight tolerance in metalworking. In a concrete structure, ±10 mm is loose. But ±1 mm is tight, because it is difficult to place wet concrete accurately.',
          ar: 'لما يكون الانحراف المسموح بالحجم صغير جدًا، منقول تسامح ضيق (tight tolerance أو close tolerance). والانحراف المسموح الكبير تسامح واسع (loose tolerance). تشغيل قطعة معدنية عالمخرطة بتسامح ±0.1 مم سهل نسبيًا — فهاد واسع. بس ±0.01 مم تسامح ضيق بأعمال المعادن. وبمنشأة خرسانية، ±10 مم واسع، بس ±1 مم ضيق — لأنو صعب تصب الخرسانة السائلة بدقة.',
          simple: 'نفس الرقم tight بمجال وloose بمجال تاني: ±1 مم ضيق بالخرسانة وفضفاض بالمخرطة.',
          audio: 'audio/u7acc_s04.mp3',
          keys: ['tight tolerance', 'close tolerance', 'loose tolerance', 'machining', 'relatively easy', 'concrete structure', 'wet concrete']
        }
      ]
    },
    {
      id: 'fit', title: 'B. Fit', arTitle: 'المطابقة', poster: 'fittypes',
      paras: [
        {
          en: 'When one component goes through another, such as a shaft or a bolt going through a hole, the two must fit together — their sizes and shapes must match. A clearance fit allows a component to slide or turn freely, by leaving clearance (a gap) between itself and the sides of the hole. If there is insufficient clearance — if the gap is too small — the component will fit too tightly. As a result, the component will bind — it will not be able to slide or turn freely. In other words, there will not be enough play. However, if there is too much clearance, there will be too much play and the component will be able to move too much.',
          ar: 'لما مكوّن يعدّي خلال تاني — زي عمود أو برغي بثقب — الاتنين لازم يتطابقوا (fit): أحجامهم وأشكالهم لازم تتطابق (match). المطابقة التخلوصية (clearance fit) بتخلّي المكوّن ينزلق أو يدور بحرية بترك تخلوص (clearance — فجوة) بينه وبين جوانب الثقب. لو التخلوص غير كافي (insufficient) — الفجوة صغيرة كتير — المكوّن بيطابق بإحكام زيادة: بيشتبك (bind) — مش رح يقدر ينزلق أو يدور بحرية، يعني ما في لعب كافي (play). بس لو التخلوص كتير كبير، بيكون في لعب كتير والمكوّن بيتحرك زيادة عن اللزوم.',
          simple: 'clearance قليل = bind · كتير = لعب زايد · المضبوط = حركة حرة بلا اهتزاز.',
          audio: 'audio/u7acc_s05.mp3',
          keys: ['fit together', 'match', 'clearance fit', 'slide or turn freely', 'clearance', 'gap', 'insufficient', 'bind', 'play']
        },
        {
          en: 'An interference fit is a very tight fit which does not allow a component to move freely inside a hole. This type of fit can be achieved by forcing the component into the hole. Alternatively, the metal around the hole can be heated so that it expands (increases in size due to heat). After sufficient expansion, the component is placed in the hole. The metal then cools and contracts (decreases in size due to cooling). The contraction results in a tight fit. An example of an interference fit is a train wheel fitted on an axle.',
          ar: 'المطابقة التداخلية (interference fit) مطابقة محكمة جدًا مش بتخلّي المكوّن يتحرك بحرية جوا الثقب. بتتحقق بكبس المكوّن بالثقب بالقوة (forcing). أو بديل: المعدن حوالين الثقب بينسخّن فيتمدد (expands — يكبر بالحرارة). بعد تمدد كافي، المكوّن بينحط بالثقب. بعدين المعدن بيبرد وبينكمش (contracts — يصغّر بالتبريد). الانكماش بينتج مطابقة محكمة. مثال: عجلة القطار مركّبة عالمحور (axle).',
          simple: 'سخّن ← وسّع ← ركّب ← برّد ← قبضة حديدية.',
          audio: 'audio/u7acc_s06.mp3',
          keys: ['interference fit', 'forcing', 'heated', 'expands', 'sufficient expansion', 'cools', 'contracts', 'train wheel', 'axle']
        }
      ]
    }
  ],
  examples: [
    { title: 'محركات الكارت المتطابقة', ar: 'بسباق كارت بمحركات موحدة المفروض الكل متساوي — بس ما في محركين متطابقين: تفاوت (variation) بسيط بأحجام القطع بيعمل فرق أداء. الحل القانوني: blueprinting — مطابقة قطع كلها بأعلى أو بأسفل نطاق التسامح، فتتلاءم (fit) بدقة شبه مثالية وclearances مضبوطة.', sol: 'نفس التسامح، اختيار أدق', audio: 'audio/u7acc_ex1.mp3' },
    { title: 'باب الشتاء', ar: 'باب الخشب بينتفخ بالرطوبة: التخلوص (clearance) اللي كان مضبوط بالصيف صار insufficient — الباب بيشتبك (binds) وما بيفتح. النجار بيحلّها بيزيد الفجوة شوي: clearance fit صحيح للباب = حركة حرة بدون لعب (play) زايد بالمفصلات.', sol: 'فجوة قليلة = bind', audio: 'audio/u7acc_ex2.mp3' },
    { title: 'عجلة القطار', ar: 'عجلة القطار على محورها interference fit: بينسخّن الجنط فيتمدد (expands)، بيتركّب عالمحور، ولمّا يبرد بينكمش (contracts) فيقبض بقوة. ما في برغي ولا لحام — الانكماش لحاله بيمسك العجلة مهما كان الحمل.', sol: 'سخّن، ركّب، برّد = قبضة', audio: 'audio/u7acc_ex3.mp3' },
    { title: 'تسامح البلاطة والمخرطة', ar: 'عامل الخرسانة لو صبّ البلاطة بفرق 5 مم عن المخطط: ممتاز — ±10 مم تسامح واسع (loose) بالخرسانة. بس نفس الـ 5 مم بقطعة مخرطة مصيبة: هناك ±0.1 مم loose و±0.01 مم ضيق (tight). التسامح بيتحدد حسب صعوبة العملية مش رقم ثابت.', sol: 'التسامح حسب العملية', audio: 'audio/u7acc_ex4.mp3' }
  ],
  terms: [
    ['precise', 'دقيق', 'مطابق تمامًا'], ['absolutely precise', 'دقيق تمامًا', 'مستحيل عمليًا'],
    ['imprecise', 'غير دقيق', 'فيه هامش خطأ'], ['vary / differ', 'يتفاوت/يختلف', 'مش متطابق'],
    ['variation', 'تفاوت', 'فرق بين القطع'], ['accurate', 'دقيق/مضبوط', 'مطابق للتصميم'],
    ['tolerances', 'تسامحات', 'تفاوتات مقبولة'], ['acceptable', 'مقبول', 'مسموح'],
    ['range', 'نطاق', 'من حد لحد'], ['deviation', 'انحراف', 'فرق عن الحجم الدقيق'],
    ['plus or minus (±)', 'زائد أو ناقص', 'لجهتين الحجم'], ['permissible', 'مسموح', 'جائز'],
    ['within tolerance', 'ضمن التسامح', 'داخل النطاق'], ['outside tolerance', 'خارج التسامح', 'مرفوض'],
    ['tight tolerance', 'تسامح ضيق', 'انحراف صغير جدًا'], ['close tolerance', 'تسامح ضيق', '= tight'],
    ['loose tolerance', 'تسامح واسع', 'انحراف كبير مسموح'], ['machining', 'تشغيل ميكانيكي', 'مخرطة وقشط'],
    ['fit', 'مطابقة', 'تطابق حجم وشكل'], ['match', 'يتطابق', 'نفس المقاس'],
    ['clearance fit', 'مطابقة تخلوصية', 'مع فجوة للحركة'], ['clearance', 'تخلوص/فجوة', 'فراغ بين القطعتين'],
    ['insufficient', 'غير كافي', 'أقل من اللازم'], ['bind', 'يشتبك/يحتك', 'ما يتحرك بحرية'],
    ['play', 'لعب/حركة حرة', 'مجال حركة'], ['interference fit', 'مطابقة تداخلية', 'محكمة جدًا'],
    ['forcing', 'كبس بالقوة', 'إدخال قسري'], ['expands', 'يتمدد', 'يكبر بالحرارة'],
    ['contracts', 'ينكمش', 'يصغّر بالتبريد'], ['axle', 'محور', 'عمود العجلات'],
    ['shaft', 'عمود', 'عمود نقل حركة'], ['hundredths of a millimetre', 'أجزاء من مية بالملم', '0.01 مم']
  ],
  questions: [
    { q: 'It is impossible to produce components with ______ precise dimensions.', opts: ['absolutely', 'nearly', 'never', 'loosely'], a: 0, why: 'دقة مطلقة مستحيلة.' },
    { q: 'All production processes are imprecise to a certain ______.', opts: ['extent', 'price', 'color', 'speed'], a: 0, why: 'درجة معينة.' },
    { q: 'Components from the same design will ______ in size.', opts: ['vary', 'vanish', 'melt', 'shrink to zero'], a: 0, why: 'تتفاوت.' },
    { q: 'The variation may only be a few hundredths of a ______.', opts: ['metre', 'millimetre', 'kilometre', 'litre'], a: 1, why: 'بالملم.' },
    { q: 'Tolerances specify acceptable departures from the nominal ______.', opts: ['dimension', 'color', 'weight', 'price'], a: 0, why: 'بالدقة.' },
    { q: 'A tolerance specifies a ______ of acceptable sizes.', opts: ['range', 'list', 'photo', 'guess'], a: 0, why: 'نطاق.' },
    { q: 'Deviation means ______ from a precise size.', opts: ['difference', 'distance', 'decoration', 'deletion'], a: 0, why: 'فرق.' },
    { q: '88 ±0.05 mm: permissible minimum is ______.', opts: ['87.94', '87.95', '88.06', '88.10'], a: 1, why: '88 − 0.05.' },
    { q: '88.06 mm is ______ tolerance.', opts: ['within', 'outside', 'tight', 'close'], a: 1, why: 'أكبر من 88.05.' },
    { q: 'A very small permissible deviation is a ______ tolerance.', opts: ['loose', 'tight', 'free', 'lazy'], a: 1, why: 'ضيق.' },
    { q: 'A large permissible deviation is a ______ tolerance.', opts: ['tight', 'close', 'loose', 'zero'], a: 2, why: 'واسع.' },
    { q: 'In metalworking, ±0.01 mm is a ______ tolerance.', opts: ['loose', 'tight', 'impossible', 'negative'], a: 1, why: 'ضيق.' },
    { q: 'In concrete, ±10 mm is ______.', opts: ['tight', 'loose', 'impossible', 'zero'], a: 1, why: 'صب الخرسانة صعب الدقة.' },
    { q: 'A clearance fit leaves a ______ so the part can slide or turn freely.', opts: ['gap', 'weld', 'glue', 'dent'], a: 0, why: 'فجوة.' },
    { q: 'With insufficient clearance, the component will ______.', opts: ['bind', 'float', 'shine', 'evaporate'], a: 0, why: 'يشتبك.' },
    { q: 'Too much clearance = too much ______.', opts: ['play', 'weight', 'heat', 'cost'], a: 0, why: 'لعب زايد.' },
    { q: 'An interference fit does NOT allow the component to move ______.', opts: ['freely', 'slowly', 'gently', 'at all costs'], a: 0, why: 'محكمة.' },
    { q: 'For an interference fit, the metal around the hole is heated so it ______.', opts: ['expands', 'contracts', 'melts', 'rusts'], a: 0, why: 'يتمدد.' }
  ],
  exam: [
    { q: 'Precise sizes exactly match those ______ in the design.', opts: ['specified', 'hidden', 'guessed', 'forgotten'], a: 0 },
    { q: 'Accurate means ______.', opts: ['exact', 'cheap', 'fast', 'heavy'], a: 0 },
    { q: 'Vary means the same as ______.', opts: ['differ', 'enlarge', 'weld', 'paint'], a: 0 },
    { q: 'An allowed amount of variation is a ______.', opts: ['tolerance', 'clearance sale', 'sketch', 'draft'], a: 0 },
    { q: '± means plus or ______.', opts: ['minus', 'multiply', 'divide', 'equal'], a: 0 },
    { q: '87.95 mm is within tolerance for 88 ±0.05: true or false?', opts: ['true', 'false'], a: 0 },
    { q: '87.94 mm is ______ tolerance for 88 ±0.05.', opts: ['within', 'outside', 'tight', 'close'], a: 1 },
    { q: 'Tight tolerance is also called ______ tolerance.', opts: ['close', 'loose', 'open', 'free'], a: 0 },
    { q: 'Wet concrete is difficult to place ______.', opts: ['accurately', 'cheaply', 'quickly', 'quietly'], a: 0 },
    { q: 'Clearance is a ______ between the component and the hole.', opts: ['gap', 'bolt', 'wire', 'label'], a: 0 },
    { q: 'When a part cannot slide or turn freely, it ______.', opts: ['binds', 'floats', 'shrinks', 'glows'], a: 0 },
    { q: 'Play is the free movement allowed by ______.', opts: ['clearance', 'rust', 'paint', 'glue'], a: 0 },
    { q: 'A train wheel on an axle is an ______ fit.', opts: ['interference', 'clearance', 'imaginary', 'open'], a: 0 }
  ]
};
