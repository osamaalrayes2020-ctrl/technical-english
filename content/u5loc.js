/* Unit 5: Locating and setting out — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u5loc = {
  id: 'u5loc', unit: 'Unit 5', title: 'Locating and Setting Out', arTitle: 'تحديد المواقع والتخطيط بالموقع',
  intro: {
    ar: 'قبل ما تبني أو تثقب، لازم تحدد المواقع بدقة: أبعاد السلسلة (chain) مقابل الأبعاد الجارية (running)، خطوط المنتصف (centerlines) والمسافات مركز-لمركز (c/c)، الإزاحات (offsets) بزاوية قائمة، ثم الشبكات (grids) بالخرائط الكبيرة: خطوط مرقمة ومحرّفة متعامدة، التخطيط بالموقع (setting out) بالمتر الشريط والثيودوليت، وفحص الأقطار بفيثاغورس.',
    audio: 'audio/u5loc_intro.mp3'
  },
  sections: [
    {
      id: 'dimensions', title: 'A. Initial design phase', arTitle: 'مرحلة التصميم الأولية', poster: 'chainrun',
      paras: [
        {
          en: 'The distances between holes for bolts can be shown as running dimensions or as chain dimensions. In both cases, the centerline (CL) — a line through the center of the hole — is marked (drawn), and the distances between the centerlines are given. Distances between centerlines are called center-to-center (c/c) dimensions. When holes are equally spaced, we say they are at 100 mm centers, for example.',
          ar: 'المسافات بين ثقوب البراغي ممكن تظهر كأبعاد جارية (running dimensions) أو أبعاد سلسلة (chain dimensions). بالحالتين، خط المنتصف (centerline - CL) — خط بيمرّق بمركز الثقب — بينرسم، والمسافات بين خطوط المنتصف بتنعطى. المسافات بين خطوط المنتصف بتتسمّى أبعاد مركز-لمركز (center-to-center - c/c). ولما الثقوب متباعدة بالتساوي منقول "على مراكز 100 مم" (at 100 mm centers).',
          simple: 'running = كل بُعد يتقاس من نفس نقطة البداية. chain = كل بُعد يتقاس من اللي قبله — زي حلقات سلسلة. c/c = من مركز لمركز.',
          audio: 'audio/u5loc_s01.mp3',
          keys: ['running dimensions', 'chain dimensions', 'centerline (CL)', 'center-to-center (c/c)', 'centers']
        },
        {
          en: 'Centrelines are often used as reference points. These can be measured from, in order to locate — that is, give the position of — points on components. The measurements are offset from the centreline: each is at a certain distance from it, and the offsets are measured at a right-angle to the centreline (at 90 degrees to it). Note: we can say at a right-angle to X, at 90 degrees to X, or at right-angles to X.',
          ar: 'خطوط المنتصف كتير بتُستخدم كنقاط مرجع (reference points): بنقيس منها عشان نحدد موقع (locate) — يعني نعطي موضع — النقاط على القطع. القياسات بتكون مزاحة (offset) عن خط المنتصف: كل وحدة على مسافة معينة منه، والإزاحات بتتقاس بزاوية قائمة (at a right-angle) على خط المنتصف — يعني 90 درجة عليه. ملاحظة: منقدر نقول at a right-angle to X أو at 90 degrees to X أو at right-angles to X.',
          simple: 'خط المنتصف = صفر المسطرة. offset = كم بعيد النقطة عن الخط، وتتقاس عموديًا عليه دايمًا.',
          audio: 'audio/u5loc_s02.mp3',
          keys: ['reference points', 'locate', 'offset', 'right-angle', '90 degrees']
        }
      ]
    },
    {
      id: 'grids', title: 'B. Grids', arTitle: 'الشبكات', poster: 'gridplan',
      paras: [
        {
          en: 'In large designs, notably those of structures, grids are used for horizontal positioning. The gridlines have numbers and letters. All numbered gridlines are parallel with one another — that is, they are straight, and are regular distances apart. Lettered lines also run parallel with one another, and are perpendicular to (at a right-angle to) the numbered lines. The perpendicular gridlines intersect at (cross at) the centres of columns.',
          ar: 'بالتصاميم الكبيرة، خصوصًا المنشآت، بتُستخدم الشبكات (grids) لتحديد المواقع الأفقية. خطوط الشبكة (gridlines) إلها أرقام وحروف. كل الخطوط المرقمة متوازية (parallel) مع بعض — يعني مستقيمة وعلى مسافات منتظمة بين بعض — والخطوط المحرّفة كمان متوازية مع بعض وعمودية (perpendicular) على الخطوط المرقمة. خطوط الشبكة المتعامدة بتتقاطع (intersect) عند مراكز الأعمدة (columns).',
          simple: 'زي خريطة بشوارع مرقمة شرق-غرب ومحرّفة شمال-جنوب: كل تقاطع رقم مع حرف = موقع عمود. "العمود عند B/2".',
          audio: 'audio/u5loc_s03.mp3',
          keys: ['grids', 'gridlines', 'parallel', 'regular distances apart', 'perpendicular', 'intersect', 'columns']
        },
        {
          en: 'An opening (hole) in a floor is shown using coordinate dimensions. These allow the site engineer to set out (mark the position of) the opening by squaring off the gridlines — marking lines that run at a right-angle to them — and then measuring along these lines using a tape measure. A theodolite — an optical device used for measuring angles — can be used to square off gridlines accurately. To double-check dimensions — that is, carry out an extra check — diagonal measurements can be used. The length of diagonals can be calculated using Pythagoras\'s Theorem.',
          ar: 'الفتحة (opening) بالبلاطة بتظهر بأبعاد إحداثية (coordinate dimensions). هاي بتخلّي مهندس الموقع يخطّط (set out) — يعني يعلّم موقع — الفتحة بالتعامد عن خطوط الشبكة (squaring off) — رسم خطوط بزاوية قائمة عليها — وبعدين القياس على هالخطوط بمتر شريط (tape measure). الثيودوليت (theodolite) — جهاز بصري لقياس الزوايا — ممكن يُستخدم للتعامد بدقة. وللفحص المزدوج (double-check) — يعني فحص إضافي — بتُستخدم القياسات القطرية (diagonal): طول القطر بينحسب بنظرية فيثاغورس (Pythagoras\'s Theorem).',
          simple: 'بتحدد الفتحة بإحداثيين من خطين متعامدين. وللتأكد إنو الزوايا قائمة: اقيس القطرين — إذا متساويين، المستطيل مظبوط (a²+b²=c²).',
          audio: 'audio/u5loc_s04.mp3',
          keys: ['opening', 'coordinate dimensions', 'set out', 'squaring off', 'tape measure', 'theodolite', 'double-check', 'diagonal', "Pythagoras's Theorem"]
        }
      ]
    }
  ],
  examples: [
    { title: 'ثقوب مفصلات وخطأ بيتجمّع', ar: 'بتثقب 5 ثقوب لسكة معدن، كل ثقب قيسته من اللي قبله (chain). كل قياس فيه خطأ نص مم — بالثقب الخامس صار عندك خطأ 2.5 مم والمفصلة مش راكبة! الحل: running dimensions — كل القياسات من نفس نقطة البداية، فالخطأ ما بيتجمّع.', sol: 'chain يجمّع الأخطاء · running يمنعها', audio: 'audio/u5loc_ex1.mp3' },
    { title: 'العمود عند B مع 2', ar: 'بموقع البناء، المهندس بيقول "العمود على B/2" — يعني تقاطع الخط المحرّف B مع المرقم 2. الخطوط المرقمة متوازية، والمحرّفة متوازية، والمجموعتين متعامدتين (perpendicular) — شبكة بتغطي كل الموقع.', sol: 'تقاطع حرف + رقم = موقع', audio: 'audio/u5loc_ex2.mp3' },
    { title: 'ليش البلّاط بيقيس القطرين؟', ar: 'قبل التبليط، البلّاط بيقيس قطري الغرفة. إذا مش متساويين، الزوايا مش قائمة والبلاط رح يطلع معوّج عند الحيط. القطر الصح بينحسب بفيثاغورس: جذر (الطول² + العرض²).', sol: 'قطران متساويان = زوايا قائمة', audio: 'audio/u5loc_ex3.mp3' },
    { title: 'المتر البلاستيكي بيكذب', ar: 'بدليل التدريب المدني: استخدم متر شريط ستيل مش بلاستيك — البلاستيك بيتمدد مع الشد (stretch under tension) فبيعطي قراءة أطول من الحقيقة. وللفحص: جرّب chain dimensions وجمّعها وقارنها بالـ running.', sol: 'ستيل لا يتمدد · فحص مزدوج دايمًا', audio: 'audio/u5loc_ex4.mp3' }
  ],
  terms: [
    ['chain dimensions', 'أبعاد سلسلة', 'كل بُعد من النقطة السابقة'], ['running dimensions', 'أبعاد جارية', 'كل الأبعاد من مرجع واحد'],
    ['centerline (CL)', 'خط المنتصف', 'خط بمركز الثقب'], ['center-to-center (c/c)', 'مركز-لمركز', 'مسافة بين خطين منتصف'],
    ['at 100 mm centers', 'على مراكز 100 مم', 'تباعد منتظم c/c'], ['reference points', 'نقاط مرجع', 'تُقاس منها المواقع'],
    ['locate', 'يحدد الموقع', 'يعطي موضع نقطة'], ['offset', 'إزاحة', 'مسافة عمودية عن المرجع'],
    ['right-angle', 'زاوية قائمة', '90 درجة'], ['perpendicular', 'عمودي', 'بزاوية قائمة على'],
    ['grid', 'شبكة', 'خطوط لتحديد المواقع الأفقية'], ['gridlines', 'خطوط الشبكة', 'مرقمة ومحرّفة'],
    ['parallel', 'متوازي', 'مسافات منتظمة لا يلتقي'], ['perpendicular to', 'عمودي على', 'at a right-angle to'],
    ['intersect', 'يتقاطع', 'يلتقي خطان'], ['columns', 'أعمدة', 'عند تقاطعات الشبكة'],
    ['opening', 'فتحة', 'ثقب بالبلاطة'], ['coordinate dimensions', 'أبعاد إحداثية', 'موقع من خطين مرجعيين'],
    ['set out', 'يخطّط بالموقع', 'يعلّم المواقع على الأرض'], ['square off', 'يتعامد عن', 'رسم خطوط قائمة على الشبكة'],
    ['tape measure', 'متر شريط', 'أداة قياس المسافات'], ['theodolite', 'ثيودوليت', 'جهاز بصري لقياس الزوايا'],
    ['double-check', 'فحص مزدوج', 'تحقق إضافي'], ['diagonal', 'قطر', 'قياس زاوي للتحقق'],
    ["Pythagoras's Theorem", 'نظرية فيثاغورس', 'a²+b²=c² للقطر'], ['steel tape', 'متر ستيل', 'لا يتمدد مع الشد'],
    ['stretch', 'يتمدد', 'مشكلة المتر البلاستيكي'], ['tension', 'شد', 'قوة سحب المتر'],
    ['adjacent', 'متجاور', 'قطع متلاصقة'], ['horizontal positioning', 'تحديد أفقي', 'بالشبكات'],
    ['equally spaced', 'متباعد بالتساوي', 'نفس المسافة بين كل عنصر']
  ],
  questions: [
    { q: 'Distances between holes can be shown as running or ______ dimensions.', opts: ['chain', 'diagonal', 'random', 'circular'], a: 0, why: 'سلسلة أو جارية.' },
    { q: 'The centerline passes through the ______ of the hole.', opts: ['edge', 'center', 'top', 'corner'], a: 1, why: 'خط بمركز الثقب.' },
    { q: 'Center-to-center dimensions are written as ______.', opts: ['c/c', 'CL', 'r/a', 'p/p'], a: 0, why: 'مركز-لمركز.' },
    { q: '"Holes at 100 mm centers" means they are ______ spaced.', opts: ['randomly', 'equally', 'closely', 'never'], a: 1, why: 'تباعد منتظم 100 مم.' },
    { q: 'Centrelines are often used as ______ points.', opts: ['reference', 'break', 'end', 'weak'], a: 0, why: 'نقاط مرجع للقياس.' },
    { q: 'To locate means to give the ______ of a point.', opts: ['color', 'position', 'weight', 'name'], a: 1, why: 'تحديد الموضع.' },
    { q: 'Offsets are measured at a ______ to the centreline.', opts: ['45° angle', 'right-angle', 'slight angle', 'curve'], a: 1, why: 'عمودية دائمًا.' },
    { q: 'In large designs, grids are used for ______ positioning.', opts: ['vertical', 'horizontal', 'diagonal', '3D'], a: 1, why: 'تحديد أفقي.' },
    { q: 'Numbered gridlines are ______ with one another.', opts: ['perpendicular', 'parallel', 'crossing', 'curved'], a: 1, why: 'متوازية بمسافات منتظمة.' },
    { q: 'Lettered gridlines are ______ to the numbered lines.', opts: ['parallel', 'perpendicular', 'identical', 'slanted'], a: 1, why: 'عمودية على المرقمة.' },
    { q: 'Gridlines intersect at the centres of ______.', opts: ['windows', 'columns', 'doors', 'stairs'], a: 1, why: 'مراكز الأعمدة.' },
    { q: 'An opening in a floor is shown using ______ dimensions.', opts: ['chain', 'coordinate', 'running', 'nominal'], a: 1, why: 'أبعاد إحداثية.' },
    { q: 'To set out means to ______ the position on site.', opts: ['erase', 'mark', 'guess', 'hide'], a: 1, why: 'تعليم الموقع.' },
    { q: 'Squaring off means marking lines at a ______ to gridlines.', opts: ['right-angle', 'small angle', 'slant', 'curve'], a: 0, why: 'خطوط قائمة عليها.' },
    { q: 'A theodolite is an optical device for measuring ______.', opts: ['lengths', 'angles', 'weight', 'temperature'], a: 1, why: 'زوايا بدقة.' },
    { q: 'To double-check a rectangle, measure its ______.', opts: ['area', 'diagonals', 'color', 'volume'], a: 1, why: 'قطران متساويان = قائم.' },
    { q: 'Diagonals are calculated using ______ Theorem.', opts: ["Newton's", "Pythagoras's", "Ohm's", "Archimedes'"], a: 1, why: 'a²+b²=c².' },
    { q: 'Use a steel tape, never plastic, so it does not ______ under tension.', opts: ['shrink', 'stretch', 'rust', 'break'], a: 1, why: 'البلاستيك يتمدد.' }
  ],
  exam: [
    { q: 'Chain dimensions are each measured from the ______ point.', opts: ['same', 'previous', 'far', 'random'], a: 1 },
    { q: 'Running dimensions are all measured from ______ reference.', opts: ['one', 'many', 'no', 'moving'], a: 0 },
    { q: 'CL stands for ______.', opts: ['centerline', 'chain length', 'column line', 'cross level'], a: 0 },
    { q: 'c/c dimensions measure between ______.', opts: ['edges', 'centerlines', 'corners', 'surfaces'], a: 1 },
    { q: 'An offset is measured at ______ degrees to the centreline.', opts: ['45', '90', '180', '30'], a: 1 },
    { q: 'Parallel lines are straight and ______ distances apart.', opts: ['irregular', 'regular', 'zero', 'huge'], a: 1 },
    { q: 'Perpendicular lines meet at a ______ angle.', opts: ['right', 'sharp', 'wide', 'zero'], a: 0 },
    { q: 'Lettered gridlines run ______ to numbered ones.', opts: ['parallel', 'perpendicular', 'curved', 'random'], a: 1 },
    { q: 'Gridlines ______ at the centres of columns.', opts: ['end', 'intersect', 'fade', 'bend'], a: 1 },
    { q: 'To set out = to ______ the position of something on site.', opts: ['mark', 'remove', 'weigh', 'paint'], a: 0 },
    { q: 'A theodolite measures ______.', opts: ['angles', 'weight', 'pressure', 'sound'], a: 0 },
    { q: 'If a parallelogram has equal diagonals, its corners are ______.', opts: ['right angles', 'all acute', 'rounded', 'all obtuse'], a: 0 },
    { q: 'Adding chain dimensions gives ______ dimensions.', opts: ['running', 'diagonal', 'zero', 'negative'], a: 0 }
  ]
};
