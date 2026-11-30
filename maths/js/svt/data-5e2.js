/* SVT, 5e : cours et exercices supplémentaires (muscles et mouvement, roches et fossiles, circulation de la sève). */
(function () { const d = window.SVT_DATA['5e'];
d.courses.push(
  { id: '5e-svt-muscles', icon: '💪', t: ['Muscles, os et mouvement', 'العضلات والعظام والحركة'],
    i: ['Pour lever un bras, il faut que des muscles se contractent. Comment l’effort fatigue-t-il ?', 'لكي نرفع ذراعًا يجب أن تتقلّص عضلات. وكيف يسبّب الجهد التعب ؟'],
    steps: [
      [['Le système musculo-squelettique', 'الجهاز العضلي الهيكلي'], ['Le squelette soutient et protège ; les <b>muscles</b> squelettiques sont attachés aux os par des <b>tendons</b> et les font bouger au niveau des <b>articulations</b>.', 'الهيكل العظمي يسند ويحمي ؛ و<b>العضلات</b> الهيكلية ترتبط بالعظام بواسطة <b>الأوتار</b> وتحرّكها عند <b>المفاصل</b>.'],
        ['row', [['🦴', 'os', 'عظم'], ['🔗', 'tendon', 'وتر'], ['💪', 'muscle', 'عضلة']]]],
      [['Muscles antagonistes', 'العضلات المتضادّة'], ['Un muscle ne sait que se <b>contracter</b>. Pour plier puis tendre le bras, deux muscles travaillent en opposition : le biceps (il plie) et le triceps (il tend).', 'العضلة لا تعرف إلا <b>التقلّص</b>. ولثني الذراع ثمّ بسطها تعمل عضلتان متضادّتان : ذات الرأسين (تثني) وذات الثلاثة رؤوس (تبسط).'],
        ['cols', ['Je plie le bras', 'أثني الذراع', [['biceps contracté', 'ذات الرأسين تتقلّص'], ['triceps relâché', 'ذات الثلاثة رؤوس ترتخي']]], ['Je tends le bras', 'أبسط الذراع', [['triceps contracté', 'ذات الثلاثة رؤوس تتقلّص'], ['biceps relâché', 'ذات الرأسين ترتخي']]]]],
      [['Les besoins du muscle', 'حاجات العضلة'], ['Pour se contracter, le muscle consomme du glucose et du dioxygène apportés par le sang, et produit du CO₂ et de la chaleur. À l’effort, le cœur et la respiration s’accélèrent.', 'لكي تتقلّص تستهلك العضلة الغلوكوز وثنائي الأكسجين اللذين يحملهما الدم وتنتج CO₂ وحرارة. وعند الجهد يتسارع القلب والتنفّس.'],
        ['row', [['🍬', 'glucose + O₂', 'غلوكوز + O₂'], ['💪', 'contraction', 'تقلّص'], ['🔥', 'chaleur + CO₂', 'حرارة + CO₂']]]],
      [['La fatigue musculaire', 'التعب العضلي'], ['Un effort prolongé épuise les réserves et accumule des déchets : le muscle se fatigue et il faut du repos. L’entraînement régulier renforce les muscles et le cœur.', 'الجهد الطويل يستنفد المدّخرات ويراكم الفضلات : فتتعب العضلة ويلزم الراحة. والتدريب المنتظم يقوّي العضلات والقلب.']],
    ],
    recap: [['Les muscles tirent sur les os par les tendons.', 'العضلات تشدّ العظام بالأوتار.'], ['Un muscle se contracte seulement : il faut deux muscles antagonistes.', 'العضلة تتقلّص فقط : فيلزم عضلتان متضادّتان.'], ['Le muscle consomme glucose et dioxygène.', 'العضلة تستهلك الغلوكوز وثنائي الأكسجين.']],
    quiz: [[['Le biceps…', 'ذات الرأسين…'], [['plie le bras', 'تثني الذراع'], ['tend le bras', 'تبسط الذراع']], 0], [['Un tendon relie…', 'يربط الوتر…'], [['un muscle à un os', 'عضلة بعظم'], ['deux muscles', 'عضلتين']], 0]] },
  { id: '5e-svt-roches', icon: '🪨', t: ['Roches, érosion et fossiles', 'الصخور والتعرية والأحافير'],
    i: ['Une falaise, une dune, un fossile dans le calcaire : les roches racontent l’histoire de la Terre.', 'جرف ومنطقة كثبان وأحفورة في الكلس : الصخور تروي تاريخ الأرض.'],
    steps: [
      [['L’érosion', 'التعرية'], ['L’eau, le vent et les glaciers <b>usent</b> les roches. Les morceaux sont emportés par les rivières : c’est le <b>transport</b>. Puis ils se déposent : c’est la <b>sédimentation</b>.', '<b>يفتّت</b> الماء والريح والجليد الصخور. وتحمل الأنهار القطع : هذا هو <b>النقل</b>. ثمّ تترسّب : هذا هو <b>الترسيب</b>.'],
        ['row', [['⛰️', 'érosion', 'التعرية'], ['🌊', 'transport', 'النقل'], ['🏖️', 'dépôt', 'الترسيب']]]],
      [['Les roches sédimentaires', 'الصخور الرسوبية'], ['Les sédiments (sable, boue, coquilles) s’empilent en couches et se transforment en roches : le grès, l’argile et le calcaire. Les couches les plus anciennes sont en bas.', 'تتراكم الرواسب (رمل وطين وأصداف) في طبقات وتتحوّل إلى صخور : الحجر الرملي والطين والكلس. وتكون الطبقات الأقدم في الأسفل.'],
        ['layers', [['Couche récente', 'طبقة حديثة', '#f59e0b'], ['Couche intermédiaire', 'طبقة وسطى', '#92400e'], ['Couche ancienne', 'طبقة قديمة', '#64748b']]]],
      [['Les fossiles', 'الأحافير'], ['Un <b>fossile</b> est le reste ou l’empreinte d’un être vivant conservé dans une roche. Il prouve qu’un être vivant a existé et indique le milieu et l’âge de la couche.', '<b>الأحفورة</b> بقايا كائن حيّ أو أثره محفوظ في صخر. وهي تثبت أنّ كائنًا حيًّا وُجد وتدلّ على وسط الطبقة وعمرها.'],
        ['row', [['🐚', 'coquille', 'صدفة'], ['🦴', 'os fossile', 'عظم متحجّر'], ['🌿', 'empreinte', 'أثر']]]],
      [['Fossiles d’Algérie', 'أحافير الجزائر'], ['Le Sahara algérien contient des fossiles de dinosaures et de poissons : il y a eu de l’eau et de la vie là où il y a aujourd’hui du désert. Le Tassili renferme aussi des peintures rupestres.', 'تحتوي الصحراء الجزائرية على أحافير ديناصورات وأسماك : فقد وُجد الماء والحياة حيث توجد اليوم صحراء. ويحوي الطاسيلي كذلك رسومًا صخرية.']],
    ],
    recap: [['Érosion, transport et sédimentation façonnent le paysage.', 'التعرية والنقل والترسيب تشكّل المنظر الطبيعي.'], ['Les roches sédimentaires se forment en couches.', 'الصخور الرسوبية تتكوّن في طبقات.'], ['Un fossile est la trace d’un être vivant dans la roche.', 'الأحفورة أثر كائن حيّ في الصخر.']],
    quiz: [[['La couche la plus ancienne est…', 'الطبقة الأقدم هي…'], [['en bas', 'في الأسفل'], ['en haut', 'في الأعلى']], 0], [['Un fossile est…', 'الأحفورة…'], [['la trace d’un être vivant dans une roche', 'أثر كائن حيّ في صخر'], ['un minéral de laboratoire', 'معدن مخبري']], 0]] },
  { id: '5e-svt-seve', icon: '🌳', t: ['L’eau dans la plante : sève et transpiration', 'الماء في النبتة : النسغ والنتح'],
    i: ['Un grand arbre peut absorber des centaines de litres d’eau par jour. Comment l’eau monte-t-elle jusqu’aux feuilles ?', 'قد تمتصّ شجرة كبيرة مئات اللترات من الماء يوميًّا. كيف يصعد الماء حتى الأوراق ؟'],
    steps: [
      [['L’absorption par les racines', 'الامتصاص بالجذور'], ['Les <b>poils absorbants</b> des racines absorbent l’eau et les sels minéraux du sol. Ils augmentent beaucoup la surface d’absorption.', '<b>الشعيرات الماصّة</b> للجذور تمتصّ الماء والأملاح المعدنية من التربة. وهي تزيد كثيرًا سطح الامتصاص.'],
        ['row', [['🌱', 'racines', 'جذور'], ['💧', 'poils absorbants', 'شعيرات ماصّة'], ['🧂', 'sels minéraux', 'أملاح معدنية']]]],
      [['La sève brute', 'النسغ الخام'], ['L’eau et les sels forment la <b>sève brute</b>. Elle monte des racines aux feuilles dans de petits tubes, les <b>vaisseaux du bois</b>. On le voit avec une plante dont la tige trempe dans de l’eau colorée.', 'يشكّل الماء والأملاح <b>النسغ الخام</b>. ويصعد من الجذور إلى الأوراق في أنابيب صغيرة هي <b>أوعية الخشب</b>. ويمكن رؤية ذلك بنبتة ساقها مغمورة في ماء ملوّن.']],
      [['La transpiration', 'النتح'], ['Les feuilles rejettent de la vapeur d’eau par les <b>stomates</b> : c’est la <b>transpiration</b>. Elle « aspire » la sève vers le haut et rafraîchit la plante.', 'تطرح الأوراق بخار الماء عبر <b>الثغور</b> : هذا هو <b>النتح</b>. وهو « يشفط » النسغ نحو الأعلى ويبرّد النبتة.'],
        ['row', [['☀️', 'chaleur', 'حرارة'], ['💨', 'vapeur d’eau', 'بخار الماء'], ['⬆️', 'la sève monte', 'النسغ يصعد']]]],
      [['La sève élaborée', 'النسغ المُعالَج'], ['Les sucres fabriqués par les feuilles voyagent vers toutes les parties de la plante (racines, fruits) dans d’autres tubes, les <b>vaisseaux du liber</b> : c’est la <b>sève élaborée</b>.', 'تنتقل السكّريات التي تصنعها الأوراق إلى كل أجزاء النبتة (الجذور والثمار) في أنابيب أخرى هي <b>أوعية اللحاء</b> : وهذا هو <b>النسغ المُعالَج</b>.'],
        ['cols', ['Sève brute', 'نسغ خام', [['eau + sels', 'ماء + أملاح'], ['monte', 'يصعد']]], ['Sève élaborée', 'نسغ مُعالَج', [['sucres', 'سكّريات'], ['descend et distribue', 'ينزل ويوزّع']]]]],
    ],
    recap: [['Les poils absorbants absorbent l’eau et les sels.', 'الشعيرات الماصّة تمتصّ الماء والأملاح.'], ['La sève brute monte dans les vaisseaux du bois.', 'النسغ الخام يصعد في أوعية الخشب.'], ['La transpiration aspire la sève vers les feuilles.', 'النتح يشفط النسغ نحو الأوراق.'], ['La sève élaborée distribue les sucres.', 'النسغ المُعالَج يوزّع السكّريات.']],
    quiz: [[['L’eau sort des feuilles par…', 'يخرج الماء من الأوراق عبر…'], [['les stomates', 'الثغور'], ['les racines', 'الجذور']], 0], [['La sève brute contient…', 'يحتوي النسغ الخام على…'], [['de l’eau et des sels', 'ماء وأملاح'], ['des sucres seulement', 'سكّريات فقط']], 0]] }
);
d.ex.push(['Muscles, roches et sève', 'العضلات والصخور والنسغ', [
  ['Muscles', 'العضلات', [
    [['Un muscle sait seulement…', 'العضلة لا تعرف إلا…'], ['se contracter', 'التقلّص'], [['pousser', 'الدفع'], ['s’allonger activement', 'التمدّد الفاعل']], ['D’où les muscles antagonistes.', 'ومن هنا المتضادّات.']],
    [['Qui plie le bras ?', 'من يثني الذراع ؟'], ['le biceps', 'ذات الرأسين'], [['le triceps', 'ذات الثلاثة رؤوس'], ['le tendon', 'الوتر']], ['Le triceps le tend.', 'وذات الثلاثة رؤوس تبسطه.']],
    [['Un tendon relie…', 'يربط الوتر…'], ['un muscle à un os', 'عضلة بعظم'], [['deux os', 'عظمين'], ['deux muscles', 'عضلتين']], ['Les ligaments relient les os.', 'الأربطة تربط العظام.']],
    [['Le muscle qui travaille consomme…', 'العضلة العاملة تستهلك…'], ['glucose et dioxygène', 'الغلوكوز وثنائي الأكسجين'], [['plastique', 'بلاستيك'], ['argon', 'الأرغون']], ['Et produit CO₂ et chaleur.', 'وتنتج CO₂ وحرارة.']],
    [['À l’effort, le cœur…', 'عند الجهد، القلب…'], ['bat plus vite', 'ينبض أسرع'], [['bat plus lentement', 'ينبض أبطأ'], ['s’arrête', 'يتوقّف']], ['Pour apporter plus de dioxygène.', 'ليوصل ثنائي الأكسجين أكثر.']],
  ]],
  ['Roches et sève', 'الصخور والنسغ', [
    [['Dans une série de couches, la plus ancienne est…', 'في سلسلة طبقات، الأقدم هي…'], ['en bas', 'في الأسفل'], [['en haut', 'في الأعلى'], ['au milieu toujours', 'في الوسط دائمًا']], ['Principe de superposition.', 'مبدأ التراكب.']],
    [['Le calcaire est une roche…', 'الكلس صخر…'], ['sédimentaire', 'رسوبي'], [['volcanique', 'بركاني'], ['métallique', 'معدني']], ['Formée de dépôts.', 'تكوّن من رواسب.']],
    [['Un fossile est…', 'الأحفورة…'], ['la trace d’un être vivant dans une roche', 'أثر كائن حيّ في صخر'], [['un caillou rond', 'حصاة مستديرة'], ['une pierre précieuse', 'حجر كريم']], ['Il donne l’âge de la couche.', 'يعطي عمر الطبقة.']],
    [['Les poils absorbants sont sur…', 'الشعيرات الماصّة توجد على…'], ['les racines', 'الجذور'], [['les feuilles', 'الأوراق'], ['les fleurs', 'الأزهار']], ['Ils absorbent l’eau.', 'تمتصّ الماء.']],
    [['La transpiration se fait par…', 'يتمّ النتح عبر…'], ['les stomates', 'الثغور'], [['les racines', 'الجذور'], ['le tronc', 'الجذع']], ['Vapeur d’eau.', 'بخار الماء.']],
    [['La sève brute monte dans…', 'يصعد النسغ الخام في…'], ['les vaisseaux du bois', 'أوعية الخشب'], [['les vaisseaux du liber', 'أوعية اللحاء'], ['les stomates', 'الثغور']], ['Elle contient l’eau et les sels.', 'يحتوي الماء والأملاح.']],
  ]],
]]);
})();
