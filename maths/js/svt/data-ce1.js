/* SVT, CE1 (2e année primaire) : êtres vivants, alimentation, eau. */
(window.SVT_DATA = window.SVT_DATA || {}).ce1 = {
  courses: [
    { id: 'ce1-svt-vivants', icon: '🌳', t: ['Les êtres vivants', 'الكائنات الحيّة'],
      i: ['Un chat, un arbre, un champignon… Qu’est-ce qui rend un être vivant différent d’un objet ? Découvrons-le.', 'قطّ وشجرة وفطر… ما الذي يميّز الكائن الحيّ عن الجماد ؟ هيا نكتشف ذلك.'],
      steps: [
        [['Ce que fait un être vivant', 'ماذا يفعل الكائن الحيّ'], ['Un être vivant <b>naît</b>, <b>se nourrit</b>, <b>grandit</b>, <b>se reproduit</b> et finit par mourir. Un objet comme une pierre ne fait rien de tout cela.', 'الكائن الحيّ <b>يولد</b> و<b>يتغذّى</b> و<b>ينمو</b> و<b>يتكاثر</b> ثم يموت. أمّا الجماد كالحجر فلا يفعل شيئًا من ذلك.'],
          ['row', [['🥚', 'naître', 'يولد'], ['🍎', 'se nourrir', 'يتغذّى'], ['🌳', 'grandir', 'ينمو'], ['🐣', 'se reproduire', 'يتكاثر']]]],
        [['Les besoins des êtres vivants', 'حاجات الكائنات الحيّة'], ['Les animaux ont besoin de nourriture, d’eau et d’air. Les plantes ont besoin d’eau, de lumière, d’air et de sels minéraux qu’elles trouvent dans le sol.', 'تحتاج الحيوانات إلى الغذاء والماء والهواء. وتحتاج النباتات إلى الماء والضوء والهواء والأملاح المعدنية التي تجدها في التربة.'],
          ['cols', ['Animaux', 'الحيوانات', [['nourriture', 'غذاء'], ['eau', 'ماء'], ['air', 'هواء']]], ['Plantes', 'النباتات', [['eau', 'ماء'], ['lumière', 'ضوء'], ['air', 'هواء'], ['sol', 'تربة']]]]],
        [['De l’œuf à la poule', 'من البيضة إلى الدجاجة'], ['Beaucoup d’animaux naissent d’un <b>œuf</b>. La poule pond un œuf, le poussin en sort, puis il grandit et devient une poule ou un coq. Le cycle recommence.', 'تولد حيوانات كثيرة من <b>بيضة</b>. تبيض الدجاجة بيضة ويخرج منها الكتكوت ثم يكبر ويصير دجاجة أو ديكًا. وتتكرّر الدورة.'],
          ['cycle', [['🥚', 'l’œuf', 'البيضة'], ['🐣', 'le poussin', 'الكتكوت'], ['🐔', 'la poule', 'الدجاجة']]]],
        [['De la graine à la graine', 'من البذرة إلى البذرة'], ['Une graine germe dans le sol. La petite plante grandit, fait des fleurs, puis des fruits qui contiennent de nouvelles graines.', 'تنبت البذرة في التربة. فتنمو النبتة الصغيرة وتُزهر ثم تُعطي ثمارًا فيها بذور جديدة.'],
          ['cycle', [['🌰', 'la graine', 'البذرة'], ['🌱', 'la pousse', 'البرعم'], ['🌻', 'la fleur', 'الزهرة'], ['🍎', 'le fruit', 'الثمرة']]]],
        [['Respecter la vie', 'احترام الحياة'], ['Tous les êtres vivants sont importants. Je protège les plantes et les animaux et je ne gaspille pas leur milieu de vie.', 'كل الكائنات الحيّة مهمّة. أحمي النباتات والحيوانات ولا أُفسد وسط حياتها.']],
      ],
      recap: [['Un être vivant naît, se nourrit, grandit, se reproduit et meurt.', 'الكائن الحيّ يولد ويتغذّى وينمو ويتكاثر ويموت.'], ['Les animaux et les plantes ont des besoins différents.', 'للحيوانات والنباتات حاجات مختلفة.'], ['Beaucoup d’animaux naissent d’un œuf.', 'تولد حيوانات كثيرة من بيضة.'], ['Une plante naît d’une graine et fait de nouvelles graines.', 'تنشأ النبتة من بذرة وتُنتج بذورًا جديدة.']],
      quiz: [[['Lequel n’est pas un être vivant ?', 'أيّها ليس كائنًا حيًّا ؟'], [['le chat', 'القطّ'], ['la pierre', 'الحجر'], ['l’arbre', 'الشجرة']], 1], [['Que sort-il d’un œuf de poule ?', 'ماذا يخرج من بيضة الدجاجة ؟'], [['un poussin', 'كتكوت'], ['un chaton', 'قطيط']], 0], [['De quoi une plante a-t-elle besoin ?', 'ماذا تحتاج النبتة ؟'], [['de lumière', 'الضوء'], ['de bonbons', 'الحلوى']], 0]] },

    { id: 'ce1-svt-aliments', icon: '🥗', t: ['Bien manger', 'التغذية السليمة'],
      i: ['Pour grandir, jouer et réfléchir, notre corps a besoin d’énergie. Cette énergie vient des aliments. Mais lesquels choisir ?', 'لكي ننمو ونلعب ونفكّر يحتاج جسمنا إلى الطاقة. وهذه الطاقة تأتي من الأطعمة. لكن أيّها نختار ؟'],
      steps: [
        [['D’où viennent les aliments ?', 'من أين تأتي الأطعمة ؟'], ['Certains aliments viennent des plantes : ils sont d’<b>origine végétale</b>. D’autres viennent des animaux : ils sont d’<b>origine animale</b>.', 'بعض الأطعمة تأتي من النباتات : إنّها من <b>أصل نباتي</b>. وبعضها يأتي من الحيوانات : إنّها من <b>أصل حيواني</b>.'],
          ['cols', ['Origine végétale', 'أصل نباتي', [['le pain', 'الخبز'], ['les fruits', 'الفواكه'], ['les légumes', 'الخضر']]], ['Origine animale', 'أصل حيواني', [['le lait', 'الحليب'], ['les œufs', 'البيض'], ['la viande', 'اللحم']]]]],
        [['Les groupes d’aliments', 'مجموعات الأطعمة'], ['Il faut varier les aliments : les fruits et légumes, le pain, les pâtes et le riz, puis la viande, le poisson, les œufs et le lait. On mange peu de sucre, de gras et de sel. L’eau est la boisson de tous les jours.', 'يجب أن ننوّع الأطعمة : الفواكه والخضر، والخبز والمعكرونة والأرز، ثم اللحم والسمك والبيض والحليب. ونأكل القليل من السكّر والدهون والملح. والماء هو مشروب كل يوم.'],
          ['layers', [['L’eau, à volonté', 'الماء باستمرار', '#0ea5e9'], ['Fruits et légumes', 'الفواكه والخضر', '#16a34a'], ['Pain, pâtes, riz', 'الخبز والمعكرونة والأرز', '#f59e0b'], ['Viande, poisson, œufs, lait', 'اللحم والسمك والبيض والحليب', '#ef4444'], ['Sucre, gras, sel : peu', 'السكّر والدهون والملح : قليلًا', '#64748b']]]],
        [['Les repas de la journée', 'وجبات اليوم'], ['On fait trois repas par jour : le petit-déjeuner, le déjeuner et le dîner. Le petit-déjeuner est important : il donne de l’énergie pour l’école.', 'نتناول ثلاث وجبات في اليوم : الفطور والغداء والعشاء. والفطور مهمّ : فهو يعطينا الطاقة للمدرسة.'],
          ['row', [['🥖', 'petit-déjeuner', 'الفطور'], ['🍲', 'déjeuner', 'الغداء'], ['🍽️', 'dîner', 'العشاء']]]],
        [['À quoi servent les aliments ?', 'فيمَ تفيد الأطعمة ؟'], ['Les aliments nous donnent de l’<b>énergie</b>, nous aident à <b>grandir</b> et à nous défendre contre les maladies.', 'تعطينا الأطعمة <b>الطاقة</b> وتساعدنا على <b>النموّ</b> وعلى مقاومة الأمراض.']],
        [['Manger proprement', 'نأكل بنظافة'], ['Je lave les fruits et les légumes, je me lave les mains avant de manger et je regarde la date limite sur les emballages.', 'أغسل الفواكه والخضر، وأغسل يديّ قبل الأكل، وأنظر إلى تاريخ انتهاء الصلاحية على العلب.']],
      ],
      recap: [['Les aliments sont d’origine végétale ou animale.', 'الأطعمة من أصل نباتي أو حيواني.'], ['Il faut varier les aliments et boire de l’eau.', 'يجب تنويع الأطعمة وشرب الماء.'], ['On fait trois repas par jour.', 'نتناول ثلاث وجبات في اليوم.'], ['On mange peu de sucre, de gras et de sel.', 'نأكل القليل من السكّر والدهون والملح.']],
      quiz: [[['Le lait est d’origine…', 'الحليب من أصل…'], [['animale', 'حيواني'], ['végétale', 'نباتي']], 0], [['Quelle boisson boire tous les jours ?', 'أيّ مشروب نشرب كل يوم ؟'], [['l’eau', 'الماء'], ['le soda', 'المشروب الغازي']], 0], [['Combien de repas fait-on par jour ?', 'كم وجبة نتناول في اليوم ؟'], [['trois', 'ثلاث'], ['un seul', 'واحدة فقط']], 0]] },

    { id: 'ce1-svt-eau', icon: '💧', t: ['L’eau autour de nous', 'الماء من حولنا'],
      i: ['On boit l’eau, on se lave avec l’eau, les poissons vivent dedans. Où trouve-t-on l’eau ? Sous quelles formes ?', 'نشرب الماء ونغتسل به وتعيش الأسماك فيه. أين نجد الماء ؟ وبأيّ حالات يوجد ؟'],
      steps: [
        [['Où trouve-t-on l’eau ?', 'أين نجد الماء ؟'], ['L’eau est dans la mer, les rivières et les lacs. Elle tombe aussi du ciel sous forme de pluie. Chez nous, elle arrive par le robinet.', 'يوجد الماء في البحر والأنهار والبحيرات. وينزل من السماء على شكل مطر. وعندنا يصل عبر الحنفية.'],
          ['row', [['🌊', 'la mer', 'البحر'], ['🏞️', 'la rivière', 'الوادي'], ['🌧️', 'la pluie', 'المطر'], ['🚰', 'le robinet', 'الحنفية']]]],
        [['Trois états de l’eau', 'ثلاث حالات للماء'], ['L’eau peut être <b>solide</b> (la glace), <b>liquide</b> (l’eau du robinet) ou <b>gazeuse</b> (la vapeur d’eau). La glace fond quand il fait chaud.', 'قد يكون الماء <b>صلبًا</b> (الجليد) أو <b>سائلًا</b> (ماء الحنفية) أو <b>غازيًا</b> (بخار الماء). ويذوب الجليد عندما يكون الجوّ حارًّا.'],
          ['row', [['🧊', 'la glace', 'الجليد'], ['💧', 'l’eau liquide', 'الماء السائل'], ['☁️', 'la vapeur', 'البخار']]]],
        [['Le voyage de l’eau', 'رحلة الماء'], ['Le soleil chauffe la mer : l’eau s’évapore et forme des nuages. Les nuages donnent de la pluie. La pluie remplit les rivières, qui retournent à la mer.', 'تسخّن الشمس البحر فيتبخّر الماء ويكوّن السحب. وتُمطر السحب. ويملأ المطر الأودية التي تعود إلى البحر.'],
          ['cycle', [['🌊', 'la mer', 'البحر'], ['☁️', 'le nuage', 'السحابة'], ['🌧️', 'la pluie', 'المطر'], ['🏞️', 'la rivière', 'الوادي']]]],
        [['Économiser l’eau', 'نقتصد في الماء'], ['L’eau est précieuse, surtout chez nous où il pleut peu. Je ferme le robinet quand je me brosse les dents et je prends des douches courtes.', 'الماء ثمين، خاصّة عندنا حيث تقلّ الأمطار. أغلق الحنفية عندما أنظّف أسناني وأستحمّ استحمامًا قصيرًا.'],
          ['row', [['🚿', 'douche courte', 'استحمام قصير'], ['🔧', 'réparer les fuites', 'إصلاح التسرّب'], ['🚰', 'fermer le robinet', 'غلق الحنفية']]]],
        [['Boire une eau propre', 'نشرب ماءً نظيفًا'], ['On ne boit que de l’eau potable. L’eau sale peut rendre malade. Il ne faut pas jeter de déchets dans l’eau.', 'لا نشرب إلا الماء الصالح للشرب. فالماء الوسخ قد يسبّب المرض. ولا يجوز رمي النفايات في الماء.']],
      ],
      recap: [['L’eau est dans la mer, les rivières, les lacs et la pluie.', 'الماء موجود في البحر والأنهار والبحيرات والمطر.'], ['L’eau peut être solide, liquide ou gazeuse.', 'قد يكون الماء صلبًا أو سائلًا أو غازيًا.'], ['L’eau voyage : mer, nuage, pluie, rivière.', 'الماء يتنقّل : بحر وسحابة ومطر ووادٍ.'], ['Il faut économiser l’eau et boire une eau propre.', 'يجب الاقتصاد في الماء وشرب ماء نظيف.']],
      quiz: [[['La glace est de l’eau…', 'الجليد ماء…'], [['solide', 'صلب'], ['liquide', 'سائل'], ['gazeuse', 'غازي']], 0], [['D’où viennent les nuages ?', 'من أين تأتي السحب ؟'], [['de l’eau qui s’évapore', 'من الماء المتبخّر'], ['des pierres', 'من الحجارة']], 0], [['Pour économiser l’eau, je…', 'لكي أقتصد في الماء…'], [['ferme le robinet', 'أغلق الحنفية'], ['laisse couler l’eau', 'أترك الماء يجري']], 0]] },
  ],

  ex: [
    ['Les êtres vivants', 'الكائنات الحيّة', [
      ['Vivant ou non vivant', 'حيّ أم غير حيّ', [
        [['Lequel n’est pas un être vivant ?', 'أيّها ليس كائنًا حيًّا ؟'], ['la pierre', 'الحجر'], [['le chat', 'القطّ'], ['l’arbre', 'الشجرة'], ['le poisson', 'السمكة']], ['Une pierre ne naît pas, ne grandit pas : ce n’est pas un être vivant.', 'الحجر لا يولد ولا ينمو : ليس كائنًا حيًّا.']],
        [['Un être vivant…', 'الكائن الحيّ…'], ['naît, grandit et meurt', 'يولد وينمو ويموت'], [['ne bouge jamais et ne grandit pas', 'لا يتحرّك أبدًا ولا ينمو'], ['est toujours en métal', 'يكون دائمًا من المعدن']], ['Naître, grandir, se nourrir, se reproduire et mourir : ce sont les signes de la vie.', 'الولادة والنموّ والتغذّي والتكاثر والموت : هذه علامات الحياة.']],
        [['Que sort-il d’un œuf de poule ?', 'ماذا يخرج من بيضة الدجاجة ؟'], ['un poussin', 'كتكوت'], [['un chaton', 'قطيط'], ['un agneau', 'حمل'], ['un veau', 'عجل']], ['La poule pond des œufs dont sortent des poussins.', 'تبيض الدجاجة بيضًا يخرج منه الكتاكيت.']],
        [['De quoi naît une plante ?', 'ممّ تنشأ النبتة ؟'], ['d’une graine', 'من بذرة'], [['d’une pierre', 'من حجر'], ['d’un œuf', 'من بيضة']], ['La plupart des plantes naissent d’une graine.', 'تنشأ معظم النباتات من بذرة.']],
        [['Les plantes ont besoin…', 'تحتاج النباتات إلى…'], ['d’eau et de lumière', 'الماء والضوء'], [['de viande', 'اللحم'], ['de bonbons', 'الحلوى']], ['Eau, lumière, air et sels minéraux sont les besoins des plantes.', 'الماء والضوء والهواء والأملاح المعدنية هي حاجات النباتات.']],
        [['Que devient la graine quand elle germe ?', 'ماذا تصير البذرة عندما تنبت ؟'], ['une petite pousse', 'برعمًا صغيرًا'], [['un œuf', 'بيضة'], ['une pierre', 'حجرًا']], ['La graine germe et donne une petite plante.', 'تنبت البذرة وتعطي نبتة صغيرة.']],
      ]],
    ]],
    ['Aliments et eau', 'الأغذية والماء', [
      ['Les aliments', 'الأغذية', [
        [['Le lait est un aliment d’origine…', 'الحليب غذاء من أصل…'], ['animale', 'حيواني'], [['végétale', 'نباتي'], ['minérale', 'معدني']], ['Le lait vient d’un animal (vache, chèvre, brebis).', 'الحليب يأتي من حيوان (بقرة أو ماعز أو نعجة).']],
        [['Le pain est un aliment d’origine…', 'الخبز غذاء من أصل…'], ['végétale', 'نباتي'], [['animale', 'حيواني'], ['minérale', 'معدني']], ['Le pain est fait avec du blé, une plante.', 'يُصنع الخبز من القمح وهو نبات.']],
        [['Quelle boisson est la meilleure pour la santé ?', 'أيّ مشروب هو الأفضل للصحّة ؟'], ['l’eau', 'الماء'], [['le soda', 'المشروب الغازي'], ['le jus très sucré', 'العصير المحلّى كثيرًا']], ['L’eau est la boisson de tous les jours.', 'الماء هو مشروب كل يوم.']],
        [['Combien de repas fait-on par jour ?', 'كم وجبة نتناول في اليوم ؟'], ['trois', 'ثلاث'], [['un', 'واحدة'], ['dix', 'عشر']], ['Petit-déjeuner, déjeuner et dîner.', 'الفطور والغداء والعشاء.']],
        [['Quel aliment faut-il manger en petite quantité ?', 'أيّ طعام يجب أن نأكله بكمّية قليلة ؟'], ['les bonbons', 'الحلوى'], [['les légumes', 'الخضر'], ['les fruits', 'الفواكه']], ['Le sucre en trop est mauvais pour les dents et la santé.', 'الإفراط في السكّر يضرّ الأسنان والصحّة.']],
        [['Avant de manger fruits et légumes, je…', 'قبل أكل الفواكه والخضر…'], ['les lave', 'أغسلها'], [['les jette', 'أرميها'], ['les laisse par terre', 'أتركها على الأرض']], ['Laver les aliments enlève les microbes.', 'غسل الأطعمة يزيل الجراثيم.']],
      ]],
      ['L’eau', 'الماء', [
        [['La glace est de l’eau…', 'الجليد ماء…'], ['solide', 'صلب'], [['liquide', 'سائل'], ['gazeuse', 'غازي']], ['La glace est de l’eau à l’état solide.', 'الجليد ماء في الحالة الصلبة.']],
        [['La vapeur d’eau est de l’eau…', 'بخار الماء ماء…'], ['gazeuse', 'غازي'], [['solide', 'صلب'], ['liquide', 'سائل']], ['La vapeur d’eau est de l’eau à l’état gazeux.', 'بخار الماء ماء في الحالة الغازية.']],
        [['Que fait la glace quand il fait chaud ?', 'ماذا يفعل الجليد عندما يكون الجوّ حارًّا ؟'], ['elle fond', 'يذوب'], [['elle grandit', 'يكبر'], ['elle brûle', 'يحترق']], ['La glace fond et devient de l’eau liquide.', 'يذوب الجليد ويصير ماءً سائلًا.']],
        [['D’où tombe la pluie ?', 'من أين ينزل المطر ؟'], ['des nuages', 'من السحب'], [['des pierres', 'من الحجارة'], ['des arbres', 'من الأشجار']], ['Les nuages donnent la pluie.', 'السحب تعطي المطر.']],
        [['Pour économiser l’eau, je…', 'لكي أقتصد في الماء…'], ['ferme le robinet', 'أغلق الحنفية'], [['laisse couler l’eau', 'أترك الماء يجري'], ['arrose la rue', 'أسقي الشارع']], ['Fermer le robinet évite de gaspiller l’eau.', 'غلق الحنفية يمنع تبذير الماء.']],
        [['Que fait le soleil à l’eau de la mer ?', 'ماذا تفعل الشمس بماء البحر ؟'], ['elle la fait s’évaporer', 'تجعله يتبخّر'], [['elle la fait geler', 'تجعله يتجمّد'], ['elle la fait disparaître pour toujours', 'تجعله يختفي إلى الأبد']], ['L’eau s’évapore et forme les nuages.', 'يتبخّر الماء ويكوّن السحب.']],
      ]],
    ]],
  ],
};
