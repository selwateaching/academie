/* SVT, 4e : cours et exercices supplémentaires (système nerveux, hormones, cycle des roches). */
(function () { const d = window.SVT_DATA['4e'];
d.courses.push(
  { id: '4e-svt-nerveux', icon: '🧠', t: ['Le système nerveux', 'الجهاز العصبي'],
    i: ['Un message nerveux voyage à plus de 100 mètres par seconde. Comment le système nerveux relie-t-il organes des sens, cerveau et muscles ?', 'تنتقل الرسالة العصبية بأكثر من 100 متر في الثانية. كيف يربط الجهاز العصبي بين أعضاء الحواسّ والدماغ والعضلات ؟'],
    steps: [
      [['Les organes du système nerveux', 'أعضاء الجهاز العصبي'], ['Le système nerveux central comprend l’<b>encéphale</b> (cerveau, cervelet, bulbe rachidien) et la <b>moelle épinière</b>. Les <b>nerfs</b> forment le système périphérique.', 'يتكوّن الجهاز العصبي المركزي من <b>الدماغ</b> (المخّ والمخيخ والبصلة السيسائية) و<b>النخاع الشوكي</b>. وتشكّل <b>الأعصاب</b> الجهاز المحيطي.'],
        ['parts', '🧠', [['', 'cerveau', 'المخّ'], ['', 'cervelet', 'المخيخ'], ['', 'bulbe rachidien', 'البصلة السيسائية'], ['', 'moelle épinière', 'النخاع الشوكي']]]],
      [['Le neurone et le message nerveux', 'العصبون والرسالة العصبية'], ['Le <b>neurone</b> est la cellule nerveuse : corps cellulaire, dendrites et axone. Il transmet un <b>message nerveux</b> électrique. Entre deux neurones, la <b>synapse</b> utilise des substances chimiques.', '<b>العصبون</b> هو الخلية العصبية : جسم خلوي وتشعّبات ومحور. وهو ينقل <b>رسالة عصبية</b> كهربائية. وبين عصبونين تستعمل <b>المشبك</b> مواد كيميائية.'],
        ['row', [['🔵', 'dendrites', 'تشعّبات'], ['➖', 'axone', 'المحور'], ['⚡', 'synapse', 'المشبك']]]],
      [['Le réflexe et l’acte volontaire', 'الفعل المنعكس والفعل الإرادي'], ['Dans un <b>réflexe</b>, le message passe par la moelle épinière : réaction rapide et involontaire. Dans un <b>acte volontaire</b>, le cerveau décide : réaction plus lente mais réfléchie.', 'في <b>الفعل المنعكس</b> تمرّ الرسالة عبر النخاع الشوكي : ردّ فعل سريع لا إرادي. وفي <b>الفعل الإرادي</b> يقرّر الدماغ : ردّ فعل أبطأ لكنّه مفكَّر فيه.'],
        ['cols', ['Réflexe', 'فعل منعكس', [['moelle épinière', 'النخاع الشوكي'], ['très rapide', 'سريع جدًّا']]], ['Volontaire', 'فعل إرادي', [['cerveau', 'المخّ'], ['réfléchi', 'مفكَّر فيه']]]]],
      [['Protéger son système nerveux', 'نحمي جهازنا العصبي'], ['Le sommeil, une alimentation équilibrée, le casque et l’absence de drogues, alcool et tabac protègent le système nerveux. Les écrans trop longtemps fatiguent le cerveau.', 'النوم والتغذية المتوازنة والخوذة وغياب المخدّرات والكحول والتبغ تحمي الجهاز العصبي. والشاشات لمدّة طويلة تتعب الدماغ.']],
    ],
    recap: [['Encéphale et moelle épinière : système nerveux central.', 'الدماغ والنخاع الشوكي : الجهاز العصبي المركزي.'], ['Le neurone transmet un message électrique.', 'العصبون ينقل رسالة كهربائية.'], ['Réflexe : par la moelle ; volontaire : par le cerveau.', 'المنعكس : عبر النخاع ؛ الإرادي : عبر المخّ.']],
    quiz: [[['La cellule nerveuse est…', 'الخلية العصبية هي…'], [['le neurone', 'العصبون'], ['le globule rouge', 'الكرية الحمراء']], 0], [['Un réflexe passe par…', 'الفعل المنعكس يمرّ عبر…'], [['la moelle épinière', 'النخاع الشوكي'], ['l’estomac', 'المعدة']], 0]] },
  { id: '4e-svt-hormones', icon: '🍬', t: ['Hormones et glycémie', 'الهرمونات ونسبة السكّر في الدم'],
    i: ['Après un repas sucré, ton taux de sucre dans le sang monte puis redescend. Quelle hormone le régule ?', 'بعد وجبة محلّاة يرتفع سكّر دمك ثم ينزل. أيّ هرمون ينظّمه ؟'],
    steps: [
      [['Les hormones', 'الهرمونات'], ['Une <b>hormone</b> est une substance fabriquée par une glande et transportée par le sang. Elle agit sur des organes précis. Le système hormonal agit plus lentement que le système nerveux mais plus longtemps.', '<b>الهرمون</b> مادّة تصنعها غدّة ويحملها الدم. وهي تؤثّر في أعضاء محدّدة. والجهاز الهرموني أبطأ من الجهاز العصبي لكن تأثيره أطول.'],
        ['row', [['🧪', 'glande', 'غدّة'], ['🩸', 'sang', 'الدم'], ['🎯', 'organe cible', 'العضو الهدف']]]],
      [['La glycémie', 'نسبة السكّر في الدم'], ['La <b>glycémie</b> est le taux de glucose dans le sang. Elle reste proche de 1 g par litre. Elle monte après un repas et baisse à l’effort ou à jeun.', '<b>نسبة السكّر في الدم</b> هي تركيز الغلوكوز في الدم. وتبقى قريبة من 1 غ في اللتر. وترتفع بعد الوجبة وتنخفض عند الجهد أو الصيام.'],
        ['bars', [['à jeun', 'صائم', 1, '#0ea5e9'], ['après repas sucré', 'بعد وجبة محلّاة', 1.6, '#ef4444'], ['après effort', 'بعد جهد', 0.8, '#16a34a']]]],
      [['L’insuline et le glucagon', 'الأنسولين والغلوكاغون'], ['Le pancréas fabrique deux hormones : l’<b>insuline</b> fait baisser la glycémie (le glucose entre dans les cellules et le foie le stocke), le <b>glucagon</b> la fait monter (le foie libère du glucose).', 'ينتج البنكرياس هرمونين : <b>الأنسولين</b> يخفض نسبة السكّر (يدخل الغلوكوز الخلايا ويخزّنه الكبد) و<b>الغلوكاغون</b> يرفعها (يطلق الكبد الغلوكوز).'],
        ['cols', ['Insuline', 'الأنسولين', [['glycémie ↓', 'السكّر ↓']]], ['Glucagon', 'الغلوكاغون', [['glycémie ↑', 'السكّر ↑']]]]],
      [['Le diabète', 'السكّري'], ['Dans le <b>diabète</b>, la glycémie reste trop élevée car l’insuline manque ou agit mal. On le contrôle par l’alimentation, le sport et parfois des injections d’insuline.', 'في <b>السكّري</b> تبقى نسبة السكّر مرتفعة لأنّ الأنسولين ناقص أو لا يعمل جيّدًا. ونتحكّم فيه بالغذاء والرياضة وأحيانًا بحقن الأنسولين.']],
    ],
    recap: [['Une hormone est transportée par le sang et agit sur un organe cible.', 'الهرمون يحمله الدم ويؤثّر في عضو هدف.'], ['L’insuline baisse la glycémie, le glucagon la monte.', 'الأنسولين يخفض السكّر والغلوكاغون يرفعه.'], ['Dans le diabète, la glycémie est trop élevée.', 'في السكّري تكون نسبة السكّر مرتفعة.']],
    quiz: [[['Quel organe fabrique l’insuline ?', 'أيّ عضو ينتج الأنسولين ؟'], [['le pancréas', 'البنكرياس'], ['le poumon', 'الرئة']], 0], [['L’insuline fait…', 'الأنسولين…'], [['baisser la glycémie', 'يخفض السكّر'], ['monter la glycémie', 'يرفع السكّر']], 0]] },
  { id: '4e-svt-roches', icon: '🌋', t: ['Le cycle des roches', 'دورة الصخور'],
    i: ['Les roches se transforment très lentement : une roche volcanique peut devenir du sable, puis une roche sédimentaire, puis être fondue de nouveau.', 'تتحوّل الصخور ببطء شديد : فقد يصير صخر بركاني رملًا ثمّ صخرًا رسوبيًّا ثمّ ينصهر من جديد.'],
    steps: [
      [['Les roches magmatiques', 'الصخور الماجمائية'], ['Une roche <b>magmatique</b> naît du refroidissement du magma. Si le magma refroidit lentement en profondeur, on obtient le <b>granite</b> à gros cristaux. S’il refroidit vite en surface, on obtient le <b>basalte</b>.', 'يتكوّن الصخر <b>الماجمائي</b> من تبرّد الصهارة. وإذا تبرّدت ببطء في العمق نحصل على <b>الغرانيت</b> ببلّورات كبيرة. وإذا تبرّدت بسرعة على السطح نحصل على <b>البازلت</b>.'],
        ['cols', ['Granite', 'غرانيت', [['refroidit lentement', 'تبرّد بطيء'], ['gros cristaux', 'بلّورات كبيرة']]], ['Basalte', 'بازلت', [['refroidit vite', 'تبرّد سريع'], ['petits cristaux', 'بلّورات صغيرة']]]]],
      [['Les roches sédimentaires', 'الصخور الرسوبية'], ['L’érosion détruit les roches ; les débris se déposent et se tassent en couches : grès, calcaire, argile. Elles peuvent contenir des fossiles.', 'تدمّر التعرية الصخور ؛ وتترسّب الحطام وتتراصّ في طبقات : حجر رملي وكلس وطين. وقد تحتوي على أحافير.'],
        ['row', [['⛰️', 'érosion', 'تعرية'], ['🏖️', 'dépôt', 'ترسيب'], ['🧱', 'roche en couches', 'صخر طبقي']]]],
      [['Les roches métamorphiques', 'الصخور المتحوّلة'], ['Sous forte chaleur et forte pression, une roche se transforme sans fondre : le calcaire devient du <b>marbre</b>, l’argile devient de l’<b>ardoise</b>. On parle de métamorphisme.', 'تحت حرارة وضغط شديدين يتحوّل الصخر دون أن ينصهر : فيصير الكلس <b>رخامًا</b> والطين <b>أردوازًا</b>. ويسمّى ذلك التحوّل.'],
        ['row', [['🪨', 'calcaire', 'كلس'], ['🔥', 'chaleur + pression', 'حرارة + ضغط'], ['🏛️', 'marbre', 'رخام']]]],
      [['Le cycle', 'الدورة'], ['Magma → roche magmatique → érosion → sédiments → roche sédimentaire → enfouissement → métamorphisme → fusion → magma : les roches sont recyclées pendant des millions d’années.', 'صهارة ← صخر ماجمائي ← تعرية ← رواسب ← صخر رسوبي ← دفن ← تحوّل ← انصهار ← صهارة : تُعاد تدوير الصخور على مدى ملايين السنين.'],
        ['cycle', [['🌋', 'magma', 'صهارة'], ['⛰️', 'érosion', 'تعرية'], ['🧱', 'sédimentaire', 'رسوبي'], ['🏛️', 'métamorphique', 'متحوّل']]]],
    ],
    recap: [['Magmatique : refroidissement du magma.', 'ماجمائي : تبرّد الصهارة.'], ['Sédimentaire : dépôt et tassement de sédiments.', 'رسوبي : ترسّب الرواسب وتراصّها.'], ['Métamorphique : chaleur et pression sans fusion.', 'متحوّل : حرارة وضغط دون انصهار.']],
    quiz: [[['Le granite est une roche…', 'الغرانيت صخر…'], [['magmatique', 'ماجمائي'], ['sédimentaire', 'رسوبي']], 0], [['Le calcaire devient…', 'يتحوّل الكلس إلى…'], [['du marbre', 'رخام'], ['du basalte', 'بازلت']], 0]] }
);
d.ex.push(['Nerveux, hormones et roches', 'الجهاز العصبي والهرمونات والصخور', [
  ['Nerfs et hormones', 'الأعصاب والهرمونات', [
    [['La cellule nerveuse est…', 'الخلية العصبية هي…'], ['le neurone', 'العصبون'], [['l’ovule', 'البويضة'], ['le globule blanc', 'الكرية البيضاء']], ['Elle transmet un message électrique.', 'تنقل رسالة كهربائية.']],
    [['Un réflexe passe par…', 'الفعل المنعكس يمرّ عبر…'], ['la moelle épinière', 'النخاع الشوكي'], [['l’estomac', 'المعدة'], ['le foie', 'الكبد']], ['Il est rapide et involontaire.', 'سريع ولا إرادي.']],
    [['La synapse est…', 'المشبك هو…'], ['la jonction entre deux neurones', 'نقطة الاتصال بين عصبونين'], [['un organe', 'عضو'], ['un vaisseau', 'وعاء']], ['Elle utilise des substances chimiques.', 'تستعمل مواد كيميائية.']],
    [['Une hormone est transportée par…', 'ينقل الهرمون…'], ['le sang', 'الدم'], [['les nerfs', 'الأعصاب'], ['l’air', 'الهواء']], ['Elle agit sur un organe cible.', 'تؤثّر في عضو هدف.']],
    [['Quelle hormone fait baisser la glycémie ?', 'أيّ هرمون يخفض السكّر في الدم ؟'], ['l’insuline', 'الأنسولين'], [['le glucagon', 'الغلوكاغون'], ['l’adrénaline', 'الأدرينالين']], ['Fabriquée par le pancréas.', 'ينتجه البنكرياس.']],
    [['Une glycémie normale est proche de…', 'نسبة السكّر العادية قريبة من…'], ['1 g par litre', '1 غ في اللتر'], [['10 g par litre', '10 غ في اللتر'], ['0 g par litre', '0 غ في اللتر']], ['Elle est régulée en permanence.', 'تُنظَّم باستمرار.']],
  ]],
  ['Les roches', 'الصخور', [
    [['Le granite se forme par…', 'يتكوّن الغرانيت بـ…'], ['refroidissement lent du magma en profondeur', 'تبرّد بطيء للصهارة في العمق'], [['dépôt de sable', 'ترسّب الرمل'], ['pression sans chaleur', 'ضغط دون حرارة']], ['Gros cristaux.', 'بلّورات كبيرة.']],
    [['Le basalte est issu de…', 'يأتي البازلت من…'], ['lave refroidie en surface', 'حمم تبرّدت على السطح'], [['coquilles', 'أصداف'], ['sable du désert', 'رمل الصحراء']], ['Petits cristaux.', 'بلّورات صغيرة.']],
    [['Le calcaire est une roche…', 'الكلس صخر…'], ['sédimentaire', 'رسوبي'], [['magmatique', 'ماجمائي'], ['métamorphique', 'متحوّل']], ['Souvent avec des fossiles.', 'غالبًا مع أحافير.']],
    [['Le marbre vient de…', 'يأتي الرخام من…'], ['calcaire transformé par chaleur et pression', 'كلس تحوّل بالحرارة والضغط'], [['sable pur', 'رمل صرف'], ['lave seulement', 'حمم فقط']], ['Métamorphisme.', 'تحوّل.']],
    [['Le cycle des roches dure…', 'تدوم دورة الصخور…'], ['des millions d’années', 'ملايين السنين'], [['quelques jours', 'بضعة أيّام'], ['une heure', 'ساعة']], ['Très lent.', 'بطيئة جدًّا.']],
  ]],
]]);
})();
