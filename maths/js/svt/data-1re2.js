/* SVT, 1re : cours et exercices supplémentaires (glycémie, ondes sismiques, contraction musculaire). */
(function () { const d = window.SVT_DATA['1re'];
d.courses.push(
  { id: '1re-svt-glycemie', icon: '🩸', t: ['Régulation de la glycémie', 'تنظيم نسبة السكّر في الدم'],
    i: ['La glycémie reste proche de 1 g/L malgré les repas et les jeûnes. Quel système la régule ?', 'تبقى نسبة السكّر قريبة من 1 غ/ل رغم الوجبات والصيام. أيّ نظام ينظّمها ؟'],
    steps: [
      [['Un paramètre réglé', 'مقدار مضبوط'], ['La <b>glycémie</b> normale est d’environ 1 g/L (5,5 mmol/L). Elle est maintenue constante par un système de <b>régulation</b> avec capteurs, centre de décision et effecteurs.', '<b>نسبة السكّر</b> العادية نحو 1 غ/ل (5,5 ملّيمول/ل). وتُحفَظ ثابتة بنظام <b>تنظيم</b> فيه مستقبلات ومركز قرار ومنفّذات.'],
        ['row', [['🩸', 'capteur', 'مستقبِل'], ['🟡', 'pancréas', 'البنكرياس'], ['🥩', 'foie et muscles', 'الكبد والعضلات']]]],
      [['Les cellules du pancréas', 'خلايا البنكرياس'], ['Les îlots de Langerhans contiennent des cellules <b>β</b> qui sécrètent l’<b>insuline</b> (hypoglycémiante) et des cellules <b>α</b> qui sécrètent le <b>glucagon</b> (hyperglycémiant).', 'تحتوي جزر لانغرهانس على خلايا <b>β</b> تفرز <b>الأنسولين</b> (خافض للسكّر) وخلايا <b>α</b> تفرز <b>الغلوكاغون</b> (رافع للسكّر).'],
        ['cols', ['Cellules β', 'خلايا β', [['insuline', 'الأنسولين'], ['baisse la glycémie', 'يخفض السكّر']]], ['Cellules α', 'خلايا α', [['glucagon', 'الغلوكاغون'], ['monte la glycémie', 'يرفع السكّر']]]]],
      [['Le rétrocontrôle négatif', 'التحكّم الرجعي السلبي'], ['Si la glycémie monte, le pancréas libère de l’insuline : le foie stocke le glucose sous forme de <b>glycogène</b>, les cellules l’utilisent, et la glycémie redescend. Si elle baisse, le glucagon provoque la libération du glucose : elle remonte.', 'إذا ارتفع السكّر يفرز البنكرياس الأنسولين : فيخزّن الكبد الغلوكوز على شكل <b>غليكوجين</b> وتستعمله الخلايا فينزل السكّر. وإذا انخفض يسبّب الغلوكاغون تحرير الغلوكوز فيعود للارتفاع.'],
        ['cycle', [['⬆️', 'glycémie ↑', 'السكّر ↑'], ['💉', 'insuline', 'الأنسولين'], ['⬇️', 'glycémie ↓', 'السكّر ↓'], ['🔼', 'glucagon', 'الغلوكاغون']]]],
      [['Le diabète', 'السكّري'], ['Type 1 : les cellules β sont détruites (maladie auto-immune) : injections d’insuline. Type 2 : les cellules répondent mal à l’insuline (surpoids, sédentarité) : hygiène de vie et médicaments. Le diabète touche beaucoup d’Algériens.', 'النوع 1 : تتلف الخلايا β (مرض مناعي ذاتي) : حقن الأنسولين. النوع 2 : تستجيب الخلايا بشكل ضعيف للأنسولين (زيادة الوزن وقلّة الحركة) : نمط حياة صحّي وأدوية. ويصيب السكّري كثيرًا من الجزائريين.']],
    ],
    recap: [['La glycémie est régulée autour de 1 g/L.', 'تُنظَّم نسبة السكّر حول 1 غ/ل.'], ['Insuline : hypoglycémiante. Glucagon : hyperglycémiant.', 'الأنسولين خافض والغلوكاغون رافع.'], ['Le rétrocontrôle négatif maintient l’équilibre.', 'التحكّم الرجعي السلبي يحفظ التوازن.']],
    quiz: [[['L’insuline est sécrétée par les cellules…', 'يفرز الأنسولين الخلايا…'], [['β du pancréas', 'β في البنكرياس'], ['α du pancréas', 'α في البنكرياس']], 0], [['Le foie stocke le glucose sous forme de…', 'يخزّن الكبد الغلوكوز على شكل…'], [['glycogène', 'غليكوجين'], ['cellulose', 'سيلولوز']], 0]] },
  { id: '1re-svt-ondes', icon: '📈', t: ['Les ondes sismiques et l’intérieur du globe', 'الموجات الزلزالية وباطن الكرة الأرضية'],
    i: ['On n’a jamais foré jusqu’au noyau. Pourtant on sait comment il est fait : grâce aux ondes des séismes.', 'لم نحفر أبدًا حتى النواة. ومع ذلك نعرف تركيبها : بفضل موجات الزلازل.'],
    steps: [
      [['Deux types d’ondes', 'نوعان من الموجات'], ['Un séisme émet des ondes <b>P</b> (primaires, de compression, rapides, traversent les solides et les liquides) et des ondes <b>S</b> (secondaires, de cisaillement, plus lentes, ne traversent pas les liquides).', 'يطلق الزلزال موجات <b>P</b> (أوّلية انضغاطية سريعة تعبر الصلب والسائل) وموجات <b>S</b> (ثانوية قصّية أبطأ لا تعبر السوائل).'],
        ['cols', ['Ondes P', 'موجات P', [['rapides', 'سريعة'], ['solides et liquides', 'صلب وسائل']]], ['Ondes S', 'موجات S', [['plus lentes', 'أبطأ'], ['solides seulement', 'صلب فقط']]]]],
      [['Le sismogramme', 'مخطّط الزلزال'], ['Un sismographe enregistre l’arrivée des ondes. Les P arrivent avant les S : plus le décalage est grand, plus la station est loin de l’épicentre.', 'يسجّل جهاز الرصد الزلزالي وصول الموجات. وتصل P قبل S : وكلّما كبر الفارق ابتعدت المحطّة عن المركز السطحي.'],
        ['row', [['〰️', 'ondes P', 'موجات P'], ['〰️〰️', 'ondes S', 'موجات S'], ['📏', 'décalage', 'الفارق الزمني']]]],
      [['Les discontinuités', 'الانقطاعات'], ['La vitesse des ondes change brusquement à certaines profondeurs : discontinuité de Mohorovičić (croûte/manteau), de Gutenberg (manteau/noyau, vers 2900 km) et de Lehmann (noyau externe/interne).', 'تتغيّر سرعة الموجات فجأة عند أعماق معيّنة : انقطاع موهو (قشرة/ستار) وغوتنبرغ (ستار/نواة نحو 2900 كم) ولمان (نواة خارجية/داخلية).'],
        ['layers', [['Croûte (Moho)', 'قشرة (موهو)', '#92400e'], ['Manteau (Gutenberg)', 'ستار (غوتنبرغ)', '#f59e0b'], ['Noyau externe liquide', 'نواة خارجية سائلة', '#ef4444'], ['Noyau interne solide', 'نواة داخلية صلبة', '#7c3aed']]]],
      [['Pourquoi le noyau externe est liquide', 'لماذا النواة الخارجية سائلة'], ['Les ondes S disparaissent au-delà de 2900 km de profondeur : elles ne traversent pas le noyau externe, donc il est liquide. Les ondes P y ralentissent.', 'تختفي موجات S بعد عمق 2900 كم : فهي لا تعبر النواة الخارجية إذن هي سائلة. وتتباطأ موجات P فيها.']],
    ],
    recap: [['Les ondes P sont rapides ; les ondes S ne traversent pas les liquides.', 'موجات P سريعة وموجات S لا تعبر السوائل.'], ['Les discontinuités délimitent croûte, manteau, noyau.', 'الانقطاعات تحدّد القشرة والستار والنواة.'], ['Le noyau externe est liquide.', 'النواة الخارجية سائلة.']],
    quiz: [[['Quelles ondes arrivent les premières ?', 'أيّ الموجات تصل أوّلًا ؟'], [['les ondes P', 'موجات P'], ['les ondes S', 'موجات S']], 0], [['Les ondes S ne traversent pas…', 'لا تعبر موجات S…'], [['les liquides', 'السوائل'], ['les roches', 'الصخور']], 0]] },
  { id: '1re-svt-contraction', icon: '💪', t: ['La contraction musculaire', 'التقلّص العضلي'],
    i: ['Un muscle se contracte en une fraction de seconde. Comment fonctionne la fibre musculaire ?', 'تتقلّص العضلة في جزء من الثانية. كيف تشتغل الليفة العضلية ؟'],
    steps: [
      [['Du muscle à la myofibrille', 'من العضلة إلى اللييف العضلي'], ['Un muscle est formé de faisceaux de <b>fibres musculaires</b> (cellules longues à plusieurs noyaux). Chaque fibre contient des <b>myofibrilles</b>, faites de sarcomères alignés.', 'تتكوّن العضلة من حزم من <b>الألياف العضلية</b> (خلايا طويلة متعدّدة الأنوية). وتحتوي كل ليفة على <b>لييفات عضلية</b> من قطع (ساركومير) متراصّة.'],
        ['row', [['💪', 'muscle', 'عضلة'], ['🧵', 'fibre', 'ليفة'], ['🔬', 'myofibrille', 'لييف']]]],
      [['Actine et myosine', 'الأكتين والميوزين'], ['Le <b>sarcomère</b> contient des filaments fins d’<b>actine</b> et épais de <b>myosine</b>. Pendant la contraction, les têtes de myosine tirent sur l’actine : les filaments glissent et le sarcomère se raccourcit.', 'يحتوي <b>الساركومير</b> على خيوط رفيعة من <b>الأكتين</b> وسميكة من <b>الميوزين</b>. وأثناء التقلّص تشدّ رؤوس الميوزين الأكتين : فتنزلق الخيوط ويقصر الساركومير.'],
        ['cols', ['Relâché', 'مرتخٍ', [['sarcomère long', 'ساركومير طويل']]], ['Contracté', 'متقلّص', [['sarcomère court', 'ساركومير قصير']]]]],
      [['Le rôle de l’ATP et du calcium', 'دور ATP والكالسيوم'], ['L’influx nerveux libère du <b>calcium</b> dans la fibre, ce qui déclenche l’interaction actine-myosine. L’<b>ATP</b> fournit l’énergie du glissement et permet le relâchement.', 'يحرّر السيّال العصبي <b>الكالسيوم</b> داخل الليفة فيبدأ التفاعل أكتين–ميوزين. و<b>ATP</b> يوفّر طاقة الانزلاق ويسمح بالارتخاء.'],
        ['row', [['⚡', 'influx nerveux', 'سيّال عصبي'], ['⚪', 'calcium', 'الكالسيوم'], ['🔋', 'ATP', 'ATP']]]],
      [['Rigidité cadavérique', 'التيبّس الرمّي'], ['Après la mort, il n’y a plus d’ATP : les têtes de myosine restent attachées à l’actine et le muscle devient rigide. Quelques heures plus tard, les tissus se dégradent.', 'بعد الموت لا يبقى ATP : فتظلّ رؤوس الميوزين ملتصقة بالأكتين وتتيبّس العضلة. وبعد ساعات تتحلّل الأنسجة.']],
    ],
    recap: [['Le muscle contient des fibres, des myofibrilles et des sarcomères.', 'تحتوي العضلة على ألياف ولييفات وساركومير.'], ['La contraction = glissement d’actine et de myosine.', 'التقلّص = انزلاق الأكتين والميوزين.'], ['Calcium et ATP sont indispensables.', 'الكالسيوم وATP ضروريان.']],
    quiz: [[['Pendant la contraction, le sarcomère…', 'أثناء التقلّص، الساركومير…'], [['se raccourcit', 'يقصر'], ['s’allonge', 'يطول']], 0], [['Quelle molécule fournit l’énergie ?', 'أيّ جزيء يوفّر الطاقة ؟'], [['l’ATP', 'ATP'], ['l’ADN', 'ADN']], 0]] }
);
d.ex.push(['Glycémie, séismes et muscle', 'السكّر والزلازل والعضلة', [
  ['Glycémie et muscle', 'السكّر والعضلة', [
    [['Quelle hormone est hypoglycémiante ?', 'أيّ هرمون خافض للسكّر ؟'], ['l’insuline', 'الأنسولين'], [['le glucagon', 'الغلوكاغون'], ['l’adrénaline', 'الأدرينالين']], ['Sécrétée par les cellules β.', 'تفرزه الخلايا β.']],
    [['Le foie stocke le glucose sous forme de…', 'يخزّن الكبد الغلوكوز على شكل…'], ['glycogène', 'غليكوجين'], [['cellulose', 'سيلولوز'], ['amidon', 'نشا']], ['Réserve hépatique.', 'مخزون كبدي.']],
    [['Le diabète de type 1 est dû à…', 'يعود السكّري من النوع 1 إلى…'], ['la destruction des cellules β', 'تلف الخلايا β'], [['un excès de vitamines', 'فرط الفيتامينات'], ['un virus respiratoire', 'فيروس تنفّسي']], ['Maladie auto-immune.', 'مرض مناعي ذاتي.']],
    [['Lors de la contraction, le sarcomère…', 'عند التقلّص، الساركومير…'], ['se raccourcit', 'يقصر'], [['s’allonge', 'يطول'], ['disparaît', 'يختفي']], ['Actine et myosine glissent.', 'ينزلق الأكتين والميوزين.']],
    [['Qui libère le calcium dans la fibre ?', 'ما الذي يحرّر الكالسيوم في الليفة ؟'], ['l’influx nerveux', 'السيّال العصبي'], [['la lumière', 'الضوء'], ['le sucre seul', 'السكّر وحده']], ['Il déclenche la contraction.', 'يطلق التقلّص.']],
  ]],
  ['Ondes sismiques', 'الموجات الزلزالية', [
    [['Quelles ondes arrivent les premières ?', 'أيّ الموجات تصل أوّلًا ؟'], ['les ondes P', 'موجات P'], [['les ondes S', 'موجات S'], ['les deux ensemble', 'الاثنتان معًا']], ['Elles sont plus rapides.', 'أسرع.']],
    [['Les ondes S ne traversent pas…', 'لا تعبر موجات S…'], ['les liquides', 'السوائل'], [['les roches dures', 'الصخور الصلبة'], ['la croûte', 'القشرة']], ['D’où le noyau externe liquide.', 'ومن هنا النواة الخارجية السائلة.']],
    [['La discontinuité de Gutenberg sépare…', 'يفصل انقطاع غوتنبرغ…'], ['le manteau et le noyau', 'الستار والنواة'], [['la croûte et le manteau', 'القشرة والستار'], ['la mer et la terre', 'البحر واليابسة']], ['Vers 2900 km.', 'نحو 2900 كم.']],
    [['Un grand décalage P–S signifie…', 'الفارق الكبير بين P وS يعني…'], ['une station éloignée de l’épicentre', 'محطّة بعيدة عن المركز السطحي'], [['une station proche', 'محطّة قريبة'], ['un séisme faible seulement', 'زلزالًا ضعيفًا فقط']], ['Le décalage croît avec la distance.', 'يزداد الفارق مع المسافة.']],
    [['Le Moho sépare…', 'يفصل موهو…'], ['la croûte et le manteau', 'القشرة والستار'], [['le manteau et le noyau', 'الستار والنواة'], ['la mer et l’air', 'البحر والهواء']], ['Il est à environ 35 km sous les continents.', 'يوجد على عمق نحو 35 كم تحت القارّات.']],
  ]],
]]);
})();
