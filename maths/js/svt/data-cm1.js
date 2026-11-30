/* SVT, CM1 (4e année primaire) : germination, digestion, chaînes alimentaires. */
(window.SVT_DATA = window.SVT_DATA || {}).cm1 = {
  courses: [
    { id: 'cm1-svt-germination', icon: '🌱', t: ['La germination', 'الإنبات'],
      i: ['Comment une minuscule graine devient-elle une grande plante ? Faisons une expérience pour le comprendre.', 'كيف تتحوّل بذرة صغيرة جدًّا إلى نبتة كبيرة ؟ لنُجرِ تجربة لنفهم ذلك.'],
      steps: [
        [['Dans une graine', 'داخل البذرة'], ['Une graine contient une petite plante (l’<b>embryon</b>) et des réserves de nourriture. Elle est protégée par une enveloppe appelée <b>tégument</b>.', 'تحتوي البذرة على نبتة صغيرة (<b>الجنين</b>) وعلى مدّخرات غذائية. ويحميها غلاف يسمّى <b>القصرة</b>.'],
          ['parts', '🫘', [['', 'le tégument', 'القصرة'], ['', 'l’embryon', 'الجنين'], ['', 'les réserves', 'المدّخرات']]]],
        [['L’expérience des conditions', 'تجربة الشروط'], ['On place des graines dans quatre pots : avec eau et air, sans eau, sans air (sous l’huile), au froid. Seules les graines avec <b>eau</b>, <b>air</b> et <b>température</b> convenable germent. La lumière n’est pas nécessaire pour germer.', 'نضع بذورًا في أربع أوانٍ : مع الماء والهواء، وبدون ماء، وبدون هواء (تحت الزيت)، وفي البرد. لا تنبت إلا البذور التي توفّر لها <b>الماء</b> و<b>الهواء</b> و<b>حرارة</b> مناسبة. أمّا الضوء فليس ضروريًّا للإنبات.'],
          ['cols', ['Elle germe', 'تنبت', [['eau + air', 'ماء وهواء'], ['chaleur douce', 'حرارة معتدلة']]], ['Elle ne germe pas', 'لا تنبت', [['sans eau', 'بدون ماء'], ['sans air', 'بدون هواء'], ['trop froid', 'برد شديد']]]]],
        [['Les étapes de la germination', 'مراحل الإنبات'], ['La graine gonfle, la <b>radicule</b> sort et s’enfonce dans le sol, puis la <b>tigelle</b> monte vers la lumière et les premières feuilles apparaissent.', 'تنتفخ البذرة وتخرج <b>الجذير</b> وتنغرس في التربة ثم تصعد <b>الريشة</b> نحو الضوء وتظهر الأوراق الأولى.'],
          ['row', [['🫘', 'graine gonflée', 'بذرة منتفخة'], ['🌱', 'radicule', 'الجذير'], ['🌿', 'tigelle', 'الريشة'], ['🪴', 'jeune plante', 'نبتة فتيّة']]]],
        [['Les besoins de la jeune plante', 'حاجات النبتة الفتيّة'], ['Quand les réserves de la graine sont épuisées, la plante a besoin de <b>lumière</b>, d’eau et de sels minéraux pour fabriquer sa propre nourriture.', 'عندما تنفد مدّخرات البذرة تحتاج النبتة إلى <b>الضوء</b> والماء والأملاح المعدنية لتصنع غذاءها بنفسها.'],
          ['row', [['☀️', 'lumière', 'ضوء'], ['💧', 'eau', 'ماء'], ['🪨', 'sels minéraux', 'أملاح معدنية']]]],
        [['Pourquoi semer au bon moment ?', 'لماذا نزرع في الوقت المناسب ؟'], ['Les agriculteurs sèment à la saison qui convient à chaque plante : le blé et l’orge se sèment à l’automne, chez nous, quand le sol est humide.', 'يزرع الفلّاحون في الفصل المناسب لكل نبتة : فالقمح والشعير يُزرعان في الخريف عندنا عندما تكون التربة رطبة.']],
      ],
      recap: [['Une graine contient un embryon et des réserves.', 'تحتوي البذرة على جنين ومدّخرات.'], ['Pour germer, une graine a besoin d’eau, d’air et d’une température convenable.', 'لكي تنبت البذرة تحتاج إلى الماء والهواء وحرارة مناسبة.'], ['La radicule sort d’abord, puis la tigelle.', 'يخرج الجذير أولًا ثم الريشة.'], ['La jeune plante a besoin de lumière.', 'النبتة الفتيّة تحتاج إلى الضوء.']],
      quiz: [[['Que contient une graine ?', 'ماذا تحتوي البذرة ؟'], [['un embryon et des réserves', 'جنينًا ومدّخرات'], ['seulement de l’eau', 'ماءً فقط']], 0], [['Que faut-il pour germer ?', 'ماذا يلزم للإنبات ؟'], [['eau, air et chaleur', 'ماء وهواء وحرارة'], ['seulement du soleil', 'الشمس فقط']], 0], [['Quelle partie sort en premier ?', 'أيّ جزء يخرج أولًا ؟'], [['la radicule', 'الجذير'], ['la fleur', 'الزهرة']], 0]] },

    { id: 'cm1-svt-digestion', icon: '🍽️', t: ['La digestion', 'الهضم'], 
      i: ['Que devient le repas que tu manges ? Il fait un long voyage dans ton corps pour te donner de l’énergie.', 'ماذا يحدث للوجبة التي تأكلها ؟ إنّها تقوم برحلة طويلة داخل جسمك لتعطيك الطاقة.'],
      steps: [
        [['Le tube digestif', 'الأنبوب الهضمي'], ['Les aliments traversent le <b>tube digestif</b> : la bouche, l’œsophage, l’estomac, l’intestin grêle puis le gros intestin. Ce voyage s’appelle la <b>digestion</b>.', 'تمرّ الأطعمة عبر <b>الأنبوب الهضمي</b> : الفم والمريء والمعدة والأمعاء الدقيقة ثم الأمعاء الغليظة. وتسمّى هذه الرحلة <b>الهضم</b>.'],
          ['row', [['👄', 'bouche', 'الفم'], ['🥣', 'estomac', 'المعدة'], ['🌀', 'intestin grêle', 'الأمعاء الدقيقة'], ['🚽', 'gros intestin', 'الأمعاء الغليظة']]]],
        [['Dans la bouche', 'في الفم'], ['Les dents coupent et broient les aliments. La salive les humidifie et commence à les transformer. Il faut bien mâcher avant d’avaler.', 'تقطع الأسنان الأطعمة وتطحنها. ويرطّبها اللعاب ويبدأ في تحويلها. يجب مضغ الطعام جيّدًا قبل بلعه.']],
        [['Dans l’estomac et l’intestin', 'في المعدة والأمعاء'], ['Dans l’estomac, les aliments sont brassés et mélangés à des sucs digestifs. Dans l’intestin grêle, ils deviennent des <b>nutriments</b>, assez petits pour passer dans le sang.', 'في المعدة تُخلَط الأطعمة وتُمزَج بعصارات هاضمة. وفي الأمعاء الدقيقة تصير <b>مغذّيات</b> صغيرة بما يكفي لتمرّ إلى الدم.'],
          ['row', [['🍞', 'aliments', 'أطعمة'], ['⚗️', 'sucs digestifs', 'عصارات هاضمة'], ['🩸', 'nutriments dans le sang', 'مغذّيات في الدم']]]],
        [['Le rôle du sang', 'دور الدم'], ['Le sang transporte les nutriments dans tout le corps. Les muscles, le cerveau et les os les utilisent pour fonctionner et grandir.', 'ينقل الدم المغذّيات إلى كل الجسم. وتستعملها العضلات والدماغ والعظام لتشتغل وتنمو.']],
        [['Les déchets', 'الفضلات'], ['Ce que le corps n’utilise pas arrive au gros intestin, qui récupère l’eau. Les déchets sont ensuite rejetés. Boire de l’eau et manger des fibres aide la digestion.', 'ما لا يستعمله الجسم يصل إلى الأمعاء الغليظة التي تمتصّ الماء. ثم تُطرَح الفضلات. وشرب الماء وأكل الألياف يساعدان الهضم.'],
          ['cols', ['Pour bien digérer', 'لكي أهضم جيّدًا', [['bien mâcher', 'أمضغ جيّدًا'], ['boire de l’eau', 'أشرب الماء'], ['manger des fibres', 'آكل الألياف']]], ['À éviter', 'أتجنّب', [['manger trop vite', 'الأكل بسرعة'], ['trop de gras', 'الإفراط في الدهون']]]]],
      ],
      recap: [['La digestion transforme les aliments en nutriments.', 'الهضم يحوّل الأطعمة إلى مغذّيات.'], ['Le tube digestif : bouche, œsophage, estomac, intestins.', 'الأنبوب الهضمي : الفم والمريء والمعدة والأمعاء.'], ['Les nutriments passent dans le sang.', 'تمرّ المغذّيات إلى الدم.'], ['Il faut bien mâcher et boire de l’eau.', 'يجب المضغ الجيّد وشرب الماء.']],
      quiz: [[['Où les nutriments passent-ils dans le sang ?', 'أين تمرّ المغذّيات إلى الدم ؟'], [['dans l’intestin grêle', 'في الأمعاء الدقيقة'], ['dans la bouche', 'في الفم']], 0], [['Qui transporte les nutriments ?', 'من ينقل المغذّيات ؟'], [['le sang', 'الدم'], ['les os', 'العظام']], 0], [['Que fait la salive ?', 'ماذا يفعل اللعاب ؟'], [['elle humidifie les aliments', 'يرطّب الأطعمة'], ['elle fabrique des os', 'يصنع العظام']], 0]] },

    { id: 'cm1-svt-chaines', icon: '🦊', t: ['Les chaînes alimentaires', 'السلاسل الغذائية'],
      i: ['Le renard mange le lapin, le lapin mange l’herbe… Les êtres vivants sont reliés par ce qu’ils mangent.', 'الثعلب يأكل الأرنب والأرنب يأكل العشب… الكائنات الحيّة مرتبطة بما تأكله.'],
      steps: [
        [['Qui mange qui ?', 'من يأكل من ؟'], ['Dans la nature, chaque être vivant en mange un autre. On représente cela par une <b>chaîne alimentaire</b>. La flèche veut dire « est mangé par ».', 'في الطبيعة يأكل كل كائن حيّ كائنًا آخر. ونمثّل ذلك بـ<b>سلسلة غذائية</b>. ويعني السهم « يأكله ».'],
          ['row', [['🌿', 'l’herbe', 'العشب'], ['🐇', 'le lapin', 'الأرنب'], ['🦊', 'le renard', 'الثعلب']]]],
        [['Producteurs et consommateurs', 'المنتجات والمستهلكات'], ['Les plantes vertes fabriquent leur nourriture : ce sont les <b>producteurs</b>. Les animaux mangent des plantes ou d’autres animaux : ce sont les <b>consommateurs</b>.', 'تصنع النباتات الخضراء غذاءها : إنّها <b>المنتجات</b>. وتأكل الحيوانات نباتات أو حيوانات أخرى : إنّها <b>المستهلكات</b>.'],
          ['cols', ['Producteurs', 'منتجات', [['les plantes vertes', 'النباتات الخضراء']]], ['Consommateurs', 'مستهلكات', [['herbivores', 'آكلات العشب'], ['carnivores', 'آكلات اللحم'], ['omnivores', 'آكلات كل شيء']]]]],
        [['Herbivores, carnivores, omnivores', 'آكلات العشب واللحم وكل شيء'], ['Le mouton est <b>herbivore</b>, le lion est <b>carnivore</b>, le sanglier est <b>omnivore</b>. Les dents de chaque animal sont adaptées à sa nourriture.', 'الخروف <b>آكل عشب</b> والأسد <b>آكل لحم</b> والخنزير البرّي <b>آكل كل شيء</b>. وأسنان كل حيوان تناسب غذاءه.']],
        [['Une chaîne du désert', 'سلسلة من الصحراء'], ['Dans le désert, le fennec mange les petits rongeurs, qui mangent des graines. Chaque maillon dépend du précédent.', 'في الصحراء يأكل الفنك القوارض الصغيرة التي تأكل البذور. وكل حلقة تعتمد على التي قبلها.'],
          ['row', [['🌾', 'les graines', 'البذور'], ['🐭', 'le rongeur', 'القارض'], ['🦊', 'le fennec', 'الفنك']]]],
        [['Si un maillon disparaît…', 'إذا اختفت حلقة…'], ['Si on chasse tous les renards, les lapins deviennent trop nombreux et mangent trop d’herbe. Il faut protéger toutes les espèces pour garder l’équilibre.', 'إذا صدنا كل الثعالب كثر الأرانب كثيرًا وأكلت عشبًا أكثر من اللازم. يجب حماية كل الأنواع للحفاظ على التوازن.']],
      ],
      recap: [['Une chaîne alimentaire montre qui mange qui.', 'السلسلة الغذائية تبيّن من يأكل من.'], ['Les plantes vertes sont les producteurs.', 'النباتات الخضراء هي المنتجات.'], ['Il y a des herbivores, des carnivores et des omnivores.', 'هناك آكلات عشب وآكلات لحم وآكلات كل شيء.'], ['Chaque maillon est important.', 'كل حلقة مهمّة.']],
      quiz: [[['Qui est le producteur dans « herbe → lapin → renard » ?', 'من المنتِج في « عشب ← أرنب ← ثعلب » ؟'], [['l’herbe', 'العشب'], ['le renard', 'الثعلب']], 0], [['Le lion est…', 'الأسد…'], [['carnivore', 'آكل لحم'], ['herbivore', 'آكل عشب']], 0], [['Le mouton est…', 'الخروف…'], [['herbivore', 'آكل عشب'], ['carnivore', 'آكل لحم']], 0]] },
  ],

  ex: [
    ['Plantes et digestion', 'النباتات والهضم', [
      ['La germination', 'الإنبات', [
        [['Que faut-il à une graine pour germer ?', 'ماذا يلزم للبذرة لتنبت ؟'], ['de l’eau, de l’air et de la chaleur', 'ماء وهواء وحرارة'], [['seulement de la lumière', 'الضوء فقط'], ['du sucre', 'السكّر']], ['Eau, air et température convenable.', 'الماء والهواء وحرارة مناسبة.']],
        [['Quelle partie de la graine devient la plante ?', 'أيّ جزء من البذرة يصير النبتة ؟'], ['l’embryon', 'الجنين'], [['le tégument', 'القصرة'], ['l’eau', 'الماء']], ['L’embryon est la petite plante dans la graine.', 'الجنين هو النبتة الصغيرة داخل البذرة.']],
        [['À quoi servent les réserves de la graine ?', 'فيمَ تفيد مدّخرات البذرة ؟'], ['à nourrir la jeune plante au début', 'لتغذية النبتة الفتيّة في البداية'], [['à protéger du froid', 'للحماية من البرد'], ['à colorer les fleurs', 'لتلوين الأزهار']], ['Avant d’avoir des feuilles, la plante vit sur ses réserves.', 'قبل أن تُخرج الأوراق تعيش النبتة على مدّخراتها.']],
        [['Quelle partie sort en premier lors de la germination ?', 'أيّ جزء يخرج أولًا عند الإنبات ؟'], ['la radicule', 'الجذير'], [['la fleur', 'الزهرة'], ['le fruit', 'الثمرة']], ['La radicule devient la racine.', 'يصير الجذير الجذر.']],
        [['Une graine sans eau…', 'بذرة بدون ماء…'], ['ne germe pas', 'لا تنبت'], [['germe plus vite', 'تنبت أسرع'], ['devient un arbre', 'تصير شجرة']], ['L’eau est indispensable à la germination.', 'الماء ضروري للإنبات.']],
        [['La jeune plante fabrique sa nourriture grâce à…', 'النبتة الفتيّة تصنع غذاءها بفضل…'], ['la lumière', 'الضوء'], [['le bruit', 'الضجيج'], ['la pierre', 'الحجر']], ['Les feuilles vertes ont besoin de lumière.', 'الأوراق الخضراء تحتاج إلى الضوء.']],
      ]],
      ['La digestion', 'الهضم', [
        [['Dans quel ordre passent les aliments ?', 'بأيّ ترتيب تمرّ الأطعمة ؟'], ['bouche, estomac, intestin', 'الفم ثم المعدة ثم الأمعاء'], [['estomac, bouche, intestin', 'المعدة ثم الفم ثم الأمعاء'], ['intestin, estomac, bouche', 'الأمعاء ثم المعدة ثم الفم']], ['Les aliments entrent par la bouche.', 'تدخل الأطعمة من الفم.']],
        [['Où les nutriments passent-ils dans le sang ?', 'أين تمرّ المغذّيات إلى الدم ؟'], ['dans l’intestin grêle', 'في الأمعاء الدقيقة'], [['dans la bouche', 'في الفم'], ['dans le nez', 'في الأنف']], ['L’intestin grêle absorbe les nutriments.', 'تمتصّ الأمعاء الدقيقة المغذّيات.']],
        [['Qui transporte les nutriments dans le corps ?', 'من ينقل المغذّيات في الجسم ؟'], ['le sang', 'الدم'], [['les os', 'العظام'], ['l’air', 'الهواء']], ['Le sang les distribue à tous les organes.', 'يوزّعها الدم على كل الأعضاء.']],
        [['Que font les dents ?', 'ماذا تفعل الأسنان ؟'], ['elles broient les aliments', 'تطحن الأطعمة'], [['elles fabriquent le sang', 'تصنع الدم'], ['elles respirent', 'تتنفّس']], ['Mâcher aide la digestion.', 'المضغ يساعد الهضم.']],
        [['Que récupère le gros intestin ?', 'ماذا تمتصّ الأمعاء الغليظة ؟'], ['l’eau', 'الماء'], [['l’air', 'الهواء'], ['les os', 'العظام']], ['Il récupère l’eau avant le rejet des déchets.', 'تمتصّ الماء قبل طرح الفضلات.']],
        [['Pour bien digérer, il faut…', 'لكي نهضم جيّدًا يجب أن…'], ['bien mâcher', 'نمضغ جيّدًا'], [['manger très vite', 'نأكل بسرعة كبيرة'], ['avaler sans mâcher', 'نبلع دون مضغ']], ['Mâcher longtemps aide l’estomac.', 'المضغ الطويل يساعد المعدة.']],
      ]],
    ]],
    ['Chaînes alimentaires', 'السلاسل الغذائية', [
      ['Qui mange qui ?', 'من يأكل من ؟', [
        [['Dans « herbe → lapin → renard », qui est le producteur ?', 'في « عشب ← أرنب ← ثعلب » من المنتِج ؟'], ['l’herbe', 'العشب'], [['le lapin', 'الأرنب'], ['le renard', 'الثعلب']], ['Les plantes vertes fabriquent leur nourriture.', 'النباتات الخضراء تصنع غذاءها.']],
        [['Un animal qui mange seulement des plantes est…', 'الحيوان الذي يأكل النباتات فقط هو…'], ['herbivore', 'آكل عشب'], [['carnivore', 'آكل لحم'], ['omnivore', 'آكل كل شيء']], ['Herbivore = mangeur de plantes.', 'آكل العشب = يأكل النباتات.']],
        [['Un animal qui mange de la viande est…', 'الحيوان الذي يأكل اللحم هو…'], ['carnivore', 'آكل لحم'], [['herbivore', 'آكل عشب'], ['producteur', 'منتِج']], ['Le lion est carnivore.', 'الأسد آكل لحم.']],
        [['Un animal qui mange des plantes et de la viande est…', 'الحيوان الذي يأكل النباتات واللحم هو…'], ['omnivore', 'آكل كل شيء'], [['herbivore', 'آكل عشب'], ['carnivore', 'آكل لحم']], ['L’homme et le sanglier sont omnivores.', 'الإنسان والخنزير البرّي آكلا كل شيء.']],
        [['Que signifie la flèche dans une chaîne alimentaire ?', 'ماذا يعني السهم في السلسلة الغذائية ؟'], ['« est mangé par »', '« يأكله »'], [['« est plus grand que »', '« أكبر من »'], ['« dort avec »', '« ينام مع »']], ['Elle va de l’être mangé vers celui qui le mange.', 'يتّجه من المأكول إلى الآكل.']],
        [['Si on supprime les renards, les lapins…', 'إذا أزلنا الثعالب فإنّ الأرانب…'], ['deviennent trop nombreux', 'تكثر كثيرًا'], [['disparaissent aussitôt', 'تختفي فورًا'], ['deviennent des renards', 'تصير ثعالب']], ['Un maillon en moins déséquilibre la chaîne.', 'نقص حلقة يخلّ بتوازن السلسلة.']],
      ]],
    ]],
  ],
};
