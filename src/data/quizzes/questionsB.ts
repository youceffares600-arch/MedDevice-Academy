import type { QuizQuestion } from '../../types/academy.ts';

export const QUIZ_QUESTIONS_B: QuizQuestion[] = [
  // ===================== 6. PATIENT MONITOR (10 questions) =====================
  {
    id: 'mon-1',
    deviceId: 'monitor',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle couleur d’alarme désigne une urgence vitale de haute priorité selon la norme IEC 60601-1-8 ?',
      ar: 'أي لون إنذار يشير إلى خطر حيوي عالي الأولوية وفق المعيار IEC 60601-1-8؟',
    },
    options: [
      { fr: 'Rouge', ar: 'أحمر' },
      { fr: 'Vert', ar: 'أخضر' },
      { fr: 'Bleu / Cyan', ar: 'أزرق / سماوي' },
      { fr: 'Blanc', ar: 'أبيض' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La norme IEC 60601-1-8 réserve le rouge aux alarmes de haute priorité (ex : asystolie, apnée), le jaune à la priorité moyenne et le cyan/bleu aux alertes techniques ou basses.',
      ar: 'يخصص المعيار اللون الأحمر للخطر الحيوي العاجل، والأصفر للمتوسط، والسماوي للتنبيهات التقنية.',
    },
  },
  {
    id: 'mon-2',
    deviceId: 'monitor',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Comment un moniteur patient mesure-t-il généralement la fréquence respiratoire sans capteur nasal ?',
      ar: 'كيف يقيس جهاز المراقبة معدل التنفس عادةً بدون حساس أنفي؟',
    },
    options: [
      { fr: 'Par variation d’impédance thoracique entre les électrodes ECG', ar: 'عبر تغير معاوقة الصدر الكهربائية بين أقطاب ECG' },
      { fr: 'Par la température du brassard NIBP', ar: 'عبر حرارة كفة الضغط' },
      { fr: 'Par le capteur SpO2 seul', ar: 'عبر حساس SpO2 فقط' },
      { fr: 'Par ultrasons abdominaux', ar: 'بالموجات فوق الصوتية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’inspiration augmente le volume d’air dans le thorax, faisant varier l’impédance mesurée par un très faible courant haute fréquence sur les câbles ECG.',
      ar: 'يغير دخول الهواء أثناء الشهيق المعاوقة الكهربائية للصدر مما يسمح بحساب معدل التنفس.',
    },
  },
  {
    id: 'mon-3',
    deviceId: 'monitor',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Il est recommandé de sélectionner correctement le profil patient (Adulte, Pédiatrique, Néonatal) avant de lancer une mesure NIBP.',
      ar: 'يجب اختيار فئة المريض (بالغ، طفل، حديث ولادة) قبل بدء قياس ضغط الدم على جهاز المراقبة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : le mode néonatal limite drastiquement la pression maximale de gonflage pour éviter toute lésion vasculaire chez le nouveau-né.',
      ar: 'صحيح: وضع حديثي الولادة يخفض الضغط الأقصى للكفة لحماية الرضيع.',
    },
  },
  {
    id: 'mon-4',
    deviceId: 'monitor',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'À quoi sert la batterie interne d’un moniteur patient multiparamétrique ?',
      ar: 'ما أهمية البطارية الداخلية في جهاز مراقبة العلامات الحيوية؟',
    },
    options: [
      { fr: 'Assurer la surveillance continue lors des coupures secteur et transports', ar: 'استمرار المراقبة عند انقطاع الكهرباء وأثناء نقل المريض' },
      { fr: 'Refroidir la salle de soins', ar: 'تبريد الغرفة' },
      { fr: 'Augmenter la tension du réseau électrique', ar: 'رفع جهد الشبكة' },
      { fr: 'Remplacer le câble ECG', ar: 'الاستغناء عن كابل ECG' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Une autonomie minimale (souvent ≥ 2 h) protège le patient pendant les déplacements vers le bloc ou l’imagerie.',
      ar: 'تؤمن استمرارية رصد العلامات الحيوية أثناء نقل المريض أو انقطاع التيار.',
    },
  },
  {
    id: 'mon-5',
    deviceId: 'monitor',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quel phénomène survient lorsque trop de fausses alarmes amènent le personnel à moins réagir aux vraies alertes ?',
      ar: 'ما الظاهرة التي تحدث عندما تؤدي كثرة الإنذارات الكاذبة إلى ضعف استجابة الفريق الطبي؟',
    },
    options: [
      { fr: 'La fatigue d’alarme (Alarm fatigue)', ar: 'إرهاق الإنذارات (Alarm fatigue)' },
      { fr: 'L’effet projectile', ar: 'تأثير المقذوف' },
      { fr: 'Le quench magnétique', ar: 'الإخماد المغناطيسي' },
      { fr: 'L’effet Doppler', ar: 'تأثير دوبلر' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Un réglage individualisé des seuils et une bonne pose des capteurs réduisent la fatigue d’alarme et améliorent la sécurité patient.',
      ar: 'يقلل ضبط العتبات المناسبة وجودة تثبيت الحساسات من هذه الظاهرة الخطيرة.',
    },
  },
  {
    id: 'mon-6',
    deviceId: 'monitor',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'La capnographie (EtCO2) mesure la concentration de dioxyde de carbone en fin d’expiration.',
      ar: 'يقيس جهاز الكابنوغرافيا (EtCO2) تركيز ثاني أكسيد الكربون في نهاية الزفير.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : l’EtCO2 confirme l’intubation trachéale et évalue l’efficacité de la ventilation alvéolaire.',
      ar: 'صحيح: يؤكد موضع أنبوب التنفس ويقيم كفاءة التهوية.',
    },
  },
  {
    id: 'mon-7',
    deviceId: 'monitor',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel appareil utilise-t-on en maintenance biomédicale pour vérifier simultanément ECG, SpO2, NIBP et température ?',
      ar: 'ما الجهاز المستخدم في الصيانة الطبية الحيوية لفحص القنوات الحيوية مجتمعةً؟',
    },
    options: [
      { fr: 'Un simulateur patient multiparamétrique', ar: 'محاكي المريض متعدد المعلمات' },
      { fr: 'Un autoclave vapeur', ar: 'جهاز أوتوكلاف' },
      { fr: 'Une centrifugeuse', ar: 'جهاز طرد مركزي' },
      { fr: 'Un bistouri électrique', ar: 'مشرط كهربائي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le simulateur génère des signaux physiologiques étalonnés permettant de valider la précision de chaque module.',
      ar: 'يولد المحاكي إشارات فسيولوجية معايرة للتحقق من دقة كل وحدة قياس.',
    },
  },
  {
    id: 'mon-8',
    deviceId: 'monitor',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Une alarme technique (couleur cyan) signale généralement :',
      ar: 'يشير الإنذار التقني (اللون السماوي) عادةً إلى:',
    },
    options: [
      { fr: 'Un capteur débranché ou un défaut de signal', ar: 'انفصال حساس أو ضعف في الإشارة' },
      { fr: 'Une fibrillation ventriculaire immédiate', ar: 'رجفان بطيني فوري' },
      { fr: 'Un quench de l’IRM', ar: 'إخماد مغناطيس الرنين' },
      { fr: 'Une stérilisation terminée', ar: 'انتهاء التعقيم' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les alarmes techniques attirent l’attention sur l’équipement ou le capteur avant de compromettre la surveillance.',
      ar: 'تنبه الإنذارات التقنية الطاقم إلى مشكلة في الحساس أو التوصيل.',
    },
  },
  {
    id: 'mon-9',
    deviceId: 'monitor',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'La désactivation permanente des alarmes vitales d’un moniteur en soins intensifs est une pratique sûre.',
      ar: 'يُعد تعطيل الإنذارات الحيوية نهائياً في العناية المركزة ممارسة آمنة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Faux : seule une mise en pause temporaire (audio paused) durant les soins est autorisée.',
      ar: 'خطأ: يُسمح فقط بكتم مؤقت للصوت أثناء التعامل المباشر مع المريض.',
    },
  },
  {
    id: 'mon-10',
    deviceId: 'monitor',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quel standard de communication hospitalier permet souvent d’envoyer les constantes vers le dossier patient informatisé ?',
      ar: 'أي معيار اتصال استشفائي يُستخدم غالباً لإرسال المؤشرات الحيوية إلى ملف المريض الإلكتروني؟',
    },
    options: [
      { fr: 'HL7', ar: 'HL7' },
      { fr: 'Bowie-Dick', ar: 'Bowie-Dick' },
      { fr: 'PZT', ar: 'PZT' },
      { fr: 'PEEP', ar: 'PEEP' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'HL7 (Health Level 7) structure l’échange des données cliniques entre moniteurs, centrales et dossiers patients.',
      ar: 'يوحد معيار HL7 تبادل البيانات السريرية بين أجهزة المراقبة ونظام المستشفى.',
    },
  },

  // ===================== 7. DEFIBRILLATOR (10 questions) =====================
  {
    id: 'def-1',
    deviceId: 'defibrillator',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle est l’unité de mesure de l’énergie électrique délivrée par un défibrillateur ?',
      ar: 'ما هي وحدة قياس الطاقة الكهربائية التي يطلقها مزيل الرجفان القلبي؟',
    },
    options: [
      { fr: 'Le joule (J)', ar: 'الجول (J)' },
      { fr: 'Le Tesla (T)', ar: 'التسلا (T)' },
      { fr: 'Le millimètre de mercure (mmHg)', ar: 'ملم زئبق (mmHg)' },
      { fr: 'Le hertz (Hz)', ar: 'الهرتز (Hz)' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’énergie stockée dans le condensateur HT s’exprime en joules (E = ½·C·V²), typiquement 120 à 200 J en biphasique.',
      ar: 'تقاس الطاقة المخزنة بالجول، وتكون عادة بين 120 و200 جول للموجة ثنائية الطور.',
    },
  },
  {
    id: 'def-2',
    deviceId: 'defibrillator',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Sur quelle onde ECG se synchronise un défibrillateur en mode cardioversion synchrone ?',
      ar: 'على أي موجة في تخطيط القلب يتزامن مزيل الرجفان في وضع التقويم المتزامن؟',
    },
    options: [
      { fr: 'L’onde R du complexe QRS', ar: 'موجة R من مركب QRS' },
      { fr: 'L’onde T', ar: 'موجة T' },
      { fr: 'La ligne isoélectrique', ar: 'خط الأساس المستوي' },
      { fr: 'L’onde P uniquement', ar: 'موجة P فقط' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Synchroniser sur l’onde R évite de choquer durant la période vulnérable (onde T), ce qui risquerait de déclencher une fibrillation ventriculaire.',
      ar: 'يتجنب التزامن مع موجة R إطلاق الصدمة أثناء موجة T الحساسة التي قد تسبب رجفاناً بطينياً.',
    },
  },
  {
    id: 'def-3',
    deviceId: 'defibrillator',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'La défibrillation est le traitement de référence de l’asystolie (ligne plate cardiaque).',
      ar: 'إزالة الرجفان هو العلاج القياسي لتوقف القلب الكامل (خط مستوٍ بدون نشاط كهربائي).',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Faux : l’asystolie n’est pas un rythme choquable ; elle nécessite RCP et adrénaline. Seules la FV et la TV sans pouls sont choquables.',
      ar: 'خطأ: الخط المستوي غير قابل للصدمة؛ فقط الرجفان البطيني والتسارع البطيني بدون نبض قابلان للصدمة.',
    },
  },
  {
    id: 'def-4',
    deviceId: 'defibrillator',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel avantage principal offre une onde biphasique par rapport à une onde monophasique ?',
      ar: 'ما الميزة الرئيسية للموجة ثنائية الطور مقارنة بأحادية الطور؟',
    },
    options: [
      { fr: 'Efficacité équivalente ou supérieure à plus faible énergie', ar: 'فعالية أعلى بطاقة كهربائية أقل' },
      { fr: 'Aucun besoin de batterie', ar: 'لا تحتاج إلى بطارية' },
      { fr: 'Mesure directe des Unités Hounsfield', ar: 'قياس وحدات هاونسفيلد' },
      { fr: 'Charge du condensateur en 5 minutes', ar: 'شحن المكثف خلال 5 دقائق' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’inversion de polarité réduit le seuil de défibrillation (120–200 J vs 360 J) et limite les lésions myocardiques.',
      ar: 'تقلل الموجة ثنائية الطور الطاقة المطلوبة وتحد من الأذى القلبي والحروق الجلدية.',
    },
  },
  {
    id: 'def-5',
    deviceId: 'defibrillator',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle charge standard simule l’impédance thoracique du patient lors de la calibration d’un défibrillateur ?',
      ar: 'ما قيمة المقاومة القياسية المستخدمة لمحاكاة الصدر عند معايرة مزيل الرجفان؟',
    },
    options: [
      { fr: '50 Ω', ar: '50 أوم' },
      { fr: '10 MΩ', ar: '10 ميغاأوم' },
      { fr: '500 kΩ', ar: '500 كيلو أوم' },
      { fr: '1 Ω', ar: '1 أوم' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Selon la norme IEC 60601-2-4, la mesure d’énergie de référence s’effectue sur une résistance de charge de 50 Ω (tolérance ±15 %).',
      ar: 'وفق معيار IEC 60601-2-4 تُقاس الطاقة المرجعية على حمل 50 أوم بتفاوت مسموح ±15%.',
    },
  },
  {
    id: 'def-6',
    deviceId: 'defibrillator',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Avant de délivrer le choc, il faut éloigner les sources d’oxygène libre à plus d’un mètre du thorax.',
      ar: 'قبل إطلاق الصدمة الكهربائية، يجب إبعاد مصادر الأكسجين الحر عن صدر المريض.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : une étincelle en atmosphère enrichie en oxygène peut déclencher un incendie immédiat.',
      ar: 'صحيح: قد تتسبب الشرارة الكهربائية بوجود أكسجين مركز في اشتعال فوري.',
    },
  },
  {
    id: 'def-7',
    deviceId: 'defibrillator',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel élément doit être vérifié régulièrement sur un DSA/AED en libre accès ?',
      ar: 'ما العنصر الأساسي الواجب فحصه دورياً في جهاز مزيل الرجفان الآلي؟',
    },
    options: [
      { fr: 'Le voyant d’autotest et la date de péremption des électrodes/batterie', ar: 'مؤشر الفحص الذاتي وتاريخ صلاحية الأقطاب والبطارية' },
      { fr: 'Le niveau de dialysat', ar: 'مستوى محلول الديلزة' },
      { fr: 'Le filtre HEPA respiratoire', ar: 'فلتر التنفس HEPA' },
      { fr: 'La lampe halogène', ar: 'المصباح الهالوجيني' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Un gel sec ou une batterie expirée empêche la délivrance du choc en situation critique.',
      ar: 'جفاف جل الأقطاب أو انتهاء البطارية يعطل عمل الجهاز لحظة الطوارئ.',
    },
  },
  {
    id: 'def-8',
    deviceId: 'defibrillator',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle formule exprime l’énergie stockée dans le condensateur haute tension ?',
      ar: 'أي معادلة تعبّر عن الطاقة المخزنة داخل المكثف عالي الجهد؟',
    },
    options: [
      { fr: 'E = ½ · C · V²', ar: 'E = ½ · C · V²' },
      { fr: 'A = ε · c · l', ar: 'A = ε · c · l' },
      { fr: 'd = c · t / 2', ar: 'd = c · t / 2' },
      { fr: 'PAM = (PAS + 2·PAD) / 3', ar: 'PAM = (PAS + 2·PAD) / 3' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’énergie électrique dépend de la capacité C (en farads) et du carré de la tension V (en volts).',
      ar: 'تعتمد الطاقة المخزنة على سعة المكثف ومربع الجهد الكهربائي.',
    },
  },
  {
    id: 'def-9',
    deviceId: 'defibrillator',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Que faire si le condensateur est chargé mais que le médecin décide finalement de ne pas choquer ?',
      ar: 'ماذا يجب فعله إذا شُحن المكثف ثم تقرر عدم إطلاق الصدمة؟',
    },
    options: [
      { fr: 'Activer la décharge interne sécurisée (désarmement)', ar: 'تفعيل التفريغ الداخلي الآمن للجهاز' },
      { fr: 'Décharger les palettes en l’air', ar: 'تفريغ المجاديف في الهواء' },
      { fr: 'Débrancher le câble de terre', ar: 'فصل سلك التأريض' },
      { fr: 'Poser les palettes sur le lit métallique', ar: 'وضع المجاديف على السرير المعدني' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La résistance interne de décharge dissipe l’énergie en toute sécurité sans arc électrique.',
      ar: 'تفرغ المقاومة الداخلية الطاقة بأمان تام دون إحداث قوس كهربائي.',
    },
  },
  {
    id: 'def-10',
    deviceId: 'defibrillator',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Un défibrillateur moderne mesure l’impédance thoracique du patient afin d’adapter la forme d’onde délivrée.',
      ar: 'يقيس مزيل الرجفان الحديث معاوقة صدر المريض لتكييف شكل موجة الصدمة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : la compensation d’impédance garantit un courant optimal malgré les variations morphologiques.',
      ar: 'صحيح: يضمن تعويض المعاوقة إيصال التيار الفعال لمختلف بنيات المرضى.',
    },
  },

  // ===================== 8. VENTILATOR (10 questions) =====================
  {
    id: 'vent-1',
    deviceId: 'ventilator',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Que signifie l’acronyme PEEP sur un ventilateur mécanique ?',
      ar: 'ماذا يعني الاختصار PEEP في جهاز التنفس الصناعي؟',
    },
    options: [
      { fr: 'Pression expiratoire positive (Positive End-Expiratory Pressure)', ar: 'الضغط الإيجابي في نهاية الزفير' },
      { fr: 'Pression électrique d’entrée principale', ar: 'الجهد الكهربائي الرئيسي' },
      { fr: 'Pouls expiratoire estimé moyen', ar: 'متوسط النبض الزفيري' },
      { fr: 'Puissance d’émission ultrasonore', ar: 'قدرة البث فوق الصوتي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La PEEP maintient les alvéoles ouvertes en fin d’expiration pour éviter le collapsus alvéolaire et améliorer l’oxygénation.',
      ar: 'تحافظ PEEP على انفتاح الحويصلات الرئوية في نهاية الزفير لتحسين تبادل الأكسجين.',
    },
  },
  {
    id: 'vent-2',
    deviceId: 'ventilator',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle plage couvre la fraction inspirée d’oxygène (FiO₂) réglable sur un respirateur de réanimation ?',
      ar: 'ما هو مجال نسبة الأكسجين المستنشق (FiO₂) القابل للضبط في أجهزة التنفس بالعناية المركزة؟',
    },
    options: [
      { fr: '21 % (air ambiant) à 100 % (O₂ pur)', ar: 'من 21% (هواء) إلى 100% (أكسجين نقي)' },
      { fr: '0 % à 21 %', ar: 'من 0% إلى 21%' },
      { fr: '50 % à 75 % uniquement', ar: 'من 50% إلى 75% فقط' },
      { fr: '10 % à 40 %', ar: 'من 10% إلى 40%' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le mélangeur air/O₂ dose précisément la FiO₂ entre l’air ambiant (21 %) et l’oxygène pur (100 %).',
      ar: 'يضبط خلاط الغازات نسبة الأكسجين بين الهواء الطبيعي (21%) والأكسجين النقي (100%).',
    },
  },
  {
    id: 'vent-3',
    deviceId: 'ventilator',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Un ballon auto-remplisseur (BAVU) doit toujours rester accessible à côté d’un patient sous ventilation mécanique.',
      ar: 'يجب إبقاء حقيبة الإنعاش اليدوية متاحة بجانب كل مريض موصول بجهاز التنفس الصناعي.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : en cas de panne électrique ou mécanique majeure, le BAVU permet de ventiler manuellement le patient immédiatement.',
      ar: 'صحيح: توفر الحقيبة اليدوية بديلاً فورياً لإنقاذ المريض عند أي عطل طارئ.',
    },
  },
  {
    id: 'vent-4',
    deviceId: 'ventilator',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel consommable interne d’un ventilateur a typiquement une durée de vie limitée de 12 à 18 mois ?',
      ar: 'أي مكون داخلي في جهاز التنفس الصناعي له عمر افتراضي محدود بين 12 و18 شهراً؟',
    },
    options: [
      { fr: 'La cellule d’oxygène (capteur FiO₂)', ar: 'خلية قياس الأكسجين (حساس FiO₂)' },
      { fr: 'Le châssis métallique', ar: 'الهيكل المعدني' },
      { fr: 'La roulette directionnelle', ar: 'العجلة السفلية' },
      { fr: 'La poignée de transport', ar: 'مقبض النقل' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les cellules galvaniques O₂ s’épuisent chimiquement au fil du temps et doivent être remplacées lors de la maintenance préventive.',
      ar: 'تستهلك خلايا الأكسجين الكيميائية تدريجياً ويجب استبدالها دورياً.',
    },
  },
  {
    id: 'vent-5',
    deviceId: 'ventilator',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Que permet de mesurer une pause télé-inspiratoire sans débit gazeux ?',
      ar: 'ماذا تسمح وقفة نهاية الشهيق (بدون تدفق هواء) بقياسه؟',
    },
    options: [
      { fr: 'La pression de plateau (Pplat), reflet de la compliance pulmonaire', ar: 'ضغط الهضبة (Pplat) الذي يعكس مرونة الرئة' },
      { fr: 'La fréquence cardiaque', ar: 'معدل ضربات القلب' },
      { fr: 'L’impédance cutanée', ar: 'معاوقة الجلد' },
      { fr: 'La conductivité du dialysat', ar: 'ناقلية المحلول' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'À débit nul, le terme résistif disparaît (R·Flow = 0) ; la pression mesurée reflète uniquement la pression élastique alvéolaire.',
      ar: 'عند انعدام التدفق يتلاشى أثر مقاومة المجاري التنفسية ويعبر الضغط عن حالة الحويصلات فقط.',
    },
  },
  {
    id: 'vent-6',
    deviceId: 'ventilator',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Le test pré-utilisation (Pre-Use Check) permet notamment de mesurer la compliance et les fuites du circuit patient.',
      ar: 'يتحقق الفحص الذاتي قبل الاستخدام من مطاوعة دارة التنفس وخلوها من التسريبات.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : le ventilateur compense ensuite le volume compressible du circuit pour délivrer le volume courant exact.',
      ar: 'صحيح: يعوض الجهاز الحجم المضغوط داخل الأنابيب لضمان دقة الحجم الجاري.',
    },
  },
  {
    id: 'vent-7',
    deviceId: 'ventilator',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel est le rôle principal des filtres HME/HEPA installés sur le circuit respiratoire ?',
      ar: 'ما الدور الرئيسي لفلاتر HME/HEPA في دارة التنفس؟',
    },
    options: [
      { fr: 'Retenir virus/bactéries et humidifier le gaz (HME)', ar: 'حجز الفيروسات والبكتيريا وترطيب الغاز' },
      { fr: 'Mesurer la glycémie', ar: 'قياس سكر الدم' },
      { fr: 'Amplifier le signal ECG', ar: 'تكبير إشارة ECG' },
      { fr: 'Produire des rayons X', ar: 'إنتاج الأشعة السينية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Ils protègent à la fois le patient, le bloc expiratoire interne du ventilateur et le personnel soignant.',
      ar: 'تحمي الفلاتر المريض والجهاز والطاقم الطبي من التلوث المتبادل.',
    },
  },
  {
    id: 'vent-8',
    deviceId: 'ventilator',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle alarme se déclenche immédiatement si la tubulure se débranche de la sonde d’intubation ?',
      ar: 'أي إنذار يُطلق فوراً عند انفصال الأنبوب عن المريض؟',
    },
    options: [
      { fr: 'Alarme basse pression / déconnexion circuit', ar: 'إنذار انخفاض الضغط أو انفصال الدارة' },
      { fr: 'Alarme de bulle d’air veineuse', ar: 'إنذار فقاعة هواء وريدية' },
      { fr: 'Alarme plaque neutre REM', ar: 'إنذار لوحة العودة' },
      { fr: 'Alarme température de cuve', ar: 'إنذار حرارة الخلية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La pression dans le circuit chute brusquement à zéro, déclenchant une alarme rouge de haute priorité.',
      ar: 'يهبط الضغط فجأة إلى الصفر مما يفعّل إنذاراً أحمر عاجلاً.',
    },
  },
  {
    id: 'vent-9',
    deviceId: 'ventilator',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'En mode volume contrôlé (VC), si la résistance des voies aériennes augmente fortement, que fait la pression de crête ?',
      ar: 'في نمط التحكم بالحجم (VC)، إذا ارتفعت مقاومة المجاري التنفسية ماذا يحدث لضغط الذروة؟',
    },
    options: [
      { fr: 'Elle augmente', ar: 'يرتفع الضغط' },
      { fr: 'Elle reste strictement nulle', ar: 'يبقى صفراً' },
      { fr: 'Elle devient négative', ar: 'يصبح سالباً' },
      { fr: 'Elle se transforme en PEEP', ar: 'يتحول إلى PEEP' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Selon P_aw = V/C + R·Flow + PEEP, à débit fixé une hausse de résistance R entraîne une hausse proportionnelle de pression.',
      ar: 'بما أن الحجم والتدفق ثابتان، يؤدي ارتفاع المقاومة إلى ارتفاع الضغط اللازم لإدخال الهواء.',
    },
  },
  {
    id: 'vent-10',
    deviceId: 'ventilator',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Les ventilateurs hospitaliers fonctionnent généralement avec une pression murale d’air/O₂ comprise entre 3 et 5 bar.',
      ar: 'تعمل أجهزة التنفس الصناعي الاستشفائية عادة بضغط غازات بين 3 و5 بار.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : cette plage standard assure le fonctionnement nominal des valves proportionnelles.',
      ar: 'صحيح: هذا الضغط القياسي ضروري لعمل الصمامات النسبية بدقة.',
    },
  },

  // ===================== 9. INFUSION PUMP (10 questions) =====================
  {
    id: 'inf-1',
    deviceId: 'infusion',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel est le débit typiquement programmé sur une pompe à perfusion volumétrique ?',
      ar: 'ما هي الوحدة القياسية لمعدل التدفق في مضخة التسريب الوريدي؟',
    },
    options: [
      { fr: 'mL/h', ar: 'مل/ساعة (mL/h)' },
      { fr: 'mmHg/s', ar: 'ملم زئبق/ثانية' },
      { fr: 'J/kg', ar: 'جول/كغ' },
      { fr: 'MHz', ar: 'ميغاهرتز' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les pompes volumétriques et pousse-seringues sont programmées en millilitres par heure (mL/h) avec précision autour de ±5 %.',
      ar: 'تُبرمج المضخات عادة بالملليلتر في الساعة بدقة تقارب ±5%.',
    },
  },
  {
    id: 'inf-2',
    deviceId: 'infusion',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quelle technologie est couramment utilisée pour détecter les bulles d’air dans une tubulure de perfusion ?',
      ar: 'أي تقنية تُستخدم عادة لاكتشاف فقاعات الهواء داخل أنبوب التسريب؟',
    },
    options: [
      { fr: 'Un capteur ultrasonique', ar: 'حساس بالموجات فوق الصوتية' },
      { fr: 'Un tube à rayons X', ar: 'أنبوب أشعة سينية' },
      { fr: 'Un brassard pneumatique', ar: 'كفة هوائية' },
      { fr: 'Un thermomètre au mercure', ar: 'ميزان حرارة زئبقي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les ultrasons traversent facilement le liquide mais sont fortement atténués/réfléchis dès qu’une bulle d’air passe devant le capteur.',
      ar: 'تعبر الموجات السائل بسهولة وتنعكس عند مرور الهواء مما يطلق الإنذار فوراً.',
    },
  },
  {
    id: 'inf-3',
    deviceId: 'infusion',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Le mécanisme anti-écoulement libre (anti-free-flow) empêche une perfusion incontrôlée par gravité à l’ouverture de la porte.',
      ar: 'يمنع نظام مكافحة التدفق الحر تدفق الدواء غير المضبوط بالجاذبية عند فتح باب المضخة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : cette sécurité mécanique est cruciale pour éviter un bolus médicamenteux fatal.',
      ar: 'صحيح: يحمي هذا القفل المريض من جرعة زائدة مفاجئة عند إزالة الأنبوب.',
    },
  },
  {
    id: 'inf-4',
    deviceId: 'infusion',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Que signifie le mode KVO (Keep Vein Open) en fin de perfusion ?',
      ar: 'ماذا يعني وضع KVO في نهاية دورة التسريب الوريدي؟',
    },
    options: [
      { fr: 'Maintenir un très faible débit (~1 mL/h) pour garder la veine perméable', ar: 'الحفاظ على تدفق منخفض جداً لإبقاء الوريد مفتوحاً' },
      { fr: 'Arrêter l’alarme sonore définitivement', ar: 'إيقاف الإنذارات نهائياً' },
      { fr: 'Injecter le double du volume restant', ar: 'ضخ ضعف الحجم المتبقي' },
      { fr: 'Augmenter la pression d’occlusion au maximum', ar: 'رفع ضغط الانسداد للأقصى' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le débit minimal KVO évite la coagulation du cathéter veineux jusqu’à l’intervention de l’infirmier.',
      ar: 'يمنع التدفق البطيء تخثر الدم داخل القسطرة حتى استبدال الكيس.',
    },
  },
  {
    id: 'inf-5',
    deviceId: 'infusion',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quel est le rôle d’une bibliothèque de médicaments DERS (Dose Error Reduction System) ?',
      ar: 'ما هي وظيفة مكتبة الأدوية الذكية DERS داخل المضخة؟',
    },
    options: [
      { fr: 'Alerter ou bloquer les erreurs de programmation de dose dangereuses', ar: 'التنبيه أو منع برمجة جرعات دوائية خطيرة' },
      { fr: 'Stériliser la tubulure par UV', ar: 'تعقيم الأنبوب بالأشعة فوق البنفسجية' },
      { fr: 'Imprimer l’ECG', ar: 'طباعة تخطيط القلب' },
      { fr: 'Remplacer la calibration annuelle', ar: 'إلغاء الحاجة للمعايرة السنوية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Les limites douces (soft limits) et dures (hard limits) préviennent les erreurs décimales (facteur 10×) potentiellement fatales.',
      ar: 'تحد من أخطاء إدخال الأرقام العشرية القاتلة في الأدوية الحرجة.',
    },
  },
  {
    id: 'inf-6',
    deviceId: 'infusion',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'Utiliser une tubulure non recommandée par le fabricant peut fausser la précision du débit délivré.',
      ar: 'استخدام أنبوب غير معتمد من الشركة المصنعة قد يؤدي إلى عدم دقة معدل التدفق.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : le diamètre interne et l’élasticité du PVC varient selon les marques, modifiant le volume propulsé à chaque cycle péristaltique.',
      ar: 'صحيح: تختلف مرونة الأنبوب وقطره الداخلي مما يغير الحجم المضغوط في كل دورة.',
    },
  },
  {
    id: 'inf-7',
    deviceId: 'infusion',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle fonction réduit la pression accumulée en aval lorsqu’une occlusion est détectée ?',
      ar: 'أي ميزة تقلل الضغط المتراكم عند اكتشاف انسداد في الأنبوب؟',
    },
    options: [
      { fr: 'La fonction anti-bolus', ar: 'ميزة منع الجرعة المفاجئة (Anti-bolus)' },
      { fr: 'Le mode Doppler couleur', ar: 'وضع دوبلر الملون' },
      { fr: 'La cardioversion synchrone', ar: 'التقويم المتزامن' },
      { fr: 'Le mode scout topogramme', ar: 'صورة المسح الأولي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le moteur recule légèrement pour décomprimer la ligne avant la levée de l’obstacle, évitant un bolus brutal.',
      ar: 'يعكس المحرك حركته قليلاً لتخفيف الضغط ومنع اندفاع الدواء دفعة واحدة.',
    },
  },
  {
    id: 'inf-8',
    deviceId: 'infusion',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel appareil de test utilise le technicien biomédical pour vérifier la précision de débit et d’occlusion d’une pompe ?',
      ar: 'ما الجهاز المستخدم في الصيانة لفحص دقة التدفق وضغط الانسداد في المضخة؟',
    },
    options: [
      { fr: 'Un analyseur de dispositifs de perfusion (IDA)', ar: 'جهاز تحليل مضخات التسريب (IDA)' },
      { fr: 'Un fantôme IRM', ar: 'فانتوم رنين مغناطيسي' },
      { fr: 'Un tachymètre de centrifugeuse', ar: 'مقياس سرعة الدوران' },
      { fr: 'Un stéthoscope acoustique', ar: 'سماعة طبية' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'L’IDA mesure précisément le débit instantané/moyen, le volume total et le seuil de pression d’occlusion.',
      ar: 'يقيس المحلل دقة التدفق والحجم الكلي وضغط تفعيل إنذار الانسداد.',
    },
  },
  {
    id: 'inf-9',
    deviceId: 'infusion',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quel moteur équipe le plus souvent les pompes péristaltiques de haute précision ?',
      ar: 'أي نوع محرك يُستخدم عادةً في مضخات التسريب الدقيقة؟',
    },
    options: [
      { fr: 'Un moteur pas-à-pas', ar: 'محرك خطوي (Stepper motor)' },
      { fr: 'Un moteur thermique diesel', ar: 'محرك احتراق داخلي' },
      { fr: 'Un aimant permanent statique', ar: 'مغناطيس ساكن' },
      { fr: 'Une turbine pneumatique', ar: 'توربين هوائي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le moteur pas-à-pas garantit une avance angulaire exacte même à 0,1 mL/h.',
      ar: 'يوفر المحرك الخطوي تحكماً دقيقاً في الحركة حتى عند التدفقات الصغيرة جداً.',
    },
  },
  {
    id: 'inf-10',
    deviceId: 'infusion',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'En cas d’alarme air répétée, il faut nettoyer le capteur ultrasonique pour retirer les résidus séchés.',
      ar: 'عند تكرار إنذارات الهواء الكاذبة، يجب تنظيف الحساس فوق الصوتي من بقايا المحاليل الجافة.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : le dépôt de soluté sur la surface optique/acoustique perturbe la transmission ultrasonore.',
      ar: 'صحيح: تمنع الترسبات عبور الموجات فوق الصوتية فتظهر إنذارات كاذبة.',
    },
  },

  // ===================== 10. NIBP (10 questions) =====================
  {
    id: 'nibp-1',
    deviceId: 'nibp',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle pression artérielle correspond directement à l’amplitude maximale des oscillations en méthode oscillométrique ?',
      ar: 'أي ضغط دم يوافق مباشرة أقصى اتساع للتذبذبات في الطريقة التذبذبية؟',
    },
    options: [
      { fr: 'La pression artérielle moyenne (PAM)', ar: 'الضغط الشرياني المتوسط (MAP)' },
      { fr: 'La pression systolique', ar: 'الضغط الانقباضي' },
      { fr: 'La pression diastolique', ar: 'الضغط الانبساطي' },
      { fr: 'La pression veineuse centrale', ar: 'الضغط الوريدي المركزي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Lorsque la pression du brassard égale la PAM, la paroi artérielle est totalement détendue et oscille avec amplitude maximale.',
      ar: 'عند تساوي ضغط الكفة مع الضغط المتوسط يهتز جدار الشريان بأقصى سعة ممكنة.',
    },
  },
  {
    id: 'nibp-2',
    deviceId: 'nibp',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel est l’effet d’un brassard trop petit sur la mesure de tension artérielle ?',
      ar: 'ما أثر استخدام كفة قياس أصغر من مقاس الذراع المطلوب؟',
    },
    options: [
      { fr: 'Surestimation (valeur faussement élevée)', ar: 'قراءة مرتفعة خاطئة' },
      { fr: 'Sous-estimation systématique', ar: 'قراءة منخفضة دائماً' },
      { fr: 'Aucun effet', ar: 'لا يوجد أي تأثير' },
      { fr: 'Augmentation de la SpO2', ar: 'ارتفاع SpO2' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Un brassard trop étroit nécessite plus de pression pneumatique pour comprimer l’artère brachiale, faussant le résultat vers le haut.',
      ar: 'تحتاج الكفة الضيقة لضغط هواء أعلى لإغلاق الشريان مما يعطي قراءة أعلى من الواقع.',
    },
  },
  {
    id: 'nibp-3',
    deviceId: 'nibp',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Le brassard doit être placé à la hauteur du cœur du patient pour une mesure fiable.',
      ar: 'يجب وضع الكفة بمستوى قلب المريض للحصول على قياس دقيق لضغط الدم.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : un décalage de hauteur introduit une erreur hydrostatique (~0,77 mmHg par cm).',
      ar: 'صحيح: يؤدي اختلاف الارتفاع إلى خطأ ناتج عن الضغط الهيدروستاتيكي.',
    },
  },
  {
    id: 'nibp-4',
    deviceId: 'nibp',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel capteur interne convertit la pression pneumatique du brassard en signal électrique ?',
      ar: 'أي حساس داخلي يحوّل ضغط الهواء داخل الكفة إلى إشارة كهربائية؟',
    },
    options: [
      { fr: 'Un capteur piézorésistif', ar: 'حساس ضغط كهرومقاومي (Piezoresistive)' },
      { fr: 'Une photodiode IR', ar: 'ثنائي ضوئي تحت أحمر' },
      { fr: 'Une électrode Ag/AgCl', ar: 'قطب Ag/AgCl' },
      { fr: 'Un tube scintillateur', ar: 'كاشف وميضي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le capteur piézorésistif mesure simultanément la pression statique (DC) et les faibles oscillations pulsatiles (AC).',
      ar: 'يلتقط الحساس الضغط الثابت والتذبذبات الدقيقة للنبض معاً.',
    },
  },
  {
    id: 'nibp-5',
    deviceId: 'nibp',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle tolérance maximale est typiquement acceptée lors du test de justesse statique d’un tensiomètre ?',
      ar: 'ما هو التفاوت المسموح عادةً عند المعايرة الثابتة لجهاز قياس ضغط الدم؟',
    },
    options: [
      { fr: '±3 mmHg', ar: '±3 ملم زئبق' },
      { fr: '±20 mmHg', ar: '±20 ملم زئبق' },
      { fr: '±50 mmHg', ar: '±50 ملم زئبق' },
      { fr: '±10 % du poids', ar: '±10% من الوزن' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La précision statique doit généralement rester dans ±3 mmHg par rapport au manomètre étalon.',
      ar: 'يجب ألا يتجاوز الخطأ ±3 ملم زئبق مقارنة بالجهاز المرجعي.',
    },
  },
  {
    id: 'nibp-6',
    deviceId: 'nibp',
    kind: 'tf',
    difficulty: 'easy',
    question: {
      fr: 'Il est interdit de poser un brassard NIBP sur un bras porteur d’une fistule artério-veineuse de dialyse.',
      ar: 'يُمنع وضع كفة ضغط الدم على ذراع تحتوي على ناسور غسيل كلوي.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : la compression risque de thromboser et détruire définitivement l’accès vasculaire de dialyse.',
      ar: 'صحيح: قد يتسبب الضغط في تجلط وتلف الوصلة الوعائية للغسيل.',
    },
  },
  {
    id: 'nibp-7',
    deviceId: 'nibp',
    kind: 'mcq',
    difficulty: 'easy',
    question: {
      fr: 'Quelle estimation clinique simple relie PAS, PAD et PAM ?',
      ar: 'أي معادلة سريرية تقريبية تربط الضغط الانقباضي والانبساطي بالضغط المتوسط؟',
    },
    options: [
      { fr: 'PAM ≈ PAD + (PAS − PAD) / 3', ar: 'MAP ≈ DBP + (SBP − DBP) / 3' },
      { fr: 'PAM = PAS × PAD', ar: 'MAP = SBP × DBP' },
      { fr: 'PAM = PAS − PAD', ar: 'MAP = SBP − DBP' },
      { fr: 'PAM = PAS + PAD', ar: 'MAP = SBP + DBP' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Au repos, la diastole occupe environ les deux tiers du cycle cardiaque.',
      ar: 'يشغل الانبساط نحو ثلثي الدورة القلبية في حالة الراحة.',
    },
  },
  {
    id: 'nibp-8',
    deviceId: 'nibp',
    kind: 'mcq',
    difficulty: 'medium',
    question: {
      fr: 'Quel test de maintenance vérifie l’absence de trou dans le brassard ou les raccords ?',
      ar: 'أي فحص صيانة يتحقق من خلو الكفة والأنابيب من الثقوب؟',
    },
    options: [
      { fr: 'Le test d’étanchéité pneumatique (< 6 mmHg/min)', ar: 'اختبار عدم تسرب الهواء' },
      { fr: 'Le test Bowie-Dick', ar: 'اختبار بوي-ديك' },
      { fr: 'Le test d’énergie 50 Ω', ar: 'اختبار طاقة 50 أوم' },
      { fr: 'La calibration air CT', ar: 'معايرة هواء المقطعي' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Une fuite supérieure au seuil autorisé prolonge le gonflage et déclenche une erreur de mesure.',
      ar: 'يسبب التسريب فشل النفخ أو طول زمن القياس.',
    },
  },
  {
    id: 'nibp-9',
    deviceId: 'nibp',
    kind: 'tf',
    difficulty: 'medium',
    question: {
      fr: 'En présence de fibrillation auriculaire rapide ou de tremblements, la précision oscillométrique diminue nettement.',
      ar: 'تنخفض دقة القياس التذبذبي عند وجود رجفان أذيني أو ارتعاشات عضلية.',
    },
    options: [
      { fr: 'Vrai', ar: 'صحيح' },
      { fr: 'Faux', ar: 'خطأ' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Vrai : l’irrégularité battement par battement et le bruit mécanique déforment l’enveloppe oscillométrique.',
      ar: 'صحيح: يشوّش عدم انتظام النبض أو الحركة شكل غلاف التذبذبات.',
    },
  },
  {
    id: 'nibp-10',
    deviceId: 'nibp',
    kind: 'mcq',
    difficulty: 'hard',
    question: {
      fr: 'Quelle limite de sécurité surpression doit couper le gonflage en mode adulte ?',
      ar: 'عند أي حد أمان أقصى يجب إيقاف نفخ الكفة في وضع البالغين؟',
    },
    options: [
      { fr: '≤ 300 mmHg', ar: 'أقل من أو يساوي 300 ملم زئبق' },
      { fr: '≤ 600 mmHg', ar: '600 ملم زئبق' },
      { fr: '≤ 1000 mmHg', ar: '1000 ملم زئبق' },
      { fr: 'Aucune limite', ar: 'لا يوجد حد' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'La valve de sécurité matérielle et logicielle empêche tout dépassement au-delà de 300 mmHg en adulte (150 mmHg en néonatal).',
      ar: 'تمنع الحماية المزدوجة تجاوز الضغط 300 ملم زئبق لدى البالغين.',
    },
  },
];
