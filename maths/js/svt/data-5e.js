/* SVT, 5e (2e année moyenne) : digestion, respiration et circulation, nutrition des plantes. */
(window.SVT_DATA = window.SVT_DATA || {})['5e'] = {
  courses: [
    { id: '5e-svt-digestion', icon: '🧪', t: ['Digestion et absorption', 'الهضم والامتصاص'],
      i: ['Un morceau de pain devient énergie pour tes muscles. Comment l’appareil digestif transforme-t-il les aliments ?', 'قطعة خبز تصير طاقة لعضلاتك. كيف يحوّل الجهاز الهضمي الأطعمة ؟'],
      steps: [
        [['L’appareil digestif', 'الجهاز الهضمي'], ['Il comprend le tube digestif (bouche, œsophage, estomac, intestin grêle, gros intestin) et des glandes annexes : glandes salivaires, foie et pancréas, qui déversent leurs sucs dans le tube.', 'يتكوّن من الأنبوب الهضمي (الفم والمريء والمعدة والأمعاء الدقيقة والأمعاء الغليظة) ومن غدد ملحقة : الغدد اللعابية والكبد والبنكرياس التي تصبّ عصاراتها في الأنبوب.'],
          ['row', [['👄', 'bouche', 'الفم'], ['🥣', 'estomac', 'المعدة'], ['🌀', 'intestin grêle', 'الأمعاء الدقيقة'], ['🚽', 'gros intestin', 'الأمعاء الغليظة']]]],
        [['Digestion mécanique et chimique', 'الهضم الآلي والكيميائي'], ['La digestion <b>mécanique</b> découpe et broie les aliments (dents, mouvements de l’estomac). La digestion <b>chimique</b> les transforme grâce aux <b>enzymes</b> des sucs digestifs.', 'الهضم <b>الآلي</b> يقطّع الأطعمة ويطحنها (الأسنان وحركات المعدة). والهضم <b>الكيميائي</b> يحوّلها بفضل <b>الأنزيمات</b> الموجودة في العصارات الهاضمة.'],
          ['cols', ['Mécanique', 'آلي', [['mastication', 'المضغ'], ['brassage', 'المزج']]], ['Chimique', 'كيميائي', [['salive : amidon', 'اللعاب : النشا'], ['suc gastrique : protides', 'العصارة المعدية : البروتينات']]]]],
        [['Les enzymes digestives', 'الأنزيمات الهاضمة'], ['Chaque enzyme agit sur un seul type d’aliment : l’<b>amylase</b> salivaire transforme l’amidon en sucres simples ; la <b>pepsine</b> gastrique découpe les protéines ; les <b>lipases</b> digèrent les graisses. Elles agissent à une température proche de 37 °C.', 'كل أنزيم يؤثّر في نوع واحد من الأغذية : <b>الأميلاز</b> اللعابي يحوّل النشا إلى سكّريات بسيطة ؛ و<b>البيبسين</b> المعدي يقطّع البروتينات ؛ و<b>الليباز</b> يهضم الدهون. وتعمل في حرارة قريبة من 37 °C.']],
        [['Les aliments simplifiés', 'الأغذية المبسّطة'], ['La digestion transforme les aliments en <b>nutriments</b> : l’amidon donne le glucose, les protéines donnent des acides aminés, les graisses donnent des acides gras et du glycérol.', 'يحوّل الهضم الأغذية إلى <b>مغذّيات</b> : النشا يعطي الغلوكوز والبروتينات تعطي أحماضًا أمينية والدهون تعطي أحماضًا دهنية وغليسرولًا.'],
          ['row', [['🍞', 'amidon', 'النشا'], ['➡️', 'enzymes', 'أنزيمات'], ['🍬', 'glucose', 'الغلوكوز']]]],
        [['L’absorption intestinale', 'الامتصاص المعوي'], ['La paroi de l’intestin grêle forme des replis et des <b>villosités</b> qui augmentent la surface d’échange (environ 200 m²). Les nutriments passent dans le sang et la lymphe.', 'يشكّل جدار الأمعاء الدقيقة ثنايا و<b>زغابات</b> تزيد سطح التبادل (نحو 200 م²). وتنتقل المغذّيات إلى الدم واللمف.']],
      ],
      recap: [['La digestion transforme les aliments en nutriments solubles.', 'الهضم يحوّل الأغذية إلى مغذّيات ذائبة.'], ['Les enzymes sont spécifiques et agissent à 37 °C environ.', 'الأنزيمات نوعية وتعمل في نحو 37 °C.'], ['Amidon → glucose ; protéines → acides aminés.', 'النشا ← غلوكوز ؛ البروتينات ← أحماض أمينية.'], ['L’absorption se fait par les villosités de l’intestin grêle.', 'يتمّ الامتصاص عبر زغابات الأمعاء الدقيقة.']],
      quiz: [[['L’amylase salivaire digère…', 'الأميلاز اللعابي يهضم…'], [['l’amidon', 'النشا'], ['les graisses', 'الدهون']], 0], [['L’amidon est transformé en…', 'يتحوّل النشا إلى…'], [['glucose', 'غلوكوز'], ['acides aminés', 'أحماض أمينية']], 0], [['Les villosités servent à…', 'الزغابات تفيد في…'], [['augmenter la surface d’absorption', 'زيادة سطح الامتصاص'], ['broyer les aliments', 'طحن الأغذية']], 0]] },

    { id: '5e-svt-respiration-circ', icon: '🩸', t: ['Respiration et circulation', 'التنفّس والدورة الدموية'],
      i: ['À chaque inspiration, l’oxygène entre dans le corps. Comment arrive-t-il jusqu’aux muscles ?', 'مع كل شهيق يدخل الأكسجين الجسم. كيف يصل إلى العضلات ؟'],
      steps: [
        [['Les voies respiratoires', 'المسالك التنفّسية'], ['L’air passe par le nez, le pharynx, le larynx, la <b>trachée</b>, les bronches, puis atteint les poumons et leurs milliers d’<b>alvéoles</b> pulmonaires.', 'يمرّ الهواء عبر الأنف والبلعوم والحنجرة و<b>القصبة الهوائية</b> والقصبات ثم يصل إلى الرئتين وآلاف <b>الحويصلات</b> الرئوية.'],
          ['row', [['👃', 'nez', 'الأنف'], ['🌬️', 'trachée', 'القصبة الهوائية'], ['🫁', 'poumons', 'الرئتان']]]],
        [['Les échanges gazeux', 'التبادلات الغازية'], ['Dans les alvéoles, au contact des capillaires, le dioxygène passe de l’air vers le sang, et le dioxyde de carbone passe du sang vers l’air. La paroi est très fine et la surface totale d’environ 70 m².', 'في الحويصلات، عند تماسّها مع الشعيرات الدموية، ينتقل ثنائي الأكسجين من الهواء إلى الدم وينتقل ثنائي أكسيد الكربون من الدم إلى الهواء. والجدار رقيق جدًّا ومساحته الكلّية نحو 70 م².'],
          ['cols', ['Alvéole → sang', 'حويصلة ← دم', [['dioxygène O₂', 'ثنائي الأكسجين O₂']]], ['Sang → alvéole', 'دم ← حويصلة', [['dioxyde de carbone CO₂', 'ثنائي أكسيد الكربون CO₂']]]]],
        [['Les mouvements respiratoires', 'الحركات التنفّسية'], ['À l’inspiration, les côtes se soulèvent et le diaphragme s’abaisse : le volume du thorax augmente et l’air entre. À l’expiration, c’est l’inverse.', 'عند الشهيق تنفع الأضلاع ويهبط الحجاب الحاجز : فيزداد حجم الصدر ويدخل الهواء. وعند الزفير يحدث العكس.'],
          ['row', [['⬆️', 'inspiration', 'الشهيق'], ['⬇️', 'expiration', 'الزفير']]]],
        [['Le sang et le cœur', 'الدم والقلب'], ['Le sang contient des globules rouges (qui transportent le dioxygène grâce à l’hémoglobine), des globules blancs (défense), des plaquettes (coagulation) et du plasma. Le cœur a quatre cavités et assure une double circulation.', 'يحتوي الدم على كريات حمراء (تنقل الأكسجين بفضل الهيموغلوبين) وكريات بيضاء (دفاع) وصفيحات دموية (تخثّر) وبلازما. وللقلب أربع حجرات ويضمن دورة مزدوجة.'],
          ['bars', [['globules rouges', 'كريات حمراء', 5000, '#ef4444'], ['plaquettes', 'صفيحات', 250, '#f59e0b'], ['globules blancs', 'كريات بيضاء', 7, '#64748b']]]],
        [['Les deux circulations', 'الدورتان'], ['La <b>petite circulation</b> va du cœur aux poumons et revient : le sang se charge en O₂. La <b>grande circulation</b> va du cœur aux organes et revient : le sang livre O₂ et nutriments.', '<b>الدورة الصغرى</b> من القلب إلى الرئتين والعودة : يتشبّع الدم بـ O₂. و<b>الدورة الكبرى</b> من القلب إلى الأعضاء والعودة : يوصل الدم O₂ والمغذّيات.']],
      ],
      recap: [['Les échanges gazeux ont lieu dans les alvéoles pulmonaires.', 'التبادلات الغازية تحدث في الحويصلات الرئوية.'], ['À l’inspiration, le diaphragme s’abaisse et les côtes se soulèvent.', 'عند الشهيق يهبط الحجاب الحاجز وترتفع الأضلاع.'], ['Les globules rouges transportent le dioxygène.', 'الكريات الحمراء تنقل الأكسجين.'], ['Le cœur assure une double circulation.', 'القلب يضمن دورة مزدوجة.']],
      quiz: [[['Où se font les échanges gazeux ?', 'أين تحدث التبادلات الغازية ؟'], [['dans les alvéoles', 'في الحويصلات'], ['dans l’estomac', 'في المعدة']], 0], [['Qui transporte O₂ dans le sang ?', 'من ينقل O₂ في الدم ؟'], [['les globules rouges', 'الكريات الحمراء'], ['les plaquettes', 'الصفيحات']], 0], [['À l’inspiration, le diaphragme…', 'عند الشهيق الحجاب الحاجز…'], [['s’abaisse', 'يهبط'], ['monte', 'يرتفع']], 0]] },

    { id: '5e-svt-photosynthese', icon: '🌿', t: ['La nutrition des plantes vertes', 'تغذية النباتات الخضراء'],
      i: ['Une plante n’a pas de bouche. Pourtant elle grandit ! Comment fabrique-t-elle sa matière ?', 'ليس للنبتة فم. ومع ذلك تنمو ! كيف تصنع مادّتها ؟'],
      steps: [
        [['Une plante fabrique sa matière', 'النبتة تصنع مادّتها'], ['Les plantes vertes sont <b>autotrophes</b> : elles fabriquent leur matière organique à partir de matière minérale. Les animaux sont <b>hétérotrophes</b> : ils se nourrissent de matière organique déjà fabriquée.', 'النباتات الخضراء <b>ذاتية التغذية</b> : تصنع مادّتها العضوية من مادّة معدنية. والحيوانات <b>غيرية التغذية</b> : تتغذّى من مادّة عضوية جاهزة.']],
        [['La photosynthèse', 'التركيب الضوئي'], ['À la lumière, les feuilles vertes utilisent l’eau et les sels minéraux (pris par les racines) et le dioxyde de carbone (pris dans l’air) pour fabriquer des sucres et libérer du dioxygène. Elles contiennent de la <b>chlorophylle</b>.', 'في الضوء تستعمل الأوراق الخضراء الماء والأملاح المعدنية (تمتصّها الجذور) وثنائي أكسيد الكربون (من الهواء) لتصنع السكّريات وتطلق ثنائي الأكسجين. وهي تحتوي على <b>اليخضور</b>.'],
          ['row', [['☀️', 'lumière', 'ضوء'], ['🍃', 'chlorophylle', 'اليخضور'], ['🍬', 'sucres + O₂', 'سكّريات + O₂']]]],
        [['Bilan de la photosynthèse', 'حصيلة التركيب الضوئي'], ['CO₂ + eau → sucres + dioxygène, grâce à l’énergie lumineuse captée par la chlorophylle. L’amidon est la forme de réserve des sucres : on le détecte avec l’eau iodée.', 'CO₂ + ماء ← سكّريات + ثنائي الأكسجين، بفضل الطاقة الضوئية التي يلتقطها اليخضور. والنشا هو شكل تخزين السكّريات : ونكشف عنه بماء اليود.'],
          ['cols', ['Entre', 'يدخل', [['CO₂', 'CO₂'], ['eau', 'ماء'], ['lumière', 'ضوء']]], ['Sort', 'يخرج', [['sucres', 'سكّريات'], ['O₂', 'O₂']]]]],
        [['Mettre en évidence', 'إبراز العملية'], ['Une plante à l’obscurité ne fait pas d’amidon. Une feuille panachée (verte et blanche) ne fabrique de l’amidon que dans ses parties vertes. Une plante aquatique à la lumière dégage des bulles de dioxygène.', 'النبتة في الظلام لا تصنع النشا. والورقة المبرقشة (خضراء وبيضاء) لا تصنع النشا إلّا في أجزائها الخضراء. والنبتة المائية في الضوء تطلق فقاعات من الأكسجين.'],
          ['cols', ['Lumière', 'ضوء', [['amidon : oui', 'نشا : نعم'], ['bulles de O₂', 'فقاعات O₂']]], ['Obscurité', 'ظلام', [['amidon : non', 'نشا : لا'], ['pas de bulles', 'لا فقاعات']]]]],
        [['Importance pour la vie', 'أهمية التركيب الضوئي'], ['La photosynthèse est à la base de toutes les chaînes alimentaires et renouvelle l’oxygène de l’air. Les forêts et le phytoplancton jouent un rôle essentiel.', 'التركيب الضوئي أساس كل السلاسل الغذائية ويجدّد أكسجين الهواء. وللغابات والعوالق النباتية دور أساسي.']],
      ],
      recap: [['Les plantes vertes sont autotrophes.', 'النباتات الخضراء ذاتية التغذية.'], ['Photosynthèse : CO₂ + eau + lumière → sucres + O₂.', 'التركيب الضوئي : CO₂ + ماء + ضوء ← سكّريات + O₂.'], ['La chlorophylle capte la lumière.', 'اليخضور يلتقط الضوء.'], ['L’amidon est la réserve des plantes.', 'النشا مخزون النباتات.']],
      quiz: [[['Quel gaz est libéré par la photosynthèse ?', 'أيّ غاز يُطلقه التركيب الضوئي ؟'], [['le dioxygène', 'ثنائي الأكسجين'], ['le dioxyde de carbone', 'ثنائي أكسيد الكربون']], 0], [['Quel pigment capte la lumière ?', 'أيّ صباغ يلتقط الضوء ؟'], [['la chlorophylle', 'اليخضور'], ['l’hémoglobine', 'الهيموغلوبين']], 0], [['L’eau iodée détecte…', 'ماء اليود يكشف عن…'], [['l’amidon', 'النشا'], ['le sel', 'الملح']], 0]] },
  ],

  ex: [
    ['Digestion et circulation', 'الهضم والدورة الدموية', [
      ['Digestion', 'الهضم', [
        [['L’amylase salivaire agit sur…', 'الأميلاز اللعابي يؤثّر في…'], ['l’amidon', 'النشا'], [['les protéines', 'البروتينات'], ['les graisses', 'الدهون']], ['Elle transforme l’amidon en sucres simples.', 'يحوّل النشا إلى سكّريات بسيطة.']],
        [['Les protéines sont digérées en…', 'تُهضم البروتينات إلى…'], ['acides aminés', 'أحماض أمينية'], [['glucose', 'غلوكوز'], ['acides gras', 'أحماض دهنية']], ['La pepsine commence la digestion des protéines.', 'يبدأ البيبسين هضم البروتينات.']],
        [['L’amidon est digéré en…', 'يُهضم النشا إلى…'], ['glucose', 'غلوكوز'], [['acides aminés', 'أحماض أمينية'], ['glycérol', 'غليسرول']], ['Le glucose passe dans le sang.', 'ينتقل الغلوكوز إلى الدم.']],
        [['Où se fait surtout l’absorption des nutriments ?', 'أين يتمّ امتصاص المغذّيات أساسًا ؟'], ['intestin grêle', 'الأمعاء الدقيقة'], [['bouche', 'الفم'], ['œsophage', 'المريء'], ['estomac', 'المعدة']], ['Les villosités augmentent la surface d’échange.', 'الزغابات تزيد سطح التبادل.']],
        [['Les enzymes sont…', 'الأنزيمات…'], ['spécifiques d’un type d’aliment', 'نوعية لنوع من الأغذية'], [['actives à 100 °C', 'نشطة في 100 °C'], ['consommées à chaque réaction', 'تُستهلك في كل تفاعل']], ['Chaque enzyme agit sur une seule substance.', 'كل أنزيم يؤثّر في مادّة واحدة.']],
        [['Les glandes annexes de la digestion comprennent…', 'الغدد الملحقة بالهضم تشمل…'], ['le foie et le pancréas', 'الكبد والبنكرياس'], [['le cœur et le cerveau', 'القلب والدماغ'], ['les poumons', 'الرئتين']], ['Elles déversent leurs sucs dans le tube digestif.', 'تصبّ عصاراتها في الأنبوب الهضمي.']],
      ]],
      ['Respiration et sang', 'التنفّس والدم', [
        [['Les échanges gazeux se font dans…', 'تتمّ التبادلات الغازية في…'], ['les alvéoles pulmonaires', 'الحويصلات الرئوية'], [['la trachée', 'القصبة الهوائية'], ['les bronches', 'القصبات'], ['le nez', 'الأنف']], ['La paroi des alvéoles est très fine.', 'جدار الحويصلات رقيق جدًّا.']],
        [['À l’inspiration, le diaphragme…', 'عند الشهيق الحجاب الحاجز…'], ['s’abaisse', 'يهبط'], [['monte', 'يرتفع'], ['reste immobile', 'يبقى ثابتًا']], ['Le thorax augmente de volume.', 'يزداد حجم الصدر.']],
        [['Qui transporte le dioxygène dans le sang ?', 'من ينقل ثنائي الأكسجين في الدم ؟'], ['les globules rouges', 'الكريات الحمراء'], [['les globules blancs', 'الكريات البيضاء'], ['les plaquettes', 'الصفيحات']], ['Grâce à l’hémoglobine.', 'بفضل الهيموغلوبين.']],
        [['Les globules blancs servent à…', 'تفيد الكريات البيضاء في…'], ['défendre l’organisme', 'الدفاع عن الجسم'], [['transporter O₂', 'نقل O₂'], ['boucher les plaies', 'سدّ الجروح']], ['Ils détruisent les microbes.', 'تدمّر الجراثيم.']],
        [['Les plaquettes servent à…', 'تفيد الصفيحات في…'], ['la coagulation', 'التخثّر'], [['la digestion', 'الهضم'], ['la respiration', 'التنفّس']], ['Elles bouchent les blessures.', 'تسدّ الجروح.']],
        [['Le sang chargé en O₂ revient des poumons vers…', 'الدم المشبّع بـ O₂ يعود من الرئتين إلى…'], ['le cœur', 'القلب'], [['l’estomac', 'المعدة'], ['le cerveau directement', 'الدماغ مباشرة']], ['Puis le cœur l’envoie aux organes.', 'ثم يرسله القلب إلى الأعضاء.']],
      ]],
    ]],
    ['Nutrition des plantes', 'تغذية النباتات', [
      ['Photosynthèse', 'التركيب الضوئي', [
        [['Les plantes vertes sont…', 'النباتات الخضراء…'], ['autotrophes', 'ذاتية التغذية'], [['hétérotrophes', 'غيرية التغذية'], ['carnivores', 'آكلة لحم']], ['Elles fabriquent leur matière à partir de matière minérale.', 'تصنع مادّتها انطلاقًا من مادّة معدنية.']],
        [['Quel gaz la photosynthèse libère-t-elle ?', 'أيّ غاز يطلقه التركيب الضوئي ؟'], ['le dioxygène', 'ثنائي الأكسجين'], [['le dioxyde de carbone', 'ثنائي أكسيد الكربون'], ['l’azote', 'الآزوت']], ['Les plantes renouvellent l’oxygène.', 'تجدّد النباتات الأكسجين.']],
        [['Quel gaz la photosynthèse consomme-t-elle ?', 'أيّ غاز يستهلكه التركيب الضوئي ؟'], ['le dioxyde de carbone', 'ثنائي أكسيد الكربون'], [['le dioxygène', 'ثنائي الأكسجين'], ['l’hydrogène', 'الهيدروجين']], ['Le CO₂ est pris dans l’air.', 'يُؤخذ CO₂ من الهواء.']],
        [['Quel pigment capte l’énergie lumineuse ?', 'أيّ صباغ يلتقط الطاقة الضوئية ؟'], ['la chlorophylle', 'اليخضور'], [['l’hémoglobine', 'الهيموغلوبين'], ['la mélanine', 'الميلانين']], ['La chlorophylle rend les feuilles vertes.', 'اليخضور يجعل الأوراق خضراء.']],
        [['Comment détecte-t-on l’amidon ?', 'كيف نكشف عن النشا ؟'], ['avec l’eau iodée', 'بماء اليود'], [['avec l’eau de chaux', 'بماء الكلس'], ['avec du papier', 'بالورق']], ['Elle devient bleu-noir.', 'يصير لونه أزرق داكنًا.']],
        [['Une plante à l’obscurité…', 'نبتة في الظلام…'], ['ne fait pas de photosynthèse', 'لا تقوم بالتركيب الضوئي'], [['en fait plus', 'تقوم به أكثر'], ['change en animal', 'تتحوّل إلى حيوان']], ['La lumière est nécessaire.', 'الضوء ضروري.']],
      ]],
    ]],
  ],
};
