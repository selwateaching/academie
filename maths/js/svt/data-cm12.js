/* SVT, CM1 : cours et exercices supplémentaires (sol, microbes, cerveau). */
(function () { const d = window.SVT_DATA.cm1;
d.courses.push(
  { id: 'cm1-svt-sol', icon: '🌍', t: ['Le sol et son rôle', 'التربة ودورها'],
    i: ['Le sol nourrit les plantes, donc nous aussi. Comment se forme-t-il ? Comment l’abîme-t-on ?', 'التربة تغذّي النباتات وبالتالي تغذّينا. كيف تتكوّن ؟ وكيف نتلفها ؟'],
    steps: [
      [['Les couches du sol', 'طبقات التربة'], ['En creusant, on voit plusieurs couches : l’<b>humus</b> sombre en surface, une couche de terre mélangée de cailloux, puis la <b>roche mère</b> en profondeur.', 'بالحفر نرى عدّة طبقات : <b>الدبال</b> الداكن على السطح ثم طبقة تربة مختلطة بحصى ثم <b>الصخر الأمّ</b> في العمق.'],
        ['layers', [['Humus', 'الدبال', '#92400e'], ['Terre et cailloux', 'تربة وحصى', '#f59e0b'], ['Roche mère', 'الصخر الأمّ', '#64748b']]]],
      [['La formation du sol', 'تكوّن التربة'], ['Le vent, l’eau et le gel cassent lentement la roche en petits morceaux. Les restes de plantes et d’animaux, décomposés par les vers et les champignons, forment l’humus. Il faut des centaines d’années pour faire un sol.', 'تكسّر الريح والماء والجليد الصخر ببطء إلى قطع صغيرة. وبقايا النباتات والحيوانات التي تفكّكها الديدان والفطريات تكوّن الدبال. ويلزم مئات السنين لتكوين تربة.'],
        ['cycle', [['🪨', 'roche', 'صخر'], ['🌬️', 'usure', 'تفتّت'], ['🍂', 'humus', 'دبال'], ['🌱', 'plantes', 'نباتات']]]],
      [['Le sol, une réserve', 'التربة مخزن'], ['Le sol retient l’eau et les sels minéraux que les racines absorbent. Les agriculteurs l’enrichissent avec du compost ou de l’engrais.', 'تحتفظ التربة بالماء والأملاح المعدنية التي تمتصّها الجذور. ويغنيها الفلّاحون بالسماد العضوي أو الأسمدة.'],
        ['row', [['💧', 'eau', 'ماء'], ['🧂', 'sels minéraux', 'أملاح معدنية'], ['🌾', 'récolte', 'محصول']]]],
      [['Protéger le sol', 'نحمي التربة'], ['L’<b>érosion</b> emporte la terre quand il n’y a plus de plantes. La pollution et le désert qui avance abîment aussi le sol. Planter des arbres le protège.', '<b>الانجراف</b> يجرف التربة عندما لا تبقى نباتات. والتلوّث وزحف الصحراء يتلفان التربة أيضًا. وغرس الأشجار يحميها.']],
    ],
    recap: [['Le sol a des couches : humus, terre, roche mère.', 'للتربة طبقات : دبال وتربة وصخر أمّ.'], ['L’humus vient de la décomposition des êtres vivants.', 'الدبال ينتج عن تفكّك الكائنات الحيّة.'], ['L’érosion détruit le sol ; les plantes le protègent.', 'الانجراف يدمّر التربة والنباتات تحميها.']],
    quiz: [[['La couche la plus riche est…', 'أغنى طبقة هي…'], [['l’humus', 'الدبال'], ['la roche mère', 'الصخر الأمّ']], 0], [['Qu’est-ce qui protège le sol de l’érosion ?', 'ما الذي يحمي التربة من الانجراف ؟'], [['les plantes', 'النباتات'], ['la pluie violente', 'المطر الغزير']], 0]] },
  { id: 'cm1-svt-microbes', icon: '🦠', t: ['Les microbes et l’hygiène', 'الجراثيم والنظافة'],
    i: ['On ne les voit pas, mais ils sont partout. Certains nous rendent malades, d’autres nous aident.', 'لا نراها لكنّها في كل مكان. بعضها يمرضنا وبعضها يساعدنا.'],
    steps: [
      [['Des êtres vivants minuscules', 'كائنات حيّة صغيرة جدًّا'], ['Les <b>microbes</b> sont si petits qu’on les voit seulement au microscope. Il y a des bactéries, des virus et des champignons microscopiques.', '<b>الجراثيم</b> صغيرة جدًّا لا نراها إلا بالمجهر. منها البكتيريا والفيروسات والفطريات المجهرية.'],
        ['row', [['🦠', 'bactérie', 'بكتيريا'], ['🧫', 'virus', 'فيروس'], ['🍄', 'champignon', 'فطر']]]],
      [['Microbes utiles et dangereux', 'جراثيم نافعة وخطرة'], ['Des microbes font le yaourt, le pain et le fromage. D’autres provoquent la grippe, la diarrhée ou la carie. Les aliments pourrissent à cause de microbes.', 'بعض الجراثيم تصنع اللبن والخبز والجبن. وبعضها يسبّب الإنفلونزا والإسهال والتسوّس. وتفسد الأطعمة بسبب الجراثيم.'],
        ['cols', ['Utiles', 'نافعة', [['yaourt', 'اللبن'], ['pain', 'الخبز']]], ['Dangereux', 'خطرة', [['grippe', 'الإنفلونزا'], ['carie', 'التسوّس']]]]],
      [['Comment se transmettent-ils ?', 'كيف تنتقل ؟'], ['Par les mains sales, la toux, les aliments mal conservés et l’eau sale. Se laver les mains avec du savon pendant 20 secondes élimine beaucoup de microbes.', 'عبر الأيدي الوسخة والسعال والأطعمة السيّئة الحفظ والماء الوسخ. وغسل اليدين بالصابون مدّة 20 ثانية يزيل جراثيم كثيرة.'],
        ['row', [['🤲', 'mains sales', 'أيد وسخة'], ['🤧', 'toux', 'سعال'], ['🚰', 'eau sale', 'ماء وسخ']]]],
      [['Se protéger', 'نحمي أنفسنا'], ['Je me lave les mains, je garde les aliments au frais, je me fais vacciner et je reste chez moi quand je suis malade pour ne pas contaminer les autres.', 'أغسل يديّ وأحفظ الأطعمة في البرودة وأتلقّى التلقيح وأبقى في البيت عندما أمرض لكي لا أعدي الآخرين.'],
        ['row', [['🧼', 'savon', 'صابون'], ['🧊', 'frigo', 'ثلاجة'], ['💉', 'vaccin', 'لقاح']]]],
    ],
    recap: [['Les microbes sont minuscules : bactéries, virus, champignons.', 'الجراثيم صغيرة : بكتيريا وفيروسات وفطريات.'], ['Certains sont utiles, d’autres provoquent des maladies.', 'بعضها نافع وبعضها يسبّب أمراضًا.'], ['Se laver les mains et se vacciner protègent.', 'غسل اليدين والتلقيح يحميان.']],
    quiz: [[['Avec quoi voit-on les microbes ?', 'بماذا نرى الجراثيم ؟'], [['un microscope', 'مجهر'], ['des lunettes', 'نظّارات']], 0], [['Qu’est-ce qui élimine beaucoup de microbes ?', 'ما الذي يزيل جراثيم كثيرة ؟'], [['se laver les mains au savon', 'غسل اليدين بالصابون'], ['les essuyer sur ses vêtements', 'مسحهما بالثياب']], 0]] },
  { id: 'cm1-svt-cerveau', icon: '🧠', t: ['Le cerveau et les nerfs', 'الدماغ والأعصاب'],
    i: ['Comment ta main sait-elle qu’il faut lâcher une casserole brûlante ? Grâce au cerveau et aux nerfs.', 'كيف تعرف يدك أنّ عليها أن تترك قدرًا ساخنًا ؟ بفضل الدماغ والأعصاب.'],
    steps: [
      [['Le système nerveux', 'الجهاز العصبي'], ['Le système nerveux comprend le <b>cerveau</b> (dans le crâne), la <b>moelle épinière</b> (dans la colonne vertébrale) et les <b>nerfs</b> qui vont dans tout le corps.', 'يتكوّن الجهاز العصبي من <b>الدماغ</b> (في الجمجمة) و<b>النخاع الشوكي</b> (في العمود الفقري) و<b>الأعصاب</b> التي تصل إلى كل الجسم.'],
        ['row', [['🧠', 'cerveau', 'الدماغ'], ['🦴', 'moelle épinière', 'النخاع الشوكي'], ['〰️', 'nerfs', 'الأعصاب']]]],
      [['Recevoir et envoyer des messages', 'استقبال الرسائل وإرسالها'], ['Les organes des sens envoient des messages au cerveau par les nerfs. Le cerveau décide et envoie un ordre aux muscles par d’autres nerfs.', 'ترسل أعضاء الحواسّ رسائل إلى الدماغ عبر الأعصاب. فيقرّر الدماغ ويرسل أمرًا إلى العضلات عبر أعصاب أخرى.'],
        ['cycle', [['👁️', 'organe des sens', 'عضو حسّي'], ['🧠', 'cerveau', 'الدماغ'], ['💪', 'muscle', 'عضلة']]]],
      [['Les réflexes', 'الأفعال المنعكسة'], ['Un <b>réflexe</b> est une réaction très rapide, sans réfléchir : retirer la main du feu, cligner des yeux. La moelle épinière commande ces réflexes pour nous protéger.', '<b>الفعل المنعكس</b> ردّ فعل سريع جدًّا دون تفكير : سحب اليد من النار ورمش العينين. ويتحكّم النخاع الشوكي في هذه الأفعال لحمايتنا.']],
      [['Prendre soin de son cerveau', 'نعتني بدماغنا'], ['On protège le cerveau avec un casque à vélo, en dormant assez, en mangeant bien et en évitant tabac, alcool et drogues.', 'نحمي الدماغ بخوذة الدرّاجة والنوم الكافي والأكل الجيّد وتجنّب التبغ والكحول والمخدّرات.'],
        ['row', [['⛑️', 'casque', 'خوذة'], ['😴', 'sommeil', 'النوم'], ['🥗', 'bien manger', 'التغذية الجيّدة']]]],
    ],
    recap: [['Le cerveau, la moelle épinière et les nerfs forment le système nerveux.', 'الدماغ والنخاع الشوكي والأعصاب تشكّل الجهاز العصبي.'], ['Les nerfs transportent les messages.', 'الأعصاب تنقل الرسائل.'], ['Un réflexe est une réaction rapide et involontaire.', 'الفعل المنعكس ردّ فعل سريع لا إرادي.']],
    quiz: [[['Où est le cerveau ?', 'أين يوجد الدماغ ؟'], [['dans le crâne', 'في الجمجمة'], ['dans le ventre', 'في البطن']], 0], [['Cligner des yeux devant un objet est…', 'رمش العينين أمام جسم هو…'], [['un réflexe', 'فعل منعكس'], ['un jeu', 'لعبة']], 0]] }
);
d.ex.push(['Sol, microbes et cerveau', 'التربة والجراثيم والدماغ', [
  ['Sol et microbes', 'التربة والجراثيم', [
    [['Quelle couche du sol est la plus riche ?', 'أيّ طبقة في التربة أغنى ؟'], ['l’humus', 'الدبال'], [['la roche mère', 'الصخر الأمّ'], ['le sable pur', 'الرمل الصرف']], ['L’humus contient les restes décomposés.', 'يحتوي الدبال على بقايا متفكّكة.']],
    [['L’érosion est…', 'الانجراف هو…'], ['la perte de terre emportée par l’eau ou le vent', 'فقدان التربة التي يجرفها الماء أو الريح'], [['la pousse des plantes', 'نموّ النباتات'], ['la formation de l’humus', 'تكوّن الدبال']], ['Les plantes aident à retenir la terre.', 'تساعد النباتات على إمساك التربة.']],
    [['Qui décompose les restes dans le sol ?', 'من يفكّك البقايا في التربة ؟'], ['les vers et les champignons', 'الديدان والفطريات'], [['les cailloux', 'الحصى'], ['les nuages', 'الغيوم']], ['Ils fabriquent l’humus.', 'يصنعون الدبال.']],
    [['Avec quoi voit-on les microbes ?', 'بماذا نرى الجراثيم ؟'], ['un microscope', 'مجهر'], [['une loupe de poche', 'عدسة يدوية'], ['un thermomètre', 'محرار']], ['Ils sont trop petits pour l’œil.', 'صغيرة جدًّا على العين.']],
    [['Quel microbe est utile ?', 'أيّ جرثوم نافع ؟'], ['celui du yaourt', 'جرثوم اللبن'], [['celui de la grippe', 'جرثوم الإنفلونزا'], ['celui de la carie', 'جرثوم التسوّس']], ['Il transforme le lait.', 'يحوّل الحليب.']],
    [['Comment limiter les microbes ?', 'كيف نحدّ من الجراثيم ؟'], ['se laver les mains au savon', 'غسل اليدين بالصابون'], [['ne jamais se laver', 'عدم الاغتسال أبدًا'], ['manger par terre', 'الأكل على الأرض']], ['Au moins 20 secondes.', 'مدّة 20 ثانية على الأقلّ.']],
  ]],
  ['Système nerveux', 'الجهاز العصبي', [
    [['Quel organe commande le corps ?', 'أيّ عضو يتحكّم في الجسم ؟'], ['le cerveau', 'الدماغ'], [['l’estomac', 'المعدة'], ['le foie', 'الكبد']], ['Il est protégé par le crâne.', 'تحميه الجمجمة.']],
    [['Que transportent les nerfs ?', 'ماذا تنقل الأعصاب ؟'], ['des messages', 'رسائل'], [['du sang', 'الدم'], ['des aliments', 'الأغذية']], ['Entre les organes et le cerveau.', 'بين الأعضاء والدماغ.']],
    [['Un réflexe est…', 'الفعل المنعكس…'], ['une réaction rapide sans réfléchir', 'ردّ فعل سريع دون تفكير'], [['un devoir', 'واجب'], ['une maladie', 'مرض']], ['Comme retirer sa main du feu.', 'مثل سحب اليد من النار.']],
    [['La moelle épinière est dans…', 'النخاع الشوكي يوجد في…'], ['la colonne vertébrale', 'العمود الفقري'], [['le crâne', 'الجمجمة'], ['le pied', 'القدم']], ['Elle relie le cerveau au corps.', 'تصل الدماغ بالجسم.']],
    [['Pour protéger le cerveau à vélo, je mets…', 'لأحمي دماغي على الدرّاجة أضع…'], ['un casque', 'خوذة'], [['un chapeau de paille', 'قبّعة قشّ'], ['des lunettes de soleil', 'نظّارات شمسية']], ['Le casque amortit les chocs.', 'تمتصّ الخوذة الصدمات.']],
  ]],
]]);
})();
