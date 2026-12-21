import type { QuizQuestion } from '../../types/academy.ts';

export const QUIZ_QUESTIONS_C: QuizQuestion[] = [
  // ===================== 11. PULSE OXIMETER (10 questions) =====================
  {
    id: 'spo2-1',
    deviceId: 'spo2',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelles sont les deux longueurs d’onde utilisées par un oxymètre de pouls standard ?',
      ar: 'ما هما الطولان الموجيان المستخدمان في مقياس التأكسج النبضي القياسي؟',
    },
    options: [
      { fr: '660 nm (rouge) et 940 nm (infrarouge)', ar: '660 نانومتر (أحمر) و940 نانومتر (تحت أحمر)' },
      { fr: '400 nm et 500 nm', ar: '400 و500 نانومتر' },
      { fr: '1 MHz et 5 MHz', ar: '1 و5 ميغاهرتز' },
      { fr: '50 Hz et 60 Hz', ar: '50 و60 هرتز' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'À 660 nm, l’Hb désoxygénée absorbe davantage ; à 940 nm, c’est l’oxyhémoglobine HbO₂ qui absorbe davantage.',
      ar: 'يمتص الهيموغلوبين غير المؤكسج الضوء الأحمر بقوة، بينما يمتص المؤكسج الأشعة تحت الحمراء.',
    },
  },
  {
    id: 'spo2-2',
    deviceId: 'spo2',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Que représente la composante AC du signal photopléthysmographique ?',
      ar: 'ماذا تمثل المركبة المتغيرة (AC) في إشارة مقياس التأكسج النبضي؟',
    },
    options: [
      { fr: 'La variation pulsatile du sang artériel', ar: 'التغير النابض للدم الشرياني' },
      { fr: 'L’absorption fixe des os', ar: 'الامتصاص الثابت للعظام' },
      { fr: 'Le courant du réseau secteur', ar: 'تيار الشبكة الكهربائية' },
      { fr: 'Le vernis à ongles', ar: 'طلاء الأظافر' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'En isolant AC par rapport à DC, l’oxymètre ne mesure que le sang artériel arrivant à chaque systole.',
      ar: 'بفصل الإشارة النابضة AC عن الثابتة DC، يقيس الجهاز الدم الشرياني فقط.',
    },
  },
  {
    id: 'spo2-3',
    deviceId: 'spo2',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'En cas d’intoxication au monoxyde de carbone (CO), un oxymètre standard à 2 longueurs d’onde peut afficher une SpO2 faussement normale.',
      ar: 'عند التسمم بأول أكسيد الكربون، قد يعرض مقياس SpO2 القياسي قراءة طبيعية خادعة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : la carboxyhémoglobine absorbe la lumière rouge de manière similaire à l’HbO₂ ; seule une co-oxymétrie multi-longueurs d’onde la distingue.',
      ar: 'صحيح: يشبه امتصاص الكربوكسي هيموغلوبين امتصاص الدم المؤكسج عند 660/940 نانومتر.',
    },
  },
  {
    id: 'spo2-4',
    deviceId: 'spo2',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle plage de SpO2 est considérée comme normale chez un adulte sain au repos ?',
      ar: 'ما هي القيمة الطبيعية لتشبع الأكسجين SpO2 لدى بالغ سليم في حالة راحة؟',
    },
    options: [
      { fr: '95 % à 100 %', ar: '95% إلى 100%' },
      { fr: '70 % à 80 %', ar: '70% إلى 80%' },
      { fr: '50 % à 60 %', ar: '50% إلى 60%' },
      { fr: '80 % à 85 %', ar: '80% إلى 85%' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'En dessous de 94–92 %, une hypoxémie doit être recherchée selon le contexte clinique.',
      ar: 'انخفاض النسبة عن 92–94% يستدعي تقييم نقص الأكسجة سريرياً.',
    },
  },
  {
    id: 'spo2-5',
    deviceId: 'spo2',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Lequel de ces facteurs dégrade le signal d’un capteur SpO2 digital ?',
      ar: 'أي من العوامل التالية يُضعف إشارة حساس SpO2 على الإصبع؟',
    },
    options: [
      { fr: 'Extrémités froides / vasoconstriction et vernis foncé', ar: 'برودة الأطراف أو ضعف التروية وطلاء الأظافر الداكن' },
      { fr: 'Température corporelle à 37 °C', ar: 'حرارة جسم 37 مئوية' },
      { fr: 'Respiration calme', ar: 'تنفس هادئ' },
      { fr: 'Éclairage tamisé', ar: 'إضاءة خافتة' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La vasoconstriction diminue la composante pulsatile AC tandis que le vernis sombre absorbe les longueurs d’onde optiques.',
      ar: 'يضعف تضيق الأوعية النبض الشرياني ويمتص الطلاء الداكن جزءاً من الضوء.',
    },
  },
  {
    id: 'spo2-6',
    deviceId: 'spo2',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Pourquoi les deux LED sont-elles allumées alternativement avec une phase éteinte entre les deux ?',
      ar: 'لماذا تُضاء الثنائيات الضوئية بالتناوب مع لحظة إطفاء بينهما؟',
    },
    options: [
      { fr: 'Pour mesurer et soustraire la lumière ambiante parasite', ar: 'لقياس وطرح إضاءة الغرفة المحيطة' },
      { fr: 'Pour économiser le papier', ar: 'لتوفير الورق' },
      { fr: 'Pour charger le condensateur', ar: 'لشحن المكثف' },
      { fr: 'Pour augmenter la PEEP', ar: 'لزيادة PEEP' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La photodiode ne distinguant pas les couleurs, le multiplexage temporel sépare Rouge, IR et lumière ambiante.',
      ar: 'لا يميز المستقبِل الضوئي اللون بذاته، لذا يُفصل كل طول موجي والضوء المحيط زمنياً.',
    },
  },
  {
    id: 'spo2-7',
    deviceId: 'spo2',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Une courbe pléthysmographique régulière confirme la qualité de la mesure SpO2 affichée.',
      ar: 'يؤكد انتظام منحنى النبض الضوئي جودة وموثوقية قراءة SpO2.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : un tracé plat ou chaotique doit faire douter de la valeur numérique.',
      ar: 'صحيح: المنحنى المشوّش يعني احتمال وجود خطأ بسبب الحركة أو ضعف التروية.',
    },
  },
  {
    id: 'spo2-8',
    deviceId: 'spo2',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle loi optique régit l’absorption lumineuse en oxymétrie de pouls ?',
      ar: 'أي قانون بصري يحكم امتصاص الضوء في قياس التأكسج النبضي؟',
    },
    options: [
      { fr: 'La loi de Beer-Lambert', ar: 'قانون بير-لامبرت' },
      { fr: 'La loi de Larmor', ar: 'قانون لارمور' },
      { fr: 'La loi de Joule uniquement', ar: 'قانون جول فقط' },
      { fr: 'La loi de Hooke', ar: 'قانون هوك' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La loi de Beer-Lambert relie l’absorbance au coefficient d’extinction, à la concentration et à la longueur du trajet optique.',
      ar: 'يربط القانون الامتصاص الضوئي بتركيز الهيموغلوبين وطول المسار.',
    },
  },
  {
    id: 'spo2-9',
    deviceId: 'spo2',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Chez le nouveau-né, il faut changer périodiquement le site d’application du capteur SpO2.',
      ar: 'لدى حديثي الولادة يجب تغيير موضع حساس SpO2 بانتظام.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : la peau fragile du nouveau-né est exposée aux escarres de pression et légères brûlures thermiques.',
      ar: 'صحيح: لحماية الجلد الحساس للرضيع من الضغط أو الحرارة الموضعية.',
    },
  },
  {
    id: 'spo2-10',
    deviceId: 'spo2',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle tolérance de précision typique est attendue entre 70 % et 100 % sur un testeur SpO2 ?',
      ar: 'ما هي دقة القراءة القياسية المطلوبة بين 70% و100%؟',
    },
    options: [
      { fr: '±2 %', ar: '±2%' },
      { fr: '±15 %', ar: '±15%' },
      { fr: '±25 %', ar: '±25%' },
      { fr: '±0,01 %', ar: '±0.01%' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La norme ISO 80601-2-61 encadre la précision typique autour de ±2 à ±3 % dans la plage 70–100 %.',
      ar: 'يحقق الحساس السليم دقة تقارب ±2% في النطاق السريري الرئيسي.',
    },
  },

  // ===================== 12. HEMODIALYSIS (10 questions) =====================
  {
    id: 'hd-1',
    deviceId: 'hemodialysis',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Comment circulent le sang et le dialysat dans un dialyseur à fibres creuses pour maximiser l’épuration ?',
      ar: 'كيف يجري الدم ومحلول الديلزة داخل المرشح لتحقيق أعلى كفاءة تنقية؟',
    },
    options: [
      { fr: 'À contre-courant (sens opposés)', ar: 'في اتجاهين متعاكسين' },
      { fr: 'Dans le même sens uniquement', ar: 'في نفس الاتجاه فقط' },
      { fr: 'Mélangés directement sans membrane', ar: 'مخلوطين مباشرة بدون غشاء' },
      { fr: 'Immobiles', ar: 'بشكل ساكن' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le flux à contre-courant maintient un gradient de concentration maximal tout au long de la membrane semi-perméable.',
      ar: 'يحافظ التدفق المتعاكس على فرق تركيز مرتفع على طول الغشاء لتحسين سحب السموم.',
    },
  },
  {
    id: 'hd-2',
    deviceId: 'hemodialysis',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel dispositif empêche une embolie gazeuse fatale en cas de bulle dans la ligne veineuse ?',
      ar: 'ما المكون الذي يمنع الانصمام الغازي القاتل عند دخول هواء في الخط الوريدي؟',
    },
    options: [
      { fr: 'Le détecteur d’air ultrasonique couplé au clamp veineux', ar: 'كاشف الهواء فوق الصوتي المرتبط بالملقط الوريدي' },
      { fr: 'Le filtre HME', ar: 'فلتر HME' },
      { fr: 'La sonde convexe', ar: 'المسبار المحدب' },
      { fr: 'La plaque neutre REM', ar: 'لوحة العودة' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'À la moindre bulle critique, la pompe sang s’arrête et le clamp veineux ferme la ligne instantanément.',
      ar: 'يغلق الملقط الوريدي فوراً وتُوقف مضخة الدم عند رصد أي فقاعة هواء.',
    },
  },
  {
    id: 'hd-3',
    deviceId: 'hemodialysis',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'L’eau utilisée pour préparer le dialysat peut provenir directement du robinet sans traitement.',
      ar: 'يمكن استخدام مياه الصنبور مباشرةً لتحضير محلول الغسيل الكلوي دون معالجة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Faux : un patient est exposé à > 120 L d’eau par séance ; une station d’osmose inverse garantit la pureté chimique et microbiologique.',
      ar: 'خطأ: يحتاج المريض لمياه فائقة النقاء معالجة بالتناضح العكسي في كل جلسة.',
    },
  },
  {
    id: 'hd-4',
    deviceId: 'hemodialysis',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel mécanisme permet de retirer l’excès d’eau plasmatique du patient en hémodialyse ?',
      ar: 'ما العملية التي تزيل الماء الزائد من دم المريض أثناء الغسيل الكلوي؟',
    },
    options: [
      { fr: 'L’ultrafiltration pilotée par la TMP', ar: 'الترشيح الفائق المضبوط بضغط TMP' },
      { fr: 'La radiographie numérique', ar: 'الأشعة الرقمية' },
      { fr: 'L’oscillométrie', ar: 'القياس التذبذبي' },
      { fr: 'La stérilisation UV', ar: 'التعقيم بالأشعة فوق البنفسجية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le gradient de pression transmembranaire (TMP) pousse l’eau à travers les pores de la membrane.',
      ar: 'يدفع فرق الضغط عبر الغشاء السوائل الزائدة إلى خارج الدورة الدموية.',
    },
  },
  {
    id: 'hd-5',
    deviceId: 'hemodialysis',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Que surveille optiquement le détecteur BLD (Blood Leak Detector) ?',
      ar: 'ماذا يرصد حساس تسرب الدم (BLD) بصرياً؟',
    },
    options: [
      { fr: 'La présence d’hémoglobine dans le dialysat usé (rupture de fibre)', ar: 'وجود دم في محلول الديلزة الخارج بسبب تمزق ألياف المرشح' },
      { fr: 'La tension du brassard', ar: 'ضغط الكفة' },
      { fr: 'L’onde R de l’ECG', ar: 'موجة R' },
      { fr: 'Le taux d’hélium liquide', ar: 'مستوى الهيليوم' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'En cas de micro-rupture de la membrane, le sang passe dans le dialysat et déclenche immédiatement l’alarme BLD.',
      ar: 'يكشف أي تسرب مجهري للدم عبر الغشاء ويوقف الجلسة لحماية المريض.',
    },
  },
  {
    id: 'hd-6',
    deviceId: 'hemodialysis',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'À quelle température approximative le dialysat est-il chauffé avant d’atteindre le dialyseur ?',
      ar: 'إلى أي درجة حرارة تقريباً يُسخن محلول الديلزة؟',
    },
    options: [
      { fr: '36 à 37 °C', ar: '36 إلى 37 درجة مئوية' },
      { fr: '4 °C', ar: '4 درجات مئوية' },
      { fr: '80 °C', ar: '80 درجة مئوية' },
      { fr: '134 °C', ar: '134 درجة مئوية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Proche de la température corporelle : trop froid provoque frissons/vasoconstriction, trop chaud entraîne une hémolyse grave.',
      ar: 'الحرارة القريبة من حرارة الجسم تمنع الارتعاش أو تحلل خلايا الدم.',
    },
  },
  {
    id: 'hd-7',
    deviceId: 'hemodialysis',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Le contrôle continu de la conductivité (mS/cm) vérifie la bonne dilution des concentrés acide et bicarbonate.',
      ar: 'تؤكد مراقبة الناقلية الكهربائية صحة تخفيف وتركيز محاليل الديلزة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : un défaut de conductivité signale un risque d’hyper/hyponatrémie grave.',
      ar: 'صحيح: يمنع ذلك اختلال توازن الصوديوم والأملاح في دم المريض.',
    },
  },
  {
    id: 'hd-8',
    deviceId: 'hemodialysis',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi injecte-t-on généralement de l’héparine dans la ligne artérielle en début ou cours de séance ?',
      ar: 'لماذا يُحقن الهيبارين غالباً أثناء جلسة الغسيل الكلوي؟',
    },
    options: [
      { fr: 'Pour éviter la coagulation du sang dans le circuit extracorporel', ar: 'لمنع تخثر الدم داخل الأنابيب والمرشح خارج الجسم' },
      { fr: 'Pour désinfecter la salle', ar: 'لتعقيم الغرفة' },
      { fr: 'Pour augmenter la conductivité', ar: 'لرفع الناقلية' },
      { fr: 'Pour refroidir le moteur', ar: 'لتبريد المحرك' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le contact du sang avec les plastiques et fibres synthétiques active la coagulation sans anticoagulation adaptée.',
      ar: 'يمنع مضاد التخثر انسداد ألياف المرشح أثناء الجلسة.',
    },
  },
  {
    id: 'hd-9',
    deviceId: 'hemodialysis',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Que doit-on obligatoirement lancer sur le générateur entre deux patients ?',
      ar: 'ما العملية الإلزامية على جهاز الغسيل الكلوي بين كل مريض وآخر؟',
    },
    options: [
      { fr: 'Un cycle de désinfection thermique ou chimique du circuit hydraulique', ar: 'دورة تعقيم حراري أو كيميائي للمسار الهيدروليكي الداخلي' },
      { fr: 'Un préchauffage tube X', ar: 'تسخين أنبوب الأشعة' },
      { fr: 'Un test Bowie-Dick', ar: 'اختبار بوي-ديك' },
      { fr: 'Une calibration DRL', ar: 'معايرة DRL' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Ce cycle élimine biofilm, résidus calcaires et risques de contamination croisée.',
      ar: 'يزيل التعقيم الترسبات والملوثات الحيوية لمنع العدوى.',
    },
  },
  {
    id: 'hd-10',
    deviceId: 'hemodialysis',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'La diffusion transfère les toxines urémiques du milieu le plus concentré (sang) vers le moins concentré (dialysat).',
      ar: 'تنقل ظاهرة الانتشار السموم من الوسط الأعلى تركيزاً (الدم) إلى الأقل تركيزاً (محلول الديلزة).',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : c’est le mécanisme passif principal d’élimination de l’urée et de la créatinine.',
      ar: 'صحيح: الانتشار هو الآلية الرئيسية لتصفية اليوريا والكرياتينين.',
    },
  },

  // ===================== 13. LABORATORY EQUIPMENT (10 questions) =====================
  {
    id: 'lab-1',
    deviceId: 'laboratory',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle précaution est absolument obligatoire avant de lancer une centrifugeuse ?',
      ar: 'ما هو الاحتياط الإلزامي قبل تشغيل جهاز الطرد المركزي؟',
    },
    options: [
      { fr: 'Équilibrer symétriquement les masses des tubes dans le rotor', ar: 'موازنة كتل الأنابيب بشكل متناظر داخل الدوار' },
      { fr: 'Laisser le couvercle ouvert', ar: 'ترك الغطاء مفتوحاً' },
      { fr: 'Appliquer du gel échographique', ar: 'وضع جل إيكو' },
      { fr: 'Connecter des électrodes ECG', ar: 'توصيل أقطاب ECG' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Un déséquilibre (balourd) à plusieurs milliers de tr/min génère de fortes vibrations pouvant détruire le rotor.',
      ar: 'يسبب عدم التوازن اهتزازات عنيفة قد تتلف المحرك والدوار وتشكل خطراً.',
    },
  },
  {
    id: 'lab-2',
    deviceId: 'laboratory',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle loi physique permet à un spectrophotomètre de calculer la concentration d’un analyte ?',
      ar: 'أي قانون فيزيائي يمكّن مقياس الطيف الضوئي من حساب تركيز المادة؟',
    },
    options: [
      { fr: 'La loi de Beer-Lambert (A = ε·c·l)', ar: 'قانون بير-لامبرت (A = ε·c·l)' },
      { fr: 'La loi de Larmor', ar: 'قانون لارمور' },
      { fr: 'La loi d’Ohm uniquement', ar: 'قانون أوم فقط' },
      { fr: 'La loi de Laplace', ar: 'قانون لابلاس' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’absorbance mesurée est directement proportionnelle à la concentration c de la solution colorée.',
      ar: 'يتناسب الامتصاص الضوئي طردياً مع تركيز المادة المحللة.',
    },
  },
  {
    id: 'lab-3',
    deviceId: 'laboratory',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'En hématologie, le principe Coulter compte les cellules sanguines par variation d’impédance électrique.',
      ar: 'يعتمد مبدأ كولتر في تحليل الدم على عدّ الخلايا عبر تغير المعاوقة الكهربائية.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : chaque cellule passant dans le micro-orifice provoque une impulsion dont l’amplitude reflète sa taille.',
      ar: 'صحيح: تولد كل خلية تمر عبر الفتحة الدقيقة نبضة تعبر عن حجمها.',
    },
  },
  {
    id: 'lab-4',
    deviceId: 'laboratory',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel composant d’un spectrophotomètre isole une longueur d’onde précise ?',
      ar: 'أي مكوّن في مقياس الطيف الضوئي يختار طولاً موجياً محدداً؟',
    },
    options: [
      { fr: 'Le monochromateur (prisme / réseau de diffraction)', ar: 'موحّد الطول الموجي (الموشور أو الشبكة)' },
      { fr: 'Le rotor', ar: 'الدوار' },
      { fr: 'La bobine de gradient', ar: 'ملف التدرج' },
      { fr: 'Le clamp veineux', ar: 'الملقط الوريدي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Il sélectionne la radiation lumineuse la mieux absorbée par le réactif mesuré.',
      ar: 'ينتقي الضوء ذي الطول الموجي الأنسب لامتصاص الكاشف.',
    },
  },
  {
    id: 'lab-5',
    deviceId: 'laboratory',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'À quoi sert le passage quotidien d’un sérum de contrôle (CQI) dans un automate de biochimie ?',
      ar: 'ما الهدف من تحليل عينات ضبط الجودة اليومية (CQI) في المختبر؟',
    },
    options: [
      { fr: 'Vérifier l’exactitude et la répétabilité des résultats', ar: 'التحقق من دقة وتكرارية النتائج قبل تحليل عينات المرضى' },
      { fr: 'Laver la centrifugeuse', ar: 'غسل الطارد المركزي' },
      { fr: 'Mesurer la SpO2', ar: 'قياس SpO2' },
      { fr: 'Recharger l’onduleur', ar: 'شحن مزود الطاقة' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le CQI détecte immédiatement toute dérive de réactif, de lampe ou de pipetage.',
      ar: 'يكشف أي انحراف في الكواشف أو المعايرة فوراً.',
    },
  },
  {
    id: 'lab-6',
    deviceId: 'laboratory',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Pour une même vitesse en RPM, une centrifugeuse de plus grand rayon génère une force centrifuge relative (RCF) plus élevée.',
      ar: 'عند نفس سرعة الدوران (RPM)، يولد الدوار ذو نصف القطر الأكبر قوة طرد مركزي أكبر.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : RCF = 1,118 × 10⁻⁵ × r × RPM², elle est directement proportionnelle au rayon r.',
      ar: 'صحيح: تتناسب القوة طردياً مع نصف قطر الدوار.',
    },
  },
  {
    id: 'lab-7',
    deviceId: 'laboratory',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle intervention corrective résout généralement un bouchage du micro-orifice d’un automate d’hématologie ?',
      ar: 'ما الإجراء التصحيحي الشائع لانسداد فتحة العد في جهاز تحليل الدم؟',
    },
    options: [
      { fr: 'Lancer un cycle de déprotéinisation / nettoyage enzymatique', ar: 'تشغيل دورة تنظيف إنزيمي لإزالة البروتينات' },
      { fr: 'Augmenter la tension secteur', ar: 'رفع جهد الشبكة' },
      { fr: 'Changer l’objectif du microscope', ar: 'تبديل عدسة المجهر' },
      { fr: 'Recharger la batterie', ar: 'إعادة شحن البطارية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les dépôts protéiques et micro-caillots obstruent l’orifice de comptage ; un nettoyage ciblé restaure le débit.',
      ar: 'تُذيب المحاليل الإنزيمية البروتينات المتراكمة وتعيد فتح الممر الدقيق.',
    },
  },
  {
    id: 'lab-8',
    deviceId: 'laboratory',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel élément optique du microscope concentre la lumière sur la lame ?',
      ar: 'أي جزء بصري في المجهر يركز الضوء على الشريحة؟',
    },
    options: [
      { fr: 'Le condenseur', ar: 'المكثف الضوئي' },
      { fr: 'La poignée de transport', ar: 'مقبض الحمل' },
      { fr: 'Le fusible', ar: 'المنصهر' },
      { fr: 'Le capteur d’occlusion', ar: 'حساس الانسداد' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le condenseur associé au diaphragme optimise la résolution et le contraste de l’échantillon.',
      ar: 'يوفر المكثف إضاءة متجانسة ترفع وضوح وتباين العينة.',
    },
  },
  {
    id: 'lab-9',
    deviceId: 'laboratory',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle norme internationale régit la qualité et la compétence des laboratoires de biologie médicale ?',
      ar: 'أي معيار دولي ينظم جودة وكفاءة المختبرات الطبية؟',
    },
    options: [
      { fr: 'ISO 15189', ar: 'ISO 15189' },
      { fr: 'IEC 60601-2-4', ar: 'IEC 60601-2-4' },
      { fr: 'ISO 81060-2', ar: 'ISO 81060-2' },
      { fr: 'DICOM 3.0', ar: 'DICOM 3.0' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'ISO 15189 couvre les phases pré-analytique, analytique, post-analytique et la métrologie des équipements.',
      ar: 'يغطي معيار ISO 15189 جميع مراحل التحليل وجودة الأجهزة المخبرية.',
    },
  },
  {
    id: 'lab-10',
    deviceId: 'laboratory',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Un blanc réactif sert à calibrer le zéro d’absorbance avant la lecture spectrophotométrique.',
      ar: 'يُستخدم المحلول الشاهد (Blank) لتصفير الامتصاص الضوئي قبل قياس العينات.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : il soustrait l’absorption intrinsèque de la cuve et des réactifs.',
      ar: 'صحيح: يلغي أثر امتصاص الخلية والكواشف نفسها.',
    },
  },

  // ===================== 14. SURGICAL INSTRUMENTS (10 questions) =====================
  {
    id: 'surg-1',
    deviceId: 'surgical',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Pourquoi un bistouri électrique fonctionne-t-il à haute fréquence (> 300 kHz) ?',
      ar: 'لماذا يعمل المشرط الكهربائي بتردد عالٍ جداً (> 300 كيلوهرتز)؟',
    },
    options: [
      { fr: 'Pour éviter la stimulation neuromusculaire et l’électrocution', ar: 'لتفادي تحفيز الأعصاب والعضلات أو الصعق الكهربائي' },
      { fr: 'Pour faire vibrer l’autoclave', ar: 'لإحداث اهتزاز في الأوتوكلاف' },
      { fr: 'Pour refroidir la lame', ar: 'لتبريد الشفرة' },
      { fr: 'Pour capter l’ECG', ar: 'لالتقاط إشارة القلب' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Au-delà de 300 kHz, le courant change trop vite de sens pour dépolariser les nerfs ou muscles ; seul l’effet thermique (Joule) subsiste.',
      ar: 'عند الترددات العالية لا يُثار العصب أو القلب ويبقى التأثير الحراري للقطع والتخثر فقط.',
    },
  },
  {
    id: 'surg-2',
    deviceId: 'surgical',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle est la différence clé entre les modes électrochirurgicaux monopolaire et bipolaire ?',
      ar: 'ما الفرق الأساسي بين الجراحة الكهربائية أحادية القطب وثنائية القطب؟',
    },
    options: [
      { fr: 'En bipolaire, le courant circule uniquement entre les pointes de la pince (pas de plaque neutre)', ar: 'في ثنائية القطب يمر التيار بين طرفي الملقط فقط دون لوحة عودة' },
      { fr: 'En monopolaire, il n’y a jamais de plaque neutre', ar: 'في أحادية القطب لا توجد لوحة عودة' },
      { fr: 'Le bipolaire utilise des rayons X', ar: 'ثنائية القطب تستخدم الأشعة السينية' },
      { fr: 'Aucune différence', ar: 'لا يوجد فرق' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le mode bipolaire offre une sécurité accrue près des nerfs ou chez les patients porteurs d’implants cardiaques.',
      ar: 'الوضع ثنائي القطب أكثر أماناً قرب الأعصاب الحساسة أو مع منظمات القلب.',
    },
  },
  {
    id: 'surg-3',
    deviceId: 'surgical',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Un autoclave vapeur standard stérilise les instruments chirurgicaux à 134 °C sous pression pendant environ 18 minutes.',
      ar: 'يقوم جهاز الأوتوكلاف القياسي بتعقيم الأدوات الجراحية بالبخار عند 134 مئوية تحت الضغط لمدة نحو 18 دقيقة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : le cycle 134 °C / 18 min est la référence hospitalière pour éliminer bactéries, virus et spores.',
      ar: 'صحيح: تُعد هذه الدورة المرجع الاستشفائي للقضاء على الجراثيم والأبواغ.',
    },
  },
  {
    id: 'surg-4',
    deviceId: 'surgical',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel est le rôle du système REM (Return Electrode Monitoring) sur un bistouri monopolaire ?',
      ar: 'ما وظيفة نظام مراقبة لوحة العودة (REM) في المشرط الكهربائي؟',
    },
    options: [
      { fr: 'Surveiller la qualité de contact de la plaque neutre pour prévenir les brûlures', ar: 'مراقبة جودة تلامس لوحة العودة لمنع الحروق الجلدية' },
      { fr: 'Mesurer la SpO2', ar: 'قياس SpO2' },
      { fr: 'Contrôler le flux d’eau osmosée', ar: 'مراقبة الماء المقطر' },
      { fr: 'Régler le kV du tube X', ar: 'ضبط جهد الأشعة' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Si la plaque se décolle partiellement, la densité de courant augmente fortement ; le REM coupe aussitôt la sortie HF.',
      ar: 'عند ضعف التلامس يوقف النظام التيار فوراً لتفادي تركز الحرارة وحرق المريض.',
    },
  },
  {
    id: 'surg-5',
    deviceId: 'surgical',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'À quoi sert le test quotidien de Bowie-Dick sur un autoclave vapeur ?',
      ar: 'ما الغرض من اختبار بوي-ديك اليومي على جهاز الأوتوكلاف؟',
    },
    options: [
      { fr: 'Vérifier la bonne extraction de l’air et la pénétration de la vapeur', ar: 'التحقق من سحب الهواء ونفاذية البخار داخل الحمولة' },
      { fr: 'Mesurer la puissance HF du bistouri', ar: 'قياس قدرة المشرط الكهربائي' },
      { fr: 'Calibrer le tensiomètre', ar: 'معايرة جهاز الضغط' },
      { fr: 'Vérifier le niveau d’hélium', ar: 'فحص الهيليوم' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Une poche d’air résiduelle empêche la vapeur d’atteindre la température de stérilisation au cœur du paquet.',
      ar: 'وجود هواء متبقٍ يمنع وصول البخار المشبع إلى جميع أجزاء الأدوات.',
    },
  },
  {
    id: 'surg-6',
    deviceId: 'surgical',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Il est indispensable d’attendre le séchage complet des antiseptiques alcooliques avant d’activer le bistouri électrique.',
      ar: 'يجب انتظار جفاف المعقمات الكحولية تماماً قبل تشغيل المشرط الكهربائي.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : les vapeurs alcooliques peuvent s’enflammer instantanément au contact d’une étincelle HF.',
      ar: 'صحيح: قد تشتعل أبخرة الكحول فوراً بسبب شرارة المشرط الكهربائي.',
    },
  },
  {
    id: 'surg-7',
    deviceId: 'surgical',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle forme d’onde HF favorise une coupe nette des tissus par vaporisation cellulaire ?',
      ar: 'أي شكل للموجة عالية التردد يُستخدم لتحقيق قطع دقيق للأنسجة؟',
    },
    options: [
      { fr: 'Une onde sinusoïdale continue (non modulée)', ar: 'موجة جيبية مستمرة غير متقطعة' },
      { fr: 'Un courant continu basse tension', ar: 'تيار مستمر منخفض الجهد' },
      { fr: 'Des ultrasons à 2 MHz', ar: 'موجات فوق صوتية' },
      { fr: 'Une impulsion de défibrillation', ar: 'نبضة إزالة رجفان' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’onde continue fournit une élévation thermique rapide vaporisant les cellules ; une onde pulsée intermittente favorise la coagulation.',
      ar: 'الموجة المستمرة تولد حرارة مركزة للقطع، بينما تُستخدم الموجة المتقطعة للتخثر.',
    },
  },
  {
    id: 'surg-8',
    deviceId: 'surgical',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel acier est couramment privilégié pour les instruments chirurgicaux résistants à la corrosion ?',
      ar: 'أي معدن يُفضل للأدوات الجراحية لمقاومته للصدأ والتعقيم المتكرر؟',
    },
    options: [
      { fr: 'Acier inoxydable médical (ex : 316L) ou titane', ar: 'الفولاذ الطبي المقاوم للصدأ أو التيتانيوم' },
      { fr: 'Acier brut non traité', ar: 'حديد غير معالج' },
      { fr: 'Plomb souple', ar: 'الرصاص الطري' },
      { fr: 'Cuivre nu', ar: 'النحاس المكشوف' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’acier inoxydable médical et le titane supportent les lavages alcalins et la vapeur saturée à 134 °C.',
      ar: 'تتحمل هذه السبائك الغسل الكيميائي المتكرر وحرارة التعقيم المرتفعة.',
    },
  },
  {
    id: 'surg-9',
    deviceId: 'surgical',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Une gaine isolante fissurée sur un instrument de cœlioscopie peut causer une brûlure interne involontaire.',
      ar: 'تشقق العزل الكهربائي في أداة جراحة المنظار قد يسبب حرقاً داخلياً غير مقصود.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : d’où l’importance du contrôle d’isolation haute tension en maintenance préventive.',
      ar: 'صحيح: لذلك يُفحص العزل دورياً في قسم الصيانة الطبية.',
    },
  },
  {
    id: 'surg-10',
    deviceId: 'surgical',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi faut-il effectuer une pré-désinfection immédiate des instruments juste après l’intervention ?',
      ar: 'لماذا يجب نقع وتنظيف الأدوات الجراحية أولياً مباشرة بعد العملية؟',
    },
    options: [
      { fr: 'Empêcher le séchage du sang et limiter la corrosion et le biofilm', ar: 'لمنع جفاف الدم وتكون الصدأ والأغشية الحيوية' },
      { fr: 'Augmenter leur poids', ar: 'لزيادة وزنها' },
      { fr: 'Modifier leur longueur', ar: 'لتغيير طولها' },
      { fr: 'Remplacer l’autoclave', ar: 'للاستغناء عن الأوتوكلاف' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Des protéines séchées bloquent l’action ultérieure de la vapeur et détériorent les articulations fines.',
      ar: 'تعوق البقايا الجافة نفاذية البخار وتُتلف مفاصل الأدوات الدقيقة.',
    },
  },
];
