/* SVT, CE1 : cours et exercices supplémentaires (dents, sol, classer les animaux). */
(function () { const d = window.SVT_DATA.ce1;
d.courses.push(
  { id: 'ce1-svt-dents', icon: '🦷', t: ['Les dents', 'الأسنان'],
    i: ['Nous mordons, coupons et broyons les aliments avec nos dents. Comment sont-elles faites et comment les protéger ?', 'نقضم الأطعمة ونقطّعها ونطحنها بأسناننا. كيف هي مصنوعة وكيف نحميها ؟'],
    steps: [
      [['Trois sortes de dents', 'ثلاثة أنواع من الأسنان'], ['Les <b>incisives</b> coupent, les <b>canines</b> déchirent et les <b>molaires</b> broient les aliments.', '<b>القواطع</b> تقطع و<b>الأنياب</b> تمزّق و<b>الأضراس</b> تطحن الأطعمة.'],
        ['row', [['🦷', 'incisives', 'قواطع'], ['🦷', 'canines', 'أنياب'], ['🦷', 'molaires', 'أضراس']]]],
      [['Dents de lait et dents définitives', 'أسنان اللبن والأسنان الدائمة'], ['Un enfant a 20 dents de lait. Elles tombent vers 6 ans et sont remplacées par les dents définitives. Un adulte a 32 dents. Les dents définitives ne repoussent pas.', 'للطفل 20 سنًّا لبنية. وتسقط نحو السادسة من العمر وتحلّ محلّها الأسنان الدائمة. وللبالغ 32 سنًّا. والأسنان الدائمة لا تنبت من جديد.'],
        ['bars', [['dents de lait', 'أسنان لبنية', 20, '#0ea5e9'], ['dents d’adulte', 'أسنان البالغ', 32, '#16a34a']]]],
      [['Protéger ses dents', 'نحمي أسناننا'], ['Je me brosse les dents matin et soir pendant deux minutes. Je mange peu de sucre. Je vais chez le dentiste une fois par an.', 'أنظّف أسناني صباحًا ومساءً مدّة دقيقتين. وآكل القليل من السكّر. وأذهب إلى طبيب الأسنان مرّة في السنة.'],
        ['row', [['🪥', 'brosser', 'التنظيف'], ['🍬', 'peu de sucre', 'سكّر قليل'], ['🧑‍⚕️', 'dentiste', 'طبيب الأسنان']]]],
      [['Les dents des animaux', 'أسنان الحيوانات'], ['Le lion a des canines pointues pour déchirer la viande. La vache a des molaires plates pour broyer l’herbe. Les dents dépendent de la nourriture.', 'للأسد أنياب مدبّبة ليمزّق اللحم. وللبقرة أضراس مسطّحة لتطحن العشب. وتتوقّف الأسنان على الغذاء.'],
        ['cols', ['Carnivore', 'آكل لحم', [['canines pointues', 'أنياب مدبّبة']]], ['Herbivore', 'آكل عشب', [['molaires plates', 'أضراس مسطّحة']]]]],
    ],
    recap: [['Incisives, canines et molaires : trois sortes de dents.', 'قواطع وأنياب وأضراس : ثلاثة أنواع من الأسنان.'], ['20 dents de lait, 32 dents d’adulte.', '20 سنًّا لبنية و32 سنًّا للبالغ.'], ['Brosser matin et soir protège les dents.', 'التنظيف صباحًا ومساءً يحمي الأسنان.']],
    quiz: [[['Quelles dents broient les aliments ?', 'أيّ أسنان تطحن الأطعمة ؟'], [['les molaires', 'الأضراس'], ['les incisives', 'القواطع']], 0], [['Combien de dents a un adulte ?', 'كم سنًّا للبالغ ؟'], [['32', '32'], ['20', '20']], 0]] },
  { id: 'ce1-svt-sol', icon: '🪨', t: ['Le sol et les roches', 'التربة والصخور'],
    i: ['Sous nos pieds, il y a de la terre, du sable, des cailloux. Que contient le sol ?', 'تحت أقدامنا توجد تربة ورمل وحصى. ماذا تحتوي التربة ؟'],
    steps: [
      [['Les éléments du sol', 'مكوّنات التربة'], ['Un sol contient du <b>sable</b>, de l’<b>argile</b>, des petits cailloux, de l’eau, de l’air et des restes de plantes et d’animaux : l’<b>humus</b>.', 'تحتوي التربة على <b>الرمل</b> و<b>الطين</b> وحصى صغيرة وماء وهواء وبقايا نباتات وحيوانات : <b>الدبال</b>.'],
        ['row', [['🏖️', 'sable', 'رمل'], ['🧱', 'argile', 'طين'], ['🍂', 'humus', 'دبال']]]],
      [['Sable et argile', 'الرمل والطين'], ['Le sable est fait de petits grains : l’eau passe vite à travers. L’argile est collante : l’eau passe mal et une flaque se forme.', 'يتكوّن الرمل من حبيبات صغيرة : يمرّ الماء عبره بسرعة. والطين لزج : يمرّ الماء بصعوبة فتتكوّن بركة.'],
        ['cols', ['Sable', 'رمل', [['l’eau passe vite', 'الماء يمرّ بسرعة']]], ['Argile', 'طين', [['l’eau passe mal', 'الماء يمرّ بصعوبة']]]]],
      [['Les roches', 'الصخور'], ['Les cailloux sont des morceaux de roche. Le granite et le grès sont durs. La craie est tendre. Le sable vient de roches usées par l’eau et le vent.', 'الحصى قطع من الصخر. الغرانيت والحجر الرملي صلبان. والطباشير ليّن. والرمل يأتي من صخور بلاها الماء والريح.']],
      [['Les habitants du sol', 'سكّان التربة'], ['Des vers de terre, des fourmis et des milliers de petits êtres vivent dans le sol. Les racines des plantes y puisent l’eau et les sels minéraux.', 'تعيش في التربة ديدان الأرض والنمل وآلاف الكائنات الصغيرة. وتمتصّ جذور النباتات منها الماء والأملاح المعدنية.'],
        ['row', [['🪱', 'ver de terre', 'دودة الأرض'], ['🐜', 'fourmi', 'نملة'], ['🌱', 'racines', 'جذور']]]],
    ],
    recap: [['Le sol contient du sable, de l’argile, de l’humus, de l’eau et de l’air.', 'تحتوي التربة على رمل وطين ودبال وماء وهواء.'], ['L’eau passe vite dans le sable et mal dans l’argile.', 'يمرّ الماء بسرعة في الرمل وبصعوبة في الطين.'], ['Beaucoup d’êtres vivants habitent le sol.', 'كائنات حيّة كثيرة تسكن التربة.']],
    quiz: [[['Où l’eau passe-t-elle le plus vite ?', 'أين يمرّ الماء أسرع ؟'], [['dans le sable', 'في الرمل'], ['dans l’argile', 'في الطين']], 0], [['L’humus vient…', 'يأتي الدبال من…'], [['de restes de plantes et d’animaux', 'بقايا نباتات وحيوانات'], ['de roches seulement', 'الصخور فقط']], 0]] },
  { id: 'ce1-svt-classer', icon: '🗂️', t: ['Classer les animaux', 'تصنيف الحيوانات'],
    i: ['Il y a des millions d’animaux. Pour s’y retrouver, on les range en groupes.', 'هناك ملايين الحيوانات. وللتمييز بينها نصنّفها في مجموعات.'],
    steps: [
      [['Mammifères', 'الثدييات'], ['Les <b>mammifères</b> ont des poils, les femelles allaitent leurs petits : le chat, la vache, le chameau, la chauve-souris.', 'للـ<b>ثدييات</b> شعر أو فرو وتُرضع الإناث صغارها : القطّ والبقرة والجمل والخفّاش.'],
        ['row', [['🐈', 'chat', 'القطّ'], ['🐪', 'chameau', 'الجمل'], ['🦇', 'chauve-souris', 'الخفّاش']]]],
      [['Oiseaux et poissons', 'الطيور والأسماك'], ['Les <b>oiseaux</b> ont des plumes, un bec et pondent des œufs. Les <b>poissons</b> ont des écailles, des nageoires et respirent avec des branchies.', 'للـ<b>طيور</b> ريش ومنقار وتبيض. وللـ<b>أسماك</b> حراشف وزعانف وتتنفّس بالخياشيم.'],
        ['cols', ['Oiseaux', 'طيور', [['plumes', 'ريش'], ['bec', 'منقار']]], ['Poissons', 'أسماك', [['écailles', 'حراشف'], ['nageoires', 'زعانف']]]]],
      [['Insectes et reptiles', 'الحشرات والزواحف'], ['Les insectes ont six pattes. Les <b>reptiles</b> ont la peau couverte d’écailles et rampent ou marchent : le lézard, le serpent, la tortue.', 'للحشرات ست أرجل. وجلد <b>الزواحف</b> مغطّى بحراشف وهي تزحف أو تمشي : السحلية والأفعى والسلحفاة.'],
        ['row', [['🦎', 'lézard', 'السحلية'], ['🐍', 'serpent', 'الأفعى'], ['🐢', 'tortue', 'السلحفاة']]]],
      [['Ranger un animal', 'نصنّف حيوانًا'], ['Pour ranger un animal, on regarde la couverture de son corps, son mode de déplacement et sa naissance (œuf ou petit vivant).', 'لنصنّف حيوانًا ننظر إلى غطاء جسمه وطريقة تنقّله وولادته (بيضة أو صغير حيّ).']],
    ],
    recap: [['Mammifères : poils et lait.', 'الثدييات : شعر وحليب.'], ['Oiseaux : plumes. Poissons : écailles et branchies.', 'الطيور : ريش. الأسماك : حراشف وخياشيم.'], ['Reptiles : peau à écailles.', 'الزواحف : جلد بحراشف.']],
    quiz: [[['La chauve-souris est…', 'الخفّاش…'], [['un mammifère', 'ثديي'], ['un oiseau', 'طائر']], 0], [['Qui a des plumes ?', 'من له ريش ؟'], [['les oiseaux', 'الطيور'], ['les poissons', 'الأسماك']], 0]] }
);
d.ex.push(['Dents, sol et classement', 'الأسنان والتربة والتصنيف', [
  ['Dents et sol', 'الأسنان والتربة', [
    [['Quelles dents broient les aliments ?', 'أيّ أسنان تطحن الأطعمة ؟'], ['les molaires', 'الأضراس'], [['les incisives', 'القواطع'], ['les canines', 'الأنياب']], ['Les molaires sont larges et plates.', 'الأضراس عريضة ومسطّحة.']],
    [['Combien de dents de lait a un enfant ?', 'كم سنًّا لبنية للطفل ؟'], ['20', '20'], [['32', '32'], ['10', '10']], ['Elles tombent vers 6 ans.', 'تسقط نحو السادسة.']],
    [['Combien de fois se brosse-t-on les dents par jour ?', 'كم مرّة ننظّف أسناننا في اليوم ؟'], ['2 fois', 'مرّتين'], [['0 fois', 'لا مرّة'], ['10 fois', '10 مرّات']], ['Matin et soir.', 'صباحًا ومساءً.']],
    [['Le sol contient…', 'تحتوي التربة على…'], ['du sable, de l’argile et de l’humus', 'رمل وطين ودبال'], [['seulement de l’eau', 'ماء فقط'], ['seulement de l’air', 'هواء فقط']], ['Et de l’eau et de l’air.', 'وماء وهواء.']],
    [['Dans quel sol l’eau passe-t-elle mal ?', 'في أيّ تربة يمرّ الماء بصعوبة ؟'], ['dans l’argile', 'في الطين'], [['dans le sable', 'في الرمل'], ['dans les cailloux', 'في الحصى']], ['L’argile est collante.', 'الطين لزج.']],
    [['L’humus vient…', 'يأتي الدبال من…'], ['de restes de plantes et d’animaux', 'بقايا النباتات والحيوانات'], [['de la lune', 'من القمر'], ['du plastique', 'من البلاستيك']], ['Il rend la terre fertile.', 'يجعل التربة خصبة.']],
  ]],
  ['Classer les animaux', 'تصنيف الحيوانات', [
    [['Quel animal est un mammifère ?', 'أيّ حيوان ثديي ؟'], ['le chat', 'القطّ'], [['le poisson', 'السمكة'], ['le lézard', 'السحلية'], ['l’aigle', 'النسر']], ['Il a des poils et allaite ses petits.', 'له فرو ويُرضع صغاره.']],
    [['Quel animal est un reptile ?', 'أيّ حيوان زاحف ؟'], ['le serpent', 'الأفعى'], [['le chat', 'القطّ'], ['le moineau', 'العصفور'], ['le dauphin', 'الدلفين']], ['Sa peau est couverte d’écailles.', 'جلده مغطّى بحراشف.']],
    [['Qui respire avec des branchies ?', 'من يتنفّس بالخياشيم ؟'], ['le poisson', 'السمكة'], [['le chat', 'القطّ'], ['l’oiseau', 'الطائر']], ['Les branchies prennent l’oxygène de l’eau.', 'تأخذ الخياشيم الأكسجين من الماء.']],
    [['Qui a des plumes et un bec ?', 'من له ريش ومنقار ؟'], ['l’oiseau', 'الطائر'], [['le poisson', 'السمكة'], ['la vache', 'البقرة']], ['Les oiseaux pondent des œufs.', 'الطيور تبيض.']],
    [['La chauve-souris est…', 'الخفّاش…'], ['un mammifère', 'ثديي'], [['un oiseau', 'طائر'], ['un insecte', 'حشرة']], ['Elle allaite ses petits.', 'يُرضع صغاره.']],
  ]],
]]);
})();
