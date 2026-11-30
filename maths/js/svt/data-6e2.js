/* SVT, 6e : cours et exercices supplémentaires (plantes et milieu, régimes alimentaires, sol vivant). */
(function () { const d = window.SVT_DATA['6e'];
d.courses.push(
  { id: '6e-svt-plantes-milieu', icon: '🌵', t: ['Les plantes et leur milieu', 'النباتات ووسطها'],
    i: ['Un cactus dans le désert, un roseau au bord de l’eau, un cèdre en montagne : chaque plante a son milieu.', 'صبّار في الصحراء وقصب على حافة الماء وأرز في الجبل : لكل نبتة وسطها.'],
    steps: [
      [['Des plantes adaptées', 'نباتات متكيّفة'], ['Chaque plante a des caractères qui l’aident à vivre dans son milieu : le <b>cactus</b> stocke l’eau, le <b>palmier-dattier</b> a des racines profondes, le <b>roseau</b> aime l’eau.', 'لكل نبتة صفات تساعدها على العيش في وسطها : <b>الصبّار</b> يخزّن الماء و<b>النخلة</b> لها جذور عميقة و<b>القصب</b> يحبّ الماء.'],
        ['row', [['🌵', 'cactus', 'صبّار'], ['🌴', 'palmier-dattier', 'نخلة'], ['🌾', 'roseau', 'قصب']]]],
      [['L’influence de l’eau et de la lumière', 'تأثير الماء والضوء'], ['Dans un milieu sec, les plantes sont rares et ont de petites feuilles ou des épines qui limitent la perte d’eau. Dans un milieu humide, elles sont nombreuses et ont de grandes feuilles.', 'في الوسط الجافّ تكون النباتات نادرة ولها أوراق صغيرة أو أشواك تحدّ من فقدان الماء. وفي الوسط الرطب تكون كثيرة ولها أوراق كبيرة.'],
        ['cols', ['Milieu sec', 'وسط جافّ', [['épines', 'أشواك'], ['peu de plantes', 'نباتات قليلة']]], ['Milieu humide', 'وسط رطب', [['grandes feuilles', 'أوراق كبيرة'], ['beaucoup de plantes', 'نباتات كثيرة']]]]],
      [['Les étages de végétation en Algérie', 'الأطوار النباتية في الجزائر'], ['En allant du nord au sud : forêts et cultures près de la côte, steppe aux herbes rares sur les Hauts Plateaux, puis désert du Sahara avec très peu de plantes (oasis).', 'من الشمال إلى الجنوب : غابات وزراعات قرب الساحل ثمّ سهوب أعشابها قليلة في الهضاب العليا ثمّ صحراء قليلة النبات جدًّا (واحات).'],
        ['layers', [['Littoral : forêts', 'الساحل : غابات', '#16a34a'], ['Hauts Plateaux : steppe', 'الهضاب العليا : سهوب', '#f59e0b'], ['Sahara : désert', 'الصحراء : قفر', '#92400e']]]],
      [['Mesurer l’influence d’un facteur', 'قياس تأثير عامل'], ['Pour tester un facteur, on ne fait varier que lui : deux pots de graines identiques, un arrosé, l’autre non. Le pot sans eau ne pousse pas : l’eau est nécessaire.', 'لاختبار عامل نغيّره وحده : إناءان متطابقان من البذور، أحدهما يُسقى والآخر لا. الإناء بلا ماء لا ينمو : فالماء ضروري.']],
    ],
    recap: [['Chaque plante est adaptée à son milieu.', 'كل نبتة متكيّفة مع وسطها.'], ['Peu d’eau : épines et petites feuilles.', 'ماء قليل : أشواك وأوراق صغيرة.'], ['En expérience, on ne fait varier qu’un facteur à la fois.', 'في التجربة نغيّر عاملًا واحدًا في كل مرّة.']],
    quiz: [[['Le cactus stocke…', 'الصبّار يخزّن…'], [['l’eau', 'الماء'], ['le pétrole', 'البترول']], 0], [['Dans une expérience, on fait varier…', 'في التجربة نغيّر…'], [['un seul facteur', 'عاملًا واحدًا'], ['tous les facteurs', 'كل العوامل']], 0]] },
  { id: '6e-svt-regimes', icon: '🦁', t: ['Régimes alimentaires et dents', 'الأنظمة الغذائية والأسنان'],
    i: ['Un lion ne mange pas comme une vache. Leur régime alimentaire se lit dans leurs dents.', 'الأسد لا يأكل مثل البقرة. ونظامهما الغذائي يظهر في أسنانهما.'],
    steps: [
      [['Les trois régimes', 'الأنظمة الثلاثة'], ['Les <b>herbivores</b> mangent des végétaux, les <b>carnivores</b> de la chair, les <b>omnivores</b> des deux. Les insectivores mangent des insectes (le hérisson).', '<b>آكلات العشب</b> تأكل النباتات و<b>آكلات اللحم</b> تأكل اللحم و<b>آكلات كل شيء</b> تأكل الاثنين. وآكلات الحشرات تأكل الحشرات (القنفذ).'],
        ['row', [['🐄', 'herbivore', 'آكل عشب'], ['🦁', 'carnivore', 'آكل لحم'], ['🐗', 'omnivore', 'آكل كل شيء']]]],
      [['Des dents adaptées', 'أسنان مكيّفة'], ['Le carnivore a des <b>canines</b> pointues et des molaires coupantes. L’herbivore a des <b>incisives</b> tranchantes et de larges molaires plates pour broyer. L’omnivore a les deux types.', 'لآكل اللحم <b>أنياب</b> مدبّبة وأضراس قاطعة. ولآكل العشب <b>قواطع</b> حادّة وأضراس عريضة مسطّحة للطحن. ولآكل كل شيء النوعان.'],
        ['cols', ['Carnivore', 'آكل لحم', [['canines pointues', 'أنياب مدبّبة'], ['molaires coupantes', 'أضراس قاطعة']]], ['Herbivore', 'آكل عشب', [['incisives tranchantes', 'قواطع حادّة'], ['molaires plates', 'أضراس مسطّحة']]]]],
      [['Le tube digestif varie aussi', 'الأنبوب الهضمي يختلف أيضًا'], ['L’intestin des herbivores est très long, car les végétaux sont difficiles à digérer. Celui des carnivores est plus court. Les ruminants (vache, mouton) ont un estomac à plusieurs poches.', 'أمعاء آكلات العشب طويلة جدًّا لأنّ النباتات يصعب هضمها. وأمعاء آكلات اللحم أقصر. وللمجترّات (البقرة والخروف) معدة بعدّة جيوب.'],
        ['bars', [['carnivore', 'آكل لحم', 5, '#ef4444'], ['omnivore', 'آكل كل شيء', 8, '#f59e0b'], ['herbivore', 'آكل عشب', 20, '#16a34a']]]],
      [['Déduire un régime', 'استنتاج نظام غذائي'], ['Devant un crâne ou une dentition, on regarde les dents : pointues et coupantes, régime carnivore ; plates, régime herbivore. C’est ainsi que l’on déduit le régime des animaux fossiles.', 'أمام جمجمة أو طقم أسنان ننظر إلى الأسنان : مدبّبة وقاطعة فنظام لحوم ؛ مسطّحة فنظام عشب. وهكذا نستنتج نظام الحيوانات الأحفورية.']],
    ],
    recap: [['Herbivore, carnivore et omnivore sont trois régimes.', 'آكل عشب وآكل لحم وآكل كل شيء ثلاثة أنظمة.'], ['Les dents sont adaptées au régime.', 'الأسنان مكيّفة للنظام الغذائي.'], ['L’intestin des herbivores est long.', 'أمعاء آكلات العشب طويلة.']],
    quiz: [[['Des canines pointues indiquent un…', 'الأنياب المدبّبة تدلّ على…'], [['carnivore', 'آكل لحم'], ['herbivore', 'آكل عشب']], 0], [['Qui a l’intestin le plus long ?', 'من له أطول أمعاء ؟'], [['la vache', 'البقرة'], ['le lion', 'الأسد']], 0]] },
  { id: '6e-svt-sol-vivant', icon: '🍂', t: ['Le sol vivant et la décomposition', 'التربة الحيّة والتفكّك'],
    i: ['Où vont les feuilles mortes et les cadavres d’animaux ? Dans le sol, des milliers de petits êtres les transforment.', 'أين تذهب الأوراق الميتة وجثث الحيوانات ؟ في التربة تحوّلها آلاف الكائنات الصغيرة.'],
    steps: [
      [['Les habitants du sol', 'سكّان التربة'], ['Un sol contient des vers de terre, des cloportes, des collemboles, des champignons et d’innombrables bactéries. Ce sont les <b>décomposeurs</b>.', 'تحتوي التربة على ديدان الأرض وحشرات الرطوبة والكولمبول والفطريات وبكتيريا لا تُحصى. إنّها <b>المفكّكات</b>.'],
        ['row', [['🪱', 'ver de terre', 'دودة الأرض'], ['🍄', 'champignon', 'فطر'], ['🦠', 'bactéries', 'بكتيريا']]]],
      [['La décomposition', 'التفكّك'], ['Les décomposeurs transforment les feuilles mortes et les cadavres en <b>humus</b>, puis en <b>sels minéraux</b> que les plantes absorbent. La matière est recyclée.', 'تحوّل المفكّكات الأوراق الميتة والجثث إلى <b>دبال</b> ثم إلى <b>أملاح معدنية</b> تمتصّها النباتات. فتُعاد تدوير المادّة.'],
        ['cycle', [['🍂', 'matière morte', 'مادّة ميتة'], ['🍄', 'décomposeurs', 'مفكّكات'], ['🧂', 'sels minéraux', 'أملاح معدنية'], ['🌿', 'plantes', 'نباتات']]]],
      [['Expérience de décomposition', 'تجربة التفكّك'], ['On met des feuilles dans deux bocaux : l’un avec de la terre vivante, l’autre avec de la terre chauffée (sans êtres vivants). Les feuilles disparaissent seulement dans le premier.', 'نضع أوراقًا في إناءين : أحدهما بتربة حيّة والآخر بتربة مسخّنة (بلا كائنات حيّة). فتختفي الأوراق في الأوّل فقط.']],
      [['Le rôle des vers de terre', 'دور ديدان الأرض'], ['Les vers de terre mélangent la terre, creusent des galeries qui aèrent le sol et enterrent les feuilles. Ils sont les alliés des jardiniers.', 'تخلط ديدان الأرض التربة وتحفر أنفاقًا تهوّيها وتدفن الأوراق. وهي حليفة البستانيين.'],
        ['row', [['🪱', 'galeries', 'أنفاق'], ['💨', 'air', 'هواء'], ['🌱', 'sol fertile', 'تربة خصبة']]]],
    ],
    recap: [['Les décomposeurs recyclent la matière morte.', 'المفكّكات تعيد تدوير المادّة الميتة.'], ['Humus puis sels minéraux nourrissent les plantes.', 'الدبال ثمّ الأملاح المعدنية تغذّي النباتات.'], ['Les vers de terre aèrent le sol.', 'ديدان الأرض تهوّي التربة.']],
    quiz: [[['Qui sont les décomposeurs ?', 'من هي المفكّكات ؟'], [['vers, champignons, bactéries', 'ديدان وفطريات وبكتيريا'], ['lions et loups', 'الأسود والذئاب']], 0], [['Les feuilles mortes deviennent…', 'تتحوّل الأوراق الميتة إلى…'], [['de l’humus', 'دبال'], ['du plastique', 'بلاستيك']], 0]] }
);
d.ex.push(['Plantes, régimes et sol', 'النباتات والأنظمة الغذائية والتربة', [
  ['Plantes et milieux', 'النباتات والأوساط', [
    [['Le cactus est adapté…', 'الصبّار متكيّف مع…'], ['à la sécheresse', 'الجفاف'], [['à la vie dans l’eau', 'العيش في الماء'], ['au froid polaire', 'البرد القطبي']], ['Il stocke l’eau.', 'يخزّن الماء.']],
    [['Les épines limitent…', 'تحدّ الأشواك من…'], ['la perte d’eau', 'فقدان الماء'], [['la photosynthèse', 'التركيب الضوئي'], ['la germination', 'الإنبات']], ['Elles remplacent des feuilles.', 'تعوّض الأوراق.']],
    [['Dans quelle région algérienne la végétation est-elle la plus rare ?', 'في أيّ منطقة جزائرية تكون النباتات أندر ؟'], ['le Sahara', 'الصحراء'], [['le littoral', 'الساحل'], ['l’Atlas tellien', 'الأطلس التلّي']], ['Peu de pluie.', 'أمطار قليلة.']],
    [['Pour tester l’effet de l’eau, on fait varier…', 'لاختبار تأثير الماء نغيّر…'], ['seulement l’eau', 'الماء فقط'], [['tout en même temps', 'كل شيء معًا'], ['rien', 'لا شيء']], ['Un seul facteur à la fois.', 'عاملًا واحدًا في كل مرّة.']],
    [['Les décomposeurs sont…', 'المفكّكات هي…'], ['vers, champignons et bactéries', 'ديدان وفطريات وبكتيريا'], [['les lions', 'الأسود'], ['les fleurs', 'الأزهار']], ['Ils fabriquent l’humus.', 'تصنع الدبال.']],
    [['L’humus est transformé en…', 'يتحوّل الدبال إلى…'], ['sels minéraux', 'أملاح معدنية'], [['métaux', 'معادن'], ['plastique', 'بلاستيك']], ['Les plantes les absorbent.', 'تمتصّها النباتات.']],
  ]],
  ['Régimes alimentaires', 'الأنظمة الغذائية', [
    [['Des canines pointues indiquent un régime…', 'الأنياب المدبّبة تدلّ على نظام…'], ['carnivore', 'لحوم'], [['herbivore', 'عشب'], ['sans nourriture', 'بلا غذاء']], ['Elles déchirent la chair.', 'تمزّق اللحم.']],
    [['De larges molaires plates sont adaptées à…', 'الأضراس العريضة المسطّحة ملائمة لـ…'], ['broyer les végétaux', 'طحن النباتات'], [['déchirer la chair', 'تمزيق اللحم'], ['aspirer le nectar', 'امتصاص الرحيق']], ['Régime herbivore.', 'نظام عشب.']],
    [['Un animal qui mange de tout est…', 'الحيوان الذي يأكل كل شيء هو…'], ['omnivore', 'آكل كل شيء'], [['carnivore', 'آكل لحم'], ['herbivore', 'آكل عشب']], ['Le sanglier, l’homme.', 'الخنزير البرّي والإنسان.']],
    [['Le hérisson est…', 'القنفذ…'], ['insectivore', 'آكل حشرات'], [['herbivore strict', 'آكل عشب فقط'], ['carnivore de gros animaux', 'آكل لحم حيوانات كبيرة']], ['Il mange vers et insectes.', 'يأكل ديدانًا وحشرات.']],
    [['Chez qui l’intestin est-il le plus long ?', 'عند من تكون الأمعاء أطول ؟'], ['l’herbivore', 'آكل العشب'], [['le carnivore', 'آكل اللحم'], ['le serpent', 'الأفعى']], ['Les végétaux sont longs à digérer.', 'النباتات بطيئة الهضم.']],
  ]],
]]);
})();
