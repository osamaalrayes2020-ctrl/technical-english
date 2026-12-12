/* Unit 17: Wood — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u17 = {
  id: 'u17', unit: 'Unit 17', title: 'Wood', arTitle: 'الخشب',
  intro: {
    ar: 'الخشب مادة بناء طبيعية ومتجددة. هالوحدة بتفرّق بين hardwood (من أشجار متساقطة الأوراق) و softwood (من أشجار صنوبرية)، وبين الخشب الصلب (solid wood) والخشب المصنّع (engineered wood)، وبتشرح كيف المنشرة بتقطّع الخشب، وشو يعني stress-graded، وأنواع الألواح: chipboard و MDF و OSB و plywood و glulam.',
    audio: 'audio/u17_intro.mp3'
  },
  sections: [
    {
      id: 'categories', title: 'A. Categories of wood', arTitle: 'تصنيفات الخشب', poster: 'woodcats',
      paras: [
        {
          en: 'The two main categories of wood are: hardwood — usually from deciduous trees, which lose their leaves in autumn, although some hardwood (for example, tropical hardwood) comes from other types of tree — and softwood — from coniferous trees, which remain green throughout the year.',
          ar: 'التصنيفان الرئيسيان للخشب هما: الخشب الصلد (hardwood) — عادةً من أشجار متساقطة الأوراق (deciduous) اللي بتسقط أوراقها بالخريف، مع إنو بعض الـ hardwood (مثل الاستوائي tropical hardwood) بيجي من أنواع تانية من الأشجار — والخشب الليّن (softwood) — من أشجار صنوبرية الثمر (coniferous) اللي بتضلّ خضرا طول السنة.',
          simple: 'hardwood = شجرة بتسقط أوراقها (زي البلوط). softwood = شجرة صنوبرية خضرا دايمًا. الاحتساب بنوع الشجرة مش بصلابة الخشب!',
          audio: 'audio/u17_s01.mp3',
          keys: ['hardwood', 'deciduous trees', 'autumn', 'tropical hardwood', 'softwood', 'coniferous trees']
        },
        {
          en: 'In engineering, wood can be categorized as: solid wood — softwood or hardwood that has been sawn into specific shapes and sizes, but whose natural structure, consisting of grain and knots, remains intact — and engineered wood — made by bonding (sticking together) layers of solid softwood or hardwood, or by mixing quantities of wood particles and bonding them with resin. Notes: In industry, wood is often referred to as timber (BrE) or lumber (AmE). In American English, timber generally means wood that is still growing in trees. Knot is pronounced /not/ (the k is silent).',
          ar: 'بالهندسة، الخشب بينصنّف لـ: خشب صلب (solid wood) — softwood أو hardwood اتنشر (sawn) لأشكال ومقاسات محددة، بس بنيته الطبيعية، المكوّنة من العروق (grain) والعقد (knots)، بتضلّ سليمة (intact) — وخشب مصنّع (engineered wood) — بيتصنع بلصق (bonding) طبقات من الخشب الصلب مع بعض، أو بخلط كميات من جزيئات الخشب (particles) ولصقها براتنج (resin). ملاحظات: بالصناعة، الخشب كتير بيتسمّى timber (بريطاني) أو lumber (أمريكي). وبالأمريكي، timber عمومًا معناها الخشب اللي لسه باقي بالأشجار. كلمة knot بتتنطق /not/ — الـ k ساكتة.',
          simple: 'solid wood = قطعة واحدة منشرة، عروقها وعقدها طبيعية. engineered wood = طبقات أو جزيئات ملزوقة ببعض. وتذكّر: knot بتنقال "نوت".',
          audio: 'audio/u17_s02.mp3',
          keys: ['solid wood', 'sawn', 'grain', 'knots', 'engineered wood', 'bonding', 'particles', 'resin', 'timber', 'lumber']
        }
      ]
    },
    {
      id: 'solid', title: 'B. Solid structural timber', arTitle: 'الخشب الإنشائي الصلب', poster: 'woodmill',
      paras: [
        {
          en: 'Structural timber is wood intended to support loads in a structure. Generally, timber is cut to the required section — the width and depth that determine its cross section — at a sawmill, where a range of section sizes are produced. Timber from sawmills is generally supplied in rough-sawn sections. This refers to the surface texture produced by sawing timber with a circular saw. If the timber needs to have a smooth finish — for example, because it will be visible in the structure — it can subsequently be planed to smooth its surface.',
          ar: 'الخشب الإنشائي (structural timber) هو خشب مخصص يحمل أحمال (support loads) بمنشأ. عمومًا، الخشب بينقطع على المقطع المطلوب (section) — العرض والعمق اللي بيحدّدوا المقطع العرضي (cross section) — بالمنشرة (sawmill)، وينت بيتنتج مدى من مقاسات المقاطع. خشب المناشر عمومًا بينورّد بمقاطع خشنة النشر (rough-sawn) — يعني ملمس السطح الناتج عن نشر الخشب بمنشار دائري (circular saw). إذا الخشب بدّه تشطيب ناعم (smooth finish) — مثلًا لأنو رح يكون ظاهر بالمنشأ — بينمسح (planed) بعدها لتنعيم سطحه.',
          simple: 'بالمنشرة بيقطّعوا الخشب لمقاسات. rough-sawn = خشن من المنشار الدائري. إذا بدك ناعم وظاهر = planed (مفحوط).',
          audio: 'audio/u17_s03.mp3',
          keys: ['structural timber', 'loads', 'section', 'cross section', 'sawmill', 'rough-sawn', 'circular saw', 'smooth finish', 'planed']
        },
        {
          en: 'Because the strength of wood varies, structural timber must be stress-graded. This means its strength is tested in order to give it a stress grade — a standard strength value which an engineer can use for design calculations. Timber can be mechanically stress-graded, where its strength is checked by machine. It can also be visually stress-graded, where the wood is examined by an inspector who looks for potential weaknesses — in particular, the position of knots.',
          ar: 'لأنو قوة الخشب بتتفاوت (varies)، الخشب الإنشائي لازم يتدرّج إجهاديًا (stress-graded) — يعني قوته بتتفحص (tested) عشان ينعطى درجة إجهاد (stress grade): قيمة قوة معيارية المهندس بيستخدمها بحسابات التصميم. الخشب ممكن يتدرّج ميكانيكيًا (mechanically stress-graded) — قوته بتتفحص بماكينة — أو بصريًا (visually stress-graded) — الخشب بينفحص بمفتّش (inspector) بيدوّر على نقاط ضعف محتملة — وبالأخص مواقع العقد (knots).',
          simple: 'مش كل لوح خشب بنفس القوة — فكل قطعة بتاخد "شهادة قوة" اسمها stress grade. إما ماكينة بتفحص، أو مفتّش بعينه بيبص على العقد.',
          audio: 'audio/u17_s04.mp3',
          keys: ['strength varies', 'stress-graded', 'stress grade', 'design calculations', 'mechanically stress-graded', 'visually stress-graded', 'inspector', 'position of knots']
        }
      ]
    },
    {
      id: 'engineered', title: 'C. Engineered wood', arTitle: 'الخشب المصنّع', poster: 'plywood',
      paras: [
        {
          en: 'Engineered wood covers a range of softwood and hardwood materials. It includes cheap, low-strength boards, such as particle board (often called chipboard) and medium density fibre board (MDF), and stronger boards suitable for structural use — primarily orientated strand board (OSB), which is made from strands of wood bonded with resin, and plywood, which consists of several plies (layers) of solid wood, bonded so that the grain of each ply runs at 90 degrees to that of the adjacent plies, to provide increased strength.',
          ar: 'الخشب المصنّع (engineered wood) بيغطّي مدى من مواد الـ softwood والـ hardwood. بيشمل ألواح رخيصة واطية القوة (low-strength) زي لوح الجزيئات (particle board — وكتير اسمه chipboard) ولوح الألياف متوسط الكثافة (MDF)، وألواح أقوى مناسبة للاستخدام الإنشائي — أساسًا لوح الرقائق الموجّهة (OSB) المصنوع من خصلات خشب (strands) ملزوقة براتنج، والخشب الرقائقي (plywood) المكوّن من عدة طبقات (plies) من الخشب الصلب ملزوقة بحيث عروق كل طبقة بتمشي بزاوية 90 درجة مع الطبقات المجاورة (adjacent) — لتعطي قوة أعلى.',
          simple: 'chipboard و MDF = رخيصين للأثاث. OSB و plywood = أقوى ولإنشائي. سر الـ plywood: كل طبقة عروقها عمودية على اللي جنبها — فما بينشق بسهولة.',
          audio: 'audio/u17_s05.mp3',
          keys: ['particle board', 'chipboard', 'MDF', 'OSB', 'strands', 'plywood', 'plies', '90 degrees', 'adjacent plies']
        },
        {
          en: 'Glue-laminated sections — sometimes called glulams — can be used as major structural elements, such as beams, in large buildings. From an environmental perspective, wood has many advantages: it comes from a sustainable source — coniferous trees grow relatively fast, providing a rapidly replaceable source of timber — and almost all the timber in a tree can be utilized, leaving little or no waste.',
          ar: 'المقاطع المصفّحة الملزوقة (glue-laminated sections — وأحيانًا اسمها glulams) ممكن تُستخدم عناصر إنشائية رئيسية، زي الجسور (beams)، بالمباني الكبيرة. ومن منظور بيئي، للخشب مزايا كتير: بيجي من مصدر مستدام (sustainable) — الأشجار الصنوبرية بتنمو بسرعة نسبيًا فبتوفر مصدر خشب سريع التعويض — وتقريبًا كل خشب الشجرة بينستغل (utilized)، فبضلّ هدر (waste) قليل أو معدوم: أفضل خشب للمقاطع الإنشائية والـ glulam والـ plywood، والخصلات الأصغر للـ OSB، والجزيئات والألياف — حتى من بقايا الخشب — للـ chipboard والـ MDF.',
          simple: 'glulam = طبقات خشب ملزوقة بتعمل جستر ضخم بمول أو قاعة. وبيئيًا: الشجرة بتنمو من جديد، وكل جزء فيها بينستغل — صفر هدر تقريبًا.',
          audio: 'audio/u17_s06.mp3',
          keys: ['glue-laminated', 'glulams', 'beams', 'sustainable source', 'utilized', 'waste']
        }
      ]
    }
  ],
  examples: [
    { title: 'شجرة الزيتون مقابل الصنوبر', ar: 'شجرة الزيتون والليمون بتسقط أو بتجدد أوراقها وبتنمو ببطء — خشبها hardwood. الصنوبر (coniferous) بيضل أخضر طول السنة وبينمو بسرعة — خشبه softwood. عشان هيك ألواح البناء الرخيصة أغلبها softwood: المصدر سريع التعويض.', sol: 'صنوبري سريع = softwood · متساقط بطيء = hardwood', audio: 'audio/u17_ex1.mp3' },
    { title: 'ليش الـ plywood ما بينشق؟', ar: 'لوح خشب عادي بينشق مع العروق (grain) بسهولة. الـ plywood كل طبقة (ply) عروقها 90 درجة عن اللي جنبها — فأي شرخ بيبلّش باتجاه، الطبقة اللي تحته بتوقّفه. زي ما تحط أصابع إيدينك متشابكة: أقوى من إيد وحدة.', sol: 'عروق متعامدة = قوة بالاتجاهين', audio: 'audio/u17_ex2.mp3' },
    { title: 'النجّار بيبص على العقد', ar: 'لما النجار يقلّب اللوح ويبص على العقد (knots) الغامقة قبل ما يشتري — هاد بالضبط visual stress-grading: العقد نقاط ضعف، وموقعها بالمقطع بيفرق بقوة التحميل. الماكينة بتعمل نفس الشي بطريقة mechanically stress-graded.', sol: 'موقع العقدة = نقطة ضعف محتملة', audio: 'audio/u17_ex3.mp3' },
    { title: 'جستر خشب بقاعة كبيرة؟', ar: 'شفت جسر خشبي ضخم قوسي بمول أو صالة رياضية؟ مستحيل يطلع من جذع شجرة وحدة — هاد glulam: طبقات خشب رفيعة ملزوقة بصمغ (glue-laminated) ومتشكلة بالقالب. بيحمل أحمال ضخمة وبيطلع شكله فخم.', sol: 'glulam = عناصر إنشائية كبيرة', audio: 'audio/u17_ex4.mp3' }
  ],
  terms: [
    ['timber', 'خشب (بناء)', 'الاسم الصناعي للخشب (بريطاني)'], ['lumber', 'خشب منشور', 'الاسم الأمريكي للخشب المقطوع'],
    ['hardwood', 'خشب صلد', 'من أشجار متساقطة الأوراق'], ['softwood', 'خشب ليّن', 'من أشجار صنوبرية'],
    ['deciduous', 'متساقط الأوراق', 'يسقط أوراقه بالخريف'], ['coniferous', 'صنوبري الثمر', 'أخضر طول السنة'],
    ['tropical hardwood', 'خشب صلد استوائي', 'استثناء من قاعدة التساقط'], ['solid wood', 'خشب صلب', 'قطعة منشرة ببنية طبيعية'],
    ['engineered wood', 'خشب مصنّع', 'طبقات/جزيئات ملزوقة'], ['grain', 'عروق الخشب', 'اتجاه الألياف'],
    ['knots', 'عقد', 'نقاط ضعف (تنطق "نوت")'], ['sawn', 'منشور', 'مقطوع بالمنشار'],
    ['sawmill', 'منشرة', 'مصنع قطع الخشب'], ['section', 'مقطع', 'العرض والعمق المطلوبان'],
    ['cross section', 'مقطع عرضي', 'شكل القطعة بالعرض'], ['rough-sawn', 'خشن النشر', 'ملمس من منشار دائري'],
    ['circular saw', 'منشار دائري', 'بليد يدور ويقطع'], ['planed', 'مفحوط/مصقول', 'سطح ناعم للظاهر'],
    ['structural timber', 'خشب إنشائي', 'يحمل أحمال المنشأ'], ['stress-graded', 'مدرّج إجهاديًا', 'مفحوص القوة'],
    ['stress grade', 'درجة الإجهاد', 'قيمة قوة معيارية للتصميم'], ['mechanically stress-graded', 'مدرّج ميكانيكيًا', 'ماكينة تفحص القوة'],
    ['visually stress-graded', 'مدرّج بصريًا', 'مفتّش يفحص العقد'], ['inspector', 'مفتّش', 'يفحص نقاط الضعف'],
    ['particle board / chipboard', 'لوح جزيئات', 'رخيص واطي القوة'], ['MDF', 'لوح ألياف متوسط الكثافة', 'ناعم للأثاث'],
    ['OSB', 'لوح رقائق موجّهة', 'خصلات ملزوقة براتنج — إنشائي'], ['plywood', 'خشب رقائقي', 'طبقات عروقها متعامدة'],
    ['ply', 'طبقة', 'طبقة واحدة بالـ plywood'], ['resin', 'راتنج', 'مادة لاصقة'], ['glulam', 'مصفّح ملزوق', 'جسور كبيرة للمباني'],
    ['beam', 'جسر/عوارضة', 'عنصر إنشائي أفقي'], ['sustainable', 'مستدام', 'مصدر يتجدد'],
    ['waste', 'هدر', 'بقايا غير مستغلة'], ['bonding', 'لصق', 'إلصاق الطبقات ببعض']
  ],
  questions: [
    { q: 'Hardwood usually comes from ______ trees.', opts: ['coniferous', 'deciduous', 'evergreen', 'palm'], a: 1, why: 'متساقطة الأوراق.' },
    { q: 'Many softwoods come from evergreen trees that stay ______ all year.', opts: ['leafless', 'green', 'short', 'dry'], a: 1, why: 'صنوبرية خضرا دائمًا.' },
    { q: 'Solid wood keeps its natural structure of grain and ______.', opts: ['resin', 'knots', 'plies', 'strands'], a: 1, why: 'العروق والعقد سليمة.' },
    { q: 'Engineered wood is made by ______ layers or particles together.', opts: ['burning', 'sawing', 'bonding', 'planing'], a: 2, why: 'لصق بالراتنج.' },
    { q: 'In industry, the British word for wood is ______.', opts: ['lumber', 'timber', 'log', 'plank'], a: 1, why: 'timber = BrE، lumber = AmE.' },
    { q: 'In the unit’s comparison with American lumber, timber can mean wood still ______.', opts: ['in boards', 'growing in trees', 'in the sawmill', 'planed'], a: 1, why: 'لسه بالأشجار.' },
    { q: '"Knot" is pronounced ______.', opts: ['/kənɒt/', '/not/', '/knɔːt/', '/nɒtə/'], a: 1, why: 'الـ k ساكتة.' },
    { q: 'Timber is cut to the required section at a ______.', opts: ['sawmill', 'factory floor', 'workshop site', 'forest'], a: 0, why: 'المنشرة.' },
    { q: 'Rough-sawn texture is produced by a ______ saw.', opts: ['hand', 'circular', 'band', 'chain'], a: 1, why: 'منشار دائري.' },
    { q: 'Timber visible in a structure can be ______ for a smooth finish.', opts: ['painted', 'planed', 'glued', 'graded'], a: 1, why: 'فحط = تنعيم.' },
    { q: 'A stress grade is a standard ______ value for design calculations.', opts: ['weight', 'strength', 'price', 'color'], a: 1, why: 'قيمة قوة معيارية.' },
    { q: 'In visual stress-grading, the inspector looks especially at the position of ______.', opts: ['cracks', 'knots', 'nails', 'grain ends'], a: 1, why: 'مواقع العقد.' },
    { q: 'Chipboard and MDF are ______ boards.', opts: ['strong structural', 'cheap, low-strength', 'waterproof', 'fireproof'], a: 1, why: 'رخيصة واطية القوة.' },
    { q: 'OSB is made from strands of wood bonded with ______.', opts: ['glue only', 'resin', 'nails', 'water'], a: 1, why: 'راتنج.' },
    { q: 'In plywood, the grain of each ply runs at ______ degrees to adjacent plies.', opts: ['45', '90', '180', '30'], a: 1, why: 'متعامدة للقوة.' },
    { q: 'Glulams can serve as major structural elements such as ______.', opts: ['beams', 'nails', 'floors tiles', 'windows'], a: 0, why: 'جسور بمباني كبيرة.' },
    { q: 'Wood is sustainable because coniferous trees grow relatively ______.', opts: ['slow', 'fast', 'never', 'underground'], a: 1, why: 'مصدر سريع التعويض.' },
    { q: 'Almost all the timber in a tree can be utilized, leaving ______ waste.', opts: ['lots of', 'little or no', 'toxic', 'burning'], a: 1, why: 'صفر هدر تقريبًا.' }
  ],
  exam: [
    { q: 'Deciduous trees lose their leaves in ______.', opts: ['spring', 'autumn', 'summer', 'winter only'], a: 1 },
    { q: 'Evergreen conifers remain ______ throughout the year.', opts: ['bare', 'green', 'flowering', 'dry'], a: 1 },
    { q: 'Solid wood = sawn wood whose natural structure remains ______.', opts: ['intact', 'broken', 'painted', 'laminated'], a: 0 },
    { q: 'Engineered wood is always made from ______ pieces or particles.', opts: ['single', 'multiple', 'burning', 'rotten'], a: 1 },
    { q: 'Lumber is the ______ English word.', opts: ['British', 'American', 'Australian', 'old'], a: 1 },
    { q: 'Rough-sawn timber has a surface texture from ______.', opts: ['planing', 'sawing', 'sanding', 'painting'], a: 1 },
    { q: 'Planing gives timber a ______ finish.', opts: ['rough', 'smooth', 'wet', 'dark'], a: 1 },
    { q: 'Structural timber must be stress-graded because its strength ______.', opts: ['is fixed', 'varies', 'is zero', 'is huge'], a: 1 },
    { q: 'Mechanical stress-grading checks strength by ______.', opts: ['eye', 'machine', 'hand', 'weight guessing'], a: 1 },
    { q: 'MDF stands for medium density ______ board.', opts: ['fibre', 'foam', 'film', 'fabric'], a: 0 },
    { q: 'Plywood strength comes from plies bonded at ______ degrees.', opts: ['45', '60', '90', '120'], a: 2 },
    { q: 'Glue-laminated sections are also called ______.', opts: ['plywood', 'glulams', 'chipboards', 'strands'], a: 1 },
    { q: 'From an environmental view, wood comes from a ______ source.', opts: ['limited', 'sustainable', 'polluting', 'rare'], a: 1 }
  ]
};
