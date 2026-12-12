/* Unit 32: Structural mechanics — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u32 = {
  id: 'u32', unit: 'Unit 32', title: 'Structural Mechanics', arTitle: 'ميكانيكا المنشآت',
  intro: {
    ar: 'ليش البناية ما بتحرّك؟ لأن كل حمل إله ردّة فعل مساوية ومعاكسة. هالوحدة بتشرح الاتزان (equilibrium)، القوة المحصلة (resultant)، مركز الجاذبية (centre of gravity)، والفرق بين الـ frame والـ truss، والـ ties والـ struts — أساس كل تصميم إنشائي.',
    audio: 'audio/u32_intro.mp3'
  },
  sections: [
    {
      id: 'equilibrium', title: 'A. Statically determinate structures', arTitle: 'المنشآت المحددة ساكنيًا', poster: 'equilibrium',
      paras: [
        {
          en: 'When a structural member — part of a structure — is loaded in a certain direction, the load will cause a reaction. This means that another force, equal to the load, will act in the opposite direction. The reaction will counteract the load and stop the member from moving.',
          ar: 'لما عضو إنشائي (structural member) — يعني جزء من منشأة — يتحمّل باتجاه معيّن، الحمل بينتج ردّة فعل (reaction). يعني قوة تانية، مساوية للحمل، بتأثّر بالاتجاه المعاكس. ردّة الفعل بتعاكس (counteract) الحمل وبتمنع العضو من الحركة.',
          simple: 'زي ما تحط كتاب على الطاولة: وزن الكتاب لتحت، والطاولة بدفعه لفوق بنفس المقدار — reaction. عشان هيك الكتاب ثابت.',
          audio: 'audio/u32_s01.mp3',
          keys: ['structural member', 'reaction', 'opposite direction', 'counteract']
        },
        {
          en: 'When the loads and reactions acting on a member are equal, we say it is in equilibrium. Structures that are designed not to move — to stay in equilibrium — are called statically determinate structures.',
          ar: 'لما تكون الأحمال وردّات الفعل المؤثرة على عضو متساوية، منقول إنه في حالة اتزان (equilibrium). المنشآت المصمّمة إنها ما تتحرّك — تضلّ متزنة — اسمها منشآت محددة ساكنيًا (statically determinate structures).',
          simple: 'الاتزان: القوى والعزوم تتوازن. إذا معادلات الاتزان وحدها بتكفي حتى تحسب ردود الأفعال المجهولة، المنشأ محدد استاتيكيًا.',
          audio: 'audio/u32_s02.mp3',
          keys: ['equilibrium', 'statically determinate']
        }
      ]
    },
    {
      id: 'resultant', title: 'B. Resultant forces and centre of gravity', arTitle: 'القوة المحصلة ومركز الجاذبية', poster: 'cog',
      paras: [
        {
          en: 'Often, a structural member will need to carry different loads of different magnitudes, acting in different directions. To calculate the result of these component forces, an engineer can calculate a resultant force: a force with a magnitude and direction equal to all the component forces together.',
          ar: 'غالبًا العضو الإنشائي بيحتاج يشيل أحمال مختلفة بمقادير مختلفة وباتجاهات مختلفة. عشان يحسب نتيجة هالقوى المكوِّنة (component forces)، المهندس بحسب القوة المحصلة (resultant force): قوة مقدارها واتجاهها يساوي كل القوى المكوِّنة مجتمعة.',
          simple: 'بدل ما تتعامل مع عشر قوى، بجمعهم بقوة وحدة = resultant. زي ما تسحب شنطة بإيدين: النتيجة وحدة باتجاه واحد.',
          audio: 'audio/u32_s03.mp3',
          keys: ['component forces', 'resultant force', 'magnitude and direction']
        },
        {
          en: 'One of the main forces exerted on a structure is gravity, which acts vertically downwards. Gravity is exerted on every atom of an object. However, to simplify their calculations, engineers assume that gravity is exerted on one imaginary point called the centre of gravity. Depending on the shape of the object, this point may be inside the object’s cross-sectional area, or outside it.',
          ar: 'من أهم القوى المؤثرة على المنشأة الجاذبية (gravity)، وبتأثّر عموديًا لتحت. الجاذبية بتأثّر على كل ذرة بجسم، بس عشان يبسّطوا الحسابات، المهندسين بيفترضوا إنها مؤثرة على نقطة وهمية وحدة اسمها مركز الجاذبية (centre of gravity). وحسب شكل الجسم، هالنقطة ممكن تكون داخل مساحة مقطعه، أو برّاها.',
          simple: 'مركز الجاذبية = نقطة التوازن. بجسم متماثل بتكون بالنص، بس بجسم زي الحلقة أو حرف L ممكن تكون برّا الجسم نفسه! جرّب توازن مسطرة على إصبعك — نقطة التوازن هي مركز الجاذبية.',
          audio: 'audio/u32_s04.mp3',
          keys: ['gravity', 'vertically downwards', 'centre of gravity', 'imaginary point']
        }
      ]
    },
    {
      id: 'truss', title: 'C. Frames and trusses', arTitle: 'الإطارات والجمالونات', poster: 'truss',
      paras: [
        {
          en: 'A frame is made from a number of relatively thin members — bicycle frames and steel-frame buildings are examples. The members of a frame can form a complex shape, often with many triangles, called a lattice. The advantage of triangles is that they are stiff: they strongly resist deformation. Triangular assemblies can therefore be used to stiffen — or brace — structures.',
          ar: 'الإطار (frame) مكوّن من عدد من الأعضاء النحيفة نسبيًا — زي هيكل البسكليت وأبنية الهياكل الفولاذية. أعضاء الإطار ممكن تشكّل شكل معقّد، غالبًا فيه مثلثات كتير، واسمه الشبكة (lattice). ميزة المثلثات إنها صلبة (stiff): بتقاوم التشوّه بقوة. عشان هيك التجميعات المثلثية بتنستخدم لتصليب (stiffen أو brace) المنشآت.',
          simple: 'ليش كل الأبراج والروافع مثلثات؟ لأن المثلث الشكل الوحيد اللي ما بيتشوّه بدون ما يتغيّر طول أضلاعه. المربع بينهار، المثلث صلب.',
          audio: 'audio/u32_s05.mp3',
          keys: ['frame', 'lattice', 'stiff', 'stiffen', 'brace']
        },
        {
          en: 'Joints which flex — because they are weak or because they are designed to do so — are called pin joints. Lattices which are entirely pin-jointed, and which therefore need cross members to stiffen them, are called trusses. A truss contains two types of member: members that resist tension are called ties, and members that resist compression are called struts. A joint which does not flex is called a rigid joint, or moment connection; rigid joints are often thick and securely joined, for example by welds.',
          ar: 'الوصلات اللي بتنثني (flex) — لأنها ضعيفة أو لأنها مصمّمة هيك — اسمها وصلات مفصلية (pin joints). الشبكات اللي كلها وصلات مفصلية، وبالتالي بتحتاج أعضاء عرضية عشان تتصلّب، اسمها جمالونات (trusses). الجمالون فيه نوعين من الأعضاء: اللي بتقاوم الشد اسمها ties، واللي بتقاوم الضغط اسمها struts. أما الوصلة اللي ما بتنثني اسمها وصلة صلبة (rigid joint أو moment connection)، وبتكون عادةً سميكة وموصولة بإحكام — مثلًا باللحام (welds).',
          simple: 'pin joint = مفصل بيلف زي مفصل الباب. rigid joint = ملحوم ما بيتحرّك. بالجمالون: tie بيتشد، strut بينضغط. احفظها: tie يتشد، strut ينضغط.',
          audio: 'audio/u32_s06.mp3',
          keys: ['pin joints', 'trusses', 'ties', 'struts', 'rigid joint', 'moment connection', 'welds']
        }
      ]
    }
  ],
  examples: [
    { title: 'الكتاب على الطاولة', ar: 'كتابك على الطاولة: وزنه حمل لتحت، والطاولة بترد بقوة مساوية لفوق = reaction. المجموع صفر، فالكتاب في equilibrium. لو حطّيت عشر كتب وما تحرّكت الطاولة، زادت ردّة الفعل بنفس المقدار. لو انكسرت الطاولة؟ يعني الحمل تخطّى قدرتها على ردّ الفعل.', sol: 'load = reaction → equilibrium', audio: 'audio/u32_ex1.mp3' },
    { title: 'نقطة التوازن بالمسطرة', ar: 'حط مسطرة على إصبعك ولاقي النقطة اللي بتوازن عندها — هاي مركز الجاذبية. جرّب نفس الإشي بحرف L معدني: نقطة التوازن بتطلع برّا المعدن! المهندس بيفترض كل وزن الجسم مركّز بهالنقطة عشان يبسّط حساباته.', sol: 'centre of gravity = نقطة التوازن', audio: 'audio/u32_ex2.mp3' },
    { title: 'ليش الرافعة مثلثات؟', ar: 'بصّ على أي رافعة بناء أو برج كهربا: كله مثلثات. المثلث صلب (stiff) — ما بيتشوّه إلا إذا انكسر ضلع. المربع؟ ادفعه من زاوية بينهار لمتوازي أضلاع. عشان هيك بضيفوا قوائم عرضية (bracing) تحوّل المربعات لمثلثات.', sol: 'triangles = stiff = bracing', audio: 'audio/u32_ex3.mp3' },
    { title: 'مفصل الباب مقابل اللحام', ar: 'مفصل الباب بيخلّي الضلفة تدور — هاد pin joint. أما القطعتين الملحومين لحام؟ ما بيتحرّكوا أبدًا — rigid joint (moment connection). بالجمالونات، الأعضاء المشدودة ties والمضغوطة struts، والمهندس بيحدد مين مين من اتجاه القوى.', sol: 'pin يدور · rigid ثابت · tie شد · strut ضغط', audio: 'audio/u32_ex4.mp3' }
  ],
  terms: [
    ['structural member', 'عضو إنشائي', 'جزء من منشأة'], ['reaction', 'ردّة فعل', 'قوة مساوية ومعاكسة للحمل'],
    ['counteract', 'يعاكس', 'يقاوم تأثير قوة'], ['equilibrium', 'اتزان', 'محصلة القوى ومجموع العزوم صفر'],
    ['statically determinate', 'محدد ساكنيًا', 'مجهولات ردود الأفعال تُحسب بمعادلات الاتزان وحدها'],
    ['component forces', 'قوى مكوِّنة', 'القوى الجزئية قبل الجمع'], ['resultant force', 'قوة محصلة', 'قوة تساوي مجموع القوى'],
    ['gravity', 'جاذبية', 'قوة سحب الأرض عموديًا لتحت'], ['centre of gravity', 'مركز الجاذبية', 'نقطة وهمية يتركّز عندها الوزن'],
    ['imaginary point', 'نقطة وهمية', 'غير حقيقية، للتبسيط'], ['frame', 'إطار/هيكل', 'أعضاء نحيفة مجمّعة'],
    ['framework', 'هيكل', 'اسم آخر للـ frame'], ['lattice', 'شبكة', 'تجميعة أعضاء بشكل مثلثات غالبًا'],
    ['stiff', 'صلب', 'يقاوم التشوّه بقوة'], ['stiffen', 'يصلّب', 'يزيد الصلابة'],
    ['brace', 'يدعّم بقوائم', 'تصليب بأعضاء عرضية'], ['pin joint', 'وصلة مفصلية', 'وصلة بتنثني/تدور'],
    ['truss', 'جمالون', 'شبكة مفصلية مدعّمة بمثلثات'], ['tie', 'عضو شد', 'يقاوم الشد بالجمالون'],
    ['strut', 'عضو ضغط', 'يقاوم الضغط بالجمالون'], ['rigid joint', 'وصلة صلبة', 'ما بتنثني'],
    ['moment connection', 'وصلة عزمية', 'اسم آخر للوصلة الصلبة'], ['welds', 'لحامات', 'وصل باللحام'],
    ['cross members', 'أعضاء عرضية', 'أعضاء بتصلّب الشبكة'], ['deformation', 'تشوّه', 'تغيّر الشكل']
  ],
  questions: [
    { q: 'A load on a member causes a ______ acting in the opposite direction.', opts: ['reaction', 'resultant', 'tie', 'truss'], a: 0, why: 'reaction = قوة مساوية معاكسة.' },
    { q: 'The reaction ______ the load and stops the member from moving.', opts: ['doubles', 'counteracts', 'ignores', 'twists'], a: 1, why: 'counteract = تعاكس.' },
    { q: 'When loads and reactions are equal, the member is in ______.', opts: ['tension', 'equilibrium', 'torsion', 'failure'], a: 1, why: 'equilibrium = اتزان.' },
    { q: 'Structures whose unknown reactions can be found using equilibrium equations alone are ______.', opts: ['pin-jointed', 'statically determinate', 'trusses', 'slender'], a: 1, why: 'معادلات الاتزان وحدها تكفي لإيجاد ردود الأفعال.' },
    { q: 'A resultant force equals ______.', opts: ['the smallest force', 'all component forces together', 'gravity only', 'the reaction only'], a: 1, why: 'resultant = محصلة كل القوى.' },
    { q: 'Gravity acts ______.', opts: ['horizontally', 'vertically downwards', 'upwards', 'in circles'], a: 1, why: 'الجاذبية عمودية لتحت.' },
    { q: 'Engineers assume gravity acts on one imaginary point called the ______.', opts: ['neutral axis', 'centre of gravity', 'pin joint', 'fulcrum only'], a: 1, why: 'centre of gravity = مركز الجاذبية.' },
    { q: 'The centre of gravity of an object may be ______ its cross-sectional area.', opts: ['only inside', 'inside or outside', 'never inside', 'always at the top'], a: 1, why: 'حسب الشكل: ممكن داخل أو برّا (زي الحلقة).' },
    { q: 'A lattice is a frame shape often made of many ______.', opts: ['squares', 'triangles', 'circles', 'arches'], a: 1, why: 'المثلثات = lattice.' },
    { q: 'Triangles are used because they are ______.', opts: ['cheap', 'stiff', 'flexible', 'light only'], a: 1, why: 'stiff = بتقاوم التشوّه.' },
    { q: 'To brace a structure means to ______ it.', opts: ['weaken', 'stiffen', 'paint', 'load'], a: 1, why: 'brace = stiffen = تصليب.' },
    { q: 'A joint that flexes is a ______.', opts: ['rigid joint', 'pin joint', 'weld', 'moment connection'], a: 1, why: 'pin joint = مفصلية تدور.' },
    { q: 'A truss is a lattice that is entirely ______.', opts: ['welded', 'pin-jointed', 'rigid', 'concrete'], a: 1, why: 'truss = شبكة مفصلية مدعّمة.' },
    { q: 'In a truss, ties resist ______.', opts: ['compression', 'tension', 'torsion', 'shear'], a: 1, why: 'tie = عضو شد.' },
    { q: 'In a truss, struts resist ______.', opts: ['tension', 'compression', 'bending', 'twisting'], a: 1, why: 'strut = عضو ضغط.' },
    { q: 'A rigid joint is also called a ______.', opts: ['pin joint', 'moment connection', 'cross member', 'tie'], a: 1, why: 'moment connection = وصلة صلبة، غالبًا ملحومة.' }
  ],
  exam: [
    { q: 'A reaction is ______ to the load and acts in the ______ direction.', opts: ['equal / opposite', 'double / same', 'equal / same', 'half / opposite'], a: 0 },
    { q: 'Equilibrium means the member ______.', opts: ['moves slowly', 'does not move', 'deforms', 'buckles'], a: 1 },
    { q: 'For a statically determinate structure, the equilibrium equations ______ to solve the unknown reactions.', opts: ['never apply', 'are sufficient', 'always require deformation data', 'are not needed'], a: 1 },
    { q: 'The resultant is a force equal to ______.', opts: ['gravity', 'all component forces together', 'the reaction', 'zero always'], a: 1 },
    { q: 'The centre of gravity is ______.', opts: ['always inside the object', 'an imaginary point where weight is assumed to act', 'a type of joint', 'a load'], a: 1 },
    { q: 'For a ring-shaped object, the centre of gravity is ______.', opts: ['in the material', 'outside the material', 'at the edge', 'impossible'], a: 1 },
    { q: 'A frame is made of relatively ______ members.', opts: ['thick', 'thin', 'liquid', 'short only'], a: 1 },
    { q: 'A lattice usually contains many ______.', opts: ['circles', 'triangles', 'squares', 'arches'], a: 1 },
    { q: 'Triangles strongly resist ______.', opts: ['gravity', 'deformation', 'welding', 'reaction'], a: 1 },
    { q: 'Pin joints ______.', opts: ['do not flex', 'flex', 'are welded', 'resist compression'], a: 1 },
    { q: 'Trusses need ______ to stiffen them.', opts: ['welds', 'cross members', 'paint', 'ties only'], a: 1 },
    { q: 'Ties resist tension; struts resist ______.', opts: ['tension', 'compression', 'shear', 'torsion'], a: 1 },
    { q: 'A rigid joint is often securely joined by ______.', opts: ['pins', 'welds', 'ropes', 'hinges'], a: 1 },
    { q: 'Another name for a rigid joint is ______.', opts: ['pin joint', 'moment connection', 'lattice', 'brace'], a: 1 }
  ]
};
