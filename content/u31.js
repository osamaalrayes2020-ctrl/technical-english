/* Unit 31: Force, deformation and failure — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u31 = {
  id: 'u31', unit: 'Unit 31', title: 'Force, Deformation and Failure', arTitle: 'القوة والتشوّه والفشل',
  intro: {
    ar: 'خمس قوى بتلاقيهن بأي منشأة: شد، ضغط، انحناء، قص، ولفّ. وكل قوة إلها طريقة فشل مختلفة: كسر، سحق، أو انتفاخ. هالوحدة بتخليك تقرا أي عنصر إنشائي وتعرف كيف ممكن يفشل.',
    audio: 'audio/u31_intro.mp3'
  },
  sections: [
    {
      id: 'forces', title: 'A. Types of force and deformation', arTitle: 'أنواع القوى والتشوّه', poster: 'forces5',
      paras: [
        {
          en: 'Stretching a component puts it in tension, and the result is tensile stress: the component will extend — it lengthens. Squashing it puts it in compression, producing compressive stress: the component will compress — it shortens.',
          ar: 'شدّ المكوّن بحطّه تحت شد (tension)، والنتيجة إجهاد شد (tensile stress): المكوّن راح يستطيل (extend) — يزيد طوله. أما سحقه بحطّه تحت ضغط (compression) وبنتج إجهاد ضغط (compressive stress): المكوّن راح ينضغط (compress) — يقصُر طوله.',
          simple: 'شد = بيطوّل (زي حبل الغسيل). ضغط = بيقصّر (زي ما تقعد على إسفنجة).',
          audio: 'audio/u31_s01.mp3',
          keys: ['tension', 'tensile stress', 'extend', 'compression', 'compressive stress', 'compress']
        },
        {
          en: 'Bending produces bending stress: the component will bend — we can also say it will deflect or flex. Beams usually sag, deflecting downwards, though in some cases deflection is upward and the beam hogs. Shearing is a scissoring force producing shear stress: the component deforms very little, then fails suddenly. Twisting puts the component in torsion — the twisting force is also called torque — and produces torsional stress: the component will twist.',
          ar: 'الانحناء (bending) بينتج إجهاد انحناء: المكوّن راح ينحني — ومنقدر كمان نقول راح ينعطف (deflect أو flex). الكمرات عادةً بتتقوّس لتحت (sag)، بس ببعض الحالات الانعطاف بيكون لفوق وبنقول الكمرة بتتقوس لفوق (hogs). القص (shearing) قوة بتشبه المقص وبتنتج إجهاد قص (shear stress): المكوّن بيتشوّه قليل جدًا، وبعدين بيفشل فجأة. اللفّ بحط المكوّن تحت التواء (torsion) — وقوة اللفّ اسمها كمان عزم (torque) — وبنتج إجهاد التواء (torsional stress): المكوّن راح ينلفّ (twist).',
          simple: 'خمس قوى بجملة: شد بيطوّل، ضغط بيقصّر، انحناء بيعوّج (تحت = sag، فوق = hog)، قص زي المقص بيقطع فجأة، لفّ بيلوي زي عصر البشكير.',
          audio: 'audio/u31_s02.mp3',
          keys: ['bending', 'deflect', 'flex', 'sag', 'hogs', 'shear stress', 'torsion', 'torque', 'torsional stress', 'twist']
        },
        {
          en: 'Bending comprises two opposite stresses: tension and compression. In a simply supported beam, the lower half is in tension and the upper half is in compression. These opposite stresses reach their maximum at the upper and lower surfaces of the beam, and progressively decrease to zero at the neutral axis — an imaginary line along the centre of the beam which is free from stress.',
          ar: 'الانحناء بيتكوّن من إجهادين متعاكسين: شد وضغط. بكمرة مسنودة من الطرفين (simply supported beam)، النص السفلي تحت شد والنص العلوي تحت ضغط. هالإجهادين المتعاكسين بيوصلوا أقصى قيمة عند السطحين العلوي والسفلي للكمرة، وبقلّوا تدريجيًا لحد ما يصيروا صفر عند المحور المحايد (neutral axis) — خط وهمي بمرور بمركز الكمرة وخالي من الإجهاد.',
          simple: 'الكمرة لما تتقوّس: تحت بيتشد وفوق بينضغط. وبنص الكمرة في خط إجهاده صفر = المحور المحايد. عشان هيك التسليح بيتحط تحت (حيث الشد)، وأحيانًا فوق كمان.',
          audio: 'audio/u31_s03.mp3',
          keys: ['opposite stresses', 'simply supported beam', 'neutral axis', 'free from stress']
        }
      ]
    },
    {
      id: 'failure', title: 'B. Types of failure', arTitle: 'أنواع الفشل', poster: 'failures',
      paras: [
        {
          en: 'The ultimate failure of a component or structural member depends on the type of force. In tension, it will fracture. In compression, a thick component will crush — squash — while a slender one, long and thin, will buckle, bending out of shape.',
          ar: 'الفشل النهائي (ultimate failure) للمكوّن أو العضو الإنشائي بيعتمد على نوع القوة. تحت الشد: راح ينكسر (fracture). تحت الضغط: إذا كان سميك راح ينسحق (crush — يتهرس)، أما إذا كان نحيف وطويل (slender) راح ينتفخ — يتبعوّج للخارج (buckle).',
          simple: 'شد = كسر. ضغط على شي سميك = سحق. ضغط على شي نحيف طويل = انتفاخ/تعويج. جرّب تضغط مسطرة بلاستيك طويلة بين إيديك — بتتعوّج، مش بتنسحق.',
          audio: 'audio/u31_s04.mp3',
          keys: ['ultimate failure', 'fracture', 'crush', 'slender', 'buckle']
        },
        {
          en: 'In bending, the component will fracture on the side which is in tension, or crush on the side which is in compression — or fail due to a combination of both. In shear, it will shear — break due to shear force. In torsion, it will fracture or shear. When vertical members can no longer resist a load, they either crush or buckle.',
          ar: 'تحت الانحناء: المكوّن بينكسر من الجهة اللي تحت شد، أو بينسحق من الجهة اللي تحت ضغط — أو بيفشل من الاتنين معًا. تحت القص: بينقصّ (shear) — ينكسر بسبب قوة القص. تحت اللفّ: بينكسر أو بينقصّ. ولما الأعضاء الرأسية (الأعمدة) ما بتقدر تقاوم الحمل، يا بتنسحق يا بتنتفخ.',
          simple: 'خريطة فشل سريعة: شد→كسر، ضغط سميك→سحق، ضغط نحيف→انتفاخ، انحناء→كسر جهة الشد + سحق جهة الضغط، قص→قصّ، لفّ→كسر أو قصّ. عمود ما عاد يقاوم؟ سحق أو انتفاخ.',
          audio: 'audio/u31_s05.mp3',
          keys: ['combination', 'shear', 'resist a load', 'crush or buckle']
        }
      ]
    }
  ],
  examples: [
    { title: 'بشكير مبلول = torsion', ar: 'لما تعصر بشكير مبلول، بتلفّه من الطرفين باتجاهين متعاكسين — هاد torsion والقوة اسمها torque. الإجهاد الجوا torsional stress. لو كان البشكير حديد (ما بنصحك)، كان إما انكسر أو انقصّ.', sol: 'لفّ = torsion/torque', audio: 'audio/u31_ex1.mp3' },
    { title: 'مسطرة البلاستيك = buckling', ar: 'حط مسطرة بلاستيك طويلة بين إيديك واضغط: ما بتنسحق — بتتعوّج فجأة لبرا. هاد الـ buckling، بيصير للأشياء النحيفة الطويلة (slender) تحت الضغط. عشان هيك الأعمدة النحيفة خطرة أكثر من السمينة بنفس المادة.', sol: 'slender + compression = buckle', audio: 'audio/u31_ex2.mp3' },
    { title: 'رفّ المكتبة = sagging', ar: 'رفّ خشب عليه كتب تقيلة: بتلاحظه نازل من النص — هاد sagging، يعني deflection لتحت بسبب bending. سطح الرف العلوي مضغوط (compression) والسفلي مشدود (tension). إذا زدت الكتب، بيكسر من تحت — جهة الشد.', sol: 'bending: فوق ضغط، تحت شد', audio: 'audio/u31_ex3.mp3' },
    { title: 'قصّ النايلون = shear', ar: 'لما تقص كيس نايلون بمقص، النصلين بيشتغلوا قوة قص (shear): اتجاهين متعاكسين متوازيين. المادة ما بتتشوّه كتير — بتنقصّ فجأة. نفس الإشي بيصير للبراغي (bolts) تحت القص: فشل مفاجئ بدون تحذير.', sol: 'shear = فشل مفاجئ', audio: 'audio/u31_ex4.mp3' }
  ],
  terms: [
    ['tension', 'شد', 'قوة سحب بتطوّل الجسم'], ['tensile stress', 'إجهاد شد', 'صفة الإجهاد الناتج عن الشد'],
    ['extend', 'يستطيل', 'يزيد طوله'], ['compression', 'ضغط', 'قوة كبس بتقصّر الجسم'],
    ['compressive stress', 'إجهاد ضغط', 'الإجهاد الناتج عن الضغط'], ['compress', 'ينضغط', 'يقصُر تحت ضغط'],
    ['bending', 'انحناء', 'قوة بتعوّج الجسم'], ['deflect', 'ينعطف', 'يتحرّك من مكانه تحت حمل'],
    ['flex', 'ينثني', 'ينحني'], ['sag', 'يتقوّس لتحت', 'انعطاف الكمرة لأسفل'],
    ['hog', 'يتقوّس لفوق', 'انعطاف الكمرة لأعلى'], ['shear', 'قص', 'قوة مقصّية متوازية متعاكسة'],
    ['shear stress', 'إجهاد قص', 'الإجهاد الناتج عن القص'], ['torsion', 'التواء/لفّ', 'قوة لفّ الجسم'],
    ['torque', 'عزم اللفّ', 'اسم آخر لقوة اللفّ'], ['torsional stress', 'إجهاد التواء', 'الإجهاد الناتج عن اللفّ'],
    ['twist', 'يلتوي', 'ينلفّ'], ['neutral axis', 'المحور المحايد', 'خط مركز الكمرة الخالي من الإجهاد'],
    ['simply supported beam', 'كمرة مسنودة من الطرفين', 'كمرة طرفاها على مسندين'],
    ['free from stress', 'خالٍ من الإجهاد', 'إجهاده صفر'], ['ultimate failure', 'الفشل النهائي', 'لحظة الانهيار'],
    ['fracture', 'كسر', 'انقطاع المادة'], ['crush', 'سحق', 'تهرّس تحت الضغط'],
    ['squash', 'هرس', 'اسم آخر للسحق'], ['slender', 'نحيف طويل', 'شكله رشيق فينتفخ بدل ما ينسحق'],
    ['buckle', 'ينتفخ/يتعوّج', 'تعوّج جانبي مفاجئ تحت ضغط'], ['resist a load', 'يقاوم حمل', 'يتحمّله بدون فشل'],
    ['reinforced concrete', 'خرسانة مسلحة', 'خرسانة + حديد تسليح'], ['reinforcement', 'تسليح', 'قضبان الحديد بالخرسانة'],
    ['withstand', 'يتحمّل', 'ياخد قوة بدون ما ينكسر'], ['deformation', 'تشوّه', 'تغيّر الشكل']
  ],
  questions: [
    { q: 'Stretching a component puts it in ______.', opts: ['compression', 'tension', 'torsion', 'shear'], a: 1, why: 'stretching = شد = tension.' },
    { q: 'Under tensile stress, a component will ______.', opts: ['shorten', 'twist', 'extend (lengthen)', 'crush'], a: 2, why: 'tension بتطوّل.' },
    { q: 'Squashing produces ______ stress.', opts: ['tensile', 'compressive', 'torsional', 'bending'], a: 1, why: 'squashing = compression.' },
    { q: 'When a beam sags, it deflects ______.', opts: ['upwards', 'downwards', 'sideways', 'not at all'], a: 1, why: 'sag = انعطاف لتحت. العكس = hog.' },
    { q: 'If a beam hogs, its deflection is ______.', opts: ['upward', 'downward', 'zero', 'sudden'], a: 0, why: 'hog = تقوّس لفوق.' },
    { q: 'A scissoring force is called ______.', opts: ['torsion', 'shear', 'bending', 'tension'], a: 1, why: 'shear = قص زي المقص.' },
    { q: 'Shear failure happens ______.', opts: ['slowly with big deformation', 'suddenly with little deformation', 'never', 'only in tension'], a: 1, why: 'قص = فشل مفاجئ، تشوّه قليل.' },
    { q: 'Twisting a component puts it in ______.', opts: ['tension', 'compression', 'torsion (torque)', 'bending'], a: 2, why: 'twist = torsion، والقوة = torque.' },
    { q: 'Bending comprises which two opposite stresses?', opts: ['shear + torsion', 'tension + compression', 'tension + shear', 'compression + torsion'], a: 1, why: 'الانحناء = شد تحت + ضغط فوق.' },
    { q: 'In a simply supported beam sagging under a downward load, the lower half is in ______.', opts: ['compression', 'tension', 'zero stress', 'shear'], a: 1, why: 'تحت = شد، فوق = ضغط.' },
    { q: 'In simple beam bending, longitudinal bending stress is zero at the ______.', opts: ['upper surface', 'lower surface', 'neutral axis', 'supports only'], a: 2, why: 'المحور المحايد = خط وهمي خالٍ من الإجهاد.' },
    { q: 'Bending stresses are maximum at the ______.', opts: ['neutral axis', 'centre', 'upper and lower surfaces', 'supports'], a: 2, why: 'أقصى قيمة عند السطحين.' },
    { q: 'In tension, a member will ultimately ______.', opts: ['buckle', 'fracture', 'crush', 'hog'], a: 1, why: 'شد = كسر (fracture).' },
    { q: 'A thick component in compression will ______.', opts: ['buckle', 'crush (squash)', 'fracture', 'twist'], a: 1, why: 'سميك + ضغط = سحق.' },
    { q: 'A slender component in compression will ______.', opts: ['crush', 'buckle', 'extend', 'shear'], a: 1, why: 'نحيف طويل + ضغط = انتفاخ (buckle).' },
    { q: 'In bending, the member fractures on the side in ______.', opts: ['compression', 'tension', 'shear', 'torsion'], a: 1, why: 'الكسر بيبلّش من جهة الشد.' },
    { q: 'In torsion, a member will ______.', opts: ['fracture or shear', 'only crush', 'only buckle', 'extend'], a: 0, why: 'لفّ = كسر أو قصّ.' },
    { q: 'When vertical members can no longer resist a load, they ______.', opts: ['sag or hog', 'crush or buckle', 'twist or flex', 'extend'], a: 1, why: 'الأعمدة: سحق أو انتفاخ.' },
    { q: '“The top of the beam is free from stress” is wrong because the top is ______.', opts: ['in tension', 'in compression', 'in torsion', 'in shear'], a: 1, why: 'فوق الكمرة = ضغط. الخالي من الإجهاد هو المحور المحايد.' },
    { q: 'Steel bars go at the bottom of an RC beam because the bottom is in ______.', opts: ['compression', 'tension', 'zero stress', 'shear'], a: 1, why: 'الخرسانة ضعيفة بالشد، والحديد بياخد الشد تحت.' }
  ],
  exam: [
    { q: 'Tension makes a component ______.', opts: ['shorten', 'lengthen', 'twist', 'crush'], a: 1 },
    { q: 'Compressive stress comes from ______.', opts: ['stretching', 'squashing', 'twisting', 'scissoring'], a: 1 },
    { q: 'Beams usually ______ under load.', opts: ['hog', 'sag', 'twist', 'shear'], a: 1 },
    { q: 'The word for upward deflection of a beam is ______.', opts: ['sag', 'hog', 'flex down', 'buckle'], a: 1 },
    { q: 'Shear is like the force of ______.', opts: ['a rope', 'scissors', 'a spring', 'a hammer drop'], a: 1 },
    { q: 'A twisting force is also called ______.', opts: ['tension', 'torque', 'sag', 'thrust only'], a: 1 },
    { q: 'In a bending beam, the neutral axis ______.', opts: ['has maximum stress', 'is free from stress', 'is at the top surface', 'moves with load'], a: 1 },
    { q: 'The upper half of a simply supported beam sagging under a downward load is in ______.', opts: ['tension', 'compression', 'torsion', 'no stress'], a: 1 },
    { q: 'Ultimate failure in tension is ______.', opts: ['buckling', 'crushing', 'fracture', 'sagging'], a: 2 },
    { q: 'A slender column in compression fails by ______.', opts: ['crushing', 'buckling', 'shearing', 'twisting'], a: 1 },
    { q: 'A thick column in compression fails by ______.', opts: ['buckling', 'crushing', 'fracture', 'hogging'], a: 1 },
    { q: 'In bending, crushing happens on the ______ side.', opts: ['tension', 'compression', 'neutral', 'outer only'], a: 1 },
    { q: 'Shear failure occurs with ______ deformation.', opts: ['large', 'very little', 'no', 'elastic only'], a: 1 },
    { q: 'Vertical members that cannot resist a load crush or ______.', opts: ['sag', 'buckle', 'twist', 'fracture only'], a: 1 }
  ]
};
