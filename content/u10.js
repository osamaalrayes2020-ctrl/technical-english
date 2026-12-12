/* Unit 10: Measurable parameters — Dr. Jawdat Abu Taha, Technical English, IUG */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS.u10 = {
  id: 'u10', unit: 'Unit 10', title: 'Measurable Parameters', arTitle: 'المعطيات القابلة للقياس',
  intro: {
    ar: 'كيف نقيس أداء شبكة كهرباء أو أي نظام؟ هالوحدة بتشرح التزويد (supply) والطلب (demand) والسعة (capacity)، معدل الاستهلاك (rate) والذروة (peak) والتقلب (fluctuation)، ثم المدخل (input) والمخرج (output) والكفاءة (efficiency) والخسارة (loss) والفائض (surplus) — بأمثلة من شبكة الكهرباء والخلايا الشمسية.',
    audio: 'audio/u10_intro.mp3'
  },
  sections: [
    {
      id: 'supply', title: 'A. Supply, demand and capacity', arTitle: 'التزويد والطلب والسعة', poster: 'demandcurve',
      paras: [
        {
          en: 'Calculating the capacity of an electricity grid — the amount of energy it needs to supply to users — might seem simple. Just add up the power supplied over a given period of time to give the total amount consumed by users. Then, divide the cumulative amount of power used during the whole period by the number of hours in the period. The result is an average level of consumption per hour. But there is one problem with this method — and it is a major one.',
          ar: 'حساب سعة (capacity) شبكة الكهرباء — كمية الطاقة اللي لازم تزوّدها (supply) للمستخدمين — ممكن يبدو بسيطًا. بس اجمع القدرة المزوّدة خلال فترة زمنية معطاة (period) لتطلع الكمية الكلية المستهلَكة (consumed) من المستخدمين، وبعدين اقسم الكمية التراكمية (cumulative) من القدرة المستخدمة خلال الفترة كلها على عدد ساعاتها. النتيجة متوسط (average) مستوى الاستهلاك (consumption) بالساعة. بس في مشكلة بهالطريقة — ومشكلة كبيرة.',
          simple: 'المتوسط = الكمية التراكمية ÷ الساعات. بس انتبه: المتوسط بيخفي الذروة — وهي المشكلة الجاية.',
          audio: 'audio/u10_s01.mp3',
          keys: ['capacity', 'supply', 'period', 'consumed', 'cumulative', 'average', 'consumption']
        },
        {
          en: 'The rate of power consumption — the amount being consumed at a particular moment — is not constant. People use more power at certain times of day, and less at other times, which means that demand for power fluctuates significantly. Generally, it rises to a maximum in the evening (peak demand is at evening mealtimes), and falls to its lowest levels during the night. These fluctuations are so big that at peak times consumption can be twice as high as it is during off-peak times. Clearly, the grid needs sufficient capacity to meet demand when consumption peaks. But since each peak is brief, the grid will only run to capacity — at or close to its maximum capability — for a few moments each day. This means, most of the time, it has significant spare capacity.',
          ar: 'معدل (rate) استهلاك القدرة — الكمية المستهلَكة بلحظة معينة — مش ثابت (constant). الناس بتستخدم كهربا أكثر بأوقات معينة من النهار وأقل بأوقات تانية، يعني الطلب (demand) على القدرة بيتقلب (fluctuates) بشكل كبير. عمومًا بيوصل أعلى مستوى بالمسا (ذروة الطلب peak demand وقت العشا)، وبينزل لأدنى مستوياته بالليل. التقلبات (fluctuations) كبيرة لدرجة إنو الاستهلاك بأوقات الذروة (peak times) ممكن يكون ضعف أوقات الركود (off-peak). واضح إنو الشبكة لازم يكون إلها سعة كافية لتلبية الطلب (meet demand) لما الاستهلاك يبلّش ذروته (peaks). بس لأنو كل ذروة قصيرة، الشبكة بتشتغل بكامل سعتها (run to capacity) — عند أو قريب من أقصى قدرة إلها — لحظات قليلة باليوم. يعني أغلب الوقت عندها سعة فائضة (spare capacity) كبيرة.',
          simple: 'الطلب بيتذبذب: قمة بالمسا (peak)، قعر بالليل (off-peak). الشبكة لازم تغطي القمة — فأغلب اليوم عندها سعة فاضية (spare capacity).',
          audio: 'audio/u10_s02.mp3',
          keys: ['rate', 'constant', 'demand', 'fluctuates', 'peak demand', 'off-peak', 'meet demand', 'run to capacity', 'spare capacity']
        }
      ]
    },
    {
      id: 'efficiency', title: 'B. Input, output and efficiency', arTitle: 'المدخل والمخرج والكفاءة', poster: 'efficiency',
      paras: [
        {
          en: 'Power lines and transformers are relatively inefficient, wasting energy — mainly by giving off heat. As a result, there is a difference between input — the amount of energy put into the grid by power stations — and output — the amount used by consumers. On a typical grid, the difference between input and output is about 7% — there is a 7% energy loss. But if electricity is generated at the place where it is consumed, and not transmitted through long-distance power lines, this loss can be avoided. Consequently, locally produced electricity is more efficient than grid-supplied power, as there is a gain in efficiency of around 7%.',
          ar: 'خطوط الكهرباء والمحولات غير كفوءة نسبيًا (inefficient): بتضيّع طاقة — أساسًا بإطلاق حرارة (giving off heat). نتيجة لهايك، في فرق بين المدخل (input) — كمية الطاقة المحطوطة بالشبكة من محطات التوليد — والمخرج (output) — الكمية المستخدمة من المستهلكين. بشبكة نموذجية، الفرق بين المدخل والمخرج حوالي 7% — يعني خسارة (loss) طاقة 7%. بس إذا الكهربا اتولّدت بنفس مكان استهلاكها، وما اتنقلت بخطوط بعيدة، هالخسارة بين avoided (بتتجنّب). بالنتيجة، الكهربا المنتَجة محليًا أكفأ (more efficient) من كهربا الشبكة، لأنو فيها ربح (gain) كفاءة حوالي 7%.',
          simple: 'input = اللي دخل الشبكة، output = اللي وصلك. الفرق ~7% طار حرارة بالخطوط. توليد محلي = بتوفر الـ 7%.',
          audio: 'audio/u10_s03.mp3',
          keys: ['inefficient', 'giving off heat', 'input', 'output', 'loss', 'avoided', 'efficient', 'gain']
        },
        {
          en: 'One way to produce power locally is with photovoltaics (PVs) — often called solar panels. However, many PV installations are still connected to the electricity grid. This means that when there is surplus power — when electricity is being produced by the solar panels faster than it is needed in the home — it is fed into the grid. If consumption exceeds production — if electricity is being used in the home faster than the solar panels can produce it — then power is taken from the grid. Homes with low consumption may therefore become net producers of power, producing more electricity than they consume.',
          ar: 'طريقة لإنتاج كهربا محليًا هي الخلايا الضوئية (photovoltaics - PVs) — وبتتسمّى غالبًا ألواح شمسية (solar panels). بس كتير من تركيبات الـ PV بتضلّ موصولة بشبكة الكهرباء. يعني لما يكون في فائض (surplus) قدرة — لما الألواح تنتج أسرع من حاجة البيت — بتتغذّى (fed into) بالشبكة. وإذا الاستهلاك تجاوز (exceeds) الإنتاج — البيت بيستخدم أسرع مما الألواح بتنتج — بتتسحب القدرة من الشبكة (taken from). بيوت استهلاكها واطي ممكن تصير منتِجة صافية (net producers): بتنتج كهربا أكثر مما تستهلك.',
          simple: 'ظهر وشمس: الفائض يروح للشبكة. ليل أو غيم: بتسحب من الشبكة. بيت اقتصادي ممكن يطلع net producer — عداده بيعدّ للوراء.',
          audio: 'audio/u10_s04.mp3',
          keys: ['photovoltaics (PVs)', 'solar panels', 'surplus', 'fed into', 'exceeds', 'taken from', 'net producers']
        }
      ]
    }
  ],
  examples: [
    { title: 'ذروة العشا بالشبكة', ar: 'الساعة 7 المسا: الكل بيطبخ والسخانات شغالة — peak demand. الساعة 3 بالليل: off-peak، الطلب بالقعر. شركة الكهرباء لازم تجهّز مولدات تغطي الذروة، مع إنو الذروة دقايق — فأغلب اليوم في spare capacity واقفة.', sol: 'السعة بتتبنى على الذروة مش على المتوسط', audio: 'audio/u10_ex1.mp3' },
    { title: 'مولد الحي وكامل سعته', ar: 'لما يشتغل مولد الحي بأقصى قدرته بوقت الضغط، منقول running to capacity. إذا طلعت فوق هيك بيفصل. والفرق بين اللي بيقدر يعطيه واللي عم يعطيه فعلًا = spare capacity.', sol: 'capacity = أقصى قدرة · spare = الفائض الجاهز', audio: 'audio/u10_ex2.mp3' },
    { title: 'وين راحت الـ 7%؟', ar: 'محطة التوليد حطّت 100 وحدة بالشبكة (input)، بيتك وصله 93 (output). السبعة ضاعوا حرارة بخطوط النقل والمحولات — loss. عشان هيك لوحة شمسية على سطحك أكفأ: التوليد بمكان الاستهلاك = صفر نقل، وربح كفاءة ~7%.', sol: 'input − output = loss (حرارة)', audio: 'audio/u10_ex3.mp3' },
    { title: 'بيت بيبيع كهربا', ar: 'الضهر: ألواح السطح بتنتج أسرع من استهلاك البيت — surplus ينغذّى للشبكة (fed into). بالليل: الاستهلاك بيتجاوز الإنتاج (exceeds) — بتسحب من الشبكة. إذا استهلاكك واطي، بنهاية الشهر ممكن تكون net producer: أعطيت أكثر مما أخذت.', sol: 'فائض = بيع · عجز = سحب · net = الصافي', audio: 'audio/u10_ex4.mp3' }
  ],
  terms: [
    ['capacity', 'سعة', 'أقصى قدرة إنتاج/تزويد'], ['supply', 'تزويد', 'كمية الطاقة المعطاة'],
    ['demand', 'الطلب', 'كمية الطاقة المطلوبة'], ['consumption', 'استهلاك', 'كمية مستخدمة'],
    ['consumed', 'مستهلَك', 'ما تم استهلاكه'], ['rate', 'معدل', 'الكمية بلحظة معينة'],
    ['constant', 'ثابت', 'لا يتغير مع الوقت'], ['period', 'فترة', 'مدة زمنية'],
    ['cumulative', 'تراكمي', 'مجموع متراكم'], ['average', 'متوسط', 'القيمة الوسطية'],
    ['averaged out', 'مُتوسَّط', 'موزّع بالتساوي عبر الوقت'], ['fluctuates', 'يتقلب', 'يرتفع وينخفض'],
    ['fluctuations', 'تقلبات', 'تذبذبات الطلب'], ['peak', 'ذروة', 'أعلى نقطة طلب'],
    ['off-peak', 'خارج الذروة', 'أوقات الطلب الواطي'], ['meet demand', 'يلبّي الطلب', 'يغطي المطلوب'],
    ['run to capacity', 'يشتغل بكامل سعته', 'عند أقصى قدرة'], ['spare capacity', 'سعة فائضة', 'قدرة احتياطية غير مستخدمة'],
    ['input', 'مدخل', 'طاقة تدخل النظام'], ['output', 'مخرج', 'طاقة تصل المستخدم'],
    ['efficient', 'كفوء', 'قليل الهدر'], ['inefficient', 'غير كفوء', 'كثير الهدر'],
    ['efficiency', 'كفاءة', 'نسبة المخرج للمدخل'], ['loss', 'خسارة', 'طاقة ضائعة (حرارة)'],
    ['gain', 'ربح', 'زيادة بالكفاءة'], ['surplus', 'فائض', 'إنتاج فوق الحاجة'],
    ['exceeds', 'يتجاوز', 'أكبر من'], ['fed into', 'يُغذَّى إلى', 'يدخل الفائض للشبكة'],
    ['taken from', 'يُسحب من', 'يؤخذ من الشبكة'], ['net', 'صافي', 'الرصيد بعد الطرح'],
    ['photovoltaics (PVs)', 'خلايا ضوئية', 'ألواح شمسية'], ['transformers', 'محولات', 'تغيّر الجهد'],
    ['net producer', 'منتِج صافي', 'ينتج أكثر مما يستهلك'], ['insufficient', 'غير كافٍ', 'أقل من المطلوب']
  ],
  questions: [
    { q: 'Capacity is the maximum power a grid can ______ to users.', opts: ['supply', 'sell', 'hide', 'waste'], a: 0, why: 'تزويد المستخدمين.' },
    { q: 'The cumulative amount divided by hours gives the ______ consumption.', opts: ['peak', 'average', 'zero', 'double'], a: 1, why: 'المتوسط بالساعة.' },
    { q: 'The rate of consumption is the amount consumed at a particular ______.', opts: ['place', 'moment', 'price', 'voltage'], a: 1, why: 'معدل لحظي.' },
    { q: 'Consumption is not ______; it changes all the time.', opts: ['constant', 'measured', 'paid', 'lost'], a: 0, why: 'بيتقلب.' },
    { q: 'Peak demand usually happens in the ______.', opts: ['morning', 'evening', 'night', 'afternoon only'], a: 1, why: 'وقت العشا.' },
    { q: 'At peak times, consumption can be ______ as high as off-peak.', opts: ['half', 'twice', 'ten times', 'never'], a: 1, why: 'الضعف تقريبًا.' },
    { q: 'The grid runs to capacity only for a few ______ each day.', opts: ['hours', 'moments', 'weeks', 'months'], a: 1, why: 'الذروة قصيرة.' },
    { q: 'Most of the time, the grid has significant ______ capacity.', opts: ['lost', 'spare', 'zero', 'negative'], a: 1, why: 'سعة فائضة.' },
    { q: 'Power lines waste energy mainly by giving off ______.', opts: ['light', 'heat', 'sound', 'water'], a: 1, why: 'حرارة.' },
    { q: 'Input is the energy put into the grid by ______.', opts: ['consumers', 'power stations', 'batteries only', 'homes'], a: 1, why: 'محطات التوليد.' },
    { q: 'On a typical grid, the energy loss is about ______.', opts: ['70%', '7%', '0.7%', '50%'], a: 1, why: 'فرق المدخل-المخرج.' },
    { q: 'Locally produced electricity avoids the ______ loss.', opts: ['7%', '100%', 'peak', 'solar'], a: 0, why: 'بدون نقل بعيد.' },
    { q: 'PVs are often called ______ panels.', opts: ['wind', 'solar', 'glass', 'roof'], a: 1, why: 'خلايا ضوئية.' },
    { q: 'Surplus power is ______ the grid.', opts: ['fed into', 'taken from', 'hidden from', 'burned by'], a: 0, why: 'الفائض ينغذّى للشبكة.' },
    { q: 'If consumption exceeds production, power is ______ the grid.', opts: ['fed into', 'taken from', 'lost in', 'sold to'], a: 1, why: 'بتسحب منها.' },
    { q: 'A net producer produces ______ than it consumes.', opts: ['less', 'more', 'nothing', 'exactly'], a: 1, why: 'صافي إنتاج موجب.' },
    { q: 'Demand for power ______ significantly during the day.', opts: ['fluctuates', 'freezes', 'disappears', 'doubles always'], a: 0, why: 'بيتقلب صعودًا وهبوطًا.' },
    { q: 'Water consumption in the plant graph fluctuated between 1 and ______ liters per second.', opts: ['4', '7', '9', '2'], a: 1, why: 'من تمرين 10.2: 1-7.' }
  ],
  exam: [
    { q: 'Supply = energy given; demand = energy ______.', opts: ['wasted', 'needed', 'sold', 'stored'], a: 1 },
    { q: 'Cumulative means added up over the whole ______.', opts: ['period', 'peak', 'grid', 'hour only'], a: 0 },
    { q: 'Average consumption = cumulative amount ÷ number of ______.', opts: ['users', 'hours', 'peaks', 'cables'], a: 1 },
    { q: 'Rate = amount consumed at a particular ______.', opts: ['place', 'moment', 'price', 'season'], a: 1 },
    { q: 'Peak demand is at evening ______.', opts: ['mealtimes', 'midnight', 'dawn', 'work start'], a: 0 },
    { q: 'Which demand level is associated with off-peak hours in the example?', opts: ['the peak', 'lower than the peak', 'always zero', 'above capacity'], a: 1 },
    { q: 'To meet demand means to ______ it.', opts: ['reduce', 'satisfy', 'ignore', 'double'], a: 1 },
    { q: 'Spare capacity = capability that is ______ used most of the time.', opts: ['always', 'not', 'fully', 'barely ever'], a: 1 },
    { q: 'Input − output = energy ______.', opts: ['gain', 'loss', 'peak', 'surplus'], a: 1 },
    { q: 'Surplus power from PVs is fed ______ the grid.', opts: ['into', 'from', 'over', 'under'], a: 0 },
    { q: 'Exceeds means goes ______.', opts: ['below', 'beyond', 'equal to', 'against'], a: 1 },
    { q: 'Local generation gives a gain in ______ of about 7%.', opts: ['price', 'efficiency', 'weight', 'size'], a: 1 },
    { q: 'A net producer produces more electricity than it ______.', opts: ['sells', 'consumes', 'wastes', 'stores'], a: 1 }
  ]
};
