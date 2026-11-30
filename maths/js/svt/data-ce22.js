/* SVT, CE2 : cours et exercices supplémentaires (arbres, ferme, œil et oreille). */
(function () { const d = window.SVT_DATA.ce2;
d.courses.push(
  { id: 'ce2-svt-arbres', icon: '🌲', t: ['Les arbres et la forêt', 'الأشجار والغابة'],
    i: ['Les arbres sont les géants du monde végétal. Ils nous donnent de l’ombre, du bois et de l’air pur.', 'الأشجار عمالقة عالم النبات. تعطينا الظلّ والخشب والهواء النقي.'],
    steps: [
      [['Les parties d’un arbre', 'أجزاء الشجرة'], ['Un arbre a des <b>racines</b>, un <b>tronc</b>, des <b>branches</b> et des <b>feuilles</b>. Le tronc est couvert d’écorce qui le protège.', 'للشجرة <b>جذور</b> و<b>جذع</b> و<b>أغصان</b> و<b>أوراق</b>. والجذع مغطّى بلحاء يحميه.'],
        ['parts', '🌳', [['', 'feuilles', 'أوراق'], ['', 'branches', 'أغصان'], ['', 'tronc', 'الجذع'], ['', 'racines', 'جذور']]]],
      [['Feuillus et conifères', 'ذوات الأوراق العريضة والصنوبريات'], ['Le chêne et le peuplier ont des feuilles larges : ce sont des <b>feuillus</b>. Le pin et le cèdre ont des aiguilles : ce sont des <b>conifères</b>. Le cèdre de l’Atlas pousse dans nos montagnes.', 'للبلّوط والحور أوراق عريضة : إنّها <b>ذوات الأوراق العريضة</b>. وللصنوبر والأرز إبر : إنّها <b>صنوبريات</b>. وأرز الأطلس ينمو في جبالنا.'],
        ['cols', ['Feuillus', 'عريضة الأوراق', [['chêne', 'البلّوط'], ['peuplier', 'الحور']]], ['Conifères', 'صنوبريات', [['pin', 'الصنوبر'], ['cèdre', 'الأرز']]]]],
      [['L’âge d’un arbre', 'عمر الشجرة'], ['Chaque année, le tronc grandit en épaisseur et forme un cercle. En comptant les cercles sur une section de tronc, on connaît l’âge de l’arbre.', 'كل سنة يزداد سمك الجذع ويكوّن حلقة. وبعدّ الحلقات في مقطع الجذع نعرف عمر الشجرة.'],
        ['row', [['🪵', 'section de tronc', 'مقطع جذع'], ['⭕', 'un cercle = un an', 'حلقة = سنة']]]],
      [['À quoi servent les forêts ?', 'فيمَ تفيد الغابات ؟'], ['La forêt donne du bois, abrite les animaux, retient la terre et nettoie l’air. Les incendies et les coupes sans contrôle la détruisent : il faut la protéger.', 'تعطي الغابة الخشب وتأوي الحيوانات وتمسك التربة وتنقّي الهواء. والحرائق والقطع غير المراقب تدمّرها : يجب حمايتها.'],
        ['row', [['🪵', 'bois', 'خشب'], ['🦌', 'abri', 'مأوى'], ['🌬️', 'air pur', 'هواء نقيّ']]]],
    ],
    recap: [['Un arbre a des racines, un tronc, des branches et des feuilles.', 'للشجرة جذور وجذع وأغصان وأوراق.'], ['Feuillus et conifères sont deux familles d’arbres.', 'ذوات الأوراق العريضة والصنوبريات عائلتان من الأشجار.'], ['Un cercle du tronc = une année.', 'حلقة في الجذع = سنة.']],
    quiz: [[['Le pin est…', 'الصنوبر…'], [['un conifère', 'صنوبري'], ['un feuillu', 'عريض الأوراق']], 0], [['Que compte-t-on pour connaître l’âge d’un arbre ?', 'ماذا نعدّ لنعرف عمر الشجرة ؟'], [['les cercles du tronc', 'حلقات الجذع'], ['les feuilles', 'الأوراق']], 0]] },
  { id: 'ce2-svt-ferme', icon: '🐄', t: ['Les animaux de la ferme', 'حيوانات المزرعة'],
    i: ['À la ferme, des animaux sont élevés pour ce qu’ils nous apportent : lait, œufs, laine, viande.', 'في المزرعة تُربّى حيوانات لما تقدّمه لنا : الحليب والبيض والصوف واللحم.'],
    steps: [
      [['L’élevage', 'التربية'], ['L’<b>élevage</b>, c’est soigner et nourrir des animaux. L’éleveur donne à manger, à boire et un abri. Il appelle le vétérinaire quand ils sont malades.', '<b>التربية</b> هي العناية بالحيوانات وإطعامها. يقدّم المربّي الطعام والماء والمأوى. ويستدعي البيطري عندما تمرض.']],
      [['Ce qu’ils nous donnent', 'ما تعطينا إيّاه'], ['La vache et la chèvre donnent du <b>lait</b>. La poule donne des <b>œufs</b>. Le mouton donne de la <b>laine</b>. Beaucoup donnent aussi de la <b>viande</b>.', 'البقرة والماعز تعطيان <b>الحليب</b>. والدجاجة تعطي <b>البيض</b>. والخروف يعطي <b>الصوف</b>. وكثير منها يعطي <b>اللحم</b> أيضًا.'],
        ['row', [['🥛', 'lait', 'حليب'], ['🥚', 'œufs', 'بيض'], ['🧶', 'laine', 'صوف']]]],
      [['Du lait au fromage', 'من الحليب إلى الجبن'], ['Avec le lait, on fabrique du yaourt, du beurre, du lait caillé (l’ben) et du fromage. Ces produits laitiers donnent du calcium.', 'بالحليب نصنع اللبن الرائب والزبدة واللبن والجبن. وهذه المشتقّات تعطي الكالسيوم.'],
        ['row', [['🥛', 'lait', 'حليب'], ['🧈', 'beurre', 'زبدة'], ['🧀', 'fromage', 'جبن']]]],
      [['Les petits de la ferme', 'صغار المزرعة'], ['La vache a un veau, la brebis un agneau, la chèvre un chevreau, la poule des poussins. Les mammifères sont allaités, les poussins sortent d’un œuf.', 'للبقرة عجل وللنعجة حمل وللماعز جدي وللدجاجة كتاكيت. الثدييات ترضع صغارها والكتاكيت تخرج من بيضة.'],
        ['row', [['🐄', 'vache → veau', 'بقرة ← عجل'], ['🐑', 'brebis → agneau', 'نعجة ← حمل'], ['🐔', 'poule → poussin', 'دجاجة ← كتكوت']]]],
    ],
    recap: [['L’éleveur nourrit et soigne ses animaux.', 'المربّي يطعم حيواناته ويعتني بها.'], ['Lait, œufs, laine et viande viennent de la ferme.', 'الحليب والبيض والصوف واللحم تأتي من المزرعة.'], ['Le lait donne yaourt, beurre et fromage.', 'الحليب يعطي اللبن والزبدة والجبن.']],
    quiz: [[['Qui donne de la laine ?', 'من يعطي الصوف ؟'], [['le mouton', 'الخروف'], ['la poule', 'الدجاجة']], 0], [['Le petit de la brebis est…', 'صغير النعجة هو…'], [['l’agneau', 'الحمل'], ['le veau', 'العجل']], 0]] },
  { id: 'ce2-svt-oeil-oreille', icon: '👁️', t: ['L’œil et l’oreille', 'العين والأذن'],
    i: ['Les yeux et les oreilles sont des organes très fragiles. Comment fonctionnent-ils ? Comment les protéger ?', 'العينان والأذنان عضوان هشّان جدًّا. كيف يشتغلان ؟ وكيف نحميهما ؟'],
    steps: [
      [['L’œil', 'العين'], ['L’œil a une <b>pupille</b> (le trou noir), un <b>iris</b> (la partie colorée) et un blanc. La pupille laisse entrer la lumière : elle s’agrandit dans le noir et rétrécit à la lumière forte.', 'للعين <b>بؤبؤ</b> (الثقب الأسود) و<b>قزحية</b> (الجزء الملوّن) وبياض. ويدخل الضوء من البؤبؤ : يتّسع في الظلام ويضيق في الضوء القوي.'],
        ['parts', '👁️', [['', 'pupille', 'البؤبؤ'], ['', 'iris', 'القزحية'], ['', 'paupière', 'الجفن']]]],
      [['Protéger ses yeux', 'نحمي أعيننا'], ['Les paupières, les cils et les larmes protègent l’œil. Je ne regarde jamais le soleil, je lis avec une bonne lumière et je mets des lunettes si le médecin le dit.', 'تحمي الجفون والأهداب والدموع العين. لا أنظر إلى الشمس أبدًا وأقرأ في إضاءة جيّدة وألبس نظّارات إذا قال الطبيب ذلك.']],
      [['L’oreille', 'الأذن'], ['L’oreille a trois parties : l’oreille externe (le pavillon), l’oreille moyenne avec le tympan, et l’oreille interne qui envoie le message au cerveau. Le son fait vibrer le tympan.', 'للأذن ثلاثة أجزاء : الأذن الخارجية (الصيوان) والأذن الوسطى وفيها الطبلة والأذن الداخلية التي ترسل الرسالة إلى الدماغ. والصوت يجعل الطبلة تهتزّ.'],
        ['row', [['👂', 'pavillon', 'الصيوان'], ['🥁', 'tympan', 'الطبلة'], ['🧠', 'cerveau', 'الدماغ']]]],
      [['Protéger ses oreilles', 'نحمي آذاننا'], ['Un bruit très fort abîme l’oreille. Je baisse le volume de la musique, je ne mets pas d’objet dans mon oreille et je me lave les oreilles doucement.', 'الضجيج الشديد يتلف الأذن. أخفض صوت الموسيقى ولا أضع شيئًا في أذني وأنظّف أذنيّ بلطف.'],
        ['bars', [['murmure', 'همس', 30, '#16a34a'], ['conversation', 'حديث', 60, '#f59e0b'], ['concert', 'حفل صاخب', 110, '#ef4444']]]],
    ],
    recap: [['La pupille laisse entrer la lumière.', 'البؤبؤ يُدخل الضوء.'], ['Le son fait vibrer le tympan.', 'الصوت يجعل الطبلة تهتزّ.'], ['Je protège mes yeux et mes oreilles.', 'أحمي عينيّ وأذنيّ.']],
    quiz: [[['La partie colorée de l’œil est…', 'الجزء الملوّن من العين هو…'], [['l’iris', 'القزحية'], ['la pupille', 'البؤبؤ']], 0], [['Que fait vibrer le son ?', 'ماذا يهزّ الصوت ؟'], [['le tympan', 'الطبلة'], ['la paupière', 'الجفن']], 0]] }
);
d.ex.push(['Arbres, ferme et organes des sens', 'الأشجار والمزرعة وأعضاء الحواسّ', [
  ['Arbres et ferme', 'الأشجار والمزرعة', [
    [['Le pin est…', 'الصنوبر…'], ['un conifère', 'صنوبري'], [['un feuillu', 'عريض الأوراق'], ['une fleur', 'زهرة']], ['Il a des aiguilles.', 'له إبر.']],
    [['Que compte-t-on pour connaître l’âge d’un arbre ?', 'ماذا نعدّ لنعرف عمر الشجرة ؟'], ['les cercles du tronc', 'حلقات الجذع'], [['les feuilles', 'الأوراق'], ['les branches', 'الأغصان']], ['Un cercle par année.', 'حلقة لكل سنة.']],
    [['Quelle partie protège le tronc ?', 'أيّ جزء يحمي الجذع ؟'], ['l’écorce', 'اللحاء'], [['la racine', 'الجذر'], ['la fleur', 'الزهرة']], ['L’écorce est comme une peau.', 'اللحاء كالجلد.']],
    [['Qui donne de la laine ?', 'من يعطي الصوف ؟'], ['le mouton', 'الخروف'], [['la poule', 'الدجاجة'], ['la vache', 'البقرة']], ['On tond le mouton.', 'يُجَزّ صوف الخروف.']],
    [['Le petit de la vache est…', 'صغير البقرة هو…'], ['le veau', 'العجل'], [['l’agneau', 'الحمل'], ['le poussin', 'الكتكوت']], ['La vache allaite son veau.', 'البقرة ترضع عجلها.']],
    [['Quel produit vient du lait ?', 'أيّ منتج يأتي من الحليب ؟'], ['le fromage', 'الجبن'], [['le pain', 'الخبز'], ['le miel', 'العسل']], ['Aussi le yaourt et le beurre.', 'وكذلك اللبن والزبدة.']],
  ]],
  ['Œil et oreille', 'العين والأذن', [
    [['La pupille sert à…', 'يفيد البؤبؤ في…'], ['laisser entrer la lumière', 'إدخال الضوء'], [['entendre', 'السمع'], ['sentir', 'الشمّ']], ['Elle change de taille selon la lumière.', 'يتغيّر حجمها حسب الضوء.']],
    [['Dans le noir, la pupille…', 'في الظلام، البؤبؤ…'], ['s’agrandit', 'يتّسع'], [['rétrécit', 'يضيق'], ['disparaît', 'يختفي']], ['Pour laisser entrer plus de lumière.', 'ليُدخل ضوءًا أكثر.']],
    [['Le tympan vibre sous l’effet…', 'تهتزّ الطبلة بتأثير…'], ['du son', 'الصوت'], [['de la lumière', 'الضوء'], ['de l’eau', 'الماء']], ['Puis le message va au cerveau.', 'ثم تذهب الرسالة إلى الدماغ.']],
    [['Pour protéger mes oreilles, je…', 'لأحمي أذنيّ…'], ['baisse le volume', 'أخفض الصوت'], [['mets la musique très fort', 'أرفع الموسيقى كثيرًا'], ['mets un crayon dans l’oreille', 'أضع قلمًا في الأذن']], ['Le bruit fort abîme l’oreille.', 'الضجيج الشديد يتلف الأذن.']],
    [['Jamais regarder directement…', 'لا ننظر مباشرة إلى…'], ['le soleil', 'الشمس'], [['un livre', 'كتاب'], ['un arbre', 'شجرة']], ['Il abîme les yeux.', 'يتلف العينين.']],
  ]],
]]);
})();
