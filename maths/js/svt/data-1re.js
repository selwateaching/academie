/* SVT, 1re (2e année secondaire) : enzymes et protéines, synthèse des protéines, énergie de la cellule. */
(window.SVT_DATA = window.SVT_DATA || {})['1re'] = {
  courses: [
    { id: '1re-svt-enzymes', icon: '⚗️', t: ['Protéines et enzymes', 'البروتينات والأنزيمات'],
      i: ['Une réaction qui prendrait des jours dans un tube dure une seconde dans nos cellules. Le secret : les enzymes.', 'تفاعل قد يستغرق أيّامًا في أنبوب يتمّ في ثانية داخل خلايانا. السرّ : الأنزيمات.'],
      steps: [
        [['Les protéines', 'البروتينات'], ['Une <b>protéine</b> est une chaîne d’<b>acides aminés</b> (il en existe 20 types). Sa fonction dépend de sa forme dans l’espace, qui dépend de l’ordre des acides aminés.', '<b>البروتين</b> سلسلة من <b>الأحماض الأمينية</b> (يوجد منها 20 نوعًا). وتتوقّف وظيفته على شكله في الفراغ الذي يتوقّف على ترتيب الأحماض الأمينية.'],
          ['row', [['🔴', 'acide aminé', 'حمض أميني'], ['🧶', 'chaîne', 'سلسلة'], ['🧬', 'protéine repliée', 'بروتين مطويّ']]]],
        [['Les enzymes, catalyseurs biologiques', 'الأنزيمات، وسائط حيوية'], ['Une <b>enzyme</b> est une protéine qui accélère une réaction chimique sans être consommée. Le <b>substrat</b> se fixe sur le <b>site actif</b> de l’enzyme, forme un complexe, puis les <b>produits</b> sont libérés.', '<b>الأنزيم</b> بروتين يسرّع تفاعلًا كيميائيًّا دون أن يُستهلك. ويرتبط <b>مادّة التفاعل</b> بـ<b>الموقع الفعّال</b> للأنزيم ويكوّن معقّدًا ثم تتحرّر <b>النواتج</b>.'],
          ['row', [['🔑', 'substrat', 'مادّة التفاعل'], ['🔒', 'site actif', 'الموقع الفعّال'], ['✨', 'produits', 'النواتج']]]],
        [['La spécificité', 'النوعية'], ['Chaque enzyme est <b>spécifique</b> : son site actif ne convient qu’à un substrat (modèle clé-serrure). L’amylase digère l’amidon mais pas les protéines. De plus, elle ne catalyse qu’un seul type de réaction.', 'كل أنزيم <b>نوعي</b> : موقعه الفعّال لا يناسب إلا مادّة تفاعل واحدة (نموذج المفتاح والقفل). فالأميلاز يهضم النشا لا البروتينات. كما أنّه يحفّز نوعًا واحدًا من التفاعلات.']],
        [['Influence de la température et du pH', 'تأثير الحرارة وpH'], ['Chaque enzyme a une température et un pH <b>optimaux</b> (environ 37 °C pour les enzymes humaines). À température trop élevée, la protéine se <b>dénature</b> et perd sa fonction ; le froid ralentit seulement l’enzyme.', 'لكل أنزيم حرارة وpH <b>مثاليّان</b> (نحو 37 °C للأنزيمات البشرية). وعند حرارة مرتفعة جدًّا <b>يتشوّه</b> البروتين ويفقد وظيفته ؛ أمّا البرد فيبطّئ الأنزيم فقط.'],
          ['bars', [['0 °C', '0 °C', 5, '#0ea5e9'], ['20 °C', '20 °C', 50, '#16a34a'], ['37 °C', '37 °C', 100, '#16a34a'], ['60 °C', '60 °C', 5, '#ef4444']]]],
        [['Les enzymes dans la vie quotidienne', 'الأنزيمات في الحياة اليومية'], ['Les enzymes servent à digérer, à fabriquer le fromage et le pain, dans les lessives et en médecine. Un déficit en enzyme peut provoquer des maladies, comme l’intolérance au lactose.', 'تُستعمل الأنزيمات في الهضم وصنع الجبن والخبز وفي المنظّفات وفي الطبّ. ونقص أنزيم قد يسبّب أمراضًا مثل عدم تحمّل اللاكتوز.']],
      ],
      recap: [['Une protéine est une chaîne d’acides aminés repliée.', 'البروتين سلسلة أحماض أمينية مطويّة.'], ['Une enzyme accélère une réaction sans être consommée.', 'الأنزيم يسرّع تفاعلًا دون أن يُستهلك.'], ['Elle est spécifique du substrat et de la réaction.', 'هو نوعي لمادّة التفاعل وللتفاعل.'], ['Elle a une température et un pH optimaux ; la chaleur la dénature.', 'له حرارة وpH مثاليّان ؛ والحرارة تشوّهه.']],
      quiz: [[['Une enzyme est…', 'الأنزيم…'], [['une protéine', 'بروتين'], ['un sucre', 'سكّر']], 0], [['Le froid sur une enzyme…', 'البرد على الأنزيم…'], [['la ralentit', 'يبطّئه'], ['la détruit définitivement', 'يتلفه نهائيًّا']], 0], [['Le substrat se fixe sur…', 'تلتصق مادّة التفاعل بـ…'], [['le site actif', 'الموقع الفعّال'], ['la membrane', 'الغشاء']], 0]] },

    { id: '1re-svt-synthese', icon: '📜', t: ['De l’ADN à la protéine', 'من ADN إلى البروتين'],
      i: ['Notre ADN est un grand livre d’instructions. Comment la cellule lit-elle un gène pour fabriquer une protéine ?', 'ADN كتاب تعليمات كبير. كيف تقرأ الخلية مورّثة لتصنع بروتينًا ؟'],
      steps: [
        [['Le dogme central', 'المبدأ المركزي'], ['L’information circule de l’<b>ADN</b> vers l’<b>ARN</b> (transcription) puis vers la <b>protéine</b> (traduction). L’ADN reste dans le noyau, l’ARN messager sort dans le cytoplasme.', 'تنتقل المعلومات من <b>ADN</b> إلى <b>ARN</b> (النسخ) ثم إلى <b>البروتين</b> (الترجمة). يبقى ADN في النواة ويخرج ARN الرسول إلى الهيولى.'],
          ['row', [['🧬', 'ADN', 'ADN'], ['📜', 'ARN messager', 'ARN الرسول'], ['🧶', 'protéine', 'بروتين']]]],
        [['La transcription', 'النسخ'], ['Dans le noyau, une enzyme (ARN polymérase) copie un gène en une molécule d’<b>ARNm</b>. L’ARN contient la base <b>U</b> (uracile) à la place de T (thymine).', 'في النواة ينسخ أنزيم (بوليميراز ARN) مورّثة إلى جزيء <b>ARNm</b>. ويحتوي ARN القاعدة <b>U</b> (اليوراسيل) بدل T (التيمين).'],
          ['cols', ['ADN', 'ADN', [['A  T  G  C', 'A  T  G  C']]], ['ARNm', 'ARNm', [['U  A  C  G', 'U  A  C  G']]]]],
        [['Le code génétique', 'الشفرة الوراثية'], ['Trois bases de l’ARNm forment un <b>codon</b>. Chaque codon correspond à un acide aminé (par exemple AUG = méthionine, codon de départ). Le code est <b>universel</b> : le même chez presque tous les êtres vivants.', 'تكوّن ثلاث قواعد من ARNm <b>رامزة</b>. وتقابل كل رامزة حمضًا أمينيًّا (مثلًا AUG = ميثيونين وهي رامزة البداية). والشفرة <b>كونية</b> : هي نفسها عند معظم الكائنات الحيّة.']],
        [['La traduction', 'الترجمة'], ['Dans le cytoplasme, les <b>ribosomes</b> lisent l’ARNm codon par codon. Les ARN de transfert apportent les acides aminés, qui sont reliés en chaîne jusqu’à un codon stop.', 'في الهيولى تقرأ <b>الريبوزومات</b> ARNm رامزةً رامزةً. وتحمل ARN الناقلة الأحماض الأمينية التي تُربط في سلسلة حتى رامزة التوقّف.'],
          ['row', [['🔵', 'ribosome', 'الريبوزوم'], ['🔴', 'acides aminés', 'أحماض أمينية'], ['🧶', 'chaîne protéique', 'سلسلة بروتينية']]]],
        [['Les mutations', 'الطفرات'], ['Une <b>mutation</b> modifie la séquence de l’ADN. Elle peut changer un acide aminé, donc la forme de la protéine : drépanocytose, mucoviscidose. Certaines mutations sont sans effet ; d’autres apportent un avantage et alimentent l’évolution.', '<b>الطفرة</b> تغيّر تسلسل ADN. وقد تغيّر حمضًا أمينيًّا وبالتالي شكل البروتين : فقر الدم المنجلي والتليّف الكيسي. وبعض الطفرات بلا أثر وبعضها يمنح ميزة ويغذّي التطوّر.']],
      ],
      recap: [['ADN → ARNm → protéine.', 'ADN ← ARNm ← بروتين.'], ['La transcription a lieu dans le noyau, la traduction sur les ribosomes.', 'يتمّ النسخ في النواة والترجمة على الريبوزومات.'], ['Un codon = 3 bases = 1 acide aminé.', 'رامزة = 3 قواعد = حمض أميني.'], ['Une mutation peut modifier la protéine.', 'قد تغيّر الطفرة البروتين.']],
      quiz: [[['La traduction se fait sur…', 'تتمّ الترجمة على…'], [['les ribosomes', 'الريبوزومات'], ['le noyau', 'النواة']], 0], [['L’ARN contient la base…', 'يحتوي ARN القاعدة…'], [['U', 'U'], ['T', 'T']], 0], [['Un codon est formé de…', 'تتكوّن الرامزة من…'], [['trois bases', 'ثلاث قواعد'], ['une base', 'قاعدة واحدة']], 0]] },

    { id: '1re-svt-energie', icon: '🔋', t: ['L’énergie de la cellule', 'طاقة الخلية'],
      i: ['Pour bouger, penser, grandir, nos cellules ont besoin d’énergie. Comment la tirent-elles du glucose ?', 'لكي نتحرّك ونفكّر وننمو تحتاج خلايانا إلى الطاقة. كيف تستخلصها من الغلوكوز ؟'],
      steps: [
        [['L’ATP, monnaie énergétique', 'ATP عملة الطاقة'], ['Les cellules utilisent une molécule universelle, l’<b>ATP</b>. Quand elle est transformée en ADP, elle libère de l’énergie utilisable pour la contraction musculaire, le transport actif ou la synthèse de molécules.', 'تستعمل الخلايا جزيئًا كونيًّا هو <b>ATP</b>. وعندما يتحوّل إلى ADP يحرّر طاقة قابلة للاستعمال في تقلّص العضلات والنقل النشط وتركيب الجزيئات.'],
          ['row', [['🔋', 'ATP', 'ATP'], ['⚡', 'énergie libérée', 'طاقة محرَّرة'], ['🪫', 'ADP + Pi', 'ADP + Pi']]]],
        [['La respiration cellulaire', 'التنفّس الخلوي'], ['Avec le dioxygène, le glucose est complètement oxydé en CO₂ et en eau. Cela se passe en deux étapes : la <b>glycolyse</b> (dans le cytoplasme) puis, dans les <b>mitochondries</b>, le cycle de Krebs et la chaîne respiratoire. Le rendement est d’environ 36 ATP par glucose.', 'بوجود ثنائي الأكسجين يُؤكسَد الغلوكوز كلّيًّا إلى CO₂ وماء. ويتمّ ذلك على مرحلتين : <b>انحلال السكّر</b> (في الهيولى) ثم في <b>الميتوكوندري</b> حلقة كريبس والسلسلة التنفّسية. ومردوده نحو 36 ATP لكل غلوكوز.'],
          ['row', [['🍬', 'glucose + O₂', 'غلوكوز + O₂'], ['🟠', 'mitochondrie', 'الميتوكوندري'], ['☁️', 'CO₂ + eau + ATP', 'CO₂ + ماء + ATP']]]],
        [['La fermentation', 'التخمّر'], ['Sans dioxygène, la cellule fait une <b>fermentation</b> : l’oxydation du glucose est incomplète et ne donne que 2 ATP. Les levures font la fermentation alcoolique (pain, boissons) ; les muscles en effort intense font la fermentation lactique.', 'بدون ثنائي الأكسجين تقوم الخلية بـ<b>التخمّر</b> : أكسدة الغلوكوز ناقصة ولا تعطي إلا 2 ATP. وتقوم الخمائر بالتخمّر الكحولي (الخبز والمشروبات) وتقوم العضلات عند الجهد الشديد بالتخمّر اللبني.'],
          ['cols', ['Respiration', 'تنفّس', [['avec O₂', 'بوجود O₂'], ['≈ 36 ATP', '≈ 36 ATP']]], ['Fermentation', 'تخمّر', [['sans O₂', 'بدون O₂'], ['2 ATP', '2 ATP']]]]],
        [['Le muscle et l’effort', 'العضلة والجهد'], ['Pendant un effort modéré, le muscle respire. Pendant un effort très intense, il manque de dioxygène et produit de l’acide lactique, ce qui donne des crampes et de la fatigue.', 'أثناء جهد معتدل تتنفّس العضلة. وأثناء جهد شديد جدًّا ينقصها ثنائي الأكسجين فتنتج حمض اللبن وهو ما يسبّب التشنّجات والتعب.']],
      ],
      recap: [['L’ATP fournit l’énergie utilisable par la cellule.', 'ATP يوفّر الطاقة التي تستعملها الخلية.'], ['La respiration : glucose + O₂ → CO₂ + eau + beaucoup d’ATP.', 'التنفّس : غلوكوز + O₂ ← CO₂ + ماء + ATP كثير.'], ['Elle a lieu surtout dans les mitochondries.', 'تحدث أساسًا في الميتوكوندري.'], ['La fermentation donne peu d’ATP et se fait sans O₂.', 'التخمّر يعطي قليلًا من ATP ويتمّ بدون O₂.']],
      quiz: [[['Où se déroule le cycle de Krebs ?', 'أين تحدث حلقة كريبس ؟'], [['dans la mitochondrie', 'في الميتوكوندري'], ['dans le noyau', 'في النواة']], 0], [['Quelle voie donne le plus d’ATP ?', 'أيّ مسار يعطي أكبر قدر من ATP ؟'], [['la respiration', 'التنفّس'], ['la fermentation', 'التخمّر']], 0], [['Les levures font…', 'تقوم الخمائر بـ…'], [['la fermentation alcoolique', 'التخمّر الكحولي'], ['la photosynthèse', 'التركيب الضوئي']], 0]] },
  ],

  ex: [
    ['Protéines et enzymes', 'البروتينات والأنزيمات', [
      ['Enzymes', 'الأنزيمات', [
        [['Une enzyme est…', 'الأنزيم…'], ['une protéine qui accélère une réaction', 'بروتين يسرّع تفاعلًا'], [['un sucre', 'سكّر'], ['un acide gras', 'حمض دهني']], ['Elle n’est pas consommée.', 'لا يُستهلك.']],
        [['Le substrat se fixe sur…', 'تلتصق مادّة التفاعل بـ…'], ['le site actif', 'الموقع الفعّال'], [['la membrane', 'الغشاء'], ['le noyau', 'النواة']], ['Modèle clé-serrure.', 'نموذج المفتاح والقفل.']],
        [['Une enzyme est spécifique, ce qui veut dire…', 'الأنزيم نوعي، ومعنى ذلك…'], ['elle n’agit que sur un type de substrat', 'يؤثّر في نوع واحد من مواد التفاعل'], [['elle agit sur tout', 'يؤثّر في كل شيء'], ['elle ne marche jamais', 'لا يعمل أبدًا']], ['Forme du site actif adaptée.', 'شكل الموقع الفعّال ملائم.']],
        [['À 80 °C, une enzyme humaine…', 'عند 80 °C، الأنزيم البشري…'], ['se dénature', 'يتشوّه'], [['travaille mieux', 'يعمل أفضل'], ['se multiplie', 'يتكاثر']], ['La structure est détruite.', 'تتلف البنية.']],
        [['À basse température, l’enzyme…', 'عند حرارة منخفضة، الأنزيم…'], ['est ralentie mais pas détruite', 'يتباطأ لكن لا يتلف'], [['est détruite', 'يتلف'], ['change de substrat', 'يغيّر مادّة التفاعل']], ['Le froid est réversible.', 'تأثير البرد قابل للعكس.']],
        [['Quelle enzyme digère l’amidon ?', 'أيّ أنزيم يهضم النشا ؟'], ['l’amylase', 'الأميلاز'], [['la pepsine', 'البيبسين'], ['la lipase', 'الليباز']], ['Elle agit dans la bouche et l’intestin.', 'يعمل في الفم والأمعاء.']],
      ]],
      ['Synthèse des protéines', 'تركيب البروتينات', [
        [['La traduction a lieu dans…', 'تتمّ الترجمة في…'], ['le cytoplasme, sur les ribosomes', 'الهيولى على الريبوزومات'], [['le noyau', 'النواة'], ['le sang', 'الدم']], ['L’ARNm quitte le noyau.', 'يخرج ARNm من النواة.']],
        [['La transcription a lieu dans…', 'يتمّ النسخ في…'], ['le noyau', 'النواة'], [['le ribosome', 'الريبوزوم'], ['la membrane', 'الغشاء']], ['L’ADN reste dans le noyau.', 'يبقى ADN في النواة.']],
        [['Un codon est formé de…', 'تتكوّن الرامزة من…'], ['trois bases', 'ثلاث قواعد'], [['deux bases', 'قاعدتين'], ['vingt bases', 'عشرين قاعدة']], ['Un codon code un acide aminé.', 'الرامزة ترمز لحمض أميني.']],
        [['L’ARN contient la base…', 'يحتوي ARN القاعدة…'], ['uracile (U)', 'اليوراسيل (U)'], [['thymine (T)', 'التيمين (T)'], ['aucune base', 'لا قاعدة']], ['U remplace T.', 'U تعوّض T.']],
        [['Une mutation est…', 'الطفرة هي…'], ['un changement de la séquence d’ADN', 'تغيّر في تسلسل ADN'], [['un repas', 'وجبة'], ['une cellule', 'خلية']], ['Elle peut modifier la protéine.', 'قد تغيّر البروتين.']],
        [['Le code génétique est…', 'الشفرة الوراثية…'], ['presque universel', 'كونية تقريبًا'], [['différent pour chaque espèce', 'مختلفة لكل نوع'], ['inexistant', 'غير موجودة']], ['Les mêmes codons codent les mêmes acides aminés.', 'الرامزات نفسها ترمز للأحماض الأمينية نفسها.']],
      ]],
    ]],
    ['Énergie cellulaire', 'الطاقة الخلوية', [
      ['Respiration et fermentation', 'التنفّس والتخمّر', [
        [['Quelle molécule fournit l’énergie à la cellule ?', 'أيّ جزيء يوفّر الطاقة للخلية ؟'], ['l’ATP', 'ATP'], [['l’ADN', 'ADN'], ['l’eau', 'الماء']], ['L’ATP est la monnaie énergétique.', 'ATP عملة الطاقة.']],
        [['La respiration cellulaire utilise…', 'يستعمل التنفّس الخلوي…'], ['du glucose et du dioxygène', 'الغلوكوز وثنائي الأكسجين'], [['de l’azote', 'الآزوت'], ['du sel', 'الملح']], ['Elle produit CO₂, eau et ATP.', 'ينتج CO₂ وماء وATP.']],
        [['Où se passe surtout la respiration cellulaire ?', 'أين يحدث التنفّس الخلوي أساسًا ؟'], ['dans les mitochondries', 'في الميتوكوندري'], [['dans les chloroplastes', 'في الصانعات الخضراء'], ['dans le noyau', 'في النواة']], ['Cycle de Krebs et chaîne respiratoire.', 'حلقة كريبس والسلسلة التنفّسية.']],
        [['Combien d’ATP donne la fermentation par glucose ?', 'كم ATP يعطي التخمّر لكل غلوكوز ؟'], ['2', '2'], [['36', '36'], ['100', '100']], ['La respiration en donne environ 36.', 'التنفّس يعطي نحو 36.']],
        [['La fermentation lactique se fait…', 'يتمّ التخمّر اللبني…'], ['sans dioxygène', 'بدون ثنائي الأكسجين'], [['avec beaucoup d’O₂', 'بكثير من O₂'], ['dans le noyau', 'في النواة']], ['Dans les muscles en effort intense.', 'في العضلات عند الجهد الشديد.']],
        [['Les levures produisent de l’alcool par…', 'تنتج الخمائر الكحول بواسطة…'], ['fermentation', 'التخمّر'], [['photosynthèse', 'التركيب الضوئي'], ['digestion', 'الهضم']], ['La fermentation alcoolique libère aussi du CO₂.', 'التخمّر الكحولي يحرّر أيضًا CO₂.']],
      ]],
    ]],
  ],
};
