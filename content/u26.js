/* Unit 26: Mechanical fasteners 1 — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u26 = {
  id: 'u26', unit: 'Unit 26', title: 'Mechanical Fasteners 1', arTitle: 'الوصلات الميكانيكية 1: براغي وصواميل',
  intro: {
    ar: 'البرغي والصامولة (bolt and nut) أشهر وصلة ميكانيكية. هالوحدة بتشرح القلاووظ الحلزوني (helical thread) واتجاه الربط (clockwise/anticlockwise)، رؤوس البراغي السداسية (hex heads) ومفتاح ألن (Allen key)، ثم قوة الشد المسبق (preload) وعزم الربط (torque) ومفتاح العزم (torque wrench) وبراغي HSFG، وأخيرًا الرنقات (washers): المسطحة والزنبركية.',
    audio: 'audio/u26_intro.mp3'
  },
  sections: [
    {
      id: 'bolts', title: 'A. Bolts', arTitle: 'البراغي والصواميل', poster: 'boltparts',
      paras: [
        {
          en: 'A bolt with a nut is a common fastener (or fixing). Bolts have threads — grooves on the outside of the bolt\'s shaft (or shank) — which run around the shaft in a helical pattern. The threaded shaft allows a nut, which has a thread inside it, to be screwed onto the bolt (by a turning motion). Nuts usually have a right-hand thread — they are screwed on by turning them clockwise (in the direction of clock hands) and unscrewed by turning them anticlockwise. However, in some situations, left-hand threads are used. Note: BrE anticlockwise = AmE counterclockwise.',
          ar: 'البرغي مع الصامولة (bolt with nut) وصلة شائعة (fastener أو fixing). البراغي فيها قلاووظ (threads) — مجرى حلزوني (grooves) على جسم البرغي (shaft أو shank) — بيلف حوالين الجسم بنمط حلزوني (helical pattern). الجسم الملولب بيخلّي الصامولة (nut)، اللي فيها قلاووظ من جوا، تتربّص على البرغي بحركة دورانية. الصواميل عادة قلاووظها يمين (right-hand thread): بتتربّص بالدوران مع عقارب الساعة (clockwise) وبتتفك عكس عقارب الساعة (anticlockwise). بس ببعض الحالات بتُستخدم قلاووظ شمال (left-hand threads). ملاحظة: anticlockwise بريطاني = counterclockwise أمريكي.',
          simple: 'قلاووظ يمين: ربّص مع عقارب الساعة، فك عكسها. قلاووظ شمال (زي بدال الدراجة اليسار) مستخدم لما الدوران العادي بيفك البرغي لحاله.',
          audio: 'audio/u26_s01.mp3',
          keys: ['bolt', 'nut', 'threads', 'shaft', 'shank', 'helical pattern', 'right-hand thread', 'clockwise', 'anticlockwise', 'left-hand threads']
        },
        {
          en: 'Most bolts have heads with hexagonal perimeters (hexagonal heads or hex heads). These allow a spanner to turn them. Heads can also have a hexagonal hole in their top, called a socket head. This allows a hex key (or Allen key) to fit into them. Note: a nut is screwed onto a bolt; a bolt can be screwed into a threaded hole. BrE spanner = AmE wrench.',
          ar: 'أغلب البراغي رؤوسها بمحيط سداسي (hexagonal): رأس سداسي (hex head) بيخلّي المفتاح (spanner) يلفّها. الرؤوس ممكن يكون فيها ثقب سداسي من فوق اسمه رأس سوكيت (socket head) — بيخلّي مفتاح سداسي (hex key أو Allen key) يدخل فيه. ملاحظة: الصامولة بتتربّص على برغي، والبرغي ممكن يتربّص بثقب ملولب (threaded hole). وspanner بريطاني = wrench أمريكي.',
          simple: 'رأس سداسي من برا = مفتاح عادي. ثقب سداسي من فوق = مفتاح ألن (اللي بيجي مع أثاث إيكيا).',
          audio: 'audio/u26_s02.mp3',
          keys: ['hexagonal heads', 'hex heads', 'spanner', 'socket head', 'hex key', 'Allen key', 'threaded hole']
        }
      ]
    },
    {
      id: 'preload', title: 'B. Preload in bolted joints', arTitle: 'الشد المسبق بالوصلات', poster: 'preload',
      paras: [
        {
          en: 'Turning force, called torque, is applied to bolts to tighten them — that is, to make them grip tightly. As a bolt is tightened, the tension (stretching force) in its shaft increases, and the components being bolted together are pressed tightly together. This pressing force is called preload (or clamp load). If enough preload is applied, friction between the components will prevent them sliding in different directions. This is an advantage, as sliding subjects the sides of bolts to shear force (scissoring force), which can cause them to break. In steel structures, bolts that apply high preloads to prevent sliding are called high strength friction grip (HSFG) bolts.',
          ar: 'قوة الدوران، واسمها العزم (torque)، بتتطبّق على البراغي لشدّها (tighten) — يعني تخليها تمسك بقوة. لما البرغي بينشد، الشد (tension — قوة التمدد) بجسمه بيزيد، والقطع المربوطة مع بعض بتتكبس بقوة على بعض. قوة الكبس هاي اسمها الشد المسبق (preload أو clamp load). إذا اتطبّق preload كافي، الاحتكاك بين القطع بيمنعها تنزلق (sliding) باتجاهات مختلفة. وهاد ميزة، لأنو الانزلاق بيعرّض جوانب البراغي لقوة قص (shear force — قوة مقصّة) ممكن تكسّرها. بالمنشآت الحديدية، البراغي اللي بتطبّق preload عالي لمنع الانزلاق بتتسمّى براغي قبضة الاحتكاك عالية القوة (HSFG bolts).',
          simple: 'شد البرغي = بيتمطّ شوي وبيكبس القطعتين على بعض (preload). الاحتكاك بيمسكهم فما بينزلقوا — والبرغي ما بياكل قص (shear).',
          audio: 'audio/u26_s03.mp3',
          keys: ['torque', 'tighten', 'tension', 'preload', 'clamp load', 'friction', 'sliding', 'shear force', 'HSFG bolts']
        },
        {
          en: 'The amount of torque applied to bolts can be adjusted using a torque wrench — a tool which can tighten and loosen bolts, and which indicates how much torque is applied. This helps to ensure that bolts are tightened enough, but not over-tightened. Torque wrenches are also useful for checking that bolted joints do not work loose — that is, that they do not become loose over time.',
          ar: 'كمية العزم المطبّق على البراغي بتنضبط بمفتاح العزم (torque wrench) — أداة بتشدّ وبتفك البراغي وبتبيّن قديش عزم اتطبّق. هاد بيضمن إنو البراغي اتشدّت كفاية، بس مش أكثر من اللازم (over-tightened). ومفتاح العزم مفيد كمان للتأكد إنو الوصلات المبرغية ما بتفكّ مع الوقت (work loose) — يعني ما بترتخي تدريجيًا.',
          simple: 'torque wrench = مفتاح بيطقّ (كليك) لما توصل للعزم المطلوب — زي مسامير جنط السيارة: شد زيادة بيكسّر القلاووظ، شد ناقص بيفك مع الطريق.',
          audio: 'audio/u26_s04.mp3',
          keys: ['torque wrench', 'adjusted', 'indicates', 'over-tightened', 'work loose']
        }
      ]
    },
    {
      id: 'washers', title: 'C. Washers', arTitle: 'الرنقات', poster: 'washers',
      paras: [
        {
          en: 'Washers are metal discs which fit between the head of a bolt or a nut and the components being bolted together. Ordinary washers — called flat washers or plain washers — have a larger outside diameter than the bolt head or nut. Their wider area is intended to spread the load (distribute pressure) over the surface of the component as the bolt is tightened.',
          ar: 'الرنقات (washers) أقراص معدنية (metal discs) بتتحط بين رأس البرغي أو الصامولة والقطع المربوطة. الرنقات العادية — اسمها رنقات مسطحة (flat washers أو plain washers) — قطرها الخارجي أكبر من رأس البرغي أو الصامولة. مساحتها الأوسع مقصودها توزيع الحمل (spread the load) — توزيع الضغط — على سطح القطعة مع شد البرغي.',
          simple: 'رنقة عادية = قرص بيوزّع الضغط فالصامولة ما تحفر بالقطعة — مهم خصوصي عالخشب والصاج الرقيق.',
          audio: 'audio/u26_s05.mp3',
          keys: ['washers', 'metal discs', 'flat washers', 'plain washers', 'outside diameter', 'spread the load', 'distribute pressure']
        },
        {
          en: 'Spring washers are designed to be compressed, to allow the amount of preload to be adjusted as the bolt is tightened. In some situations, spring washers are used to allow a bolt to move slightly, in order to absorb shocks. Common types of spring washer are helical spring washers and conical spring washers.',
          ar: 'الرنقات الزنبركية (spring washers) مصممة تنضغط (compressed)، عشان تخلّي كمية الـ preload تنضبط مع شد البرغي. وببعض الحالات بتُستخدم لتخلّي البرغي يتحرك شوي، لامتصاص الصدمات (absorb shocks). أنواعها الشائعة: الرنقة الزنبركية الحلزونية (helical spring washer) والمخروطية (conical spring washer).',
          simple: 'رنقة زنبرك = سوسطة صغيرة: بتظل تدوس على الصامولة فما تفك مع الاهتزاز، وبتمتص الصدمات.',
          audio: 'audio/u26_s06.mp3',
          keys: ['spring washers', 'compressed', 'absorb shocks', 'helical spring washers', 'conical spring washers']
        }
      ]
    }
  ],
  examples: [
    { title: 'ليش بدال الدراجة اليسار قلاووظه شمال؟', ar: 'البدال اليسار لو كان قلاووظه يمين، دوران الرجل مع الوقت رح يفكّه لحاله. عشان هيك حطوا left-hand thread: اتجاه الدوران بيشدّه بدل ما يفكّه. نفس الفكرة بشفرات بعض المكائن الدوارة.', sol: 'قلاووظ معكوس ضد الفك الذاتي', audio: 'audio/u26_ex1.mp3' },
    { title: 'مسامير جنط السيارة', ar: 'بمحل الكواتش بيشدّوا مسامير الجنط بمفتاح عزم (torque wrench) بنجمة وبالتناوب، مش بقوة عشوائية. شد زيادة (over-tightened) بيكسّر القلاووظ أو يعوّج الجنط، وشد ناقص بيخلّيها work loose مع الطريق. والفحص بعد 50 كم ضروري.', sol: 'عزم مظبوط = لا كسر لا فك', audio: 'audio/u26_ex2.mp3' },
    { title: 'الرنقة بتمنع الحفر', ar: 'لما تربّص صامولة على صاج رقيق أو خشب بدون رنقة، حرف الصامولة بيحفر بالسطح ويبوّظه. الرنقة المسطحة (flat washer) قطرها أكبر فبتوزّع الحمل (spread the load) على مساحة أوسع — الضغط على النقطة بيقل.', sol: 'مساحة أكبر = ضغط أقل', audio: 'audio/u26_ex3.mp3' },
    { title: 'جسور الحديد وبراغي HSFG', ar: 'بوصلات الجسور الحديدية، براغي HSFG بتنشد لعزم عالي فبتكبس الصفائح على بعض بقوة (preload ضخم). الاحتكاك بين الصفائح هو اللي بيمسك الوصلة — البرغي ما بيلمس جوانب الثقب وما بياكل قص (shear). هيك الوصلة أعمر وأأمن.', sol: 'احتكاك يمسك = لا قص على البرغي', audio: 'audio/u26_ex4.mp3' }
  ],
  terms: [
    ['bolt', 'برغي', 'ساق ملولبة مع رأس'], ['nut', 'صامولة', 'قلاووظ داخلية تتربّص على برغي'],
    ['fastener / fixing', 'وصلة/مثبّت', 'عنصر ربط'], ['threads', 'قلاووظ', 'مجرى حلزوني'],
    ['grooves', 'مجارٍ', 'تجاويف القلاووظ'], ['shaft / shank', 'جسم البرغي', 'الساق'],
    ['helical pattern', 'نمط حلزوني', 'لف حول الجسم'], ['right-hand thread', 'قلاووظ يمين', 'ربط مع عقارب الساعة'],
    ['clockwise', 'مع عقارب الساعة', 'اتجاه الربط'], ['anticlockwise / counterclockwise', 'عكس عقارب الساعة', 'اتجاه الفك'],
    ['left-hand thread', 'قلاووظ شمال', 'لحالات خاصة'], ['hexagonal head / hex head', 'رأس سداسي', 'يلفّه مفتاح'],
    ['spanner / wrench', 'مفتاح ربط', 'بريطاني/أمريكي'], ['socket head', 'رأس سوكيت', 'ثقب سداسي من فوق'],
    ['hex key / Allen key', 'مفتاح ألن', 'سداسي يدخل بالثقب'], ['threaded hole', 'ثقب ملولب', 'قلاووظ داخلية'],
    ['torque', 'عزم', 'قوة الدوران'], ['tighten', 'يشدّ', 'يربّص بقوة'],
    ['tension', 'شد', 'قوة تمدد بالجسم'], ['preload / clamp load', 'شد مسبق', 'قوة كبس القطع'],
    ['friction', 'احتكاك', 'يمنع الانزلاق'], ['sliding', 'انزلاق', 'حركة جانبية'],
    ['shear force', 'قوة قص', 'قوة مقصّة تكسّر'], ['HSFG bolts', 'براغي HSFG', 'قبضة احتكاك عالية القوة'],
    ['torque wrench', 'مفتاح عزم', 'يقيس ويضبط العزم'], ['over-tightened', 'مشدود زيادة', 'خطأ مكسر'],
    ['work loose', 'يفك مع الوقت', 'يرتخي تدريجيًا'], ['washer', 'رنقة', 'قرص معدني'],
    ['flat / plain washer', 'رنقة مسطحة', 'توزع الحمل'], ['spread the load', 'توزيع الحمل', 'توزيع الضغط'],
    ['spring washer', 'رنقة زنبركية', 'تنضغط وتدفع'], ['helical spring washer', 'حلزونية', 'لفة واحدة مفتوحة'],
    ['conical spring washer', 'مخروطية', 'شكل صحن'], ['absorb shocks', 'امتصاص الصدمات', 'حركة بسيطة ممسوحة']
  ],
  questions: [
    { q: 'Threads are grooves on the bolt\'s ______.', opts: ['head', 'shaft', 'tip only', 'nut'], a: 1, why: 'الجسم/الساق.' },
    { q: 'Threads run around the shaft in a ______ pattern.', opts: ['straight', 'helical', 'square', 'random'], a: 1, why: 'حلزوني.' },
    { q: 'A nut has a thread ______ it.', opts: ['outside', 'inside', 'under', 'around'], a: 1, why: 'من جوا.' },
    { q: 'Right-hand threads are screwed on by turning ______.', opts: ['anticlockwise', 'clockwise', 'upward', 'sideways'], a: 1, why: 'مع عقارب الساعة.' },
    { q: 'Counterclockwise is the ______ English term.', opts: ['British', 'American', 'Australian', 'formal'], a: 1, why: 'أمريكي؛ البريطاني anticlockwise.' },
    { q: 'Most bolt heads have ______ perimeters.', opts: ['round', 'hexagonal', 'square', 'oval'], a: 1, why: 'سداسية.' },
    { q: 'A socket head fits a hex key, also called an ______ key.', opts: ['Allen', 'open', 'ring', 'adjustable'], a: 0, why: 'مفتاح ألن.' },
    { q: 'A bolt can be screwed into a threaded ______.', opts: ['nut only', 'hole', 'washer', 'plate'], a: 1, why: 'ثقب ملولب.' },
    { q: 'Turning force applied to bolts is called ______.', opts: ['tension', 'torque', 'shear', 'friction'], a: 1, why: 'عزم.' },
    { q: 'As a bolt is tightened, the ______ in its shaft increases.', opts: ['shear', 'tension', 'weight', 'rust'], a: 1, why: 'شد.' },
    { q: 'The pressing force between components is called ______.', opts: ['preload', 'overload', 'payload', 'shear'], a: 0, why: 'شد مسبق / clamp load.' },
    { q: 'Enough preload lets ______ prevent sliding.', opts: ['paint', 'friction', 'rust', 'gravity'], a: 1, why: 'احتكاك.' },
    { q: 'Sliding subjects bolts to ______ force.', opts: ['shear', 'tension only', 'light', 'zero'], a: 0, why: 'قص مكسّر.' },
    { q: 'HSFG bolts apply high ______ to prevent sliding.', opts: ['preload', 'heat', 'speed', 'weight'], a: 0, why: 'شد مسبق عالي.' },
    { q: 'A torque wrench indicates how much ______ is applied.', opts: ['torque', 'weight', 'length', 'pressure'], a: 0, why: 'عزم.' },
    { q: 'Joints that become loose over time are said to ______.', opts: ['work loose', 'work hard', 'sit tight', 'stay put'], a: 0, why: 'ترتخي تدريجيًا.' },
    { q: 'Flat washers are intended to ______ the load.', opts: ['spread', 'hide', 'double', 'ignore'], a: 0, why: 'توزيع الضغط.' },
    { q: 'Spring washers can absorb ______.', opts: ['water', 'shocks', 'paint', 'heat only'], a: 1, why: 'صدمات.' }
  ],
  exam: [
    { q: 'A nut is screwed ______ a bolt.', opts: ['onto', 'into', 'under', 'beside'], a: 0 },
    { q: 'The shank is the bolt\'s ______.', opts: ['head', 'shaft', 'thread only', 'tip'], a: 1 },
    { q: 'A standard right-hand nut is unscrewed by turning it ______.', opts: ['clockwise', 'anticlockwise', 'up', 'down'], a: 1 },
    { q: 'Left-hand threads are used in ______ situations.', opts: ['all', 'some', 'no', 'daily'], a: 1 },
    { q: 'Hexagonal means having ______ sides.', opts: ['four', 'six', 'eight', 'five'], a: 1 },
    { q: 'Spanner is the ______ English word.', opts: ['American', 'British', 'old', 'slang'], a: 1 },
    { q: 'An Allen key fits into a ______ head.', opts: ['socket', 'hex', 'round', 'flat'], a: 0 },
    { q: 'Torque describes the ______ effect of a force.', opts: ['turning', 'pushing', 'pulling', 'heating'], a: 0 },
    { q: 'Preload is also called ______ load.', opts: ['clamp', 'pay', 'over', 'side'], a: 0 },
    { q: 'Shear force is a ______ force.', opts: ['scissoring', 'stretching', 'pressing', 'turning'], a: 0 },
    { q: 'Torque wrenches prevent bolts being ______-tightened.', opts: ['under only', 'over', 'never', 'always'], a: 1 },
    { q: 'A plain washer has a larger outside ______ than the nut.', opts: ['weight', 'diameter', 'price', 'color'], a: 1 },
    { q: 'Helical and conical are types of ______ washers.', opts: ['flat', 'spring', 'plain', 'paper'], a: 1 }
  ]
};
