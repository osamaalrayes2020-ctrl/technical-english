/* Unit 6: Dimensions of circles — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u6circ = {
  id: 'u6circ', unit: 'Unit 6', title: 'Dimensions of Circles', arTitle: 'أبعاد الدوائر',
  intro: {
    ar: 'مهندسة بتدرّب موظفي مبيعات بشركة كاوتشوك: حرف الكاوتشوك الخارجي دايرة، ولما يتكبّس عالأرض بيتشوّه — القوس (arc) بيصير وتر (chord). وأبعاد المواسير إلها مصطلحاتها: القطر الداخلي (ID / bore)، القطر الخارجي (OD)، أعلى نقطة خارجية (crown)، وأدنى نقطة داخلية (invert).',
    audio: 'audio/u6circ_intro.mp3'
  },
  sections: [
    {
      id: 'circdim', title: 'A. Key dimensions of circles', arTitle: 'أبعاد الدوائر الأساسية', poster: 'circleparts',
      paras: [
        {
          en: 'The outside edge of a tyre forms a circle. The outer circle in the diagram is the outside of the tyre, and the inner circle — the circle with the smaller diameter — represents both the inside of the tyre and the outside of the wheel.',
          ar: 'الحرف الخارجي للكاوتشوك بيشكّل دايرة. الدايرة الخارجية بالرسم هي خارج الكاوتشوك، والدايرة الداخلية — اللي قطرها (diameter) أصغر — بتمثّل داخل الكاوتشوك وخارج الجنط (wheel) بنفس الوقت.',
          simple: 'دائرتين بنفس المركز: الكبيرة = ظهر الكاوتشوك، الصغيرة = الجنط.',
          audio: 'audio/u6circ_s01.mp3',
          keys: ['outside edge', 'circle', 'outer circle', 'inner circle', 'smaller diameter', 'wheel']
        },
        {
          en: 'But when a tyre is fitted to a vehicle, it is compressed against the road surface. That means its geometry changes. So while the wheel — the inner circle — obviously remains round, the circumference of the tyre — the outer circle — changes shape. It deforms.',
          ar: 'بس لما يتركّب الكاوتشوك عالسيارة، بينكبس (compressed) على سطح الطريق — يعني هندسته (geometry) بتتغيّر. فبينما الجنط — الدايرة الداخلية — بيظل مدوّر طبعًا، محيط (circumference) الكاوتشوك — الدايرة الخارجية — بيغيّر شكله: بيتشوّه (deforms).',
          simple: 'الجنط بيظل دايرة مثالية؛ الكاوتشوك من تحت بيتبسّط مع الأرض.',
          audio: 'audio/u6circ_s02.mp3',
          keys: ['fitted', 'compressed', 'road surface', 'geometry', 'circumference', 'changes shape', 'deforms']
        },
        {
          en: 'Before deformation, this part of the tyre forms an arc of the circle, between points A and B — it is not a straight line, it is a curved line. But after deformation, it is no longer a curve: the tyre becomes deformed between points A and B. It becomes a chord of the same circle, forming a straight line between A and B. However, the length of a chord and the length of an arc, between the same two points on a circle, are different. So the design of the tyre has to allow for this change in shape — from a rounded edge to a straight edge.',
          ar: 'قبل التشوّه، هاد الجزء من الكاوتشوك بيشكّل قوس (arc) من الدايرة بين نقطتين A وB — يعني مش خط مستقيم، خط منحني (curved). بس بعد التشوّه ما عاد قوس: الكاوتشوك بيتشوّه بين A وB وبيصير وتر (chord) من نفس الدايرة — خط مستقيم بين النقطتين. وطول الوتر وطول القوس بين نفس النقطتين مختلفان. فتصميم الكاوتشوك لازم يراعي (allow for) هاد التغيّر بالشكل — من حرف مدوّر لحرف مستقيم.',
          simple: 'القوس أطول من الوتر لنفس النقطتين — والمصمّم لازم يحسبها.',
          audio: 'audio/u6circ_s03.mp3',
          keys: ['arc', 'curved line', 'chord', 'straight line', 'different lengths', 'allow for', 'rounded edge']
        }
      ]
    },
    {
      id: 'pipe', title: 'B. Pipe dimensions', arTitle: 'أبعاد المواسير', poster: 'pipedim',
      paras: [
        {
          en: 'Specific terms are used to describe the circular dimensions of pipes. The width of the inside of a pipe is called the inside diameter (ID). It can also be called the bore. The outside width is called the outside diameter (OD). When pipes are laid horizontally, the top of the outside of the pipe is called the crown, and the bottom of the inside of the pipe is called the invert.',
          ar: 'مصطلحات محددة بتتوصّف فيها أبعاد المواسير الدائرية. عرض الماسورة من جوا اسمه القطر الداخلي (inside diameter - ID)، وكمان اسمه التجويف (bore). والعرض الخارجي اسمه القطر الخارجي (outside diameter - OD). ولما تتمدّ المواسير أفقيًا (horizontally)، أعلى نقطة بخارج الماسورة اسمها التاج (crown)، وأدنى نقطة بداخلها اسمها العكس (invert).',
          simple: 'ID = bore من جوا، OD من برا. crown فوق برا، invert تحت جوا.',
          audio: 'audio/u6circ_s04.mp3',
          keys: ['inside diameter (ID)', 'bore', 'outside diameter (OD)', 'laid horizontally', 'crown', 'invert']
        }
      ]
    }
  ],
  examples: [
    { title: 'كم بتقطع السيارة بلفّة عجلة؟', ar: 'كل لفّة كاملة للعجلة، السيارة بتقطع مسافة = محيط (circumference) الكاوتشوك، مش نصف القطر ولا القطر. عشان هيك العدادات بتحسب السرعة من دوران العجلات: عدد اللفات × المحيط.', sol: 'لفّة كاملة = circumference', audio: 'audio/u6circ_ex1.mp3' },
    { title: 'قطر ولا نصف قطر؟', ar: 'لما بتقيس من مركز الجنط لحرف الكاوتشوك الخارجي، هاد نصف القطر (radius) مش القطر. القطر (diameter) بيمرّ بالمركز وبيوصل حرف لحرف. غلطة شائعة بالامتحانات.', sol: 'من المركز للحرف = radius', audio: 'audio/u6circ_ex2.mp3' },
    { title: 'منعطف الشارع', ar: 'منعطف شارع سريع نصف قطره ثابت (constant radius): حرف الشارع الداخلي والخارجي أقواس (arcs) لدائرتين متحدتي المركز (concentric) — نفس المركز بس أنصاف أقطار مختلفة. مش أوتار (chords) لأنو الشارع منحني.', sol: 'حرفين = arcs لدائرتين concentric', audio: 'audio/u6circ_ex3.mp3' },
    { title: 'حساب OD من جوا', ar: 'المسافة من الـ invert لـ crown زائد سماكة الجدار بقاع الماسورة = القطر الخارجي (OD) مش الداخلي: invert أدنى نقطة داخلية وcrown أعلى نقطة خارجية، والجدار تحت بيكمّل الفرق. والـ invert بلمس المي الجارية، أما الـ crown فعالوجه الخارجي فمستحيل يلمسها.', sol: 'invert→crown + سماكة = OD', audio: 'audio/u6circ_ex4.mp3' }
  ],
  terms: [
    ['diameter', 'قطر', 'عرض الدايرة عبر المركز'], ['radius', 'نصف القطر', 'من المركز للحرف'],
    ['circumference', 'محيط', 'طول حرف الدايرة'], ['deforms', 'يتشوّه', 'يتغيّر شكله'],
    ['chord', 'وتر', 'خط مستقيم بين نقطتين عالدايرة'], ['arc', 'قوس', 'جزء منحني من الدايرة'],
    ['bore', 'تجويف', 'القطر الداخلي للماسورة'], ['crown', 'تاج', 'أعلى نقطة خارجية'],
    ['invert', 'عكس', 'أدنى نقطة داخلية'], ['concentric', 'متحد المركز', 'دوائر بنفس المركز'],
    ['curved', 'منحني', 'مش مستقيم'], ['constant', 'ثابت', 'لا يتغيّر'],
    ['inside diameter (ID)', 'القطر الداخلي', 'عرض الماسورة من جوا'], ['outside diameter (OD)', 'القطر الخارجي', 'العرض الكلي من برا'],
    ['tyre', 'كاوتشوك', 'إطار العجلة'], ['wheel', 'جنط/عجلة', 'الدايرة الداخلية'],
    ['fitted', 'مركَّب', 'منصَّب عالسيارة'], ['compressed', 'مضغوط/منكبس', 'مكبوس عالأرض'],
    ['road surface', 'سطح الطريق', 'الأرض'], ['geometry', 'هندسة/شكل', 'الأبعاد والشكل'],
    ['allow for', 'يراعي/يحسب حساب', 'يأخذ بالحسبان'], ['edge', 'حرف', 'طرف الشكل'],
    ['centre', 'مركز', 'نقطة الوسط'], ['laid horizontally', 'ممدودة أفقيًا', 'موضوعة بالعرض'],
    ['external', 'خارجي', 'عالوجه البرّاني'], ['internal', 'داخلي', 'من جوا'],
    ['wall thickness', 'سماكة الجدار', 'سماكة جدار الماسورة'], ['in contact with', 'على تماس مع', 'ملاصق لـ'],
    ['deformation', 'تشوّه', 'تغيّر الشكل'], ['straight line', 'خط مستقيم', 'بدون انحناء']
  ],
  questions: [
    { q: 'The outside edge of a tyre forms a ______.', opts: ['chord', 'circle', 'square', 'pipe'], a: 1, why: 'دايرة.' },
    { q: 'The inner circle represents the outside of the ______.', opts: ['tyre', 'road', 'wheel', 'arc'], a: 2, why: 'الجنط.' },
    { q: 'A fitted tyre is ______ against the road surface.', opts: ['compressed', 'painted', 'welded', 'frozen'], a: 0, why: 'منكبس.' },
    { q: 'The circumference of the tyre changes shape: it ______.', opts: ['shines', 'deforms', 'floats', 'vanishes'], a: 1, why: 'بيتشوّه.' },
    { q: 'Before deformation, the contact part of the tyre is an ______ of the circle.', opts: ['arc', 'invert', 'axis', 'angle'], a: 0, why: 'قوس.' },
    { q: 'After deformation, the tyre becomes a ______ of the same circle.', opts: ['chord', 'crown', 'radius', 'spiral'], a: 0, why: 'وتر مستقيم.' },
    { q: 'An arc is a ______ line.', opts: ['straight', 'curved', 'broken', 'parallel'], a: 1, why: 'منحني.' },
    { q: 'Between the same two points, a chord and an arc have ______ lengths.', opts: ['equal', 'different', 'zero', 'double'], a: 1, why: 'القوس أطول.' },
    { q: 'In the ideal no-slip circle model, the distance in one turn equals the tyre\'s ______.', opts: ['radius', 'circumference', 'bore', 'chord'], a: 1, why: 'المحيط.' },
    { q: 'The ______ is measured from the centre to the outside edge.', opts: ['diameter', 'radius', 'chord', 'crown'], a: 1, why: 'نصف القطر.' },
    { q: 'A constant-radius curve: road edges follow ______ of a circle.', opts: ['chords', 'arcs', 'tangents', 'spokes'], a: 1, why: 'أقواس.' },
    { q: 'Two circles with the same centre are ______.', opts: ['concentric', 'identical', 'deformed', 'parallel'], a: 0, why: 'متحدة المركز.' },
    { q: 'The inside diameter of a pipe can also be called the ______.', opts: ['crown', 'bore', 'invert', 'wall'], a: 1, why: 'التجويف.' },
    { q: 'The outside width of a pipe is the ______ diameter.', opts: ['inside', 'outside', 'mean', 'true'], a: 1, why: 'OD.' },
    { q: 'The top of the outside of a horizontal pipe is the ______.', opts: ['invert', 'crown', 'bore', 'chord'], a: 1, why: 'التاج.' },
    { q: 'The bottom of the inside of a horizontal pipe is the ______.', opts: ['crown', 'arc', 'invert', 'rim'], a: 2, why: 'العكس.' },
    { q: "In this lesson's diagram, which named point is on the outside of the pipe?", opts: ['invert', 'crown', 'bore', 'inner wall'], a: 1, why: 'crown عالوجه الخارجي.' },
    { q: 'Wall thickness at the bottom + invert-to-crown distance = ______ diameter.', opts: ['inside', 'outside', 'zero', 'nominal'], a: 1, why: 'OD.' }
  ],
  exam: [
    { q: 'The diameter of a circle passes through its ______.', opts: ['centre', 'crown', 'edge only', 'chord'], a: 0 },
    { q: 'The radius is half the ______.', opts: ['circumference', 'diameter', 'arc', 'bore'], a: 1 },
    { q: 'A chord is a ______ line between two points on a circle.', opts: ['curved', 'straight', 'round', 'vertical'], a: 1 },
    { q: 'An arc follows the ______ of the circle.', opts: ['curve', 'centre', 'axis', 'flat'], a: 0 },
    { q: 'Deformed means changed in ______.', opts: ['color', 'shape', 'price', 'weight'], a: 1 },
    { q: 'Tyre design must allow for the change from a rounded to a ______ edge.', opts: ['soft', 'straight', 'sharp', 'wet'], a: 1 },
    { q: 'ID stands for ______ diameter.', opts: ['inside', 'outside', 'iron', 'ideal'], a: 0 },
    { q: 'OD stands for ______ diameter.', opts: ['oval', 'outside', 'original', 'open'], a: 1 },
    { q: 'The crown is on the ______ face of the pipe.', opts: ['internal', 'external', 'lower', 'wet'], a: 1 },
    { q: 'The invert is the lowest point of the ______ of the pipe.', opts: ['outside', 'inside', 'crown', 'joint'], a: 1 },
    { q: 'Concentric circles share the same ______.', opts: ['diameter', 'centre', 'length', 'material'], a: 1 },
    { q: 'A motorway curve of constant radius has edges that are ______.', opts: ['chords', 'arcs', 'zigzags', 'spirals'], a: 1 },
    { q: 'The bore is measured between the pipe ______.', opts: ['walls', 'ends', 'valves', 'joints'], a: 0 }
  ]
};
