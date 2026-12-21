import type { QuizQuestion } from '../../types/academy.ts';

export const QUIZ_QUESTIONS_A: QuizQuestion[] = [
  // ===================== 1. ECG (10 questions) =====================
  {
    id: 'ecg-1',
    deviceId: 'ecg',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle est l’amplitude typique d’un signal ECG mesuré à la surface de la peau ?',
      ar: 'ما هي السعة النموذجية لإشارة تخطيط القلب (ECG) المقاسة على سطح الجلد؟',
    },
    options: [
      { fr: '0,5 à 5 mV', ar: '0.5 إلى 5 ميلي فولت' },
      { fr: '0,5 à 5 V', ar: '0.5 إلى 5 فولت' },
      { fr: '50 à 100 µV', ar: '50 إلى 100 ميكروفولت' },
      { fr: '10 à 20 V', ar: '10 إلى 20 فولت' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'À la surface cutanée, le potentiel ECG est très faible (environ 0,5 à 5 mV), d’où la nécessité d’une amplification différentielle à gain élevé (~1000).',
      ar: 'على سطح الجلد يكون جهد إشارة القلب ضعيفاً جداً (0.5 إلى 5 ميلي فولت)، لذلك يحتاج إلى تكبير تفاضلي عالٍ.',
    },
  },
  {
    id: 'ecg-2',
    deviceId: 'ecg',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle est la bande passante diagnostique standard d’un électrocardiographe ?',
      ar: 'ما هو نطاق التردد التشخيصي القياسي لجهاز تخطيط القلب؟',
    },
    options: [
      { fr: '0,05 Hz à 150 Hz', ar: '0.05 هرتز إلى 150 هرتز' },
      { fr: '10 Hz à 50 Hz', ar: '10 هرتز إلى 50 هرتز' },
      { fr: '50 Hz à 500 Hz', ar: '50 هرتز إلى 500 هرتز' },
      { fr: '0 Hz à 20 kHz', ar: '0 هرتز إلى 20 كيلوهرتز' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La fréquence basse de 0,05 Hz préserve le segment ST (détection d’ischémie) tandis que 150 Hz conserve la morphologie précise du complexe QRS.',
      ar: 'التردد المنخفض (0.05 هرتز) يحفظ دقة مقطع ST، والحد الأعلى (150 هرتز) يحفظ دقة مركب QRS.',
    },
  },
  {
    id: 'ecg-3',
    deviceId: 'ecg',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Un ECG standard à 12 dérivations nécessite exactement 10 électrodes physiques posées sur le patient.',
      ar: 'يتطلب تخطيط القلب القياسي ذو 12 مسرى وضع 10 أقطاب فعلية على جسم المريض.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'On place 4 électrodes sur les membres (R, L, F, N) et 6 électrodes précordiales (V1 à V6), soit 10 électrodes pour calculer mathématiquement 12 dérivations.',
      ar: 'توضع 4 أقطاب على الأطراف و6 أقطاب على الصدر، أي 10 أقطاب لإنتاج 12 مسرى كهربائياً.',
    },
  },
  {
    id: 'ecg-4',
    deviceId: 'ecg',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quel est le rôle principal du circuit DRL (Right Leg Drive) dans un ECG ?',
      ar: 'ما هو الدور الرئيسي لدارة قيادة الساق اليمنى (DRL) في جهاز ECG؟',
    },
    options: [
      { fr: 'Réduire activement les interférences de mode commun (50/60 Hz)', ar: 'تقليل تشويش الوضع المشترك (50/60 هرتز) بشكل نشط' },
      { fr: 'Augmenter la vitesse du papier thermique', ar: 'زيادة سرعة طباعة الورق الحراري' },
      { fr: 'Délivrer un choc électrique en cas de fibrillation', ar: 'إطلاق صدمة كهربائية عند الرجفان' },
      { fr: 'Mesurer la saturation en oxygène SpO2', ar: 'قياس تشبع الأكسجين SpO2' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le circuit DRL inverse et réinjecte la tension de mode commun via l’électrode N (jambe droite), améliorant fortement le CMRR.',
      ar: 'تقوم دارة DRL بعكس إشارة التشويش المشترك وإعادة حقنها لإلغاء ضجيج الشبكة الكهربائية ورفع CMRR.',
    },
  },
  {
    id: 'ecg-5',
    deviceId: 'ecg',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle classe d’isolation de partie appliquée est obligatoire pour un électrocardiographe selon la norme IEC 60601-1 ?',
      ar: 'أي فئة من أجزاء التطبيق على المريض إلزامية لجهاز ECG وفق معيار IEC 60601-1؟',
    },
    options: [
      { fr: 'Type CF', ar: 'الفئة CF' },
      { fr: 'Type B non isolé', ar: 'الفئة B غير المعزول' },
      { fr: 'Classe IP20', ar: 'الفئة IP20' },
      { fr: 'Aucune isolation requise', ar: 'لا حاجة لأي عزل' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le type CF (Cardiac Floating) offre le plus haut niveau de protection contre les microchocs (< 10 µA de courant de fuite patient).',
      ar: 'توفر الفئة CF أعلى مستوى عزل لحماية القلب من الصدمات الدقيقة بتيار تسرب أقل من 10 ميكروأمبير.',
    },
  },
  {
    id: 'ecg-6',
    deviceId: 'ecg',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle est la vitesse de défilement standard du papier ECG ?',
      ar: 'ما هي السرعة القياسية لحركة ورق تخطيط القلب؟',
    },
    options: [
      { fr: '25 mm/s', ar: '25 ملم/ث' },
      { fr: '10 mm/s', ar: '10 ملم/ث' },
      { fr: '100 mm/s', ar: '100 ملم/ث' },
      { fr: '5 mm/min', ar: '5 ملم/دقيقة' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'À 25 mm/s, un petit carreau (1 mm) correspond exactement à 0,04 s (40 ms) et un grand carreau (5 mm) à 0,20 s.',
      ar: 'عند سرعة 25 ملم/ث، يمثل المربع الصغير (1 ملم) 0.04 ثانية والمربع الكبير 0.20 ثانية.',
    },
  },
  {
    id: 'ecg-7',
    deviceId: 'ecg',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Le filtre réjecteur (Notch) à 50 Hz doit être activé en permanence même s’il n’y a aucun parasite secteur.',
      ar: 'يجب تفعيل مرشح رفض 50 هرتز بشكل دائم حتى عند عدم وجود تشويش كهربائي.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Faux : un filtre Notch peut légèrement atténuer ou déformer certaines composantes rapides du complexe QRS ; il s’utilise lorsque le bruit secteur persiste.',
      ar: 'خطأ: قد يؤثر مرشح Notch قليلاً على تفاصيل مركب QRS السريعة، لذا يُفضل معالجة مصدر التشويش أولاً.',
    },
  },
  {
    id: 'ecg-8',
    deviceId: 'ecg',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel élément doit être vérifié en premier face à une ligne plate sur la seule dérivation V3 ?',
      ar: 'ما أول عنصر يجب فحصه عند ظهور خط مستوٍ في المسرى V3 فقط؟',
    },
    options: [
      { fr: 'L’électrode et le fil patient V3', ar: 'قطب وسلك المريض الخاص بـ V3' },
      { fr: 'La tête d’impression thermique', ar: 'رأس الطباعة الحرارية' },
      { fr: 'Le fusible secteur de l’appareil', ar: 'منصهر الطاقة الرئيسي للجهاز' },
      { fr: 'La batterie interne', ar: 'البطارية الداخلية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Une panne isolée sur une seule dérivation précordiale pointe quasi toujours vers un mauvais contact cutané ou un câble V3 coupé.',
      ar: 'تعطل مسرى صدري واحد فقط يشير غالباً إلى ضعف تلامس القطب أو قطع في سلك V3.',
    },
  },
  {
    id: 'ecg-9',
    deviceId: 'ecg',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'À l’étalonnage standard 10 mm/mV, quelle hauteur doit afficher une impulsion de test de 1 mV ?',
      ar: 'عند المعايرة القياسية 10 ملم/ميلي فولت، كم يجب أن يكون ارتفاع نبضة اختبار بجهد 1 ميلي فولت؟',
    },
    options: [
      { fr: '2 grands carreaux (10 mm)', ar: 'مربعان كبيران (10 ملم)' },
      { fr: '1 petit carreau (1 mm)', ar: 'مربع صغير واحد (1 ملم)' },
      { fr: '5 grands carreaux (25 mm)', ar: '5 مربعات كبيرة (25 ملم)' },
      { fr: '0,5 grand carreau (2,5 mm)', ar: 'نصف مربع كبير (2.5 ملم)' },
    ],
    correctIndex: 0,
    explanation: {
      fr: '10 mm/mV signifie qu’un signal de 1 mV produit une déflexion verticale de 10 mm, soit exactement 2 grands carreaux.',
      ar: 'تعني المعايرة 10 ملم/ميلي فولت أن نبضة 1 ميلي فولت تعطي ارتفاعاً قدره 10 ملم (مربعين كبيرين).',
    },
  },
  {
    id: 'ecg-10',
    deviceId: 'ecg',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'La norme IEC 62353 est utilisée pour les tests périodiques de sécurité électrique des appareils ECG en service.',
      ar: 'يُستخدم المعيار IEC 62353 لإجراء فحوصات السلامة الكهربائية الدورية لأجهزة ECG قيد الخدمة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : IEC 62353 définit les essais récurrents de maintenance biomédicale (résistance de terre, isolation, courants de fuite).',
      ar: 'صحيح: يحدد معيار IEC 62353 اختبارات الصيانة الدورية للسلامة الكهربائية وتيارات التسرب.',
    },
  },

  // ===================== 2. ULTRASOUND (10 questions) =====================
  {
    id: 'us-1',
    deviceId: 'ultrasound',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel phénomène physique permet aux sondes échographiques d’émettre et de recevoir des ultrasons ?',
      ar: 'أي ظاهرة فيزيائية تسمح لمسابر الإيكوغراف بإرسال واستقبال الموجات فوق الصوتية؟',
    },
    options: [
      { fr: 'L’effet piézoélectrique', ar: 'التأثير الكهروضغطي' },
      { fr: 'La résonance magnétique nucléaire', ar: 'الرنين المغناطيسي النووي' },
      { fr: 'Le rayonnement de freinage', ar: 'الإشعاع الكابح' },
      { fr: 'L’effet photoélectrique X', ar: 'التأثير الكهروضوئي السيني' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les cristaux PZT convertissent réversiblement une impulsion électrique en vibration mécanique ultrasonore et vice versa.',
      ar: 'تحول بلورات PZT النبضات الكهربائية إلى اهتزازات فوق صوتية والعكس بالعكس.',
    },
  },
  {
    id: 'us-2',
    deviceId: 'ultrasound',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle sonde choisir pour une exploration vasculaire superficielle de haute résolution ?',
      ar: 'أي مسبار يُفضل لفحص الأوعية السطحية بدقة عالية؟',
    },
    options: [
      { fr: 'Sonde linéaire haute fréquence (7–15 MHz)', ar: 'مسبار خطي عالي التردد (7–15 ميغاهرتز)' },
      { fr: 'Sonde convexe basse fréquence (2–3 MHz)', ar: 'مسبار محدب منخفض التردد (2–3 ميغاهرتز)' },
      { fr: 'Antenne RF de surface', ar: 'ملف تردد راديوي' },
      { fr: 'Détecteur plan DR', ar: 'كاشف رقمي مسطح' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Plus la fréquence est élevée, meilleure est la résolution axiale mais plus l’atténuation limite la profondeur.',
      ar: 'التردد العالي يوفر دقة تصوير ممتازة للأعضاء السطحية على حساب عمق الاختراق.',
    },
  },
  {
    id: 'us-3',
    deviceId: 'ultrasound',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'L’échographie utilise des rayonnements ionisants dangereux pour la femme enceinte.',
      ar: 'يستخدم جهاز الإيكوغراف إشعاعات مؤينة خطرة على المرأة الحامل.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Faux : ce sont des ondes mécaniques acoustiques non ionisantes, ce qui rend l’échographie idéale en obstétrique.',
      ar: 'خطأ: يعتمد على موجات صوتية ميكانيكية غير مؤينة وآمنة لمتابعة الحمل.',
    },
  },
  {
    id: 'us-4',
    deviceId: 'ultrasound',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Pourquoi applique-t-on un gel acoustique entre la sonde et la peau ?',
      ar: 'لماذا يُوضع الجل الصوتي بين المسبار وجلد المريض؟',
    },
    options: [
      { fr: 'Pour éliminer l’air et adapter l’impédance acoustique', ar: 'لإزالة الهواء ومواءمة المعاوقة الصوتية' },
      { fr: 'Pour refroidir la batterie du moniteur', ar: 'لتبريد بطارية الشاشة' },
      { fr: 'Pour bloquer les rayons X diffusés', ar: 'لمنع الأشعة السينية المشتتة' },
      { fr: 'Pour augmenter la conductivité ECG', ar: 'لرفع ناقلية تخطيط القلب' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Sans gel, la fine couche d’air réfléchit plus de 99,9 % des ultrasons à cause du fort écart d’impédance acoustique.',
      ar: 'بدون الجل يعكس الهواء أكثر من 99.9% من الموجات فوق الصوتية بسبب فرق المعاوقة الكبير.',
    },
  },
  {
    id: 'us-5',
    deviceId: 'ultrasound',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quel est le rôle du contrôle TGC (Time Gain Compensation) ?',
      ar: 'ما هي وظيفة تعويض الكسب بالعمق (TGC)؟',
    },
    options: [
      { fr: 'Compenser l’atténuation croissante des échos profonds', ar: 'تعويض توهين الأصداء القادمة من الأعماق' },
      { fr: 'Changer la couleur du texte DICOM', ar: 'تغيير لون بيانات DICOM' },
      { fr: 'Augmenter la pression du brassard NIBP', ar: 'رفع ضغط الكفة الهوائية' },
      { fr: 'Stériliser la sonde après l’examen', ar: 'تعقيم المسبار بعد الفحص' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les échos revenant de grandes profondeurs arrivent plus faibles ; le TGC applique un gain croissant en fonction du temps de retour.',
      ar: 'تصل الأصداء العميقة أضعف، فيقوم TGC برفع كسبها تدريجياً حسب عمقها لتوحيد سطوع الصورة.',
    },
  },
  {
    id: 'us-6',
    deviceId: 'ultrasound',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Que mesure principalement le mode Doppler en échographie ?',
      ar: 'ماذا يقيس وضع دوبلر بشكل رئيسي في الإيكوغراف؟',
    },
    options: [
      { fr: 'La vitesse et le sens du flux sanguin', ar: 'سرعة واتجاه تدفق الدم' },
      { fr: 'La densité osseuse en Unités Hounsfield', ar: 'كثافة العظم بوحدات هاونسفيلد' },
      { fr: 'Le potentiel d’action myocardique', ar: 'الجهد الكهربائي لعضلة القلب' },
      { fr: 'La pression transmembranaire TMP', ar: 'الضغط عبر الغشاء TMP' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le décalage fréquentiel entre l’onde émise et l’écho renvoyé par les globules rouges en mouvement indique la vitesse et la direction du flux.',
      ar: 'يعكس انزياح التردد بين الموجة المرسلة والمنعكسة عن كريات الدم سرعة واتجاه الجريان.',
    },
  },
  {
    id: 'us-7',
    deviceId: 'ultrasound',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Des bandes noires verticales fixes sur l’image échographique indiquent souvent des cristaux PZT morts ou fissurés dans la sonde.',
      ar: 'ظهور خطوط سوداء عمودية ثابتة في صورة الإيكو يشير غالباً إلى تلف بعض بلورات المسبار.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : chaque élément endommagé ne peut plus émettre ni recevoir correctement, créant une colonne d’ombre verticale.',
      ar: 'صحيح: يؤدي تلف عناصر PZT أو مساراتها إلى فقدان الإشارة وظهور شريط داكن عمودي.',
    },
  },
  {
    id: 'us-8',
    deviceId: 'ultrasound',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Dans les tissus mous, quelle est la célérité moyenne des ultrasons utilisée pour calculer les profondeurs ?',
      ar: 'ما هي السرعة المتوسطة للموجات فوق الصوتية في الأنسجة الرخوة؟',
    },
    options: [
      { fr: '≈ 1 540 m/s', ar: '≈ 1540 متر/ثانية' },
      { fr: '≈ 340 m/s', ar: '≈ 340 متر/ثانية' },
      { fr: '≈ 3 × 10⁸ m/s', ar: '≈ 3 × 10⁸ متر/ثانية' },
      { fr: '≈ 100 m/s', ar: '≈ 100 متر/ثانية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les échographes calibrent le calcul de profondeur (d = c·t/2) sur la vitesse acoustique moyenne des tissus mous, soit 1 540 m/s.',
      ar: 'تعتمد أجهزة الإيكو سرعة 1540 م/ث لحساب عمق الأعضاء من زمن عودة الصدى.',
    },
  },
  {
    id: 'us-9',
    deviceId: 'ultrasound',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quels deux indices de sécurité acoustique doivent être surveillés à l’écran en échographie ?',
      ar: 'ما هما مؤشرا السلامة الصوتية الواجب مراقبتهما على شاشة الإيكو؟',
    },
    options: [
      { fr: 'TI (thermique) et MI (mécanique)', ar: 'TI (الحراري) وMI (الميكانيكي)' },
      { fr: 'kV et mAs', ar: 'kV وmAs' },
      { fr: 'UH et PDL', ar: 'HU وDLP' },
      { fr: 'PEEP et FiO₂', ar: 'PEEP وFiO₂' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'TI indique le risque d’échauffement tissulaire et MI le risque de cavitation acoustique.',
      ar: 'يدل TI على احتمال ارتفاع الحرارة وMI على احتمال التكهف الميكانيكي للأنسجة.',
    },
  },
  {
    id: 'us-10',
    deviceId: 'ultrasound',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'La vitesse de propagation étant fixe, le temps de retour d’un écho est proportionnel au double de la profondeur de l’organe.',
      ar: 'بما أن سرعة الصوت ثابتة، فإن زمن عودة الصدى يتناسب مع ضعف عمق العضو.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : l’onde effectue un trajet aller-retour (2d = c·t), donc t = 2d/c.',
      ar: 'صحيح: تقطع الموجة مسافة ذهاب وإياب تساوي ضعف العمق.',
    },
  },

  // ===================== 3. MRI (10 questions) =====================
  {
    id: 'mri-1',
    deviceId: 'mri',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel noyau atomique est principalement exploité par l’IRM clinique ?',
      ar: 'أي نواة ذرية يُعتمد عليها بشكل رئيسي في التصوير بالرنين المغناطيسي السريري؟',
    },
    options: [
      { fr: 'Le proton d’hydrogène (¹H)', ar: 'بروتون الهيدروجين (¹H)' },
      { fr: 'Le calcium osseux (Ca)', ar: 'الكالسيوم (Ca)' },
      { fr: 'Le tungstène (W)', ar: 'التنجستن (W)' },
      { fr: 'L’argon (Ar)', ar: 'الأرغون (Ar)' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’hydrogène est très abondant dans le corps humain (eau, graisses) et possède un fort moment magnétique nucléaire.',
      ar: 'الهيدروجين وفير جداً في الماء والدهون داخل الجسم ويمتلك عزماً مغناطيسياً قوياً.',
    },
  },
  {
    id: 'mri-2',
    deviceId: 'mri',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle est approximativement la fréquence de Larmor des protons ¹H dans un aimant IRM de 1,5 Tesla ?',
      ar: 'كم يبلغ تقريباً تردد لارمور لبروتونات الهيدروجين عند شدة مجال 1.5 تسلا؟',
    },
    options: [
      { fr: '63,87 MHz', ar: '63.87 ميغاهرتز' },
      { fr: '50 Hz', ar: '50 هرتز' },
      { fr: '5 MHz', ar: '5 ميغاهرتز' },
      { fr: '127,7 MHz', ar: '127.7 ميغاهرتز' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Selon Larmor : 42,58 MHz/T × 1,5 T = 63,87 MHz. (127,7 MHz correspond à 3,0 T.)',
      ar: 'وفق معادلة لارمور: 42.58 × 1.5 = 63.87 ميغاهرتز.',
    },
  },
  {
    id: 'mri-3',
    deviceId: 'mri',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Le champ magnétique principal B₀ d’une IRM supraconductrice reste actif en permanence, même lorsque la console est éteinte.',
      ar: 'يبقى المجال المغناطيسي الرئيسي B₀ فعالاً طوال الوقت حتى عند إطفاء لوحة التحكم.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : un aimant supraconducteur est toujours magnétisé tant que les bobines baignent dans l’hélium liquide, d’où le risque permanent d’effet projectile.',
      ar: 'صحيح: المغناطيس فائق التوصيل يبقى مشحوناً دائماً مادام مبرداً بالهيليوم السائل.',
    },
  },
  {
    id: 'mri-4',
    deviceId: 'mri',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel liquide cryogénique maintient les bobines de l’aimant IRM en état de supraconductivité ?',
      ar: 'أي سائل تبريد فائق يحافظ على موصلية ملفات مغناطيس الرنين؟',
    },
    options: [
      { fr: 'L’hélium liquide (~4,2 K)', ar: 'الهيليوم السائل (~4.2 كلفن)' },
      { fr: 'L’eau distillée', ar: 'الماء المقطر' },
      { fr: 'L’huile minérale', ar: 'الزيت المعدني' },
      { fr: 'L’oxygène liquide', ar: 'الأكسجين السائل' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’hélium liquide refroidit l’alliage NbTi à environ 4,2 K (-269 °C), annulant la résistance électrique.',
      ar: 'يبرد الهيليوم السائل الملفات إلى نحو -269 مئوية لإلغاء المقاومة الكهربائية.',
    },
  },
  {
    id: 'mri-5',
    deviceId: 'mri',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel composant est responsable du bruit acoustique intense pendant une séquence IRM ?',
      ar: 'ما المكون المسؤول عن الضجيج المرتفع أثناء فحص الرنين المغناطيسي؟',
    },
    options: [
      { fr: 'Les bobines de gradient soumises aux forces de Lorentz', ar: 'ملفات التدرج المغناطيسي بسبب قوى لورنتز' },
      { fr: 'La table du patient', ar: 'طاولة المريض' },
      { fr: 'L’imprimante laser', ar: 'الطابعة الليزرية' },
      { fr: 'La pompe à vide du tube X', ar: 'مضخة التفريغ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La commutation rapide de forts courants dans les bobines de gradient au sein du champ B₀ génère des vibrations mécaniques puissantes.',
      ar: 'تغير التيارات السريع داخل ملفات التدرج بوجود المجال الرئيسي يسبب اهتزازات صوتية عالية.',
    },
  },
  {
    id: 'mri-6',
    deviceId: 'mri',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'À quoi sert la cage de Faraday entourant la salle d’examen IRM ?',
      ar: 'ما الغرض من قفص فاراداي المحيط بغرفة الرنين المغناطيسي؟',
    },
    options: [
      { fr: 'Bloquer les interférences radiofréquence (RF) externes', ar: 'حجب التشويش الراديوي (RF) الخارجي' },
      { fr: 'Absorber les rayons X diffusés', ar: 'امتصاص الأشعة السينية المشتتة' },
      { fr: 'Refroidir l’hélium liquide', ar: 'تبريد الهيليوم السائل' },
      { fr: 'Mesurer la tension artérielle', ar: 'قياس ضغط الدم' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les signaux RMN étant extrêmement faibles, le blindage cuivre/aluminium empêche les ondes radio ambiantes de parasiter l’image.',
      ar: 'يمنع الغلاف المعدني دخول الموجات الراديوية الخارجية التي تشوّه إشارة الرنين الضعيفة.',
    },
  },
  {
    id: 'mri-7',
    deviceId: 'mri',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Lors d’un quench magnétique, le personnel doit vérifier l’évacuation par le tube externe et surveiller le taux d’oxygène ambiant.',
      ar: 'عند حدوث إخماد مغناطيسي (Quench)، يجب التحقق من تصريف الغاز ومراقبة نسبة الأكسجين بالغرفة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : l’évaporation massive de l’hélium peut chasser l’oxygène de la pièce et créer un risque grave d’asphyxie.',
      ar: 'صحيح: تبخر الهيليوم السريع قد يحل محل الأكسجين ويسبب خطر الاختناق.',
    },
  },
  {
    id: 'mri-8',
    deviceId: 'mri',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Lequel de ces objets est strictement interdit à proximité de l’aimant IRM ?',
      ar: 'أي من الأجسام التالية ممنوع منعاً باتاً قرب مغناطيس الرنين؟',
    },
    options: [
      { fr: 'Une bouteille d’oxygène en acier ferromagnétique', ar: 'أسطوانة أكسجين من الفولاذ المغناطيسي' },
      { fr: 'Un drap en coton', ar: 'غطاء قطني' },
      { fr: 'Des bouchons d’oreille en mousse', ar: 'سدادات أذن إسفنجية' },
      { fr: 'Un coussin en plastique', ar: 'وسادة بلاستيكية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Une bouteille ferromagnétique devient un projectile extrêmement dangereux attiré à grande vitesse vers le centre de l’aimant.',
      ar: 'تنجذب الأجسام الفولاذية بسرعة هائلة نحو تجويف المغناطيس مشكلة خطراً قاتلاً.',
    },
  },
  {
    id: 'mri-9',
    deviceId: 'mri',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Que mesure l’indicateur SAR surveillé pendant l’examen IRM ?',
      ar: 'ماذا يقيس المؤشر SAR أثناء فحص الرنين المغناطيسي؟',
    },
    options: [
      { fr: 'L’énergie radiofréquence absorbée et convertie en chaleur tissulaire (W/kg)', ar: 'الطاقة الراديوية الممتصة وتحولها إلى حرارة بالأنسجة (واط/كغ)' },
      { fr: 'La dose de rayons X', ar: 'جرعة الأشعة السينية' },
      { fr: 'La vitesse de rotation du statif', ar: 'سرعة دوران الحامل' },
      { fr: 'Le taux d’urée sanguin', ar: 'نسبة اليوريا بالدم' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le Specific Absorption Rate (SAR) protège le patient contre un échauffement excessif induit par les impulsions RF.',
      ar: 'يحمي معدل الامتصاص النوعي المريض من ارتفاع حرارة الأنسجة بسبب النبضات الراديوية.',
    },
  },
  {
    id: 'mri-10',
    deviceId: 'mri',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'L’IRM est généralement supérieure au scanner TDM pour le contraste des tissus mous (cerveau, ligaments, moelle).',
      ar: 'يتفوق الرنين المغناطيسي عموماً على المقطعي المحوسب في إظهار تباين الأنسجة الرخوة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : les différences de relaxation T1 et T2 procurent un contraste nettement supérieur pour les tissus mous.',
      ar: 'صحيح: توفر أزمنة الارتخاء T1 وT2 تبايناً تشريحياً فائقاً للأنسجة الرخوة.',
    },
  },

  // ===================== 4. CT SCANNER (10 questions) =====================
  {
    id: 'ct-1',
    deviceId: 'ct',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle est la valeur de l’eau pure sur l’échelle des Unités Hounsfield (UH) ?',
      ar: 'ما هي قيمة الماء النقي على مقياس وحدات هاونسفيلد (HU)؟',
    },
    options: [
      { fr: '0 UH', ar: '0 HU' },
      { fr: '-1000 UH', ar: '-1000 HU' },
      { fr: '+1000 UH', ar: '+1000 HU' },
      { fr: '+500 UH', ar: '+500 HU' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’échelle Hounsfield est référencée sur l’eau (0 UH) et l’air (-1000 UH), tandis que l’os cortical dense dépasse +1000 UH.',
      ar: 'الماء النقي هو المرجع الصفري (0 HU)، الهواء (-1000 HU)، والعظم الكثيف يفوق +1000 HU.',
    },
  },
  {
    id: 'ct-2',
    deviceId: 'ct',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel dispositif permet au statif du scanner TDM de tourner en continu sans emmêler les câbles ?',
      ar: 'ما المكوّن الذي يسمح بدوران حامل التصوير المقطعي باستمرار دون تشابك الكابلات؟',
    },
    options: [
      { fr: 'La bague collectrice (Slip Ring)', ar: 'حلقة الانزلاق (Slip Ring)' },
      { fr: 'Le cryostat à hélium', ar: 'خزان الهيليوم' },
      { fr: 'La cage de Faraday', ar: 'قفص فاراداي' },
      { fr: 'Le gel de couplage', ar: 'الجل الصوتي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La bague collectrice transmet puissance et signaux numériques en rotation continue, rendant possible l’acquisition hélicoïdale rapide.',
      ar: 'تنقل حلقة الانزلاق الطاقة والبيانات أثناء الدوران المستمر مما يتيح المسح الحلزوني.',
    },
  },
  {
    id: 'ct-3',
    deviceId: 'ct',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Un scanner TDM utilise un champ magnétique supraconducteur pour former les images.',
      ar: 'يعتمد التصوير المقطعي المحوسب (CT) على مجال مغناطيسي فائق التوصيل لتكوين الصور.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Faux : le scanner TDM utilise des rayons X et une couronne de détecteurs scintillateurs. C’est l’IRM qui utilise un aimant supraconducteur.',
      ar: 'خطأ: يعتمد المقطعي المحوسب على الأشعة السينية والكواشف، وليس المجال المغناطيسي.',
    },
  },
  {
    id: 'ct-4',
    deviceId: 'ct',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quel artefact typique apparaît lorsqu’une barrette de détecteur CT est décalibrée ?',
      ar: 'ما التشوه المميز الذي يظهر في صورة CT عند اختلال معايرة أحد الكواشف؟',
    },
    options: [
      { fr: 'Artefact en anneau (Ring artifact)', ar: 'تشوه حلقي (Ring artifact)' },
      { fr: 'Artefact en fermeture éclair (Zipper)', ar: 'تشوه السحاب (Zipper)' },
      { fr: 'Ombre acoustique postérieure', ar: 'ظل صوتي خلفي' },
      { fr: 'Dérive de ligne de base', ar: 'انجراف خط الأساس' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Une erreur de gain persistante sur un canal de détecteur se projette en cercle concentrique lors de la rétroprojection.',
      ar: 'يُنتج خطأ الكسب في كاشف واحد دائرة متحدة المركز أثناء إعادة بناء الصورة.',
    },
  },
  {
    id: 'ct-5',
    deviceId: 'ct',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel est le rôle du préchauffage (warm-up) et de la calibration air quotidiens en scanner ?',
      ar: 'ما الغرض من التسخين ومعايرة الهواء اليومية قبل تشغيل جهاز CT؟',
    },
    options: [
      { fr: 'Stabiliser le tube X et corriger l’homogénéité des détecteurs', ar: 'تثبيت أداء الأنبوب وموازنة استجابة الكواشف' },
      { fr: 'Charger le condensateur de défibrillation', ar: 'شحن مكثف مزيل الرجفان' },
      { fr: 'Purger la tubulure de perfusion', ar: 'تفريغ أنبوب التسريب' },
      { fr: 'Mesurer la SpO2 de la salle', ar: 'قياس أكسجة الهواء' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Ils prolongent la durée de vie de l’anode et assurent une échelle Hounsfield exacte et sans anneaux.',
      ar: 'يطيل ذلك عمر الأنبوب ويضمن دقة وحدات هاونسفيلد وخلو الصور من التشوهات.',
    },
  },
  {
    id: 'ct-6',
    deviceId: 'ct',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quels indicateurs dosimétriques sont affichés après chaque examen CT ?',
      ar: 'ما مؤشرا الجرعة الإشعاعية المعروضان بعد كل فحص مقطعي؟',
    },
    options: [
      { fr: 'CTDIvol et PDL (DLP)', ar: 'CTDIvol وDLP' },
      { fr: 'TI et MI', ar: 'TI وMI' },
      { fr: 'PAS et PAD', ar: 'PAS وPAD' },
      { fr: 'CMRR et SNR', ar: 'CMRR وSNR' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'CTDIvol (mGy) reflète la dose par coupe et le PDL/DLP (mGy·cm) reflète la dose totale délivrée sur la longueur explorée.',
      ar: 'يمثل CTDIvol الجرعة المقطعية بينما يمثل DLP الجرعة الكلية على طول المنطقة المفحوصة.',
    },
  },
  {
    id: 'ct-7',
    deviceId: 'ct',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'L’air pur a une radiodensité proche de -1000 UH en scanner TDM.',
      ar: 'تبلغ كثافة الهواء النقي في التصوير المقطعي حوالي -1000 وحدة هاونسفيلد.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : l’atténuation de l’air étant quasi nulle (µ_air ≈ 0), la formule donne -1000 UH.',
      ar: 'صحيح: توهين الهواء يقارب الصفر، لذا تساوي قيمته -1000 HU.',
    },
  },
  {
    id: 'ct-8',
    deviceId: 'ct',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'En scanner hélicoïdal, un pas d’hélice (pitch) supérieur à 1 implique généralement :',
      ar: 'في المسح الحلزوني، زيادة خطوة اللولب (Pitch > 1) تعني عادة:',
    },
    options: [
      { fr: 'Une acquisition plus rapide et une dose réduite', ar: 'تصويراً أسرع وجرعة إشعاعية أقل' },
      { fr: 'Un arrêt de rotation du tube', ar: 'توقف دوران الأنبوب' },
      { fr: 'Une dose doublée obligatoirement', ar: 'مضاعفة الجرعة حتماً' },
      { fr: 'Un passage en mode IRM', ar: 'التحول إلى وضع الرنين' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Un pitch > 1 espace les spires de l’hélice : le temps d’examen et la dose diminuent, avec une résolution longitudinale légèrement réduite.',
      ar: 'تزيد سرعة حركة الطاولة مع تباعد الحلقات مما يقلل زمن الفحص والجرعة الإشعاعية.',
    },
  },
  {
    id: 'ct-9',
    deviceId: 'ct',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle précaution essentielle faut-il vérifier avant d’injecter un produit de contraste iodé ?',
      ar: 'ما الاحتياط الأساسي قبل حقن الصبغة اليودية في التصوير المقطعي؟',
    },
    options: [
      { fr: 'La fonction rénale (créatinine) et les antécédents d’allergie', ar: 'وظائف الكلى (الكرياتينين) وسوابق الحساسية' },
      { fr: 'Le taux de SpO2 minimal du tube', ar: 'قيمة SpO2 للأنبوب' },
      { fr: 'Le niveau d’hélium liquide', ar: 'مستوى الهيليوم السائل' },
      { fr: 'Le papier thermique ECG', ar: 'ورق طباعة ECG' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les produits iodés sont éliminés par les reins et peuvent provoquer des réactions allergiques.',
      ar: 'تُطرح الصبغة اليودية عبر الكلى وقد تسبب تفاعلات تحسسية لذا يجب التحقق مسبقاً.',
    },
  },
  {
    id: 'ct-10',
    deviceId: 'ct',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'La reconstruction itérative permet de réduire significativement la dose de rayons X tout en maîtrisant le bruit image.',
      ar: 'تسمح خوارزميات إعادة البناء التكراري بتقليل الجرعة الإشعاعية مع الحفاظ على وضوح الصورة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : comparée à la rétroprojection filtrée classique, la reconstruction itérative modélise le bruit et permet des protocoles basse dose.',
      ar: 'صحيح: تقلل الضوضاء رياضياً مما يتيح خفض الجرعة دون التضحية بالجودة التشخيصية.',
    },
  },

  // ===================== 5. X-RAY (10 questions) =====================
  {
    id: 'xr-1',
    deviceId: 'xray',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Dans un tube à rayons X, quelle proportion de l’énergie des électrons est convertie en chaleur ?',
      ar: 'في أنبوب الأشعة السينية، ما النسبة التقريبية لطاقة الإلكترونات التي تتحول إلى حرارة؟',
    },
    options: [
      { fr: 'Environ 99 %', ar: 'حوالي 99%' },
      { fr: 'Environ 10 %', ar: 'حوالي 10%' },
      { fr: 'Environ 50 %', ar: 'حوالي 50%' },
      { fr: '0 %', ar: '0%' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Seul ~1 % de l’énergie devient des photons X ; les 99 % restants chauffent l’anode tournante, d’où le besoin de tungstène et de refroidissement.',
      ar: 'يتحول 1% فقط إلى أشعة سينية بينما يتحول 99% إلى حرارة عالية على المصعد الدوار.',
    },
  },
  {
    id: 'xr-2',
    deviceId: 'xray',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel paramètre contrôle principalement la pénétration (énergie maximale) du faisceau de rayons X ?',
      ar: 'أي معامل يتحكم بشكل أساسي في قدرة اختراق (طاقة) حزمة الأشعة السينية؟',
    },
    options: [
      { fr: 'La haute tension (kV)', ar: 'الجهد العالي (kV)' },
      { fr: 'La vitesse du papier', ar: 'سرعة الورق' },
      { fr: 'La fréquence de Larmor', ar: 'تردد لارمور' },
      { fr: 'Le gain audio', ar: 'مستوى الصوت' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Augmenter le kV accroît l’énergie cinétique des électrons et donc le pouvoir de pénétration des photons X.',
      ar: 'رفع الجهد (kV) يزيد سرعة الإلكترونات مما يرفع طاقة الأشعة وقدرتها على اختراق الأنسجة الكثيفة.',
    },
  },
  {
    id: 'xr-3',
    deviceId: 'xray',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Le principe ALARA vise à maintenir la dose de radiation aussi basse que raisonnablement possible.',
      ar: 'يهدف مبدأ ALARA إلى إبقاء الجرعة الإشعاعية عند أدنى مستوى ممكن عملياً.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : As Low As Reasonably Achievable est le pilier universel de la radioprotection.',
      ar: 'صحيح: هذا المبدأ هو الأساس العالمي للوقاية من الإشعاع.',
    },
  },
  {
    id: 'xr-4',
    deviceId: 'xray',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel est le rôle de la grille anti-diffusante placée devant le détecteur ?',
      ar: 'ما وظيفة الشبكة المضادة للتشتت الموضوعة أمام الكاشف؟',
    },
    options: [
      { fr: 'Absorber le rayonnement diffusé pour améliorer le contraste', ar: 'امتصاص الأشعة المشتتة لتحسين تباين الصورة' },
      { fr: 'Accélérer les électrons vers la cathode', ar: 'تسريع الإلكترونات نحو المهبط' },
      { fr: 'Chauffer le filament', ar: 'تسخين الفتيل' },
      { fr: 'Mesurer la tension artérielle', ar: 'قياس ضغط الدم' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les lamelles de plomb de la grille laissent passer les rayons primaires utiles et stoppent les photons diffusés parasites.',
      ar: 'تسمح شرائح الرصاص بمرور الأشعة المباشرة وتمتص الأشعة المشتتة التي تضعف التباين.',
    },
  },
  {
    id: 'xr-5',
    deviceId: 'xray',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel métal est utilisé pour la cible de l’anode tournante en radiographie ?',
      ar: 'أي معدن يُستخدم لصناعة هدف المصعد الدوار في أنبوب الأشعة السينية؟',
    },
    options: [
      { fr: 'Le tungstène (point de fusion ~3 422 °C)', ar: 'التنجستن (درجة انصهار ~3422 مئوية)' },
      { fr: 'L’aluminium pur', ar: 'الألمنيوم النقي' },
      { fr: 'Le plastique ABS', ar: 'البلاستيك' },
      { fr: 'Le mercure', ar: 'الزئبق' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Son numéro atomique élevé (Z=74) favorise la production X et son très haut point de fusion résiste à l’échauffement intense.',
      ar: 'يتميز التنجستن بعدد ذري مرتفع ونقطة انصهار عالية جداً تتحمل الحرارة الشديدة.',
    },
  },
  {
    id: 'xr-6',
    deviceId: 'xray',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle fonction assure la cellule AEC (Automatic Exposure Control) ?',
      ar: 'ما هي وظيفة نظام التحكم التلقائي بالتعريض (AEC)؟',
    },
    options: [
      { fr: 'Couper l’émission X dès que la dose optimale atteint le détecteur', ar: 'إيقاف الأشعة تلقائياً عند وصول الجرعة المثلى للكاشف' },
      { fr: 'Augmenter la taille du champ lumineux', ar: 'توسيع الحقل الضوئي' },
      { fr: 'Remplacer la grille anti-diffusante', ar: 'الاستغناء عن الشبكة' },
      { fr: 'Calibrer le moniteur ECG', ar: 'معايرة شاشة ECG' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La chambre d’ionisation AEC garantit une exposition reproductible indépendamment de la corpulence du patient.',
      ar: 'تضمن خلية AEC تعريضاً مناسباً ومستقراً بغض النظر عن سماكة جسم المريض.',
    },
  },
  {
    id: 'xr-7',
    deviceId: 'xray',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Doubler la distance entre la source X et l’opérateur divise le débit de dose par quatre (loi en 1/d²).',
      ar: 'مضاعفة المسافة بين مصدر الأشعة والمشغل تقلل شدة الجرعة إلى الربع (قانون التربيع العكسي).',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : la loi de l’inverse du carré de la distance rend l’éloignement extrêmement efficace en radioprotection.',
      ar: 'صحيح: المسافة هي إحدى أقوى وسائل الوقاية من الإشعاع.',
    },
  },
  {
    id: 'xr-8',
    deviceId: 'xray',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Que permet de contrôler le test de concordance lumineux / faisceau X lors de la maintenance ?',
      ar: 'ماذا يتحقق اختبار التطابق بين الحقل الضوئي وحقل الأشعة السينية في الصيانة؟',
    },
    options: [
      { fr: 'Que la zone irradiée correspond exactement à la zone éclairée par le collimateur', ar: 'أن المنطقة المعرّضة للأشعة تطابق تماماً المنطقة المضاءة بالمسدد' },
      { fr: 'Le taux de fuite du brassard NIBP', ar: 'معدل تسرب الهواء في الكفة' },
      { fr: 'La conductivité du dialysat', ar: 'ناقلية محلول الديلزة' },
      { fr: 'La fréquence de Larmor', ar: 'تردد لارمور' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’écart doit rester inférieur à 2 % de la distance foyer-détecteur afin d’éviter toute irradiation inutile.',
      ar: 'يجب ألا يتجاوز الفرق 2% من المسافة لمنع تعريض مناطق غير مطلوبة للإشعاع.',
    },
  },
  {
    id: 'xr-9',
    deviceId: 'xray',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Pourquoi place-t-on une filtration en aluminium à la sortie du tube à rayons X ?',
      ar: 'لماذا يُوضع فلتر من الألمنيوم عند مخرج أنبوب الأشعة السينية؟',
    },
    options: [
      { fr: 'Pour éliminer les photons mous absorbés par la peau', ar: 'لامتصاص الفوتونات الضعيفة التي يمتصها الجلد دون فائدة' },
      { fr: 'Pour refroidir l’anode par évaporation', ar: 'لتبريد المصعد بالتبخر' },
      { fr: 'Pour colorer la radiographie', ar: 'لتلوين الصورة الشعاعية' },
      { fr: 'Pour bloquer le Wi-Fi', ar: 'لحجب الإشارات اللاسلكية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les photons de très basse énergie n’atteignent pas le détecteur et augmentent inutilement la dose cutanée.',
      ar: 'الفوتونات منخفضة الطاقة لا تصل للكاشف بل تزيد جرعة الجلد فقط.',
    },
  },
  {
    id: 'xr-10',
    deviceId: 'xray',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'L’os apparaît blanc (radio-opaque) sur une radiographie car il atténue fortement les rayons X.',
      ar: 'يظهر العظم أبيض اللون في صورة الأشعة السينية لأنه يمتص الأشعة بقوة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : moins de photons atteignent le détecteur derrière l’os riche en calcium, d’où sa teinte blanche.',
      ar: 'صحيح: الكالسيوم يمتص الأشعة فلا يصل إلا القليل منها للكاشف فيظهر أبيض.',
    },
  },
];
