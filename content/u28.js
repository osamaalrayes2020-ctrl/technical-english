/* Unit 28: Non-mechanical joints 1 (Welding) — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u28 = {
  id: 'u28', unit: 'Unit 28', title: 'Non-mechanical Joints 1: Welding', arTitle: 'الوصلات غير الميكانيكية: اللحام',
  intro: {
    ar: 'اللحام = دمج قطعتين بالحرارة لحد ما يذوبوا ويصيروا قطعة وحدة. هالوحدة بتشرح الاندماج (fusion) والمادة المالئة (filler) ومشاكل اللحام، وأربع تقنيات: قوس كهربائي (SMAW)، غاز (oxyacetylene)، MIG و TIG — ومتى تستخدم كل وحدة.',
    audio: 'audio/u28_intro.mp3'
  },
  sections: [
    {
      id: 'welding', title: 'A. Welding', arTitle: 'اللحام', poster: 'weldzone',
      paras: [
        {
          en: 'Welding means permanently joining two pieces of material by heating the joint between them. The heat melts the edges of the components being welded together, and once the material has become molten — liquid — fusion occurs. When the joint fuses, material from each component is mixed together, joining to form a solid weld. Metal is often welded; it is also possible to weld plastic.',
          ar: 'اللحام (welding) يعني وصل قطعتين مادة بشكل دائم بتسخين الوصلة بينهم. الحرارة بتذوّب حواف القطعتين، ولما تصير المادة منصهرة (molten) — سائلة — بيصير الاندماج (fusion). لما تندمج الوصلة، مادة من كل قطعة بتختلط مع التانية وبتتصلّب مكوّنةً لحامًا صلبًا (weld). المعدن كتير بينلحم، وممكن كمان لحام البلاستيك.',
          simple: 'زي ما تذوّب طرفين شمع وتلزقهم ببعض — بس بمعدن وحرارة عالية: الحواف بتذوب، بتختلط، وبتبرد قطعة وحدة.',
          audio: 'audio/u28_s01.mp3',
          keys: ['welding', 'permanently', 'joint', 'molten', 'fusion', 'solid weld']
        },
        {
          en: 'Welding is usually used to join components of the same base metal — the metal the components are made of. It is possible, though more difficult, to weld certain dissimilar materials; for example, copper can be welded to steel. Often, a filler is added during welding: new material, of the same type as the base metal, which is melted into the weld pool — the molten metal at the joint during welding.',
          ar: 'اللحام عادةً بيُستخدم لوصل قطع من نفس المعدن الأساسي (base metal) — يعني المعدن المصنوعة منه القطع. ممكن، بس أصعب، لحام مواد مختلفة (dissimilar) — مثلًا النحاس بينلحم على الحديد. وكتير بتنضاف مادة مالئة (filler) أثناء اللحام: مادة جديدة من نفس نوع المعدن الأساسي، بتذوب داخل بركة اللحام (weld pool) — المعدن المنصهر عند الوصلة أثناء اللحام.',
          simple: 'base metal = معدن القطع نفسها. filler = مادة إضافية بتتذوّب تملّي الفراغ — زي معجون بس معدن منصهر. بركة اللحام = البقعة السائلة لحظة اللحام.',
          audio: 'audio/u28_s02.mp3',
          keys: ['base metal', 'dissimilar materials', 'filler', 'weld pool']
        },
        {
          en: 'One problem in welding is discontinuity, where joints are not completely solid. Another problem is residual stress: force — for example, tension — which is trapped around the joint. This problem occurs after welding, as a result of contraction in the weld zone (or fusion zone), the area that was the weld pool. It can also occur in the heat-affected zone (HAZ): the material close to the weld pool which was subjected to high temperature and was modified by the heat.',
          ar: 'مشكلة باللحام هي عدم الاستمرارية (discontinuity): لما الوصلة ما تكون صلبة تمامًا (فيها فجوات أو تشققات). مشكلة تانية هي الإجهاد المتبقّي (residual stress): قوة — مثلًا شد — محبوسة (trapped) حوالين الوصلة. بتصير بعد اللحام نتيجة انكماش (contraction) منطقة اللحام (weld zone أو fusion zone) — المنطقة اللي كانت بركة اللحام. وممكن تصير كمان بالمنطقة المتأثرة بالحرارة (heat-affected zone - HAZ): المادة القريبة من بركة اللحام اللي اتعرّضت لحرارة عالية وتغيّرت خواصها من الحرارة.',
          simple: 'المعدن بيتمدّد بالحرارة وبينكمش بالبرودة. الوصلة بتبرد وبتنكمش بس ماسكة بباقي القطعة — فبنحبس إجهاد جوا. زي ما تجف قطعة قماش مبلولة وهي مربوطة: بتتشدّ.',
          audio: 'audio/u28_s03.mp3',
          keys: ['discontinuity', 'residual stress', 'contraction', 'weld zone', 'fusion zone', 'heat-affected zone (HAZ)']
        }
      ]
    },
    {
      id: 'techniques', title: 'B. Common gas and arc welding techniques', arTitle: 'تقنيات اللحام الشائعة', poster: 'weldtypes',
      paras: [
        {
          en: 'Shielded metal arc welding (SMAW), generally called arc welding or stick welding, involves striking an electric arc between the workpiece and an electrode — an electrical conductor. The heat from the arc melts the base metal. The electrode consists of a welding rod — a stick of metal of the same type as the workpiece — which provides filler, so the rod is consumable: it is used up. The rod is also coated with a material called flux. When heated, this produces a shielding gas, which protects the molten metal from oxygen. Without this gas, the hot metal would combine with the oxygen in the air, and this would weaken the weld.',
          ar: 'لحام القوس المعدني المحمي (SMAW)، وعمومًا اسمه لحام القوس (arc welding) أو لحام الإلكترود (stick welding)، بيتضمّن شرارة قوس كهربائي (striking an electric arc) بين قطعة الشغل (workpiece) وإلكترود — موصل كهربائي. حرارة القوس بتذوّب المعدن الأساسي. الإلكترود عبارة عن قضيب لحام (welding rod) — عود معدن من نفس نوع قطعة الشغل — بيوفّر المادة المالئة، فالقضيب مستهلَك (consumable): بيخلص. والقضيب مغلّف بمادة اسمها الفلوكس (flux). لما تتسخّن بتنتج غاز حماية (shielding gas) بيحمي المعدن المنصهر من الأكسجين. بدون هالغاز، المعدن السخون بيتفاعل مع أكسجين الهوا وبضعُف اللحام.',
          simple: 'اللي بشوفه بالورشة مع الشرار الأزرق = SMAW: عود لحام بينصهر (consumable) وغلافه flux بطلّع غاز يحمي اللحام من الهوا.',
          audio: 'audio/u28_s04.mp3',
          keys: ['SMAW', 'arc welding', 'stick welding', 'electrode', 'welding rod', 'consumable', 'flux', 'shielding gas', 'oxygen']
        },
        {
          en: 'In gas welding, heat comes from a torch which burns oxyfuel — a mixture of oxygen and a gas fuel. The gas fuel burns much hotter in oxygen than it would in the air. The most common fuel is acetylene, called oxyacetylene when mixed with oxygen. Welding rods provide filler, but flux is not required, as the burning oxyfuel produces carbon dioxide which acts as a shielding gas.',
          ar: 'بلحام الغاز (gas welding)، الحرارة بتيجي من شعلة (torch) بتحرق خليط وقود-أكسجين (oxyfuel) — خلطة أكسجين مع غاز وقود. الغاز بيحترق أحرّ بكتير بالأكسجين من احتراقه بالهوا. أشهر وقود هو الأسيتيلين (acetylene)، وبيتسمّى أوكسي-أسيتيلين (oxyacetylene) لما ينخلط بالأكسجين. قضبان اللحام بتوفر filler، بس مش مطلوب flux، لأن احتراق الـ oxyfuel بينتج ثاني أكسيد الكربون (CO2) واللي بيشتغل كغاز حماية.',
          simple: 'شعلة الأسيتيلين الزرقا عند الحداد = gas welding. بدون flux لأن الاحتراق نفسه بطلّع CO2 بيحمي.',
          audio: 'audio/u28_s05.mp3',
          keys: ['gas welding', 'torch', 'oxyfuel', 'acetylene', 'oxyacetylene', 'carbon dioxide']
        },
        {
          en: 'In gas metal arc welding (GMAW) — often called MIG welding (Metal Inert Gas) — an arc is struck between the workpiece and a wire made of the same metal as the base metal. The wire acts as a consumable electrode, supplying filler. A shielding gas, often argon, is blown onto the weld pool.',
          ar: 'بلحام قوس الغاز المعدني (GMAW) — وكتير بيتسمّى لحام MIG (غاز خامل معدني) — القوس بينضرب بين قطعة الشغل وسلك (wire) مصنوع من نفس معدن القاعدة. السلك بيشتغل كإلكترود مستهلَك (consumable) بيوفّر filler. وغاز حماية، غالبًا الأرغون (argon)، بينفخ على بركة اللحام.',
          simple: 'MIG = مسدس بيطلع سلك مستمر + غاز أرغون. سريع ونظيف — شائع بورش السيارات.',
          audio: 'audio/u28_s06.mp3',
          keys: ['GMAW', 'MIG welding', 'wire', 'consumable electrode', 'argon']
        },
        {
          en: 'In gas tungsten arc welding (GTAW) — often called TIG welding (Tungsten Inert Gas) — the arc comes from an electrode made of tungsten. However, the tungsten is non-consumable: it does not melt and is not consumed as filler. A separate welding rod is used to supply filler, if required. As with MIG welding, a shielding gas such as argon is blown onto the weld. Note: MIG and TIG are said as words.',
          ar: 'بلحام قوس غاز التنغستن (GTAW) — وكتير بيتسمّى لحام TIG (غاز خامل تنغستن) — القوس بيطلع من إلكترود مصنوع من التنغستن (tungsten). بس التنغستن غير مستهلَك (non-consumable): ما بيذوب ومش بينستهلك كمادة مالئة. قضيب لحام منفصل (separate) بيُستخدم لتوفير الـ filler إذا لزم. وزي الـ MIG، غاز حماية زي الأرغون بينفخ على اللحام. ملاحظة: MIG و TIG بتنقالوا ككلمات.',
          simple: 'TIG = إلكترود تنغستن ما بيخلص + إيد تانية بتمسك قضيب filler. أدق وأنضف لحام — للألمنيوم الرفيع والشغل الفني.',
          audio: 'audio/u28_s07.mp3',
          keys: ['GTAW', 'TIG welding', 'tungsten', 'non-consumable', 'separate welding rod']
        }
      ]
    }
  ],
  examples: [
    { title: 'شرار الورشة = SMAW', ar: 'لما تمرّق من جنب ورشة حدادة وتشوف شرار أزرق وضو قوي، هاد لحام قوس كهربائي (stick welding). العود اللي بإيد الحداد إلكترود consumable بينصهر شوي شوي، وغلافه الـ flux بيطلّع دخان — هاد الدخان غاز حماية بيمنع الأكسجين يضعّف اللحام.', sol: 'SMAW: عود + flux + شرار', audio: 'audio/u28_ex1.mp3' },
    { title: 'شعلة الأسيتيلين', ar: 'الشعلة الزرقا اللي بتقطع حديد أو تلحمه عند الحداد = gas welding بخلطة أوكسي-أسيتيلين. الأكسجين بيخلي اللهب أحرّ بكتير من الهوا العادي. ومش بحاجة flux لأن الاحتراق بطلّع CO2 بيحمي اللحام.', sol: 'oxyacetylene = حرارة عالية + CO2 حماية', audio: 'audio/u28_ex2.mp3' },
    { title: 'ليش اللحام بيتشقق لحاله؟', ar: 'شفت لحام بعد كم يوم لقيت فيه شرخ؟ هاد residual stress: المعدن سخن وتمدد، وبعدين برد وانكمش وهو ماسك بالقطعة — فحُبست قوى جوا (trapped). مع الوقت أو مع حمل، الشرخ بيطلع. عشان هيك الوصلات المهمة بتتفحص.', sol: 'انكماش + تثبيت = إجهاد متبقّي', audio: 'audio/u28_ex3.mp3' },
    { title: 'MIG مقابل TIG بالورشة', ar: 'تصليح عادم السيارة؟ MIG: سريع، سلك مستمر وغاز أرغون. شغل ألمنيوم رفيع ونضيف زي ترابيع الدراجات؟ TIG: إلكترود تنغستن ما بيخلص، والحداد بيغذّي قضيب filler بإيده التانية — تحكم أدق ولحام أحلى.', sol: 'MIG سريع · TIG دقيق', audio: 'audio/u28_ex4.mp3' }
  ],
  terms: [
    ['welding', 'لحام', 'وصل دائم بإذابة الحواف'], ['joint', 'وصلة', 'مكان التقاء القطعتين'],
    ['molten', 'منصهر', 'سائل من الحرارة'], ['fusion', 'اندماج', 'اختلاط المادتين المنصهرتين'],
    ['weld', 'لحام', 'الوصلة المتصلبة'], ['base metal', 'المعدن الأساسي', 'معدن القطع'],
    ['dissimilar materials', 'مواد مختلفة', 'معدنان غير متشابهين'], ['filler', 'مادة مالئة', 'معدن إضافي يملأ الوصلة'],
    ['weld pool', 'بركة اللحام', 'المعدن المنصهر لحظة اللحام'], ['discontinuity', 'عدم استمرارية', 'فجوات/تشققات بالوصلة'],
    ['residual stress', 'إجهاد متبقّي', 'قوة محبوسة بعد اللحام'], ['contraction', 'انكماش', 'تقلّص بالتبريد'],
    ['weld zone / fusion zone', 'منطقة اللحام/الاندماج', 'مكان بركة اللحام سابقًا'],
    ['heat-affected zone (HAZ)', 'المنطقة المتأثرة بالحرارة', 'معدن قرب اللحام تغيّر بالحرارة'],
    ['SMAW / arc welding / stick welding', 'لحام القوس الكهربائي', 'إلكترود مستهلَك مع flux'],
    ['electrode', 'إلكترود', 'موصل كهربائي للقوس'], ['workpiece', 'قطعة الشغل', 'الشغلة الملحومة'],
    ['welding rod', 'قضيب لحام', 'عود معدن يوفّر filler'], ['consumable', 'مستهلَك', 'يُستنفد أثناء اللحام'],
    ['flux', 'فلوكس', 'غلاف ينتج غاز حماية'], ['shielding gas', 'غاز حماية', 'يحمي المنصهر من الأكسجين'],
    ['oxygen', 'أكسجين', 'يضعّف اللحام السخون'], ['gas welding', 'لحام الغاز', 'شعلة oxyfuel'],
    ['torch', 'شعلة', 'أداة حرق الغاز'], ['oxyfuel', 'وقود-أكسجين', 'خلطة أكسجين وغاز'],
    ['acetylene', 'أسيتيلين', 'أشهر غاز وقود'], ['oxyacetylene', 'أوكسي-أسيتيلين', 'أسيتيلين مع أكسجين'],
    ['carbon dioxide', 'ثاني أكسيد الكربون', 'غاز حماية من احتراق الغاز'],
    ['GMAW / MIG', 'لحام MIG', 'سلك مستهلَك + غاز خامل'], ['wire', 'سلك', 'إلكترود مستمر التغذية'],
    ['argon', 'أرغون', 'غاز خامل للحماية'], ['GTAW / TIG', 'لحام TIG', 'إلكترود تنغستن غير مستهلَك'],
    ['tungsten', 'تنغستن', 'معدن لا يذوب بالقوس'], ['non-consumable', 'غير مستهلَك', 'لا يُستنفد']
  ],
  questions: [
    { q: 'Welding joins two pieces by ______ the joint between them.', opts: ['cooling', 'heating', 'gluing', 'bolting'], a: 1, why: 'تسخين لحد الذوبان.' },
    { q: 'When the material becomes molten, ______ occurs.', opts: ['evaporation', 'fusion', 'contraction', 'rust'], a: 1, why: 'اندماج المادتين.' },
    { q: 'Welding is usually done on components of the same ______.', opts: ['shape', 'base metal', 'weight', 'color'], a: 1, why: 'نفس المعدن الأساسي.' },
    { q: 'Copper can be welded to steel, but it is ______.', opts: ['impossible', 'more difficult', 'easy', 'cheap'], a: 1, why: 'مواد مختلفة = أصعب.' },
    { q: 'A filler is new material melted into the ______.', opts: ['weld pool', 'electrode holder', 'torch handle', 'flux coating'], a: 0, why: 'بركة اللحام.' },
    { q: 'Discontinuity means the joint is ______.', opts: ['too strong', 'not completely solid', 'too hot', 'too clean'], a: 1, why: 'فجوات/تشققات.' },
    { q: 'Residual stress is trapped force caused by ______ after welding.', opts: ['expansion', 'contraction', 'painting', 'grinding'], a: 1, why: 'انكماش منطقة اللحام.' },
    { q: 'The HAZ is material near the weld pool that was ______ by the heat.', opts: ['untouched', 'modified', 'melted fully', 'cooled instantly'], a: 1, why: 'اتغيّر بالحرارة بدون ذوبان كامل.' },
    { q: 'SMAW is also called ______ welding.', opts: ['stick', 'gas', 'spot', 'laser'], a: 0, why: 'stick = عود الإلكترود.' },
    { q: 'In SMAW, the electrode is ______.', opts: ['non-consumable', 'consumable', 'tungsten', 'reusable'], a: 1, why: 'القضيب بيوفّر filler وبيخلص.' },
    { q: 'The flux coating produces ______ when heated.', opts: ['oxygen', 'shielding gas', 'sparks only', 'water'], a: 1, why: 'غاز يحمي من الأكسجين.' },
    { q: 'Without shielding gas, hot metal combines with ______ and weakens.', opts: ['nitrogen', 'oxygen', 'argon', 'helium'], a: 1, why: 'الأكسجين يضعّف اللحام.' },
    { q: 'Gas welding burns oxyfuel, a mixture of oxygen and a ______.', opts: ['gas fuel', 'liquid metal', 'flux', 'wire'], a: 0, why: 'أكسجين + غاز وقود.' },
    { q: 'The most common gas fuel is ______.', opts: ['argon', 'acetylene', 'helium', 'nitrogen'], a: 1, why: 'أسيتيلين → oxyacetylene.' },
    { q: 'In gas welding, the shielding gas is ______.', opts: ['argon', 'carbon dioxide from combustion', 'oxygen', 'flux smoke'], a: 1, why: 'CO2 ناتج الاحتراق.' },
    { q: 'MIG welding uses a ______ electrode.', opts: ['tungsten', 'non-consumable', 'consumable wire', 'carbon'], a: 2, why: 'سلك مستمر مستهلَك.' },
    { q: 'In MIG, the shielding gas is often ______.', opts: ['oxygen', 'argon', 'acetylene', 'air'], a: 1, why: 'أرغون ينفخ على البركة.' },
    { q: 'In TIG welding, the tungsten electrode is ______.', opts: ['consumable', 'non-consumable', 'the filler', 'flux-coated'], a: 1, why: 'ما بيذوب.' },
    { q: 'In TIG, filler comes from ______.', opts: ['the electrode', 'a separate welding rod', 'the flux', 'the gas'], a: 1, why: 'قضيب منفصل عند الحاجة.' }
  ],
  exam: [
    { q: 'Fusion means the materials ______ together.', opts: ['cool', 'mix', 'separate', 'crack'], a: 1 },
    { q: 'Metal and ______ can both be welded.', opts: ['wood', 'plastic', 'glass', 'rubber'], a: 1 },
    { q: 'The weld pool is ______ metal at the joint.', opts: ['solid', 'molten', 'cold', 'rusted'], a: 1 },
    { q: 'Welding dissimilar metals is ______.', opts: ['impossible', 'possible but more difficult', 'easier', 'free'], a: 1 },
    { q: 'Residual stress builds up because of ______ in the weld zone.', opts: ['expansion', 'contraction', 'fusion', 'painting'], a: 1 },
    { q: 'HAZ stands for ______ zone.', opts: ['heat-affected', 'high-altitude', 'hot-air', 'heavy-arc'], a: 0 },
    { q: 'Stick welding is the common name for ______.', opts: ['GMAW', 'SMAW', 'GTAW', 'gas welding'], a: 1 },
    { q: 'The electrode coating in SMAW is called ______.', opts: ['filler', 'flux', 'argon', 'slag metal'], a: 1 },
    { q: 'Oxyacetylene = acetylene + ______.', opts: ['argon', 'oxygen', 'nitrogen', 'CO2'], a: 1 },
    { q: 'Gas fuel burns hotter in ______ than in air.', opts: ['water', 'oxygen', 'argon', 'oil'], a: 1 },
    { q: 'MIG stands for Metal ______ Gas.', opts: ['Inert', 'Inside', 'Iron', 'Instant'], a: 0 },
    { q: 'TIG uses an electrode made of ______.', opts: ['steel', 'copper', 'tungsten', 'aluminum'], a: 2 },
    { q: 'In TIG and MIG, ______ is blown onto the weld.', opts: ['oxygen', 'shielding gas', 'water', 'flux'], a: 1 },
    { q: 'Discontinuity in a joint can appear as ______.', opts: ['cracks', 'paint', 'rust only', 'shine'], a: 0 }
  ]
};
