import type { FlashcardItem } from '../types/academy.ts';

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-ecg-1',
    deviceId: 'ecg',
    front: {
      fr: 'Quelle est la bande passante diagnostique typique d’un électrocardiographe (ECG) ?',
      ar: 'ما هو نطاق التردد التشخيصي النموذجي لجهاز تخطيط القلب الكهربائي (ECG)؟',
    },
    back: {
      fr: 'De 0,05 Hz à 150 Hz afin de préserver fidèlement le segment ST (basses fréquences) et le complexe QRS (hautes fréquences).',
      ar: 'من 0.05 هرتز إلى 150 هرتز للحفاظ على دقة مقطع ST (الترددات المنخفضة) ومركب QRS (الترددات العالية).',
    },
    hint: { fr: 'Pensez au segment ST et aux pointes R.', ar: 'فكر في مقطع ST وذروة R.' },
  },
  {
    id: 'fc-ecg-2',
    deviceId: 'ecg',
    front: {
      fr: 'Quel est le rôle du circuit DRL (Right Leg Drive) dans un ECG ?',
      ar: 'ما دور دارة قيادة الساق اليمنى (DRL) في جهاز ECG؟',
    },
    back: {
      fr: 'Il réinjecte le signal de mode commun inversé sur la jambe droite pour réduire fortement les interférences secteur 50/60 Hz et améliorer le CMRR.',
      ar: 'تعكس إشارة الوضع المشترك وتعيد حقنها عبر الساق اليمنى لتقليل تشويش شبكة 50/60 هرتز وتحسين نسبة رفض الوضع المشترك (CMRR).',
    },
  },
  {
    id: 'fc-us-1',
    deviceId: 'ultrasound',
    front: {
      fr: 'Comment la fréquence d’une sonde échographique influence-t-elle la résolution et la profondeur ?',
      ar: 'كيف يؤثر تردد مسبار الموجات فوق الصوتية على الدقة وعمق الاختراق؟',
    },
    back: {
      fr: 'Haute fréquence (7–15 MHz) = meilleure résolution axiale mais faible pénétration (tissus superficiels). Basse fréquence (2–5 MHz) = grande profondeur (abdomen).',
      ar: 'التردد العالي (7–15 ميغاهرتز) يعطي دقة أعلى لكن باختراق أقل للأنسجة السطحية. التردد المنخفض (2–5 ميغاهرتز) يصل لأعماق أكبر كالبطن.',
    },
  },
  {
    id: 'fc-mri-1',
    deviceId: 'mri',
    front: {
      fr: 'Quelle est la fréquence de Larmor des protons d’hydrogène à 1,5 Tesla ?',
      ar: 'كم يبلغ تردد لارمور لبروتونات الهيدروجين عند شدة مجال 1.5 تسلا؟',
    },
    back: {
      fr: 'Environ 63,87 MHz (γ/2π = 42,58 MHz/T × 1,5 T = 63,87 MHz).',
      ar: 'حوالي 63.87 ميغاهرتز (42.58 ميغاهرتز/تسلا × 1.5 تسلا).',
    },
  },
  {
    id: 'fc-mri-2',
    deviceId: 'mri',
    front: {
      fr: 'Quel est le rôle des bobines de gradient (X, Y, Z) en IRM ?',
      ar: 'ما هي وظيفة ملفات التدرج المغناطيسي (X, Y, Z) في الرنين المغناطيسي؟',
    },
    back: {
      fr: 'Elles font varier linéairement le champ magnétique dans les 3 axes afin de coder spatialement le signal (sélection de coupe, phase et fréquence).',
      ar: 'تغير المجال المغناطيسي خطياً في المحاور الثلاثة لتشفير موقع الإشارة مكانياً (اختيار الشريحة، الطور، والتردد).',
    },
  },
  {
    id: 'fc-ct-1',
    deviceId: 'ct',
    front: {
      fr: 'Quelles sont les valeurs de référence en Unités Hounsfield (UH) pour l’air, l’eau et l’os cortical ?',
      ar: 'ما هي القيم المرجعية بوحدة هاونسفيلد (HU) للهواء والماء والعظم الكثيف؟',
    },
    back: {
      fr: 'Air ≈ -1000 UH · Eau = 0 UH · Os cortical ≥ +1000 UH.',
      ar: 'الهواء ≈ -1000 HU · الماء = 0 HU · العظم الكثيف ≥ +1000 HU.',
    },
  },
  {
    id: 'fc-xray-1',
    deviceId: 'xray',
    front: {
      fr: 'Dans un tube à rayons X, que règle le kV et que règle le mAs ?',
      ar: 'في أنبوب الأشعة السينية، ماذا يتحكم كل من kV وmAs؟',
    },
    back: {
      fr: 'Le kV règle l’énergie et la pénétration du faisceau (contraste). Le mAs règle le nombre de photons émis (noircissement / dose).',
      ar: 'kV يحدد طاقة الأشعة وقدرتها على الاختراق (التباين)، بينما يحدد mAs عدد الفوتونات الصادرة (الجرعة وكثافة الصورة).',
    },
  },
  {
    id: 'fc-defib-1',
    deviceId: 'defibrillator',
    front: {
      fr: 'Quelle est la différence entre la défibrillation asynchrone et la cardioversion synchrone ?',
      ar: 'ما الفرق بين إزالة الرجفان غير المتزامن وتقويم نظم القلب المتزامن؟',
    },
    back: {
      fr: 'En mode synchrone, le choc est délivré sur l’onde R de l’ECG pour éviter la période vulnérable (onde T) et prévenir une fibrillation ventriculaire.',
      ar: 'في الوضع المتزامن تُطلق الصدمة على موجة R في تخطيط القلب لتجنب الموجة T الحساسة ومنع حدوث رجفان بطيني.',
    },
  },
  {
    id: 'fc-vent-1',
    deviceId: 'ventilator',
    front: {
      fr: 'Pourquoi règle-t-on une PEEP (pression expiratoire positive) sur un respirateur de réanimation ?',
      ar: 'لماذا يتم ضبط ضغط إيجابي في نهاية الزفير (PEEP) على جهاز التنفس الصناعي؟',
    },
    back: {
      fr: 'Pour maintenir les alvéoles pulmonaires ouvertes en fin d’expiration, prévenir l’atélectasie et améliorer les échanges gazeux.',
      ar: 'لإبقاء الحويصلات الهوائية مفتوحة في نهاية الزفير ومنع انخماصها وتحسين تبادل الغازات.',
    },
  },
  {
    id: 'fc-infusion-1',
    deviceId: 'infusion',
    front: {
      fr: 'Citez trois capteurs de sécurité indispensables dans une pompe à perfusion volumétrique.',
      ar: 'اذكر ثلاثة حساسات أمان أساسية في مضخة التسريب الوريدي الحجمية.',
    },
    back: {
      fr: 'Détecteur de bulles d’air (ultrasonique), capteur de pression d’occlusion (aval/amont) et détecteur d’ouverture de porte.',
      ar: 'حساس فقاعات الهواء (بالموجات فوق الصوتية)، حساس ضغط الانسداد، وحساس إغلاق الباب.',
    },
  },
  {
    id: 'fc-nibp-1',
    deviceId: 'nibp',
    front: {
      fr: 'Quel paramètre artériel correspond directement au maximum d’oscillation en méthode oscillométrique ?',
      ar: 'ما هو المؤشر الشرياني الذي يوافق أقصى تذبذب في الطريقة التذبذبية؟',
    },
    back: {
      fr: 'La pression artérielle moyenne (PAM / MAP). Les pressions systolique et diastolique sont ensuite estimées algorithmiquement.',
      ar: 'الضغط الشرياني المتوسط (MAP)، بينما يتم تقدير الانقباضي والانبساطي عبر خوارزميات الجهاز.',
    },
  },
  {
    id: 'fc-spo2-1',
    deviceId: 'spo2',
    front: {
      fr: 'Quelles sont les deux longueurs d’onde lumineuses utilisées par un oxymètre de pouls ?',
      ar: 'ما هما الطولان الموجيان للضوء المستخدمين في مقياس التأكسج النبضي (SpO2)؟',
    },
    back: {
      fr: 'Lumière rouge (~660 nm, absorbée surtout par Hb désoxygénée) et infrarouge (~940 nm, absorbée surtout par HbO₂ oxygénée).',
      ar: 'الضوء الأحمر (~660 نانومتر، يمتصه الهيموغلوبين غير المؤكسج) والأشعة تحت الحمراء (~940 نانومتر، يمتصها المؤكسج).',
    },
  },
  {
    id: 'fc-dialysis-1',
    deviceId: 'hemodialysis',
    front: {
      fr: 'Quel est le rôle principal du détecteur d’air ultrasonique sur le circuit veineux de dialyse ?',
      ar: 'ما الدور الرئيسي لكاشف الهواء بالموجات فوق الصوتية على الخط الوريدي في الغسيل الكلوي؟',
    },
    back: {
      fr: 'Détecter toute bulle ou micro-mousse, clamper immédiatement la ligne veineuse et arrêter la pompe sang afin d’éviter une embolie gazeuse mortelle.',
      ar: 'رصد أي فقاعات هواء وإغلاق الملقط الوريدي فوراً وإيقاف مضخة الدم لمنع حدوث انصمام غازي مميت.',
    },
  },
  {
    id: 'fc-lab-1',
    deviceId: 'laboratory',
    front: {
      fr: 'Quelle précaution de sécurité est absolue avant de démarrer une centrifugeuse de laboratoire ?',
      ar: 'ما هو احتياط السلامة المطلق قبل تشغيل جهاز الطرد المركزي المخبري؟',
    },
    back: {
      fr: 'Équilibrer symétriquement les tubes en masse de part et d’autre du rotor et verrouiller le couvercle de sécurité.',
      ar: 'موازنة الأنابيب بشكل متناظر في الكتلة حول الدوار وإحكام قفل غطاء الأمان.',
    },
  },
  {
    id: 'fc-surg-1',
    deviceId: 'surgical',
    front: {
      fr: 'Quelle est la différence clé entre un bistouri électrique monopolaire et bipolaire ?',
      ar: 'ما هو الفرق الأساسي بين المشرط الكهربائي أحادي القطب وثنائي القطب؟',
    },
    back: {
      fr: 'En monopolaire, le courant traverse le corps du patient vers la plaque neutre. En bipolaire, il circule uniquement entre les deux pointes de la pince.',
      ar: 'في أحادي القطب يمر التيار عبر جسم المريض إلى اللوحة الأرضية، أما في ثنائي القطب فيسري بين طرفي الملقط فقط.',
    },
  },
];
