import type { DeviceLesson } from '../../types/academy.ts';

export const LIFE_SUPPORT_DEVICES: DeviceLesson[] = [
  {
    id: 'ventilator',
    order: 8,
    code: 'BIO-08',
    category: 'life-support',
    deviceType: 'support',
    difficulty: 'hard',
    durationMinutes: 30,
    standardRef: 'ISO 80601-2-12',
    title: {
      fr: 'Ventilateur mécanique (Respirateur)',
      ar: 'جهاز التنفس الصناعي الميكانيكي',
    },
    shortTagline: {
      fr: 'Assistance respiratoire contrôlée en volume ou en pression avec mélange O₂/air et PEEP.',
      ar: 'دعم تنفسي مضبوط بالحجم أو الضغط مع خلط الأكسجين والضغط الموجب PEEP.',
    },
    imageUrl: '/src/assets/images/device_ventilator_icu_1797856615939.jpg',
    diagramKind: 'ventilator',
    definition: {
      fr: 'Le ventilateur mécanique est un dispositif de suppléance vitale qui assure totalement ou partiellement la ventilation alvéolaire d’un patient en insuffisance respiratoire en délivrant un mélange gazeux air/O₂ régulé en pression, volume, débit et fraction inspirée d’oxygène (FiO₂).',
      ar: 'جهاز دعم حيوي يتولى كلياً أو جزئياً عملية تهوية رئتي المريض العاجز عن التنفس الكافي، عبر ضخ مزيج مضبوط من الهواء والأكسجين وفق حجم أو ضغط ومعدل محدد.',
    },
    operatingPrinciple: {
      fr: 'Le système reçoit l’air médical et l’O₂ (ou utilise une turbine interne). Des électrovannes proportionnelles dosent le mélange (FiO₂ 21 %–100 %) et délivrent le cycle inspiratoire selon le mode choisi (volume contrôlé VC, pression contrôlée PC, aide inspiratoire PSV). À l’expiration, la valve expiratoire maintient une pression résiduelle positive (PEEP) tandis que des capteurs surveillent le débit, la pression des voies aériennes et la concentration d’O₂.',
      ar: 'يتلقى الجهاز الهواء الطبي والأكسجين وتضبط الصمامات النسبية نسبة الأكسجين (21–100%) وفق نمط التهوية (حجمي، ضغطي، أو مساعدة). وفي الزفير يحافظ الصمام الزفيري على ضغط موجب متبقٍ (PEEP) لمنع انخماص الحويصلات.',
    },
    formula: {
      expression: 'P_aw = (V / C) + (R · Flow) + PEEP',
      caption: {
        fr: 'Équation du mouvement respiratoire reliant pression des voies aériennes, compliance (C) et résistance (R).',
        ar: 'معادلة حركة التنفس التي تربط ضغط المجاري التنفسية بمطاوعة الرئة ومقاومتها.',
      },
    },
    components: [
      {
        id: 'blender',
        name: { fr: 'Mélangeur air / O₂ & valves proportionnelles', ar: 'خلاط الهواء والأكسجين والصمامات النسبية' },
        role: {
          fr: 'Ajuste avec précision la FiO₂ (21 à 100 %) et génère le débit inspiratoire cible.',
          ar: 'يضبط نسبة الأكسجين بدقة ويولد تدفق الشهيق المطلوب.',
        },
        hotspotX: 18,
        hotspotY: 36,
      },
      {
        id: 'sensors',
        name: { fr: 'Capteurs débit, pression & cellule O₂', ar: 'حساسات التدفق والضغط وخلية الأكسجين' },
        role: {
          fr: 'Mesurent le volume courant (Vt), la pression de crête/plateau et vérifient la FiO₂ réelle.',
          ar: 'تقيس الحجم الجاري وضغط الذروة وتتأكد من نسبة الأكسجين الفعلية.',
        },
        hotspotX: 42,
        hotspotY: 28,
      },
      {
        id: 'circuit',
        name: { fr: 'Circuit patient, filtres HME/HEPA & humidificateur', ar: 'دارة التنفس والفلاتر والمرطب' },
        role: {
          fr: 'Réchauffe et humidifie le gaz inspiré tout en retenant virus et bactéries.',
          ar: 'يرطب ويدفئ الغاز المستنشق ويعزل الميكروبات عن الجهاز والبيئة.',
        },
        hotspotX: 66,
        hotspotY: 50,
      },
      {
        id: 'exp-valve',
        name: { fr: 'Valve expiratoire active (contrôle PEEP)', ar: 'صمام الزفير النشط (التحكم في PEEP)' },
        role: {
          fr: 'S’ouvre en phase expiratoire tout en maintenant la pression positive de fin d’expiration.',
          ar: 'يسمح بخروج هواء الزفير مع تثبيت ضغط PEEP المطلوب.',
        },
        hotspotX: 42,
        hotspotY: 70,
      },
      {
        id: 'ui-battery',
        name: { fr: 'Interface courbes (P, V, Débit) & batterie', ar: 'شاشة المنحنيات والبطارية الاحتياطية' },
        role: {
          fr: 'Affiche en continu pression, débit et volume ainsi que les alarmes d’apnée ou de déconnexion.',
          ar: 'تعرض المنحنيات التنفسية وتطلق إنذارات انقطاع النفس أو انفصال الأنبوب.',
        },
        hotspotX: 84,
        hotspotY: 36,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Autotest pré-utilisation (Pre-Use Check)', ar: 'الفحص الذاتي قبل التوصيل بالمريض' },
        description: {
          fr: 'Vérifie l’étanchéité, la compliance du circuit, les capteurs de débit et la cellule d’oxygène.',
          ar: 'يتحقق من عدم وجود تسريب ومن معايرة الحساسات وخلية الأكسجين.',
        },
      },
      {
        step: 2,
        title: { fr: 'Phase inspiratoire (déclenchement temps ou patient)', ar: 'مرحلة الشهيق' },
        description: {
          fr: 'Le gaz est délivré jusqu’à atteindre la consigne de volume (VC) ou de pression (PC).',
          ar: 'يُضخ الغاز حتى الوصول إلى الحجم أو الضغط المضبوط.',
        },
      },
      {
        step: 3,
        title: { fr: 'Cyclage et pause télé-inspiratoire', ar: 'التبديل إلى الزفير والوقفة' },
        description: {
          fr: 'Permet de mesurer la pression de plateau (Pplat) reflétant l’état élastique des alvéoles.',
          ar: 'تسمح بقياس ضغط الهضبة لتقييم مرونة الحويصلات الرئوية.',
        },
      },
      {
        step: 4,
        title: { fr: 'Phase expiratoire passive sous PEEP', ar: 'مرحلة الزفير تحت ضغط PEEP' },
        description: {
          fr: 'La valve expiratoire régule la vidange pulmonaire et maintient la PEEP réglée.',
          ar: 'ينظم صمام الزفير خروج الهواء ويثبت الضغط الموجب الوقائي.',
        },
      },
    ],
    applications: [
      { fr: 'Insuffisance respiratoire aiguë (SDRA, pneumopathie sévère, œdème pulmonaire).', ar: 'القصور التنفسي الحاد ومتلازمة الضائقة التنفسية.' },
      { fr: 'Anesthésie générale au bloc opératoire.', ar: 'التخدير العام داخل غرف العمليات.' },
      { fr: 'Ventilation non invasive (VNI) au masque et sevrage respiratoire.', ar: 'التهوية غير الباضعة بالقناع والفطام التدريجي.' },
    ],
    advantages: [
      { fr: 'Contrôle précis de l’oxygénation et protection contre le barotraumatisme.', ar: 'تحكم دقيق في الأكسجة وحماية الرئة من الرض الضغطي.' },
      { fr: 'Modes adaptatifs facilitant la synchronisation patient-machine.', ar: 'أنماط ذكية تسهل تزامن الجهاز مع تنفس المريض.' },
    ],
    limitations: [
      { fr: 'Risque de lésions pulmonaires induites (VILI) et d’infections associées (PAVM).', ar: 'مخاطر أذى الرئة الناتج عن الضغط أو الالتهابات المرتبطة بالتهوية.' },
      { fr: 'Exige une formation spécialisée et une surveillance permanente.', ar: 'يتطلب فريقاً مدرباً ومراقبة طبية مستمرة.' },
    ],
    safetyPrecautions: [
      { fr: 'Toujours disposer d’un ballon auto-remplisseur (BAVU) à portée de lit.', ar: 'توفر حقيبة إنعاش يدوية بجانب السرير دائماً كبديل طارئ.' },
      { fr: 'Régler les alarmes Pmax, volume minute bas et déconnexion avant le branchement.', ar: 'ضبط إنذارات الضغط الأقصى وانفصال الدارة قبل التوصيل.' },
    ],
    maintenance: {
      interval: { fr: 'Test automatique à chaque patient · Calibration annuelle + cellule O₂', ar: 'اختبار ذاتي لكل مريض · معايرة سنوية واستبدال خلية O₂' },
      preventive: [
        { fr: 'Remplacer la cellule d’oxygène galvanique (durée de vie 12–18 mois) et les filtres d’entrée d’air.', ar: 'استبدال خلية الأكسجين كل 12–18 شهراً وفلاتر سحب الهواء.' },
        { fr: 'Vérifier sur analyseur de débit gazeux : Vt, PEEP, FiO₂, fréquence et Pmax.', ar: 'معايرة الحجم الجاري والضغط الموجب ونسبة الأكسجين بمحلل غازات.' },
        { fr: 'Tester la commutation automatique vers la batterie interne (≥ 30–60 min).', ar: 'اختبار التحول التلقائي للبطارية عند انقطاع الكهرباء.' },
      ],
      corrective: [
        { fr: 'Alarme fuite importante : inspecter les connexions en Y, la membrane expiratoire et le piège à eau.', ar: 'إنذار تسرب كبير: فحص الوصلات وغشاء الزفير وحوض الماء.' },
        { fr: 'Erreur FiO₂ : recalibrer ou remplacer la cellule O₂ et contrôler les pressions murales (3–5 bar).', ar: 'خطأ نسبة الأكسجين: معايرة أو استبدال الخلية وفحص ضغط الشبكة.' },
      ],
    },
    summary: {
      fr: 'Le ventilateur mécanique assure une respiration vitale régulée en volume ou pression. La précision de ses capteurs de débit/O₂, sa PEEP active et son test pré-utilisation sont essentiels à la sécurité.',
      ar: 'يؤمن جهاز التنفس الصناعي تهوية حيوية مضبوطة بدقة، وتعتمد سلامته على دقة حساسات التدفق والأكسجين وصمام PEEP والفحص الذاتي قبل الاستخدام.',
    },
  },
  {
    id: 'infusion',
    order: 9,
    code: 'BIO-09',
    category: 'life-support',
    deviceType: 'therapeutic',
    difficulty: 'easy',
    durationMinutes: 20,
    standardRef: 'IEC 60601-2-24',
    title: {
      fr: 'Pompe à perfusion',
      ar: 'مضخة الحقن والتسريب الوريدي',
    },
    shortTagline: {
      fr: 'Administration intraveineuse précise (mL/h) avec détection d’occlusion et de bulles d’air.',
      ar: 'إعطاء وريدي دقيق للسوائل والأدوية مع كشف الانسداد وفقاعات الهواء.',
    },
    diagramKind: 'infusion',
    definition: {
      fr: 'La pompe à perfusion volumétrique (ou pousse-seringue électrique) est un dispositif thérapeutique programmable qui administre des solutés, électrolytes, nutriments ou médicaments vasoactifs à un débit exact et continu sur une durée définie.',
      ar: 'جهاز علاجي قابل للبرمجة يضخ السوائل أو الأدوية الوريدية الحساسة بمعدل تدفق دقيق وثابت (مل/ساعة) طوال المدة المحددة.',
    },
    operatingPrinciple: {
      fr: 'Dans une pompe volumétrique, un moteur pas-à-pas actionne des doigts péristaltiques linéaires qui compriment séquentiellement la tubulure IV souple pour propulser le liquide à débit constant (précision typique ±5 %). Des capteurs redondants surveillent l’occlusion (pression aval/amont), les bulles d’air (ultrasons) et la fermeture mécanique de la porte.',
      ar: 'في المضخة الحجمية يحرك محرك خطوي أصابع تمعجية تضغط على الأنبوب بانتظام لدفع السائل بدقة عالية (±5%). وتراقب حساسات الأمان الانسداد وفقاعات الهواء وإغلاق الباب.',
    },
    components: [
      {
        id: 'bag-clamp',
        name: { fr: 'Détecteur de bulles d’air ultrasonique', ar: 'حساس فقاعات الهواء بالموجات فوق الصوتية' },
        role: {
          fr: 'Arrête immédiatement la perfusion dès détection d’une bulle critique pour prévenir l’embolie gazeuse.',
          ar: 'يوقف الضخ فوراً عند رصد أي فقاعة هواء لمنع الانصمام الغازي.',
        },
        hotspotX: 20,
        hotspotY: 36,
      },
      {
        id: 'motor',
        name: { fr: 'Moteur pas-à-pas & mécanisme péristaltique', ar: 'المحرك الخطوي والآلية التمعجية' },
        role: {
          fr: 'Assure une propulsion régulière sans à-coups même à très faible débit (0,1 mL/h).',
          ar: 'يضمن تدفقاً منتظماً ومستقراً حتى عند المعدلات المنخفضة جداً.',
        },
        hotspotX: 46,
        hotspotY: 48,
      },
      {
        id: 'pressure',
        name: { fr: 'Capteur de pression d’occlusion', ar: 'حساس ضغط الانسداد' },
        role: {
          fr: 'Détecte une obstruction du cathéter ou une tubulure pliée et déclenche l’alarme + anti-bolus.',
          ar: 'يكتشف انسداد القسطرة أو انثناء الأنبوب ويطلق الإنذار فوراً.',
        },
        hotspotX: 66,
        hotspotY: 66,
      },
      {
        id: 'door',
        name: { fr: 'Verrouillage anti-écoulement libre (Free-Flow)', ar: 'مانع التدفق الحر التلقائي' },
        role: {
          fr: 'Clampe automatiquement la tubulure à l’ouverture de la porte pour éviter tout bolus accidentel.',
          ar: 'يغلق الأنبوب تلقائياً عند فتح الباب لمنع جرعة زائدة مفاجئة.',
        },
        hotspotX: 46,
        hotspotY: 74,
      },
      {
        id: 'dels',
        name: { fr: 'Bibliothèque médicaments (DERS) & écran', ar: 'مكتبة الأدوية الذكية وشاشة التحكم' },
        role: {
          fr: 'Vérifie les limites de sécurité de dose par poids et affiche volume perfusé et restant.',
          ar: 'تمنع إدخال جرعات خطيرة وتعرض الحجم المعطى والمتبقي.',
        },
        hotspotX: 82,
        hotspotY: 36,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Purge complète de la tubulure', ar: 'تفريغ الأنبوب تماماً من الهواء' },
        description: {
          fr: 'Remplir intégralement le set de perfusion avant insertion dans la pompe.',
          ar: 'ملء الأنبوب بالكامل بالسائل قبل تركيبه داخل المضخة.',
        },
      },
      {
        step: 2,
        title: { fr: 'Programmation débit / VTBI', ar: 'برمجة معدل التدفق والحجم الكلي' },
        description: {
          fr: 'Saisir le débit (mL/h) et le volume à perfuser (mL), ou sélectionner le médicament dans la bibliothèque DERS.',
          ar: 'إدخال التدفق والحجم المطلوب أو اختيار الدواء من المكتبة الآمنة.',
        },
      },
      {
        step: 3,
        title: { fr: 'Propulsion régulée et surveillance continue', ar: 'الضخ المنتظم والمراقبة المستمرة' },
        description: {
          fr: 'Les capteurs vérifient à chaque cycle l’absence d’air et une pression inférieure au seuil d’occlusion.',
          ar: 'تراقب الحساسات عدم وجود هواء أو انسداد خلال كل دورة ضخ.',
        },
      },
      {
        step: 4,
        title: { fr: 'Mode KVO (Keep Vein Open) en fin de cycle', ar: 'وضع إبقاء الوريد مفتوحاً (KVO)' },
        description: {
          fr: 'Réduit automatiquement le débit à ~1 mL/h lorsque le volume cible est atteint pour éviter la thrombose.',
          ar: 'يخفض التدفق تلقائياً للحفاظ على سالكية الوريد عند انتهاء الجرعة.',
        },
      },
    ],
    applications: [
      { fr: 'Administration de catécholamines, insuline, héparine et sédatifs en réanimation.', ar: 'ضخ الأدوية الحرجة كالأنسولين والهيبارين والمهدئات.' },
      { fr: 'Chimiothérapie oncologique exigeant une précision posologique stricte.', ar: 'العلاج الكيميائي الذي يتطلب دقة عالية في الجرعات.' },
      { fr: 'Réhydratation pédiatrique et néonatale à très faibles débits.', ar: 'إعطاء السوائل للأطفال وحديثي الولادة بمعدلات دقيقة.' },
    ],
    advantages: [
      { fr: 'Haute précision indépendante de la gravité et des variations veineuses.', ar: 'دقة عالية لا تتأثر بالجاذبية أو تغيرات ضغط الوريد.' },
      { fr: 'Alarmes intégrées prévenant embolies gazeuses et surdosages.', ar: 'إنذارات أمان تمنع الانصمام الغازي والجرعات الزائدة.' },
    ],
    limitations: [
      { fr: 'Dépendance aux tubulures certifiées par le fabricant pour garantir la précision.', ar: 'تتطلب أنابيب معتمدة لضمان دقة المعايرة.' },
      { fr: 'L’infiltration extravasculaire n’est pas toujours détectée précocement par la pression.', ar: 'قد لا يُكتشف تسرب السائل خارج الوريد دائماً عبر حساس الضغط.' },
    ],
    safetyPrecautions: [
      { fr: 'Toujours vérifier la correspondance exacte de la marque de tubulure configurée.', ar: 'التأكد من تطابق نوع الأنبوب المركب مع الإعدادات المختارة.' },
      { fr: 'Clamper manuellement la molette avant d’ouvrir la porte de la pompe.', ar: 'إغلاق مشبك الأنبوب يدوياً قبل فتح باب المضخة.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle annuel débit & pression sur analyseur · Entretien batterie', ar: 'معايرة سنوية للتدفق والضغط وفحص البطارية' },
      preventive: [
        { fr: 'Mesurer la précision de débit (≤ ±5 %) et la pression de déclenchement d’occlusion (IDA).', ar: 'اختبار دقة التدفق وضغط تفعيل إنذار الانسداد بجهاز معايرة.' },
        { fr: 'Tester le détecteur de bulles d’air avec une poche d’air calibrée.', ar: 'اختبار حساس فقاعات الهواء والتأكد من إيقاف الضخ فوراً.' },
        { fr: 'Vérifier l’intégrité de la pince anti-free-flow et la batterie interne.', ar: 'فحص مانع التدفق الحر وصحة البطارية الداخلية.' },
      ],
      corrective: [
        { fr: 'Alarme d’air intempestive : nettoyer les capteurs ultrasoniques des résidus de soluté cristallisé.', ar: 'إنذارات هواء كاذبة: تنظيف حساس الموجات فوق الصوتية من ترسبات المحاليل.' },
        { fr: 'Écart de débit > 5 % : recalibrer la tension mécanique de la porte ou remplacer les doigts péristaltiques.', ar: 'انحراف التدفق: إعادة معايرة الباب أو استبدال الأجزاء الميكانيكية.' },
      ],
    },
    summary: {
      fr: 'La pompe à perfusion garantit une délivrance médicamenteuse exacte (±5 %) grâce au mécanisme péristaltique et à une triple sécurité : anti-air, anti-occlusion et anti-écoulement libre.',
      ar: 'تضمن مضخة التسريب الوريدي دقة الجرعات الدوائية (±5%) مع ثلاث طبقات أمان رئيسية: كشف الهواء، كشف الانسداد، ومنع التدفق الحر.',
    },
  },
  {
    id: 'hemodialysis',
    order: 12,
    code: 'BIO-12',
    category: 'life-support',
    deviceType: 'support',
    difficulty: 'hard',
    durationMinutes: 35,
    standardRef: 'IEC 60601-2-16',
    title: {
      fr: 'Appareil d’hémodialyse',
      ar: 'جهاز الغسيل الكلوي الدموي',
    },
    shortTagline: {
      fr: 'Épuration extracorporelle du sang par diffusion et ultrafiltration contrôlée.',
      ar: 'تنقية الدم خارج الجسم عبر الانتشار والترشيح الفائق المضبوط.',
    },
    imageUrl: '/src/assets/images/device_hemodialysis_unit_1797856614568.jpg',
    diagramKind: 'hemodialysis',
    definition: {
      fr: 'Le générateur d’hémodialyse est un dispositif de suppléance rénale qui assure la circulation extracorporelle du sang et la préparation continue du dialysat afin d’éliminer les toxines urémiques (urée, créatinine), rééquilibrer les électrolytes et retirer l’excès d’eau chez les patients en insuffisance rénale.',
      ar: 'جهاز بديل لوظيفة الكلى ينظم الدورة الدموية خارج الجسم ويحضر محلول الديلزة لتنقية الدم من السموم (اليوريا والكرياتينين) وموازنة الأملاح وسحب الماء الزائد.',
    },
    operatingPrinciple: {
      fr: 'Le sang (250–400 mL/min) et le dialysat (500 mL/min) circulent à contre-courant de part et d’autre de la membrane semi-perméable à fibres creuses du dialyseur. La diffusion élimine les solutés selon le gradient de concentration, tandis que l’ultrafiltration (régulée par la pression transmembranaire TMP) retire le volume d’eau excédentaire.',
      ar: 'يجري الدم ومحلول الديلزة باتجاهين متعاكسين على جانبي غشاء شبه منفذ في المرشح. يعمل الانتشار على التخلص من السموم، بينما يسحب الترشيح الفائق (عبر ضغط TMP) الماء الزائد بدقة.',
    },
    formula: {
      expression: 'TMP = [(P_art + P_vein)/2] − [(P_d,in + P_d,out)/2]',
      caption: {
        fr: 'Pression transmembranaire pilotant le taux d’ultrafiltration horaire (mL/h).',
        ar: 'الضغط عبر الغشاء المتحكم بمعدل سحب السوائل (الترشيح الفائق).',
      },
    },
    components: [
      {
        id: 'blood-pump',
        name: { fr: 'Pompe sang péristaltique & héparinisation', ar: 'مضخة الدم التمعجية ومضخة الهيبارين' },
        role: {
          fr: 'Propulse le sang vers le dialyseur (200–450 mL/min) avec anticoagulation continue.',
          ar: 'تضخ الدم نحو المرشح بمعدل مضبوط مع منع التخثر بالهيبارين.',
        },
        hotspotX: 18,
        hotspotY: 44,
      },
      {
        id: 'dialyzer',
        name: { fr: 'Dialyseur à fibres creuses (rein artificiel)', ar: 'المرشح ذو الألياف المجوفة (الكلية الصناعية)' },
        role: {
          fr: 'Échangeur à contre-courant sang/dialysat assurant diffusion et ultrafiltration.',
          ar: 'يتم فيه التبادل بين الدم ومحلول الديلزة عبر آلاف الألياف الدقيقة.',
        },
        hotspotX: 50,
        hotspotY: 36,
      },
      {
        id: 'air-trap',
        name: { fr: 'Piège à bulles, détecteur d’air & clamp veineux', ar: 'كاشف الهواء والملقط الوريدي الوقائي' },
        role: {
          fr: 'Détecte toute bulle ultrasoniquement et clampe la ligne veineuse instantanément.',
          ar: 'يرصد أي فقاعة هواء ويغلق الخط الوريدي فوراً لمنع الانصمام.',
        },
        hotspotX: 80,
        hotspotY: 44,
      },
      {
        id: 'proportioning',
        name: { fr: 'Préparation dialysat, chauffage & conductivité', ar: 'خلط محلول الديلزة والتسخين والناقلية' },
        role: {
          fr: 'Mélange eau osmosée + concentrés acide/bicarbonate à 37 °C avec contrôle permanent de conductivité.',
          ar: 'يمزج الماء المعالج بالمحاليل المركزة عند 37 مئوية مع مراقبة الناقلية الكهربائية.',
        },
        hotspotX: 34,
        hotspotY: 74,
      },
      {
        id: 'bld-uf',
        name: { fr: 'Détecteur de fuite de sang (BLD) & contrôle UF', ar: 'كاشف تسرب الدم (BLD) ووحدة الترشيح' },
        role: {
          fr: 'Surveille optiquement la présence d’hémoglobine dans le dialysat usé et mesure exactement l’UF.',
          ar: 'يرصد بصرياً أي تسرب للدم داخل المحلول ويضبط حجم السوائل المسحوبة.',
        },
        hotspotX: 66,
        hotspotY: 74,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Autotest hydraulique et préparation du dialysat', ar: 'الاختبار الذاتي وتحضير محلول الديلزة' },
        description: {
          fr: 'Test de pression/conductivité, dégazage et chauffage du dialysat à ~37 °C.',
          ar: 'التحقق من الناقلية والحرارة وإزالة الغازات من المحلول.',
        },
      },
      {
        step: 2,
        title: { fr: 'Rinçage et amorçage du circuit extracorporel', ar: 'غسل وتهيئة دارة الدم خارج الجسم' },
        description: {
          fr: 'Le dialyseur et les lignes sont purgés au sérum physiologique stérile.',
          ar: 'تنظيف المرشح والأنابيب بمحلول ملحي معقم وإزالة الهواء.',
        },
      },
      {
        step: 3,
        title: { fr: 'Séance de dialyse (diffusion + UF, 3 à 4 h)', ar: 'جلسة الغسيل (الانتشار والترشيح الفائق)' },
        description: {
          fr: 'Surveillance continue des pressions artérielle/veineuse, TMP, conductivité et température.',
          ar: 'مراقبة مستمرة للضغوط ودرجة الحرارة ومعدل سحب السوائل.',
        },
      },
      {
        step: 4,
        title: { fr: 'Restitution sanguine et désinfection thermique/chimique', ar: 'إعادة الدم والتعقيم بعد الجلسة' },
        description: {
          fr: 'Désinfection systématique du circuit hydraulique interne entre deux patients.',
          ar: 'تعقيم المسار الهيدروليكي الداخلي للجهاز بين كل مريض وآخر.',
        },
      },
    ],
    applications: [
      { fr: 'Insuffisance rénale chronique terminale (3 séances/semaine).', ar: 'الفشل الكلوي المزمن (عادة 3 جلسات أسبوعياً).' },
      { fr: 'Insuffisance rénale aiguë sévère et intoxications dialysables.', ar: 'القصور الكلوي الحاد والتسممات القابلة للتصفية.' },
    ],
    advantages: [
      { fr: 'Survie prolongée avec contrôle précis des liquides et électrolytes.', ar: 'إطالة حياة المرضى بفضل التحكم الدقيق بالسوائل والأملاح.' },
      { fr: 'Sécurités redondantes (air, fuite de sang, conductivité, température).', ar: 'طبقات حماية متعددة ضد الهواء وتسرب الدم وخطأ التركيز.' },
    ],
    limitations: [
      { fr: 'Nécessite une station de traitement d’eau par osmose inverse irréprochable.', ar: 'يتطلب محطة معالجة مياه بالتناضح العكسي عالية النقاء.' },
      { fr: 'Contraintes importantes pour le patient et risque d’hypotension intradialytique.', ar: 'مجهد للمريض وقد يسبب هبوط ضغط أثناء الجلسة.' },
    ],
    safetyPrecautions: [
      { fr: 'Vérifier systématiquement la qualité microbiologique et chimique de l’eau osmosée.', ar: 'مراقبة جودة المياه المعالجة بانتظام لتفادي التسمم أو الحمى.' },
      { fr: 'Ne jamais contourner le détecteur d’air ni le capteur de fuite de sang (BLD).', ar: 'يُمنع تجاوز حساس الهواء أو حساس تسرب الدم تحت أي ظرف.' },
    ],
    maintenance: {
      interval: { fr: 'Désinfection après chaque séance · Calibration trimestrielle/annuelle', ar: 'تعقيم بعد كل جلسة · معايرة دورية كل 3–6 أشهر' },
      preventive: [
        { fr: 'Contrôler et recalibrer la conductivité (mS/cm), le pH, la température (37 °C) et le bilan UF.', ar: 'معايرة الناقلية ودرجة الحرارة والحموضة ودقة سحب السوائل.' },
        { fr: 'Tester le clamp veineux sur bulle d’air et le seuil de détection optique BLD.', ar: 'اختبار إغلاق الملقط الوريدي وحساسية كاشف تسرب الدم.' },
        { fr: 'Remplacer les ultrafiltres d’endotoxines et les joints de pompes selon les heures d’usage.', ar: 'استبدال فلاتر السموم الداخلية وجوان المضخات وفق ساعات التشغيل.' },
      ],
      corrective: [
        { fr: 'Dérive de conductivité : nettoyer les électrodes de mesure ou vérifier la pompe concentré.', ar: 'خطأ في الناقلية: تنظيف أقطاب القياس أو فحص مضخة المحلول المركز.' },
        { fr: 'Alarme BLD persistante : nettoyer la cellule optique et vérifier l’absence de bulles dans le drain.', ar: 'إنذار تسرب دم كاذب: تنظيف الخلية البصرية وإزالة الفقاعات.' },
      ],
    },
    summary: {
      fr: 'L’hémodialyse épure le sang à travers une membrane semi-perméable à contre-courant. La qualité de l’eau osmosée, le contrôle de conductivité et le détecteur d’air garantissent une sécurité absolue.',
      ar: 'ينقي جهاز الغسيل الكلوي الدم عبر غشاء شبه منفذ بتدفق متعاكس. وتعتمد سلامة المريض على نقاء المياه ودقة الناقلية وكاشف الهواء.',
    },
  },
];
