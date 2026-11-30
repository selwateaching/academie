/* SVT, 3e : cours et exercices supplémentaires (climat, addictions, ressources). */
(function () { const d = window.SVT_DATA['3e'];
d.courses.push(
  { id: '3e-svt-climat', icon: '🌡️', t: ['Effet de serre et changement climatique', 'الاحتباس الحراري والتغيّر المناخي'],
    i: ['La température moyenne de la Terre augmente. Quelle est la cause et que peut-on faire ?', 'يرتفع متوسّط حرارة الأرض. ما السبب وماذا نستطيع أن نفعل ؟'],
    steps: [
      [['L’effet de serre naturel', 'الاحتباس الحراري الطبيعي'], ['Certains gaz de l’atmosphère (vapeur d’eau, CO₂, méthane) retiennent une partie de la chaleur envoyée par le sol : c’est l’<b>effet de serre</b>. Sans lui, la Terre serait à −18 °C au lieu de +15 °C en moyenne.', 'تحتجز بعض غازات الغلاف الجوّي (بخار الماء وCO₂ والميثان) جزءًا من الحرارة المنبعثة من الأرض : وهذا هو <b>الاحتباس الحراري</b>. وبدونه لكانت الأرض عند −18 °C بدل +15 °C في المتوسّط.'],
        ['row', [['☀️', 'rayons du Soleil', 'أشعّة الشمس'], ['🌍', 'sol chauffé', 'أرض مسخَّنة'], ['🫧', 'gaz à effet de serre', 'غازات الاحتباس']]]],
      [['L’effet de serre renforcé', 'الاحتباس الحراري المعزَّز'], ['Brûler du charbon, du pétrole et du gaz, déboiser et élever beaucoup d’animaux ajoutent du CO₂ et du méthane. Le CO₂ de l’air a augmenté d’environ 50 % depuis 1850.', 'حرق الفحم والبترول والغاز وقطع الغابات وتربية الحيوانات بكثرة تضيف CO₂ وميثانًا. وقد زاد CO₂ في الهواء بنحو 50 % منذ 1850.'],
        ['bars', [['1850', '1850', 280, '#16a34a'], ['aujourd’hui', 'اليوم', 420, '#ef4444']]]],
      [['Les conséquences', 'النتائج'], ['Réchauffement, fonte des glaces, hausse du niveau de la mer, sécheresses, canicules, incendies et inondations. Le bassin méditerranéen est très touché : l’Algérie subit plus de sécheresse.', 'احترار وذوبان الجليد وارتفاع مستوى البحر وجفاف وموجات حرّ وحرائق وفيضانات. وحوض المتوسّط متأثّر جدًّا : والجزائر تعاني من جفاف أكبر.'],
        ['row', [['🧊', 'fonte des glaces', 'ذوبان الجليد'], ['🌊', 'mer qui monte', 'ارتفاع البحر'], ['🔥', 'incendies', 'حرائق']]]],
      [['Agir', 'نتحرّك'], ['On réduit les émissions : énergies renouvelables (soleil, vent), économies d’énergie, transports propres, reboisement. Chacun peut agir : éteindre les lumières, marcher, recycler.', 'نخفّض الانبعاثات : طاقات متجدّدة (الشمس والريح) واقتصاد في الطاقة ونقل نظيف وتشجير. ويستطيع كل واحد أن يتحرّك : إطفاء الأضواء والمشي وإعادة التدوير.']],
    ],
    recap: [['L’effet de serre naturel permet la vie.', 'الاحتباس الحراري الطبيعي يتيح الحياة.'], ['Les activités humaines ajoutent du CO₂ et du méthane.', 'الأنشطة البشرية تضيف CO₂ وميثانًا.'], ['Le réchauffement a des conséquences graves.', 'للاحترار نتائج خطيرة.']],
    quiz: [[['Quel gaz est un gaz à effet de serre ?', 'أيّ غاز من غازات الاحتباس ؟'], [['le CO₂', 'CO₂'], ['l’azote', 'الآزوت']], 0], [['Une énergie renouvelable est…', 'الطاقة المتجدّدة هي…'], [['l’énergie solaire', 'الطاقة الشمسية'], ['le charbon', 'الفحم']], 0]] },
  { id: '3e-svt-addictions', icon: '🚭', t: ['Addictions et hygiène de vie', 'الإدمان ونمط الحياة الصحّي'],
    i: ['Tabac, alcool, drogues, écrans : certaines habitudes détruisent la santé. Comment les reconnaître et s’en protéger ?', 'التبغ والكحول والمخدّرات والشاشات : بعض العادات تدمّر الصحّة. كيف نتعرّف عليها ونحمي أنفسنا ؟'],
    steps: [
      [['Qu’est-ce qu’une addiction ?', 'ما هو الإدمان ؟'], ['Une <b>addiction</b> est un besoin irrésistible de consommer une substance ou de répéter un comportement, malgré ses dangers. On devient dépendant et il est très difficile d’arrêter.', '<b>الإدمان</b> حاجة لا تُقاوَم إلى تناول مادّة أو تكرار سلوك رغم أخطاره. فنصبح تابعين ويصعب جدًّا التوقّف.']],
      [['Le tabac', 'التبغ'], ['La fumée contient plus de 4 000 substances dont la <b>nicotine</b> (qui rend dépendant), le goudron (cancérigène) et le monoxyde de carbone (qui prend la place du dioxygène dans le sang). Le tabac abîme les poumons et le cœur.', 'يحتوي الدخان على أكثر من 4000 مادّة منها <b>النيكوتين</b> (الذي يسبّب التبعية) والقطران (مسرطن) وأوّل أكسيد الكربون (الذي يحلّ محلّ الأكسجين في الدم). والتبغ يتلف الرئتين والقلب.'],
        ['row', [['🚬', 'nicotine', 'نيكوتين'], ['🫁', 'poumons abîmés', 'رئتان متضرّرتان'], ['🫀', 'cœur fragilisé', 'قلب ضعيف']]]],
      [['L’alcool et les drogues', 'الكحول والمخدّرات'], ['L’alcool ralentit le cerveau, abîme le foie et provoque des accidents. Les drogues perturbent le système nerveux, détruisent la vie familiale et scolaire. Ils sont dangereux et interdits.', 'يبطّئ الكحول الدماغ ويتلف الكبد ويسبّب الحوادث. وتخلّ المخدّرات بالجهاز العصبي وتدمّر الحياة الأسرية والدراسية. وهي خطيرة وممنوعة.'],
        ['cols', ['Effets', 'الآثار', [['cerveau ralenti', 'دماغ مبطَّأ'], ['foie abîmé', 'كبد متضرّر']]], ['Risques', 'المخاطر', [['accidents', 'حوادث'], ['dépendance', 'تبعية']]]]],
      [['Les écrans et le sommeil', 'الشاشات والنوم'], ['Trop d’écrans fatigue les yeux, réduit le sommeil et peut isoler. Il faut limiter le temps d’écran, bouger, dormir environ 9 heures à cet âge.', 'الإفراط في الشاشات يتعب العينين ويقلّل النوم وقد يعزل. يجب تحديد وقت الشاشة والحركة والنوم نحو 9 ساعات في هذا العمر.'],
        ['row', [['📱', 'écrans limités', 'شاشات محدودة'], ['😴', 'sommeil', 'النوم'], ['🏃', 'sport', 'الرياضة']]]],
      [['Se protéger', 'نحمي أنفسنا'], ['Savoir dire non, parler à ses parents ou à un adulte de confiance, choisir ses amis, faire du sport et des activités qu’on aime. Des centres d’aide existent.', 'أن نعرف قول لا والتحدّث إلى الوالدين أو شخص بالغ موثوق واختيار الأصدقاء وممارسة الرياضة وأنشطة نحبّها. وتوجد مراكز مساعدة.']],
    ],
    recap: [['Une addiction est une dépendance difficile à arrêter.', 'الإدمان تبعية يصعب التوقّف عنها.'], ['Le tabac contient nicotine, goudrons et CO.', 'التبغ يحتوي نيكوتينًا وقطرانًا وأوّل أكسيد الكربون.'], ['Alcool et drogues perturbent le cerveau.', 'الكحول والمخدّرات تخلّ بالدماغ.']],
    quiz: [[['Quelle substance du tabac rend dépendant ?', 'أيّ مادّة في التبغ تسبّب التبعية ؟'], [['la nicotine', 'النيكوتين'], ['le calcium', 'الكالسيوم']], 0], [['Pour être en forme, un ado doit dormir environ…', 'ليكون المراهق نشيطًا عليه أن ينام نحو…'], [['9 heures', '9 ساعات'], ['4 heures', '4 ساعات']], 0]] },
  { id: '3e-svt-ressources', icon: '🔋', t: ['Les ressources naturelles', 'الموارد الطبيعية'],
    i: ['Eau, pétrole, gaz, soleil, vent : d’où viennent nos ressources et comment les préserver ?', 'ماء وبترول وغاز وشمس وريح : من أين تأتي مواردنا وكيف نحافظ عليها ؟'],
    steps: [
      [['Renouvelables ou non ?', 'متجدّدة أم لا ؟'], ['Une ressource <b>renouvelable</b> se reconstitue vite (soleil, vent, eau, bois bien géré). Une ressource <b>non renouvelable</b> met des millions d’années à se former (pétrole, gaz, charbon, minerais).', 'المورد <b>المتجدّد</b> يتجدّد بسرعة (الشمس والريح والماء والخشب المُسيَّر جيّدًا). والمورد <b>غير المتجدّد</b> يحتاج ملايين السنين ليتكوّن (البترول والغاز والفحم والخامات).'],
        ['cols', ['Renouvelables', 'متجدّدة', [['soleil', 'الشمس'], ['vent', 'الريح'], ['eau', 'الماء']]], ['Non renouvelables', 'غير متجدّدة', [['pétrole', 'البترول'], ['gaz', 'الغاز'], ['charbon', 'الفحم']]]]],
      [['L’origine des hydrocarbures', 'أصل المحروقات'], ['Le pétrole et le gaz viennent de restes de micro-organismes marins enfouis dans des roches sédimentaires, transformés pendant des millions d’années. L’Algérie en possède beaucoup au Sahara.', 'البترول والغاز يأتيان من بقايا كائنات مجهرية بحرية دُفنت في صخور رسوبية وتحوّلت على مدى ملايين السنين. وللجزائر منهما الكثير في الصحراء.'],
        ['row', [['🦠', 'micro-organismes', 'كائنات مجهرية'], ['🪨', 'enfouissement', 'دفن'], ['🛢️', 'pétrole et gaz', 'بترول وغاز']]]],
      [['L’eau, une ressource rare', 'الماء مورد نادر'], ['Seulement 3 % de l’eau de la Terre est douce, et une petite partie est accessible. L’Algérie manque d’eau : barrages, dessalement de l’eau de mer et économies sont nécessaires.', 'ثلاثة في المئة فقط من ماء الأرض عذب ويصعب الوصول إلى جزء كبير منه. والجزائر تعاني من ندرة الماء : فتلزم السدود وتحلية مياه البحر والاقتصاد.'],
        ['bars', [['eau salée', 'ماء مالح', 97, '#0ea5e9'], ['eau douce', 'ماء عذب', 3, '#16a34a']]]],
      [['Les énergies renouvelables en Algérie', 'الطاقات المتجدّدة في الجزائر'], ['Le Sahara reçoit beaucoup de soleil : centrales solaires. Il y a aussi de l’éolien et de l’hydraulique. Ces énergies produisent peu de CO₂ et ne s’épuisent pas.', 'تتلقّى الصحراء شمسًا كثيرة : محطّات شمسية. وهناك أيضًا الريح والطاقة المائية. وهذه الطاقات تنتج القليل من CO₂ ولا تنفد.'],
        ['row', [['🔆', 'solaire', 'شمسية'], ['🌬️', 'éolien', 'ريحية'], ['💧', 'hydraulique', 'مائية']]]],
    ],
    recap: [['Renouvelable : se reconstitue vite. Non renouvelable : très lent.', 'متجدّد : يتجدّد بسرعة. غير متجدّد : بطيء جدًّا.'], ['Le pétrole et le gaz viennent de micro-organismes enfouis.', 'البترول والغاز من كائنات مجهرية مدفونة.'], ['Seulement 3 % de l’eau est douce.', '3 % فقط من الماء عذب.']],
    quiz: [[['Le pétrole est…', 'البترول…'], [['non renouvelable', 'غير متجدّد'], ['renouvelable', 'متجدّد']], 0], [['Quelle part de l’eau de la Terre est douce ?', 'ما نسبة الماء العذب على الأرض ؟'], [['environ 3 %', 'نحو 3 %'], ['environ 50 %', 'نحو 50 %']], 0]] }
);
d.ex.push(['Climat, santé et ressources', 'المناخ والصحّة والموارد', [
  ['Climat et ressources', 'المناخ والموارد', [
    [['Quel gaz renforce l’effet de serre ?', 'أيّ غاز يعزّز الاحتباس الحراري ؟'], ['le dioxyde de carbone', 'ثنائي أكسيد الكربون'], [['l’azote', 'الآزوت'], ['l’argon', 'الأرغون']], ['Il vient surtout de la combustion.', 'يأتي أساسًا من الاحتراق.']],
    [['Que provoque le réchauffement climatique ?', 'ماذا يسبّب الاحترار المناخي ؟'], ['fonte des glaces et hausse du niveau de la mer', 'ذوبان الجليد وارتفاع مستوى البحر'], [['moins d’étés chauds', 'صيفًا حارًّا أقلّ'], ['plus de glaciers', 'أنهارًا جليدية أكثر']], ['Et sécheresses et canicules.', 'وجفافًا وموجات حرّ.']],
    [['Une énergie renouvelable est…', 'الطاقة المتجدّدة هي…'], ['l’énergie solaire', 'الطاقة الشمسية'], [['le charbon', 'الفحم'], ['le pétrole', 'البترول']], ['Elle ne s’épuise pas.', 'لا تنفد.']],
    [['Le pétrole vient de…', 'البترول يأتي من…'], ['restes de micro-organismes enfouis', 'بقايا كائنات مجهرية مدفونة'], [['volcans', 'براكين'], ['minerais', 'خامات']], ['Pendant des millions d’années.', 'على مدى ملايين السنين.']],
    [['L’eau douce représente environ…', 'يمثّل الماء العذب نحو…'], ['3 % de l’eau de la Terre', '3 % من ماء الأرض'], [['50 %', '50 %'], ['97 %', '97 %']], ['Elle est précieuse.', 'ثمين.']],
  ]],
  ['Santé et addictions', 'الصحّة والإدمان', [
    [['Quelle substance du tabac rend dépendant ?', 'أيّ مادّة في التبغ تسبّب التبعية ؟'], ['la nicotine', 'النيكوتين'], [['le calcium', 'الكالسيوم'], ['le sucre', 'السكّر']], ['Elle agit sur le cerveau.', 'تؤثّر في الدماغ.']],
    [['Le monoxyde de carbone du tabac…', 'أوّل أكسيد الكربون في التبغ…'], ['prend la place du dioxygène dans le sang', 'يحلّ محلّ الأكسجين في الدم'], [['fortifie les poumons', 'يقوّي الرئتين'], ['améliore le sport', 'يحسّن الرياضة']], ['Le sang transporte moins d’O₂.', 'ينقل الدم أكسجينًا أقلّ.']],
    [['L’alcool abîme surtout…', 'يتلف الكحول خاصّة…'], ['le foie et le cerveau', 'الكبد والدماغ'], [['les ongles', 'الأظافر'], ['les cheveux seulement', 'الشعر فقط']], ['Il provoque aussi des accidents.', 'ويسبّب حوادث أيضًا.']],
    [['Une addiction est…', 'الإدمان هو…'], ['une dépendance difficile à arrêter', 'تبعية يصعب التوقّف عنها'], [['une maladie contagieuse', 'مرض معدٍ'], ['un vaccin', 'لقاح']], ['On peut être aidé.', 'يمكن أن نُساعَد.']],
    [['Pour limiter les risques, il faut…', 'للحدّ من المخاطر يجب…'], ['savoir dire non et en parler à un adulte', 'معرفة قول لا والتحدّث إلى بالغ'], [['essayer une fois', 'التجربة مرّة واحدة'], ['cacher le problème', 'إخفاء المشكلة']], ['On demande de l’aide.', 'نطلب المساعدة.']],
  ]],
]]);
})();
