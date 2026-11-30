/* SVT, CM2 : cours et exercices supplémentaires (Terre, espèces menacées, santé). */
(function () { const d = window.SVT_DATA.cm2;
d.courses.push(
  { id: 'cm2-svt-terre', icon: '🌋', t: ['La Terre : volcans et séismes', 'الأرض : البراكين والزلازل'],
    i: ['Parfois la Terre tremble ou un volcan se réveille. Que se passe-t-il sous nos pieds ?', 'أحيانًا تهتزّ الأرض أو يستيقظ بركان. ماذا يحدث تحت أقدامنا ؟'],
    steps: [
      [['L’intérieur de la Terre', 'باطن الأرض'], ['La Terre est faite de couches : la <b>croûte</b> sur laquelle nous vivons, le <b>manteau</b> très chaud et le <b>noyau</b> au centre.', 'تتكوّن الأرض من طبقات : <b>القشرة</b> التي نعيش عليها و<b>الستار</b> الحارّ جدًّا و<b>النواة</b> في المركز.'],
        ['layers', [['Croûte', 'القشرة', '#92400e'], ['Manteau', 'الستار', '#f59e0b'], ['Noyau', 'النواة', '#ef4444']]]],
      [['Les volcans', 'البراكين'], ['Un <b>volcan</b> est une montagne par où sortent de la lave, des cendres et des gaz venant de l’intérieur de la Terre. La lave refroidie devient une roche dure.', '<b>البركان</b> جبل تخرج منه حمم ورماد وغازات قادمة من باطن الأرض. والحمم المبرّدة تصير صخرًا صلبًا.'],
        ['row', [['🌋', 'volcan', 'البركان'], ['🔥', 'lave', 'حمم'], ['🪨', 'roche dure', 'صخر صلب']]]],
      [['Les séismes', 'الزلازل'], ['Un <b>séisme</b> est un tremblement du sol. Il se produit quand de grands blocs de la croûte bougent. Il peut abîmer des bâtiments : on construit solide et on apprend les bons gestes.', '<b>الزلزال</b> اهتزاز في الأرض. يحدث عندما تتحرّك كتل كبيرة من القشرة. وقد يتلف المباني : لذلك نبني بقوّة ونتعلّم التصرّف الصحيح.'],
        ['row', [['🏠', 'bâtiment solide', 'بناء متين'], ['🪑', 'se mettre sous une table', 'الاحتماء تحت طاولة'], ['🏃', 'sortir après', 'الخروج بعد ذلك']]]],
      [['Les roches', 'الصخور'], ['Il y a des roches issues du volcan (basalte), des roches formées au fond de la mer (calcaire) et des roches très dures (granite). Les roches servent à construire.', 'هناك صخور ناتجة عن البراكين (البازلت) وصخور تكوّنت في قاع البحر (الكلس) وصخور شديدة الصلابة (الغرانيت). وتُستعمل الصخور في البناء.']],
    ],
    recap: [['La Terre a une croûte, un manteau et un noyau.', 'للأرض قشرة وستار ونواة.'], ['Un volcan rejette lave, cendres et gaz.', 'البركان يقذف حمما ورمادًا وغازات.'], ['Un séisme est un tremblement de la croûte.', 'الزلزال اهتزاز في القشرة.']],
    quiz: [[['Sur quelle couche vivons-nous ?', 'على أيّ طبقة نعيش ؟'], [['la croûte', 'القشرة'], ['le noyau', 'النواة']], 0], [['Pendant un séisme, je…', 'أثناء الزلزال…'], [['me protège sous une table', 'أحتمي تحت طاولة'], ['monte sur un balcon', 'أصعد إلى شرفة']], 0]] },
  { id: 'cm2-svt-menaces', icon: '🐆', t: ['Espèces menacées et protection', 'الأنواع المهدَّدة وحمايتها'],
    i: ['Certains animaux et plantes sont en danger de disparaître. Pourquoi et comment les sauver ?', 'بعض الحيوانات والنباتات مهدَّدة بالانقراض. لماذا وكيف ننقذها ؟'],
    steps: [
      [['Qu’est-ce qu’une espèce menacée ?', 'ما هو النوع المهدَّد ؟'], ['Une espèce est <b>menacée</b> quand il en reste très peu d’individus. Si le dernier meurt, l’espèce a <b>disparu</b> pour toujours.', 'يكون النوع <b>مهدَّدًا</b> عندما يبقى منه أفراد قليلون جدًّا. وإذا مات آخرهم <b>انقرض</b> النوع إلى الأبد.']],
      [['Des exemples chez nous', 'أمثلة عندنا'], ['En Algérie, le guépard du Sahara, le fennec, le singe magot et la gazelle sont menacés. Le lion de l’Atlas a déjà disparu à l’état sauvage.', 'في الجزائر يهدَّد فهد الصحراء والفنك وقرد الماغو والغزال. وقد انقرض أسد الأطلس في البرّية.'],
        ['row', [['🐆', 'guépard', 'الفهد'], ['🦊', 'fennec', 'الفنك'], ['🐒', 'singe magot', 'قرد الماغو']]]],
      [['Les causes', 'الأسباب'], ['La chasse, la destruction des forêts, la pollution et le commerce d’animaux sauvages sont les principales causes. Le changement du climat en ajoute.', 'الصيد وتدمير الغابات والتلوّث وتجارة الحيوانات البرّية هي الأسباب الرئيسية. ويضيف تغيّر المناخ سببًا آخر.'],
        ['row', [['🔫', 'chasse', 'الصيد'], ['🪓', 'déforestation', 'قطع الغابات'], ['🏭', 'pollution', 'التلوّث']]]],
      [['Les protéger', 'حمايتها'], ['On crée des parcs nationaux (Tassili, Ahaggar, Djurdjura), on interdit la chasse de certaines espèces, on reboise et on élève des animaux pour les relâcher.', 'نُنشئ حظائر وطنية (الطاسيلي والأهقار وجرجرة) ونمنع صيد بعض الأنواع ونعيد التشجير ونربّي حيوانات لإطلاقها.'],
        ['row', [['🏞️', 'parc national', 'حظيرة وطنية'], ['🌱', 'reboisement', 'إعادة التشجير'], ['🚫', 'chasse interdite', 'منع الصيد']]]],
    ],
    recap: [['Une espèce menacée risque de disparaître.', 'النوع المهدَّد يوشك على الانقراض.'], ['Chasse, déforestation et pollution sont des causes.', 'الصيد وقطع الغابات والتلوّث أسباب.'], ['Parcs nationaux et reboisement protègent les espèces.', 'الحظائر الوطنية وإعادة التشجير تحمي الأنواع.']],
    quiz: [[['Un parc national sert à…', 'تفيد الحظيرة الوطنية في…'], [['protéger la nature', 'حماية الطبيعة'], ['chasser librement', 'الصيد بحرّية']], 0], [['Une espèce disparue…', 'النوع المنقرض…'], [['n’existe plus', 'لم يعد موجودًا'], ['revient chaque année', 'يعود كل سنة']], 0]] },
  { id: 'cm2-svt-sante', icon: '💉', t: ['La santé : maladies et vaccins', 'الصحّة : الأمراض واللقاحات'],
    i: ['Comment nous protégeons-nous des maladies ? Grâce à l’hygiène, à la vaccination et aux médecins.', 'كيف نحمي أنفسنا من الأمراض ؟ بالنظافة والتلقيح والأطبّاء.'],
    steps: [
      [['Contagieuses ou non ?', 'معدية أم لا ؟'], ['Une maladie <b>contagieuse</b> passe d’une personne à l’autre (grippe, rougeole, covid). Une maladie non contagieuse ne se transmet pas (carie, allergie, fracture).', 'المرض <b>المعدي</b> ينتقل من شخص إلى آخر (الإنفلونزا والحصبة وكوفيد). والمرض غير المعدي لا ينتقل (التسوّس والحساسية والكسر).'],
        ['cols', ['Contagieuse', 'معدية', [['grippe', 'الإنفلونزا'], ['rougeole', 'الحصبة']]], ['Non contagieuse', 'غير معدية', [['carie', 'التسوّس'], ['fracture', 'كسر']]]]],
      [['Comment le corps se défend', 'كيف يدافع الجسم'], ['Le corps a des défenseurs : la peau, et surtout les globules blancs qui détruisent les microbes. Parfois il faut des médicaments pour l’aider.', 'للجسم مدافعون : الجلد وخاصّة الكريات البيضاء التي تدمّر الجراثيم. وأحيانًا نحتاج إلى أدوية لمساعدته.']],
      [['Le vaccin', 'اللقاح'], ['Un <b>vaccin</b> apprend au corps à reconnaître un microbe sans nous rendre malades. Grâce aux vaccins, des maladies graves comme la polio ont presque disparu.', '<b>اللقاح</b> يعلّم الجسم التعرّف على جرثوم دون أن يمرضنا. وبفضل اللقاحات كادت أمراض خطيرة كشلل الأطفال تختفي.'],
        ['row', [['💉', 'vaccin', 'لقاح'], ['🛡️', 'défenses', 'دفاعات'], ['✅', 'protégé', 'محميّ']]]],
      [['Le carnet de santé', 'دفتر الصحّة'], ['En Algérie, le calendrier de vaccination protège les enfants dès la naissance. Le carnet de santé note les vaccins faits. Il faut aussi voir le médecin quand on est malade et ne pas prendre de médicaments seul.', 'في الجزائر تحمي رزنامة التلقيح الأطفال منذ الولادة. ويدوّن دفتر الصحّة اللقاحات المنجزة. ويجب أيضًا زيارة الطبيب عند المرض وعدم تناول الأدوية بمفردنا.'],
        ['row', [['📒', 'carnet de santé', 'دفتر الصحّة'], ['👩‍⚕️', 'médecin', 'الطبيب'], ['💊', 'médicament sur ordonnance', 'دواء بوصفة']]]],
    ],
    recap: [['Une maladie contagieuse se transmet.', 'المرض المعدي ينتقل.'], ['Les globules blancs défendent le corps.', 'الكريات البيضاء تدافع عن الجسم.'], ['Le vaccin prépare le corps à se défendre.', 'اللقاح يهيّئ الجسم للدفاع.']],
    quiz: [[['La grippe est…', 'الإنفلونزا…'], [['contagieuse', 'معدية'], ['non contagieuse', 'غير معدية']], 0], [['À quoi sert un vaccin ?', 'فيمَ يفيد اللقاح ؟'], [['à préparer les défenses', 'لتهيئة الدفاعات'], ['à guérir une fracture', 'لشفاء كسر']], 0]] }
);
d.ex.push(['Terre, espèces menacées et santé', 'الأرض والأنواع المهدَّدة والصحّة', [
  ['Terre et nature', 'الأرض والطبيعة', [
    [['Sur quelle couche vivons-nous ?', 'على أيّ طبقة نعيش ؟'], ['la croûte', 'القشرة'], [['le manteau', 'الستار'], ['le noyau', 'النواة']], ['La croûte est la couche la plus fine.', 'القشرة هي الطبقة الأرقّ.']],
    [['Que rejette un volcan ?', 'ماذا يقذف البركان ؟'], ['de la lave, des cendres et des gaz', 'حممًا ورمادًا وغازات'], [['de l’eau potable', 'ماءً صالحًا للشرب'], ['des fruits', 'فواكه']], ['Ils viennent de l’intérieur de la Terre.', 'تأتي من باطن الأرض.']],
    [['Pendant un séisme, il faut…', 'أثناء الزلزال يجب…'], ['se protéger sous une table solide', 'الاحتماء تحت طاولة متينة'], [['sauter par la fenêtre', 'القفز من النافذة'], ['prendre l’ascenseur', 'ركوب المصعد']], ['Puis sortir calmement après les secousses.', 'ثم الخروج بهدوء بعد الهزّات.']],
    [['Une espèce disparue…', 'النوع المنقرض…'], ['n’existe plus', 'لم يعد موجودًا'], [['est protégée par un parc', 'تحميه حظيرة'], ['se reproduit encore', 'لا يزال يتكاثر']], ['C’est définitif.', 'هذا نهائي.']],
    [['Une cause de disparition des espèces est…', 'أحد أسباب انقراض الأنواع هو…'], ['la destruction des forêts', 'تدمير الغابات'], [['la plantation d’arbres', 'غرس الأشجار'], ['les parcs nationaux', 'الحظائر الوطنية']], ['Les animaux perdent leur habitat.', 'تفقد الحيوانات موطنها.']],
    [['Quel parc national est dans le Sahara algérien ?', 'أيّ حظيرة وطنية في الصحراء الجزائرية ؟'], ['le Tassili', 'الطاسيلي'], [['le Djurdjura', 'جرجرة'], ['El Kala', 'القالة']], ['Le Tassili n’Ajjer est aussi un site de l’UNESCO.', 'الطاسيلي ناجر موقع من مواقع اليونسكو.']],
  ]],
  ['Santé', 'الصحّة', [
    [['Quelle maladie est contagieuse ?', 'أيّ مرض معدٍ ؟'], ['la grippe', 'الإنفلونزا'], [['la carie', 'التسوّس'], ['une fracture', 'كسر'], ['une allergie', 'حساسية']], ['Elle passe d’une personne à l’autre.', 'تنتقل من شخص إلى آخر.']],
    [['Qui détruit les microbes dans le sang ?', 'من يدمّر الجراثيم في الدم ؟'], ['les globules blancs', 'الكريات البيضاء'], [['les globules rouges', 'الكريات الحمراء'], ['les os', 'العظام']], ['Ce sont les défenseurs du corps.', 'إنّها مدافعو الجسم.']],
    [['Un vaccin sert à…', 'يفيد اللقاح في…'], ['préparer les défenses du corps', 'تهيئة دفاعات الجسم'], [['guérir une fracture', 'شفاء كسر'], ['remplacer les repas', 'تعويض الوجبات']], ['Sans rendre malade.', 'دون أن يمرض.']],
    [['Où note-t-on les vaccins faits ?', 'أين تُدوَّن اللقاحات المنجزة ؟'], ['dans le carnet de santé', 'في دفتر الصحّة'], [['dans le cahier de maths', 'في دفتر الرياضيات'], ['nulle part', 'لا مكان']], ['Il suit la santé de l’enfant.', 'يتابع صحّة الطفل.']],
    [['Quand je suis malade, je…', 'عندما أمرض…'], ['vois un médecin', 'أزور الطبيب'], [['prends tous les médicaments seul', 'أتناول كل الأدوية بمفردي'], ['ne dis rien', 'لا أقول شيئًا']], ['Les médicaments se prennent sur conseil du médecin.', 'تُؤخذ الأدوية بنصيحة الطبيب.']],
  ]],
]]);
})();
