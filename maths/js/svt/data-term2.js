/* SVT, Terminale : cours et exercices supplémentaires (méiose, génie génétique, chaînes de montagnes). */
(function () { const d = window.SVT_DATA.term;
d.courses.push(
  { id: 'term-svt-meiose', icon: '🧬', t: ['Méiose et brassage génétique', 'الانقسام الاختزالي والخلط الوراثي'],
    i: ['Deux frères n’ont pas le même ADN, sauf jumeaux vrais. La méiose et la fécondation créent cette diversité.', 'لا يملك أخوان الـ ADN نفسه إلّا التوأم الحقيقي. والانقسام الاختزالي والإخصاب يصنعان هذا التنوّع.'],
    steps: [
      [['Diploïde et haploïde', 'ثنائي الصيغة وأحادي الصيغة'], ['Une cellule du corps est <b>diploïde</b> (2n = 46) : elle a des paires de chromosomes homologues. Un gamète est <b>haploïde</b> (n = 23) : un chromosome de chaque paire.', 'الخلية الجسدية <b>ثنائية الصيغة</b> (2n = 46) : لها أزواج من الصبغيات المتماثلة. والمشيج <b>أحادي الصيغة</b> (n = 23) : صبغي واحد من كل زوج.'],
        ['cols', ['Cellule du corps', 'خلية جسدية', [['2n = 46', '2n = 46']]], ['Gamète', 'مشيج', [['n = 23', 'n = 23']]]]],
      [['Les deux divisions de la méiose', 'انقسما الاختزال'], ['Une cellule diploïde donne quatre cellules haploïdes en deux divisions. La 1re division sépare les chromosomes homologues (réductionnelle) ; la 2e sépare les chromatides (équationnelle).', 'تعطي خلية ثنائية الصيغة أربع خلايا أحادية الصيغة في انقسامين. يفصل الأوّل بين الصبغيات المتماثلة (اختزالي) ويفصل الثاني بين الصبيغيات (تعادلي).'],
        ['row', [['1', 'cellule 2n', 'خلية 2n'], ['2', '2 cellules n', 'خليتان n'], ['4', '4 gamètes n', '4 أمشاج n']]]],
      [['Le brassage interchromosomique', 'الخلط بين الصبغيات'], ['À la 1re division, les chromosomes homologues se répartissent au hasard : pour 23 paires, il y a 2²³ (environ 8 millions) gamètes possibles. C’est le brassage <b>interchromosomique</b>.', 'في الانقسام الأوّل تتوزّع الصبغيات المتماثلة بالصدفة : فمن 23 زوجًا يوجد 2²³ (نحو 8 ملايين) مشيج ممكن. وهذا هو الخلط <b>بين الصبغيات</b>.'],
        ['bars', [['2 paires', 'زوجان', 4, '#0ea5e9'], ['3 paires', '3 أزواج', 8, '#16a34a'], ['4 paires', '4 أزواج', 16, '#f59e0b']]]],
      [['Le crossing-over', 'العبور'], ['Pendant la prophase 1, les chromosomes homologues échangent des morceaux : c’est le <b>crossing-over</b>, brassage <b>intrachromosomique</b>. Il crée de nouvelles combinaisons d’allèles.', 'أثناء الطور التمهيدي 1 تتبادل الصبغيات المتماثلة قطعًا : وهذا هو <b>العبور</b> وهو خلط <b>داخل الصبغي</b>. وهو يخلق تركيبات جديدة من الأليلات.']],
      [['La fécondation rétablit 2n', 'الإخصاب يعيد 2n'], ['La fécondation réunit deux gamètes haploïdes : 23 + 23 = 46. Elle ajoute un nouveau hasard : méiose et fécondation expliquent que chaque individu est unique.', 'يجمع الإخصاب مشيجين أحاديي الصيغة : 23 + 23 = 46. ويضيف صدفة جديدة : فالانقسام الاختزالي والإخصاب يفسّران أنّ كل فرد فريد.']],
    ],
    recap: [['La méiose donne 4 gamètes haploïdes.', 'الانقسام الاختزالي يعطي 4 أمشاج أحادية الصيغة.'], ['Brassage inter- et intrachromosomique (crossing-over).', 'خلط بين الصبغيات وداخلها (العبور).'], ['La fécondation rétablit la diploïdie.', 'الإخصاب يعيد الصيغة الثنائية.']],
    quiz: [[['Combien de cellules issues d’une méiose ?', 'كم خلية تنتج عن انقسام اختزالي واحد ؟'], [['4', '4'], ['2', '2']], 0], [['Le crossing-over a lieu…', 'يحدث العبور…'], [['en prophase 1', 'في الطور التمهيدي 1'], ['pendant la fécondation', 'أثناء الإخصاب']], 0]] },
  { id: 'term-svt-genie', icon: '🧫', t: ['Génie génétique et biotechnologies', 'الهندسة الوراثية والتقنيات الحيوية'],
    i: ['Insuline humaine fabriquée par des bactéries, plantes résistantes aux insectes, tests ADN : le génie génétique change la médecine et l’agriculture.', 'أنسولين بشري تصنعه البكتيريا ونباتات مقاومة للحشرات واختبارات ADN : الهندسة الوراثية تغيّر الطبّ والفلاحة.'],
    steps: [
      [['Le principe', 'المبدأ'], ['Le <b>génie génétique</b> transfère un gène d’un être vivant à un autre. Comme le code génétique est universel, une bactérie peut lire un gène humain et fabriquer la protéine humaine.', '<b>الهندسة الوراثية</b> تنقل مورّثة من كائن حيّ إلى آخر. ولأنّ الشفرة الوراثية كونية يمكن لبكتيريا أن تقرأ مورّثة بشرية وتصنع البروتين البشري.'],
        ['row', [['🧬', 'gène humain', 'مورّثة بشرية'], ['🦠', 'bactérie', 'بكتيريا'], ['💉', 'protéine produite', 'بروتين منتَج']]]],
      [['Les outils', 'الأدوات'], ['Les <b>enzymes de restriction</b> coupent l’ADN à des endroits précis (ciseaux moléculaires). Les <b>ligases</b> recollent les morceaux. Un <b>plasmide</b> (petit ADN circulaire de bactérie) sert de vecteur.', '<b>أنزيمات القطع</b> تقطع ADN في أماكن محدّدة (مقصّات جزيئية). و<b>الليغازات</b> تلصق القطع. و<b>البلازميد</b> (ADN صغير حلقي في البكتيريا) يُستعمل ناقلًا.'],
        ['row', [['✂️', 'enzyme de restriction', 'أنزيم قطع'], ['🔗', 'ligase', 'ليغاز'], ['⭕', 'plasmide', 'بلازميد']]]],
      [['Applications médicales', 'التطبيقات الطبّية'], ['Insuline humaine pour les diabétiques, hormone de croissance, vaccins (hépatite B), tests ADN pour diagnostiquer des maladies génétiques et retrouver des liens de parenté.', 'أنسولين بشري لمرضى السكّري وهرمون النموّ ولقاحات (التهاب الكبد B) واختبارات ADN لتشخيص الأمراض الوراثية وإثبات القرابة.']],
      [['Agriculture et débat éthique', 'الفلاحة والنقاش الأخلاقي'], ['Les <b>OGM</b> (organismes génétiquement modifiés) peuvent résister aux insectes ou à la sécheresse. Ils posent des questions : santé, environnement, brevets, droit de choisir. Des lois encadrent leur usage.', '<b>الكائنات المعدّلة وراثيًّا</b> قد تقاوم الحشرات أو الجفاف. وهي تطرح أسئلة : الصحّة والبيئة وبراءات الاختراع وحقّ الاختيار. وتؤطّر القوانين استعمالها.'],
        ['cols', ['Avantages', 'المزايا', [['rendement', 'مردود'], ['résistance', 'مقاومة']]], ['Questions', 'أسئلة', [['environnement', 'البيئة'], ['éthique', 'الأخلاق']]]]],
    ],
    recap: [['Le génie génétique transfère des gènes.', 'الهندسة الوراثية تنقل المورّثات.'], ['Enzymes de restriction, ligases et plasmides sont les outils.', 'أنزيمات القطع والليغازات والبلازميدات هي الأدوات.'], ['Applications : insuline, vaccins, OGM ; débat éthique.', 'التطبيقات : الأنسولين واللقاحات والكائنات المعدّلة ؛ ونقاش أخلاقي.']],
    quiz: [[['Les enzymes de restriction…', 'أنزيمات القطع…'], [['coupent l’ADN', 'تقطع ADN'], ['collent l’ADN', 'تلصق ADN']], 0], [['Pourquoi une bactérie peut-elle fabriquer une protéine humaine ?', 'لماذا تستطيع بكتيريا صنع بروتين بشري ؟'], [['le code génétique est universel', 'الشفرة الوراثية كونية'], ['elle est humaine', 'لأنّها بشرية']], 0]] },
  { id: 'term-svt-montagnes', icon: '🏔️', t: ['Formation des chaînes de montagnes', 'تكوّن السلاسل الجبلية'],
    i: ['Des fossiles marins au sommet de l’Himalaya : comment des montagnes naissent-elles de la rencontre de deux plaques ?', 'أحافير بحرية في قمّة الهيمالايا : كيف تنشأ الجبال من التقاء صفيحتين ؟'],
    steps: [
      [['Les chaînes de subduction', 'سلاسل الاندساس'], ['Quand une plaque océanique dense plonge sous une plaque continentale, elle fond en profondeur ; le magma monte et forme des volcans et des granites : c’est le cas des Andes.', 'عندما تغوص صفيحة محيطية كثيفة تحت صفيحة قارّية تنصهر في العمق ؛ فتصعد الصهارة وتكوّن براكين وغرانيتات : كما في جبال الأنديز.'],
        ['row', [['🌊', 'plaque océanique', 'صفيحة محيطية'], ['⤵️', 'subduction', 'اندساس'], ['🌋', 'volcans + granite', 'براكين + غرانيت']]]],
      [['Les chaînes de collision', 'سلاسل التصادم'], ['Quand l’océan entre deux continents a disparu par subduction, les continents entrent en <b>collision</b>. La croûte se raccourcit et s’épaissit, avec des plis, failles et chevauchements : Alpes, Himalaya, et chaîne atlasique.', 'عندما يختفي المحيط الفاصل بين قارّتين بالاندساس <b>تتصادم</b> القارّتان. فتتقلّص القشرة وتتثخّن مع طيّات وصدوع وانزلاقات : الألب والهيمالايا والسلسلة الأطلسية.'],
        ['row', [['🌍', 'continent', 'قارّة'], ['💥', 'collision', 'تصادم'], ['🏔️', 'chaîne plissée', 'سلسلة مطويّة']]]],
      [['Les traces de la collision', 'آثار التصادم'], ['On trouve des roches marines plissées, des failles inverses, des nappes de charriage et des roches métamorphiques (gneiss, schistes). Ces indices montrent un raccourcissement et un épaississement.', 'نجد صخورًا بحرية مطويّة وصدوعًا معكوسة وطبقات منزاحة وصخورًا متحوّلة (النيس والشيست). وتدلّ هذه الشواهد على تقلّص وتثخّن.'],
        ['layers', [['Nappes de charriage', 'طبقات منزاحة', '#f59e0b'], ['Roches plissées', 'صخور مطويّة', '#92400e'], ['Racine crustale épaissie', 'جذر قشري مثخَّن', '#64748b']]]],
      [['L’érosion et l’isostasie', 'التعرية والتوازن الإيزوستاتي'], ['Une chaîne a une racine profonde. L’érosion la rabote ; elle remonte alors lentement, comme un iceberg qui perd de la glace, jusqu’à disparaître. Ce cycle dure des dizaines de millions d’années.', 'للسلسلة جذر عميق. وتجرف التعرية قمّتها فترتفع ببطء كجبل جليد يفقد جليدًا حتى تختفي. وتدوم هذه الدورة عشرات ملايين السنين.']],
    ],
    recap: [['Subduction : volcans et granites (Andes).', 'اندساس : براكين وغرانيت (الأنديز).'], ['Collision : raccourcissement et épaississement de la croûte.', 'تصادم : تقلّص وتثخّن القشرة.'], ['Les montagnes sont ensuite arasées par l’érosion.', 'تُجرَف الجبال بعد ذلك بالتعرية.']],
    quiz: [[['L’Himalaya est une chaîne de…', 'الهيمالايا سلسلة…'], [['collision', 'تصادم'], ['dorsale', 'أخدود']], 0], [['Les Andes viennent surtout d’une…', 'نشأت الأنديز أساسًا من…'], [['subduction', 'اندساس'], ['dérive sans mouvement', 'انجراف بلا حركة']], 0]] }
);
d.ex.push(['Méiose, génie génétique et montagnes', 'الانقسام الاختزالي والهندسة الوراثية والجبال', [
  ['Méiose et biotechnologies', 'الانقسام الاختزالي والتقنيات الحيوية', [
    [['La méiose donne…', 'ينتج الانقسام الاختزالي…'], ['4 cellules haploïdes', '4 خلايا أحادية الصيغة'], [['2 cellules diploïdes', 'خليتين ثنائيتي الصيغة'], ['1 cellule 4n', 'خلية واحدة 4n']], ['En deux divisions.', 'في انقسامين.']],
    [['Le crossing-over est…', 'العبور هو…'], ['un échange de morceaux entre chromosomes homologues', 'تبادل قطع بين صبغيات متماثلة'], [['une fusion de gamètes', 'اندماج أمشاج'], ['une mutation obligatoire', 'طفرة إجبارية']], ['Brassage intrachromosomique.', 'خلط داخل الصبغي.']],
    [['Pour 3 paires de chromosomes, combien de gamètes différents (sans crossing-over) ?', 'لثلاثة أزواج من الصبغيات كم مشيجًا مختلفًا (بدون عبور) ؟'], ['8', '8'], [['6', '6'], ['3', '3'], ['4', '4']], ['2³ = 8.', '2³ = 8.']],
    [['Que rétablit la fécondation ?', 'ماذا يعيد الإخصاب ؟'], ['la diploïdie', 'الصيغة الثنائية'], [['l’haploïdie', 'الصيغة الأحادية'], ['la photosynthèse', 'التركيب الضوئي']], ['23 + 23 = 46.', '23 + 23 = 46.']],
    [['Les enzymes de restriction…', 'أنزيمات القطع…'], ['coupent l’ADN à des sites précis', 'تقطع ADN في مواضع محدّدة'], [['fabriquent des protéines', 'تصنع البروتينات'], ['collent l’ADN', 'تلصق ADN']], ['Ciseaux moléculaires.', 'مقصّات جزيئية.']],
    [['Un plasmide est…', 'البلازميد هو…'], ['un petit ADN circulaire de bactérie', 'ADN صغير حلقي في البكتيريا'], [['un organe', 'عضو'], ['un virus', 'فيروس']], ['Il sert de vecteur.', 'يُستعمل ناقلًا.']],
  ]],
  ['Chaînes de montagnes', 'السلاسل الجبلية', [
    [['L’Himalaya est une chaîne de…', 'الهيمالايا سلسلة…'], ['collision', 'تصادم'], [['subduction seule', 'اندساس فقط'], ['dorsale', 'أخدود']], ['Inde contre Eurasie.', 'الهند ضدّ أوراسيا.']],
    [['Une chaîne de collision montre…', 'تُظهر سلسلة التصادم…'], ['un raccourcissement et un épaississement', 'تقلّصًا وتثخّنًا'], [['un étirement', 'تمدّدًا'], ['un océan qui s’ouvre', 'محيطًا ينفتح']], ['Plis et failles inverses.', 'طيّات وصدوع معكوسة.']],
    [['Les Andes sont liées à…', 'ترتبط الأنديز بـ…'], ['une subduction', 'اندساس'], [['une dorsale', 'أخدود'], ['un impact de météorite', 'اصطدام نيزك']], ['Volcans et granites.', 'براكين وغرانيت.']],
    [['Quelles roches indiquent un fort métamorphisme ?', 'أيّ صخور تدلّ على تحوّل قوي ؟'], ['gneiss et schistes', 'النيس والشيست'], [['sable', 'رمل'], ['argile fraîche', 'طين حديث']], ['Chaleur et pression.', 'حرارة وضغط.']],
    [['L’érosion d’une chaîne la fait…', 'تجعل تعرية السلسلة…'], ['s’aplanir', 'تنبسط'], [['grandir sans limite', 'تكبر بلا حدّ'], ['bouger vers le ciel', 'تتحرّك نحو السماء']], ['Pendant des millions d’années.', 'على مدى ملايين السنين.']],
  ]],
]]);
})();
