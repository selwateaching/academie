/* SVT, CP : cours et exercices supplémentaires (météo, eau, petites bêtes). */
(function () { const d = window.SVT_DATA.cp;
d.courses.push(
  { id: 'cp-svt-meteo', icon: '⛅', t: ['Le temps qu’il fait', 'حالة الطقس'],
    i: ['Chaque jour, le ciel est différent : soleil, nuages, pluie ou vent. Apprenons à observer le temps.', 'كل يوم تكون السماء مختلفة : شمس أو غيوم أو مطر أو ريح. هيا نتعلّم ملاحظة الطقس.'],
    steps: [
      [['Observer le ciel', 'نلاحظ السماء'], ['Quand je regarde le ciel, je peux voir le <b>soleil</b>, des <b>nuages</b>, de la <b>pluie</b> ou de la <b>neige</b>. Je sens aussi le <b>vent</b>.', 'عندما أنظر إلى السماء أرى <b>الشمس</b> و<b>الغيوم</b> و<b>المطر</b> أو <b>الثلج</b>. وأحسّ أيضًا بـ<b>الريح</b>.'],
        ['row', [['☀️', 'soleil', 'شمس'], ['☁️', 'nuages', 'غيوم'], ['🌧️', 'pluie', 'مطر'], ['💨', 'vent', 'ريح']]]],
      [['Chaud ou froid ?', 'حارّ أم بارد ؟'], ['En été, il fait chaud. En hiver, il fait froid. Pour savoir s’il fait chaud ou froid, on utilise un <b>thermomètre</b>.', 'في الصيف يكون الجوّ حارًّا. وفي الشتاء يكون باردًا. ولنعرف هل الجوّ حارّ أم بارد نستعمل <b>المحرار</b>.'],
        ['cols', ['Il fait chaud', 'الجوّ حارّ', [['l’été', 'الصيف'], ['la plage', 'الشاطئ']]], ['Il fait froid', 'الجوّ بارد', [['l’hiver', 'الشتاء'], ['la neige', 'الثلج']]]]],
      [['Bien s’habiller', 'ألبس ما يناسب'], ['Quand il pleut, je prends un parapluie. Quand il fait froid, je mets un manteau. Quand il fait très chaud, je mets un chapeau et je bois de l’eau.', 'عندما تمطر آخذ مظلّة. وعندما يكون الجوّ باردًا ألبس معطفًا. وعندما يكون حارًّا جدًّا أضع قبّعة وأشرب الماء.'],
        ['row', [['☂️', 'parapluie', 'مظلّة'], ['🧥', 'manteau', 'معطف'], ['👒', 'chapeau', 'قبّعة']]]],
      [['Le jour et la nuit', 'النهار والليل'], ['Le jour, le soleil nous éclaire. La nuit, on voit la lune et les étoiles. Je dors la nuit pour être en forme.', 'في النهار تضيء لنا الشمس. وفي الليل نرى القمر والنجوم. أنام ليلًا لأكون نشيطًا.'],
        ['row', [['🌞', 'le jour', 'النهار'], ['🌙', 'la nuit', 'الليل']]]],
    ],
    recap: [['Le ciel change chaque jour : soleil, nuages, pluie, vent.', 'تتغيّر السماء كل يوم : شمس وغيوم ومطر وريح.'], ['Le thermomètre mesure la température.', 'المحرار يقيس درجة الحرارة.'], ['Je m’habille selon le temps.', 'ألبس حسب الطقس.']],
    quiz: [[['Que prend-on quand il pleut ?', 'ماذا نأخذ عندما تمطر ؟'], [['un parapluie', 'مظلّة'], ['un chapeau de plage', 'قبّعة الشاطئ']], 0], [['Que mesure le thermomètre ?', 'ماذا يقيس المحرار ؟'], [['la température', 'الحرارة'], ['le vent', 'الريح']], 0]] },
  { id: 'cp-svt-eau', icon: '💧', t: ['L’eau', 'الماء'],
    i: ['L’eau est partout dans notre vie. À quoi sert-elle ? Comment ne pas la gaspiller ?', 'الماء في كل مكان في حياتنا. فيمَ يفيد ؟ وكيف لا نبذّره ؟'],
    steps: [
      [['À quoi sert l’eau ?', 'فيمَ يفيد الماء ؟'], ['Je bois de l’eau, je me lave, on cuisine avec de l’eau et on arrose les plantes. Sans eau, aucun être vivant ne peut vivre.', 'أشرب الماء وأغتسل به ونطبخ به ونسقي النباتات. وبدون ماء لا يستطيع أيّ كائن حيّ أن يعيش.'],
        ['row', [['🥤', 'boire', 'الشرب'], ['🛁', 'se laver', 'الاغتسال'], ['🍲', 'cuisiner', 'الطبخ'], ['🪴', 'arroser', 'السقي']]]],
      [['Comment est l’eau ?', 'كيف هو الماء ؟'], ['L’eau est <b>liquide</b>, elle coule. Elle n’a pas de couleur ni d’odeur. Elle prend la forme du verre ou de la bouteille.', 'الماء <b>سائل</b> يجري. وليس له لون ولا رائحة. ويأخذ شكل الكأس أو القنّينة.'],
        ['row', [['🥛', 'verre', 'كأس'], ['🍼', 'biberon', 'رضّاعة'], ['🪣', 'seau', 'دلو']]]],
      [['Où trouve-t-on l’eau ?', 'أين نجد الماء ؟'], ['On trouve l’eau dans la mer, la rivière, le puits et la pluie. L’eau de mer est salée : on ne peut pas la boire.', 'نجد الماء في البحر والوادي والبئر والمطر. وماء البحر مالح : لا يمكن شربه.'],
        ['row', [['🌊', 'la mer', 'البحر'], ['🏞️', 'la rivière', 'الوادي'], ['🕳️', 'le puits', 'البئر']]]],
      [['Ne pas gaspiller', 'لا نبذّر'], ['L’eau est précieuse. Je ferme le robinet après avoir bu ou après m’être lavé les mains. Je ne joue pas avec l’eau propre.', 'الماء ثمين. أغلق الحنفية بعد الشرب أو بعد غسل يديّ. ولا ألعب بالماء النظيف.']],
    ],
    recap: [['Tous les êtres vivants ont besoin d’eau.', 'كل الكائنات الحيّة تحتاج إلى الماء.'], ['L’eau est liquide et prend la forme de son récipient.', 'الماء سائل ويأخذ شكل وعائه.'], ['L’eau de mer est salée.', 'ماء البحر مالح.'], ['Je ne gaspille pas l’eau.', 'لا أبذّر الماء.']],
    quiz: [[['L’eau de mer est…', 'ماء البحر…'], [['salée', 'مالح'], ['sucrée', 'حلو']], 0], [['Après m’être lavé les mains, je…', 'بعد غسل يديّ…'], [['ferme le robinet', 'أغلق الحنفية'], ['laisse couler', 'أترك الماء يجري']], 0]] },
  { id: 'cp-svt-petites-betes', icon: '🐜', t: ['Les petites bêtes du jardin', 'حشرات الحديقة'],
    i: ['Sous les feuilles et sur les fleurs vivent de toutes petites bêtes. Apprenons à les observer avec une loupe.', 'تحت الأوراق وعلى الأزهار تعيش حيوانات صغيرة جدًّا. هيا نتعلّم ملاحظتها بعدسة مكبّرة.'],
    steps: [
      [['Les insectes', 'الحشرات'], ['Un <b>insecte</b> a six pattes et son corps a trois parties. Beaucoup ont des ailes : la mouche, l’abeille, le papillon, la fourmi.', 'للـ<b>حشرة</b> ست أرجل وجسمها من ثلاثة أجزاء. ولكثير منها أجنحة : الذبابة والنحلة والفراشة والنملة.'],
        ['row', [['🐝', 'abeille', 'نحلة'], ['🦋', 'papillon', 'فراشة'], ['🐜', 'fourmi', 'نملة']]]],
      [['Les autres petites bêtes', 'حيوانات صغيرة أخرى'], ['L’araignée a huit pattes : ce n’est pas un insecte. L’escargot n’a pas de pattes : il glisse et porte une coquille. Le ver de terre n’a ni pattes ni coquille.', 'للعنكبوت ثماني أرجل : فهو ليس حشرة. والحلزون ليس له أرجل : ينزلق ويحمل صدفة. ودودة الأرض ليس لها أرجل ولا صدفة.'],
        ['row', [['🕷️', 'araignée', 'عنكبوت'], ['🐌', 'escargot', 'حلزون'], ['🪱', 'ver de terre', 'دودة الأرض']]]],
      [['Des bêtes utiles', 'حيوانات نافعة'], ['L’abeille fait du miel et aide les fleurs à faire des fruits. Le ver de terre aère la terre. La coccinelle mange les pucerons.', 'النحلة تصنع العسل وتساعد الأزهار على إنتاج الثمار. ودودة الأرض تهوّي التربة. وخنفساء الدعسوقة تأكل المنّ.'],
        ['row', [['🍯', 'miel', 'عسل'], ['🌱', 'terre aérée', 'تربة مهوّاة'], ['🐞', 'coccinelle', 'دعسوقة']]]],
      [['Je respecte les petites bêtes', 'أحترم الحيوانات الصغيرة'], ['Je les regarde sans les écraser et je les remets à leur place. Je me lave les mains après le jardin.', 'أنظر إليها دون أن أسحقها وأعيدها إلى مكانها. وأغسل يديّ بعد الحديقة.']],
    ],
    recap: [['Un insecte a six pattes.', 'للحشرة ست أرجل.'], ['L’araignée a huit pattes.', 'للعنكبوت ثماني أرجل.'], ['L’abeille, le ver de terre et la coccinelle sont utiles.', 'النحلة ودودة الأرض والدعسوقة نافعة.']],
    quiz: [[['Combien de pattes a un insecte ?', 'كم رجلًا للحشرة ؟'], [['six', 'ست'], ['huit', 'ثمانٍ']], 0], [['Qui fait le miel ?', 'من يصنع العسل ؟'], [['l’abeille', 'النحلة'], ['la fourmi', 'النملة']], 0]] }
);
d.ex.push(['Temps, eau et petites bêtes', 'الطقس والماء والحيوانات الصغيرة', [
  ['Le temps et l’eau', 'الطقس والماء', [
    [['Quand il pleut, je prends…', 'عندما تمطر آخذ…'], ['un parapluie', 'مظلّة'], [['des lunettes de plage', 'نظّارات الشاطئ'], ['un ballon', 'كرة']], ['Le parapluie protège de la pluie.', 'المظلّة تحمي من المطر.']],
    [['Que mesure un thermomètre ?', 'ماذا يقيس المحرار ؟'], ['la température', 'الحرارة'], [['la pluie', 'المطر'], ['le vent', 'الريح']], ['Il dit s’il fait chaud ou froid.', 'يبيّن هل الجوّ حارّ أم بارد.']],
    [['Quelle saison est la plus froide ?', 'أيّ فصل هو الأبرد ؟'], ['l’hiver', 'الشتاء'], [['l’été', 'الصيف'], ['le printemps', 'الربيع']], ['En hiver, il fait froid.', 'في الشتاء يكون الجوّ باردًا.']],
    [['L’eau de mer est…', 'ماء البحر…'], ['salée', 'مالح'], [['sucrée', 'حلو'], ['bonne à boire', 'صالح للشرب']], ['On ne boit pas l’eau de mer.', 'لا نشرب ماء البحر.']],
    [['L’eau est…', 'الماء…'], ['liquide', 'سائل'], [['solide', 'صلب'], ['rouge', 'أحمر']], ['Elle coule.', 'يجري.']],
    [['Pour économiser l’eau, je…', 'لكي أقتصد في الماء…'], ['ferme le robinet', 'أغلق الحنفية'], [['laisse couler l’eau', 'أترك الماء يجري'], ['joue avec le tuyau', 'ألعب بالأنبوب']], ['Ne pas gaspiller l’eau.', 'لا نبذّر الماء.']],
  ]],
  ['Petites bêtes', 'الحيوانات الصغيرة', [
    [['Un insecte a…', 'للحشرة…'], ['six pattes', 'ست أرجل'], [['huit pattes', 'ثماني أرجل'], ['quatre pattes', 'أربع أرجل']], ['Fourmi, mouche, abeille.', 'نملة وذبابة ونحلة.']],
    [['Combien de pattes a une araignée ?', 'كم رجلًا للعنكبوت ؟'], ['huit', 'ثماني'], [['six', 'ست'], ['deux', 'اثنتان']], ['L’araignée n’est pas un insecte.', 'العنكبوت ليس حشرة.']],
    [['Qui fait le miel ?', 'من يصنع العسل ؟'], ['l’abeille', 'النحلة'], [['la fourmi', 'النملة'], ['l’araignée', 'العنكبوت']], ['Elle butine les fleurs.', 'تمتصّ رحيق الأزهار.']],
    [['Quelle bête porte une coquille ?', 'أيّ حيوان يحمل صدفة ؟'], ['l’escargot', 'الحلزون'], [['la fourmi', 'النملة'], ['le papillon', 'الفراشة']], ['La coquille le protège.', 'تحميه الصدفة.']],
    [['Qui aère la terre ?', 'من يهوّي التربة ؟'], ['le ver de terre', 'دودة الأرض'], [['la mouche', 'الذبابة'], ['le moustique', 'البعوضة']], ['Il creuse des galeries.', 'يحفر أنفاقًا.']],
  ]],
]]);
})();
