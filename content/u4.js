/* Unit 4: Horizontal and vertical measurements — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u4 = {
  id: 'u4', unit: 'Unit 4', title: 'Horizontal and Vertical Measurements', arTitle: 'القياسات الأفقية والعمودية',
  intro: {
    ar: 'كيف المهندس بيقيس طول طائرة أو عرض جسر بدقة؟ بمستويات وهمية (planes) بتلمس أطراف الجسم. هالوحدة بتشرح overall length و wingspan و overall height والفرق بين level و flat و plumb — مصطلحات راح تلاقيها بكل رسمة هندسية.',
    audio: 'audio/u4_intro.mp3'
  },
  sections: [
    {
      id: 'dims', title: 'A. Linear dimensions', arTitle: 'الأبعاد الخطية', poster: 'dims',
      paras: [
        {
          en: 'On drawings, planes are shown as lines that indicate where dimensions are measured from and to, and are positioned to strike — touch — the faces (edges or surfaces) of components. Often, they are either horizontal planes or vertical planes. Note: the word “plane” here means an imaginary surface, not an aeroplane.',
          ar: 'على الرسمات، المستويات (planes) بتظهر كخطوط بتبيّن القياس من وين ولوين، وبتتموضع عشان تلمس (strike) أوجه المكوّنات — حوافها أو أسطحها. وغالبًا بتكون إما مستويات أفقية (horizontal) أو مستويات عمودية (vertical). ملاحظة: كلمة plane هون معناها سطح وهمي، مش طائرة.',
          simple: 'plane = خط وهمي بلمس طرف الشيء، ومنه لخط وهمي تاني بنقيس. زي ما تحط مسطرتين عموديتين على طرفي طاولة وتقيس بينهم.',
          audio: 'audio/u4_s01.mp3',
          keys: ['planes', 'strike', 'faces', 'horizontal planes', 'vertical planes', 'imaginary surface']
        },
        {
          en: 'Overall length is a measurement of how long the aircraft is in total, taken between the two points that are furthest apart — the front and rear extremities — along a horizontal plane. It is the distance between a vertical plane striking the front of the nose and a vertical plane striking the rear of the tail. Wingspan is the total distance spanned by both wings, measured as a straight line between the two wingtips.',
          ar: 'الطول الكلي (overall length) قياس طول الطائرة كامل، بيُقاس بين أبعد نقطتين عن بعض — أطراف المقدمة والمؤخرة (front and rear extremities) — على مستوٍ أفقي. وهو المسافة بين مستوٍ عمودي لامس مقدمة الأنف ومستوٍ عمودي لامس مؤخرة الذيل. أما باع الجناحين (wingspan) فهو المسافة الكلية الممتدة بين الجناحين (spanned)، وتُقاس كخط مستقيم بين طرفي الجناحين (wingtips).',
          simple: 'overall length = من راس الأنف لراس الذيل. wingspan = من راس جناح لراس الجناح التاني. الاتنين قياسات أفقية بين مستويات وهمية.',
          audio: 'audio/u4_s02.mp3',
          keys: ['overall length', 'extremities', 'nose', 'tail', 'wingspan', 'wingtips']
        },
        {
          en: 'Overall height measures how tall the aircraft is, measured vertically between the underside of the wheels and a horizontal plane striking the top of the tail. Maximum fuselage width is the external width of the aircraft’s body, measured horizontally between vertical planes striking the outside faces of the fuselage. Maximum cabin width states the maximum internal width, measured between the inside faces of the fuselage; it is equivalent to the external width less the thickness of the fuselage at each side.',
          ar: 'الارتفاع الكلي (overall height) بيقيس قد إيش الطائرة عالية، وبيُقاس عموديًا بين السطح السفلي للعجلات (underside of the wheels) ومستوٍ أفقي لامس أعلى الذيل. أقصى عرض لجسم الطائرة (maximum fuselage width) هو العرض الخارجي للجسم، ويُقاس أفقيًا بين مستويين عموديين لامسين الأوجه الخارجية للجسم (fuselage). أما أقصى عرض للمقصورة (maximum cabin width) فهو العرض الداخلي الأقصى، يُقاس بين الأوجه الداخلية للجسم، ويساوي العرض الخارجي ناقص سماكة (thickness) جسم الطائرة من كل جهة.',
          simple: 'زي قياس غرفة: العرض الداخلي للغرفة = العرض الخارجي ناقص سماكة الحيطان من الطرفين. نفس الفكرة بالطائرة: cabin width = fuselage width ناقص السماكات.',
          audio: 'audio/u4_s03.mp3',
          keys: ['overall height', 'underside', 'fuselage', 'external width', 'internal width', 'thickness']
        },
        {
          en: 'Notes: in writing, the words dimension and dimensions are often abbreviated to dim and dims. Span is also used to describe the distance crossed by a bridge between its supports. If a bridge has a support at its centre as well as at each end, then it has two spans.',
          ar: 'ملاحظات: بالكتابة، كلمتا dimension و dimensions بتنختصروا غالبًا لـ dim و dims. وكلمة span كمان بتنستخدم لتوصيف المسافة اللي بيعبرها الجسر بين دعاماته (supports). إذا كان للجسر دعامة بالوسط إضافة لدعامة بكل طرف، فإله بحرين (two spans).',
          simple: 'dim = اختصار dimension. span للجسور = المسافة بين دعامتين. دعامة بالنص = spanين.',
          audio: 'audio/u4_s04.mp3',
          keys: ['abbreviated', 'dim', 'span', 'supports']
        }
      ]
    },
    {
      id: 'levelplumb', title: 'B. Level and plumb', arTitle: 'الاستواء والرأسية', poster: 'levelplumb',
      paras: [
        {
          en: 'If a surface is described as being level, this means it is both horizontal and flat (smooth). However, a surface which is flat is not necessarily horizontal. A flat surface may be vertical, or inclined — sloping at an angle to the horizontal or vertical plane.',
          ar: 'إذا اتوصف سطح إنه مستوي (level)، يعني هو أفقي ومستوٍ (ناعم) مع بعض. بس سطح مستوٍ مش بالضرورة أفقي: ممكن يكون عموديًا، أو مائلًا (inclined) — يعني بزاوية عن المستوى الأفقي أو العمودي.',
          simple: 'flat = مستوٍ بدون حفر. level = flat + أفقي. رف مائل: ممكن يكون flat بس مش level — الكورة بتتدحرج عليه.',
          audio: 'audio/u4_s05.mp3',
          keys: ['level', 'horizontal', 'flat', 'inclined', 'sloping']
        },
        {
          en: 'Faces that are vertical, such as those of the walls of buildings, are described by engineers as being plumb. Structures that are slightly inclined from vertical are said to be out of plumb.',
          ar: 'الأوجه العمودية (vertical)، زي أوجه حيطان الأبنية، المهندسين بيوصفوها إنها رأسية (plumb). أما المنشآت المائلة شوي عن العمودية (inclined from vertical) فبنقول عنها خارجة عن الرأسية (out of plumb).',
          simple: 'حيط طالع صح = plumb. حيط مايل = out of plumb. العامل بيستخدم خيط الشاقول (plumb line) يتأكد.',
          audio: 'audio/u4_s06.mp3',
          keys: ['plumb', 'vertical', 'out of plumb', 'inclined from vertical']
        }
      ]
    }
  ],
  examples: [
    { title: 'قياس غرفتك', ar: 'لما تقيس عرض غرفتك من الحيط للحيط، هاد internal width. لو قست من برا الغرفة شاملة الحيطان، هاد external width. الفرق = سماكة الحيطين (thickness). نفس قاعدة cabin width بالطائرة بالضبط.', sol: 'internal = external − 2×thickness', audio: 'audio/u4_ex1.mp3' },
    { title: 'باب بيفتح لحاله', ar: 'باب بيتكم إذا بيفتح أو بينسكّر لحاله بدون ما حدا يلمسه، غالبًا الإطار مش plumb — مائل شوي عن العمودية، فالجاذبية بتسحب الضلفة. العامل بيعلّق خيط الشاقول (ثقّالة على خيط) وبيشوف إذا الحيط موازي له: موازي = plumb.', sol: 'out of plumb = مايل عن العمودية', audio: 'audio/u4_ex2.mp3' },
    { title: 'ميزان المي على الرف', ar: 'لما تعلّق رف وتحط عليه ميزان المي (spirit level): الفقاعة بالنص يعني الرف level — أفقي ومستوٍ. رف مستوٍ بس مائل؟ الفقاعة بتزيح: flat بس مش level، وأي كورة عليه بتتدحرج.', sol: 'level = horizontal + flat', audio: 'audio/u4_ex3.mp3' },
    { title: 'جسر الشارع', ar: 'جسر مشاة بدعامتين عالطرفين = span واحد. ضافوا دعامة بالنص؟ صار two spans. نفس الكلمة wingspan بالطائرة: المسافة الممتدة بين طرفين. كلمة وحدة، نفس الفكرة: امتداد بين نقطتين.', sol: 'span = المسافة بين دعامتين', audio: 'audio/u4_ex4.mp3' }
  ],
  terms: [
    ['dimension', 'بُعد', 'قياس طول/عرض/ارتفاع'], ['dim', 'اختصار dimension', 'dims للجمع'],
    ['plane', 'مستوى وهمي', 'سطح تخيّلي للقياس'], ['strike', 'يلامس', 'يمس السطح'],
    ['face', 'وجه', 'حافة أو سطح مكوّن'], ['horizontal plane', 'مستوى أفقي', 'موازي للأرض'],
    ['vertical plane', 'مستوى عمودي', 'عمودي على الأرض'], ['overall length', 'الطول الكلي', 'من أقصى نقطة لأقصى نقطة'],
    ['extremities', 'أطراف', 'أبعد النقاط'], ['nose', 'أنف الطائرة', 'مقدمتها'],
    ['tail', 'ذيل الطائرة', 'مؤخرتها'], ['wingspan', 'باع الجناحين', 'من طرف جناح لطرف الآخر'],
    ['wingtips', 'أطراف الأجنحة', 'أقصى نقطة بالجناح'], ['overall height', 'الارتفاع الكلي', 'من أسفل لأعلى نقطة'],
    ['underside', 'السطح السفلي', 'أسفل الشيء'], ['fuselage', 'جسم الطائرة', 'الهيكل الرئيسي'],
    ['external width', 'العرض الخارجي', 'شامل السماكات'], ['internal width', 'العرض الداخلي', 'من الداخل للداخل'],
    ['thickness', 'سماكة', 'عمق المادة'], ['span', 'بحر/امتداد', 'المسافة بين دعامتين'],
    ['supports', 'دعامات', 'أعمدة الجسر'], ['level', 'مستوي', 'أفقي ومستوٍ'],
    ['flat', 'مستوٍ', 'ناعم بدون حفر'], ['inclined', 'مائل', 'بزاوية عن الأفقي/العمودي'],
    ['sloping', 'منحدر', 'مائل'], ['plumb', 'رأسي', 'عمودي تمامًا'],
    ['out of plumb', 'خارج عن الرأسية', 'مائل عن العمودية']
  ],
  questions: [
    { q: 'On drawings, planes are shown as ______.', opts: ['circles', 'lines', 'dots', 'shading'], a: 1, why: 'خطوط بتبيّن من وين لوين القياس.' },
    { q: 'Planes are positioned to ______ the faces of components.', opts: ['miss', 'strike (touch)', 'cut', 'paint'], a: 1, why: 'strike = تلامس الأوجه.' },
    { q: 'Here, “plane” means ______.', opts: ['an aeroplane', 'an imaginary surface', 'a tool', 'a wing'], a: 1, why: 'سطح وهمي مش طائرة.' },
    { q: 'Overall length is measured between the front and rear ______.', opts: ['supports', 'extremities', 'wheels', 'doors'], a: 1, why: 'أبعد نقطتين = الأطراف.' },
    { q: 'Overall length is measured along a ______ plane.', opts: ['vertical', 'horizontal', 'inclined', 'curved'], a: 1, why: 'على مستوى أفقي.' },
    { q: 'Wingspan is measured between the two ______.', opts: ['wheels', 'wingtips', 'engines', 'doors'], a: 1, why: 'من طرف جناح لطرف الآخر.' },
    { q: 'Overall height is measured ______.', opts: ['horizontally', 'vertically', 'diagonally', 'in a curve'], a: 1, why: 'عموديًا من أسفل العجلات لأعلى الذيل.' },
    { q: 'Maximum fuselage width is the ______ width.', opts: ['internal', 'external', 'cabin', 'window'], a: 1, why: 'خارجي شامل جسم الطائرة.' },
    { q: 'Cabin width equals the external width less the ______ at each side.', opts: ['length', 'thickness', 'height', 'span'], a: 1, why: 'ناقص سماكة الجسم من الطرفين.' },
    { q: '“Dims” is short for ______.', opts: ['diameter', 'dimensions', 'domes', 'dimmers'], a: 1, why: 'اختصار شائع بالرسمات.' },
    { q: 'A bridge with supports at each end has ______ span(s).', opts: ['zero', 'one', 'two', 'three'], a: 1, why: 'بحر واحد بين دعامتين.' },
    { q: 'A bridge with a centre support has ______ spans.', opts: ['one', 'two', 'three', 'four'], a: 1, why: 'دعامة وسط = بحرين.' },
    { q: 'A level surface is both horizontal and ______.', opts: ['vertical', 'flat', 'inclined', 'curved'], a: 1, why: 'level = أفقي + مستوٍ.' },
    { q: 'A flat surface is ______ horizontal.', opts: ['always', 'not necessarily', 'never', 'partly only'], a: 1, why: 'ممكن يكون عموديًا أو مائلًا.' },
    { q: 'A vertical wall face is described as ______.', opts: ['level', 'plumb', 'flat only', 'inclined'], a: 1, why: 'plumb = رأسي.' },
    { q: 'A wall slightly inclined from vertical is ______.', opts: ['level', 'plumb', 'out of plumb', 'horizontal'], a: 2, why: 'خارج عن الرأسية.' }
  ],
  exam: [
    { q: 'Planes indicate where dimensions are measured ______.', opts: ['roughly', 'from and to', 'never', 'by eye'], a: 1 },
    { q: 'Planes are usually horizontal or ______.', opts: ['curved', 'vertical', 'moving', 'soft'], a: 1 },
    { q: 'The front extremity of an aircraft is its ______.', opts: ['tail', 'nose', 'wing', 'wheel'], a: 1 },
    { q: 'Wingspan is a ______ line between wingtips.', opts: ['curved', 'straight', 'broken', 'vertical'], a: 1 },
    { q: 'Overall height is measured from the underside of the wheels to a plane striking the ______.', opts: ['nose', 'top of the tail', 'wingtip', 'cabin'], a: 1 },
    { q: 'Fuselage width is measured between planes striking the ______ faces.', opts: ['inside', 'outside', 'upper', 'lower'], a: 1 },
    { q: 'Cabin width is the maximum ______ width.', opts: ['external', 'internal', 'wing', 'tail'], a: 1 },
    { q: 'Internal width = external width minus the ______ of both sides.', opts: ['lengths', 'thicknesses', 'heights', 'spans'], a: 1 },
    { q: '“Dim” abbreviates ______.', opts: ['diameter', 'dimension', 'dome', 'dimple'], a: 1 },
    { q: 'The distance a bridge crosses between supports is its ______.', opts: ['span', 'level', 'plumb', 'face'], a: 0 },
    { q: 'A centre support gives a bridge ______ spans.', opts: ['one', 'two', 'zero', 'three'], a: 1 },
    { q: 'Level means horizontal and ______.', opts: ['plumb', 'flat', 'inclined', 'thick'], a: 1 },
    { q: 'A surface sloping at an angle is ______.', opts: ['level', 'plumb', 'inclined', 'flat horizontal'], a: 2 },
    { q: 'Engineers call vertical faces ______.', opts: ['level', 'plumb', 'flat', 'inclined'], a: 1 }
  ]
};
