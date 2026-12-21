import type { DeviceLesson } from '../../types/academy.ts';

export const DIAGNOSTIC_DEVICES: DeviceLesson[] = [
  {
    id: 'nibp',
    order: 10,
    code: 'BIO-10',
    category: 'diagnostics',
    deviceType: 'monitoring',
    difficulty: 'easy',
    durationMinutes: 20,
    standardRef: 'ISO 81060-2',
    title: {
      fr: 'Tensiomètre (Pression artérielle NIBP)',
      ar: 'جهاز قياس ضغط الدم (NIBP)',
      en: 'Blood Pressure Monitor (NIBP)',
    },
    shortTagline: {
      fr: 'Mesure non invasive par méthode oscillométrique ou auscultatoire (mmHg).',
      ar: 'قياس غير باضع لضغط الدم بالطريقة التذبذبية أو السماعية.',
      en: 'Non-invasive blood pressure measurement via oscillometry (mmHg).',
    },
    diagramKind: 'nibp',
    definition: {
      fr: 'Le tensiomètre (sphygmomanomètre) mesure la pression exercée par le sang sur les parois artérielles lors de la systole (PAS), de la diastole (PAD) ainsi que la pression artérielle moyenne (PAM), de manière manuelle ou automatisée.',
      ar: 'جهاز يقيس الضغط الذي يمارسه الدم على جدران الشرايين أثناء الانقباض والانبساط بالإضافة إلى الضغط الشرياني المتوسط، يدوياً أو آلياً.',
      en: 'A blood pressure monitor (sphygmomanometer) measures arterial systolic (SBP), diastolic (DBP), and mean arterial pressure (MAP) manually or automatically.',
    },
    operatingPrinciple: {
      fr: 'Les tensiomètres automatiques utilisent la méthode oscillométrique : le brassard est gonflé au-dessus de la pression systolique puis dégonflé progressivement. Un capteur piézorésistif capte les micro-oscillations de pression engendrées par le pouls artériel. L’amplitude maximale correspond exactement à la PAM ; PAS et PAD sont déterminées par algorithmes empiriques.',
      ar: 'تستخدم الأجهزة الآلية الطريقة التذبذبية: تُنفخ الكفة فوق الضغط الانقباضي ثم يُفرغ الهواء تدريجياً، فيرصد حساس ضغط التذبذبات الناتجة عن نبض الشريان. يوافق أقصى تذبذب الضغط المتوسط (MAP).',
      en: 'Automated monitors use oscillometry: the cuff inflates above systolic pressure then deflates steadily. A piezoresistive sensor detects arterial pressure oscillations—peak amplitude directly corresponds to MAP.',
    },
    formula: {
      expression: 'PAM ≈ PAD + (PAS − PAD) / 3',
      caption: {
        fr: 'Estimation clinique classique de la pression artérielle moyenne (mmHg).',
        ar: 'المعادلة السريرية لتقدير الضغط الشرياني المتوسط.',
        en: 'Classic clinical estimate for Mean Arterial Pressure (mmHg).',
      },
    },
    components: [
      {
        id: 'cuff',
        name: { fr: 'Brassard pneumatique (taille adaptée)', ar: 'الكفة الهوائية (بمقاس مناسب للذراع)', en: 'Pneumatic cuff (properly sized)' },
        role: {
          fr: 'Comprime uniformément l’artère brachiale ; sa largeur doit couvrir ~40 % de la circonférence.',
          ar: 'تضغط على الشريان العضدي بانتظام ويجب أن تتناسب مع محيط الذراع.',
          en: 'Compresses the brachial artery evenly; bladder width should match ~40% of arm circumference.',
        },
        hotspotX: 18,
        hotspotY: 50,
      },
      {
        id: 'pump',
        name: { fr: 'Micro-pompe de gonflage & tubulure', ar: 'مضخة النفخ والأنبوب الهوائي', en: 'Inflation micro-pump & hose' },
        role: {
          fr: 'Monte la pression au-dessus de la systole (généralement +30 mmHg).',
          ar: 'ترفع ضغط الهواء فوق الضغط الانقباضي بمقدار مناسب.',
          en: 'Raises cuff pressure safely above systolic occlusion (~+30 mmHg).',
        },
        hotspotX: 44,
        hotspotY: 34,
      },
      {
        id: 'valve',
        name: { fr: 'Électrovanne de dégonflage contrôlé', ar: 'صمام التفريغ المضبوط', en: 'Controlled bleed solenoid valve' },
        role: {
          fr: 'Assure une purge linéaire ou par paliers (2–3 mmHg/s) et une sécurité rapide.',
          ar: 'يفرغ الهواء بمعدل منتظم أو على مراحل مع تفريغ سريع للطوارئ.',
          en: 'Deflates smoothly (2–3 mmHg/s) and dumps air rapidly on fault.',
        },
        hotspotX: 44,
        hotspotY: 66,
      },
      {
        id: 'sensor',
        name: { fr: 'Capteur de pression piézorésistif & filtre', ar: 'حساس الضغط ومفكك التذبذبات', en: 'Piezoresistive sensor & filter' },
        role: {
          fr: 'Sépare la pression statique du brassard (DC) des oscillations pulsatiles (AC).',
          ar: 'يفصل الضغط الثابت للكفة عن التذبذبات الدقيقة للنبض.',
          en: 'Separates static cuff pressure (DC) from subtle arterial oscillations (AC).',
        },
        hotspotX: 66,
        hotspotY: 50,
      },
      {
        id: 'algo',
        name: { fr: 'Microcontrôleur & affichage PAS/PAD/PAM', ar: 'المعالج الدقيق وشاشة القيم', en: 'Microcontroller & SBP/DBP/MAP readout' },
        role: {
          fr: 'Trace l’enveloppe oscillométrique, calcule PAS/PAD/FC et rejette les artefacts.',
          ar: 'يحلل غلاف التذبذبات ويحسب الضغط الانقباضي والانبساطي والنبض.',
          en: 'Analyzes the oscillation envelope, calculates SBP/DBP/HR, and filters motion artifacts.',
        },
        hotspotX: 85,
        hotspotY: 50,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Positionnement du brassard au niveau du cœur', ar: 'تثبيت الكفة بمستوى القلب', en: 'Position cuff at heart level' },
        description: {
          fr: 'Patient assis au repos 5 minutes, bras soutenu, brassard ajusté à la bonne taille.',
          ar: 'راحة المريض 5 دقائق مع وضع الذراع بمستوى القلب.',
          en: 'Arm supported at heart level after 5 minutes of quiet rest.',
        },
      },
      {
        step: 2,
        title: { fr: 'Gonflage jusqu’à occlusion artérielle', ar: 'النفخ حتى إغلاق الشريان مؤقتاً', en: 'Inflate to brief arterial occlusion' },
        description: {
          fr: 'La micro-pompe stoppe lorsque les oscillations pulsatiles s’atténuent.',
          ar: 'تتوقف المضخة عند اختفاء التذبذبات الشريانية.',
          en: 'Pump stops once arterial pulse oscillations diminish.',
        },
      },
      {
        step: 3,
        title: { fr: 'Dégonflage progressif et mesure AC/DC', ar: 'التفريغ التدريجي وقياس التذبذبات', en: 'Controlled deflation & AC/DC sensing' },
        description: {
          fr: 'Le capteur enregistre l’enveloppe oscillométrique en fonction de la pression brassard.',
          ar: 'يسجل الحساس تغير سعة النبض مع انخفاض الضغط.',
          en: 'Sensor logs oscillation amplitude across cuff pressure steps.',
        },
      },
      {
        step: 4,
        title: { fr: 'Calcul PAS / PAM / PAD et purge totale', ar: 'حساب القيم وتفريغ الكفة', en: 'Compute values & fully vent cuff' },
        description: {
          fr: 'Affichage instantané et ouverture complète de l’électrovanne.',
          ar: 'عرض القيم فوراً وتفريغ الهواء بالكامل.',
          en: 'Displays SBP/MAP/DBP and vents all remaining air.',
        },
      },
    ],
    applications: [
      { fr: 'Dépistage et suivi de l’hypertension artérielle en cabinet et à domicile.', ar: 'تشخيص ومتابعة ارتفاع ضغط الدم في العيادات والمنزل.', en: 'Hypertension screening and home monitoring.' },
      { fr: 'Surveillance hémodynamique périodique en hospitalisation.', ar: 'المراقبة الدورية لضغط الدم في المستشفيات.', en: 'Periodic hemodynamic checks in hospital wards.' },
    ],
    advantages: [
      { fr: 'Totalement non invasif, rapide et utilisable sans stéthoscope.', ar: 'غير باضع، سريع ولا يحتاج سماعة طبية.', en: 'Non-invasive, fast, and requires no stethoscope.' },
      { fr: 'Mesure automatisable à intervalles programmables.', ar: 'قابل للأتمتة على فترات زمنية منتظمة.', en: 'Automatable on scheduled clinical intervals.' },
    ],
    limitations: [
      { fr: 'Imprécis en cas d’arythmie sévère (FA), de tremblements ou de choc profond.', ar: 'أقل دقة عند اضطراب النظم الشديد أو الحركة المستمرة.', en: 'Less accurate during severe arrhythmias, tremor, or shock.' },
      { fr: 'Un brassard trop petit surestime fortement la pression artérielle.', ar: 'استخدام كفة صغيرة يعطي قراءات مرتفعة خاطئة.', en: 'An undersized cuff significantly overestimates blood pressure.' },
    ],
    safetyPrecautions: [
      { fr: 'Ne pas poser sur un bras porteur d’une fistule artério-veineuse, perfusion ou curage ganglionnaire.', ar: 'عدم وضعه على ذراع بها ناسور غسيل كلوي أو قسطرة وريدية.', en: 'Avoid arms with AV dialysis fistulas, active IV lines, or lymphedema.' },
      { fr: 'Tester régulièrement l’arrêt de sécurité surpression (< 300 mmHg adulte).', ar: 'التأكد من عمل حماية فرط الضغط أقل من 300 ملم زئبق.', en: 'Verify overpressure cutoff (< 300 mmHg adult) during QA.' },
    ],
    maintenance: {
      interval: { fr: 'Vérification métrologique annuelle (statique & dynamique)', ar: 'معايرة سنوية للضغط الثابت والديناميكي', en: 'Annual static & dynamic calibration' },
      preventive: [
        { fr: 'Contrôler la justesse statique sur manomètre étalon (erreur ≤ ±3 mmHg).', ar: 'مقارنة القراءة بجهاز قياس مرجعي (خطأ ≤ ±3 ملم زئبق).', en: 'Verify static accuracy against a reference manometer (≤ ±3 mmHg).' },
        { fr: 'Réaliser le test de fuite pneumatique (< 6 mmHg/min) et la surpression.', ar: 'فحص عدم تسرب الهواء وحماية الضغط الأقصى.', en: 'Run pneumatic leak (< 6 mmHg/min) and overpressure safety checks.' },
      ],
      corrective: [
        { fr: 'Gonflage interminable ou échec : inspecter le brassard percé ou le raccord rapide.', ar: 'فشل النفخ: فحص الكفة أو الوصلة الهوائية بحثاً عن ثقب.', en: 'Inflation failure: inspect cuff bladder and quick-release connectors for leaks.' },
      ],
    },
    summary: {
      fr: 'L’oscillométrie détecte la pression artérielle moyenne au maximum des micro-oscillations du brassard. La taille du brassard et l’étanchéité pneumatique déterminent la fiabilité de la mesure.',
      ar: 'يحدد القياس التذبذبي الضغط المتوسط عند أقصى اتساع للتذبذبات. وتُعد ملاءمة مقاس الكفة وخلو الدارة من التسرب شرطين أساسيين لدقة القراءة.',
      en: 'Oscillometry captures MAP directly at maximum oscillation amplitude. Correct cuff sizing and airtight tubing determine accuracy.',
    },
  },
  {
    id: 'spo2',
    order: 11,
    code: 'BIO-11',
    category: 'diagnostics',
    deviceType: 'monitoring',
    difficulty: 'easy',
    durationMinutes: 20,
    standardRef: 'ISO 80601-2-61',
    title: {
      fr: 'Oxymètre de pouls (SpO2)',
      ar: 'مقياس التأكسج النبضي (SpO2)',
      en: 'Pulse Oximeter (SpO2)',
    },
    shortTagline: {
      fr: 'Spectrophotométrie optique bicouleur (660/940 nm) et pléthysmographie pulsatile.',
      ar: 'قياس طيفي ضوئي بطولين موجيين (660 و940 نانومتر) لحساب تشبع الأكسجين.',
      en: 'Dual-wavelength optical spectrophotometry (660/940 nm) & plethysmography.',
    },
    diagramKind: 'spo2',
    definition: {
      fr: 'L’oxymètre de pouls est un capteur optique non invasif qui estime en continu la saturation fonctionnelle en oxygène de l’hémoglobine artérielle (SpO2, en %) ainsi que la fréquence cardiaque.',
      ar: 'جهاز بصري غير باضع يقدر باستمرار نسبة تشبع الهيموغلوبين الشرياني بالأكسجين (SpO2%) مع عرض معدل النبض.',
      en: 'A pulse oximeter is a non-invasive optical sensor that continuously estimates functional arterial hemoglobin oxygen saturation (SpO2%) and pulse rate.',
    },
    operatingPrinciple: {
      fr: 'Fondé sur la loi de Beer-Lambert et la photopléthysmographie : deux LED émettent alternativement de la lumière rouge (660 nm, fortement absorbée par l’hémoglobine désoxygénée Hb) et infrarouge (940 nm, absorbée par l’oxyhémoglobine HbO₂). Le microcontrôleur isole la composante pulsatile (AC, sang artériel) du fond constant (DC, tissus/sang veineux) pour calculer le ratio R et en déduire la SpO2.',
      ar: 'يعتمد على قانون بير-لامبرت: يبث ثنائيا ضوء الأحمر (660 نانومتر) وتحت الأحمر (940 نانومتر) عبر الإصبع، ثم يفصل الجهاز الإشارة النبضية المتغيرة (الدم الشرياني) عن الخلفية الثابتة لحساب النسبة R واستنتاج SpO2.',
      en: 'Based on Beer-Lambert law, two LEDs alternate red (660 nm, absorbed by Hb) and infrared (940 nm, absorbed by HbO₂) light. Isolating the pulsatile AC component from static DC tissue absorption yields ratio R and SpO2.',
    },
    formula: {
      expression: 'R = (AC₆₆₀ / DC₆₆₀) / (AC₉₄₀ / DC₉₄₀)  →  SpO₂ = f(R)',
      caption: {
        fr: 'Ratio d’absorption normalisé converti en SpO₂ via une courbe d’étalonnage clinique.',
        ar: 'نسبة الامتصاص الضوئي المعايرة التي تُحوّل إلى نسبة SpO2 عبر منحنى قياسي.',
        en: 'Normalized absorption ratio mapped to SpO₂ via clinical calibration curve.',
      },
    },
    components: [
      {
        id: 'leds',
        name: { fr: 'Émetteurs LED rouge (660 nm) & IR (940 nm)', ar: 'مصدر الضوء: أحمر 660 وتحت أحمر 940 نانومتر', en: 'Red (660 nm) & IR (940 nm) LEDs' },
        role: {
          fr: 'Émettent alternativement en haute fréquence pour distinguer la lumière ambiante.',
          ar: 'يبثان بالتناوب وبسرعة عالية لعزل إضاءة الغرفة المحيطة.',
          en: 'Pulse alternately at high speed to subtract ambient room light.',
        },
        hotspotX: 28,
        hotspotY: 26,
      },
      {
        id: 'finger',
        name: { fr: 'Lit vasculaire pulsatile (doigt, oreille, front)', ar: 'النسيج الوعائي النابض (إصبع، أذن، جبهة)', en: 'Pulsatile vascular bed (finger, ear, forehead)' },
        role: {
          fr: 'Milieu optique modulant la lumière au rythme du volume sanguin artériel.',
          ar: 'يمتص الضوء بتفاوت مع كل نبضة شريانية.',
          en: 'Modulates transmitted light as arterial blood volume rises with each beat.',
        },
        hotspotX: 28,
        hotspotY: 50,
      },
      {
        id: 'pd',
        name: { fr: 'Photodiode au silicium', ar: 'الثنائي الضوئي المستقبِل', en: 'Silicon photodiode detector' },
        role: {
          fr: 'Convertit l’intensité lumineuse transmise en micro-courant électrique.',
          ar: 'يحول شدة الضوء النافذ إلى تيار كهربائي ضعيف.',
          en: 'Converts transmitted optical intensity into measurable micro-currents.',
        },
        hotspotX: 28,
        hotspotY: 74,
      },
      {
        id: 'ac-dc',
        name: { fr: 'Séparateur AC/DC & filtrage du mouvement', ar: 'فاصل الإشارة AC/DC ومرشح الحركة', en: 'AC/DC separator & motion filter' },
        role: {
          fr: 'Extrait la composante artérielle pulsatile et calcule le rapport R et l’indice de perfusion (PI).',
          ar: 'يعزل إشارة الشريان ويحسب النسبة R ومؤشر التروية.',
          en: 'Isolates the arterial pulse signal to compute R and Perfusion Index (PI).',
        },
        hotspotX: 60,
        hotspotY: 50,
      },
      {
        id: 'readout',
        name: { fr: 'Écran SpO₂ (%), FC et courbe pléthysmographique', ar: 'شاشة SpO2 ومعدل النبض والمنحنى', en: 'SpO₂%, pulse rate & plethysmogram display' },
        role: {
          fr: 'La qualité de la courbe permet de valider visuellement la fiabilité du chiffre affiché.',
          ar: 'يسمح المنحنى بالتحقق البصري من موثوقية القراءة.',
          en: 'Clean plethysmogram shape visually confirms reading reliability.',
        },
        hotspotX: 84,
        hotspotY: 50,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Émission séquentielle (Rouge / IR / Éteint)', ar: 'البث المتعاقب (أحمر / تحت أحمر / إطفاء)', en: 'Sequential multiplexing (Red / IR / Off)' },
        description: {
          fr: 'La phase éteinte mesure la lumière ambiante pour la soustraire numériquement.',
          ar: 'تُقاس إضاءة الغرفة أثناء لحظة الإطفاء لطرحها من الإشارة.',
          en: 'The dark interval samples ambient light so it can be subtracted cleanly.',
        },
      },
      {
        step: 2,
        title: { fr: 'Extraction des composantes AC et DC', ar: 'استخلاص المركبتين المتغيرة والثابتة', en: 'Separate AC & DC components' },
        description: {
          fr: 'Isole le battement artériel (1–5 % du signal total).',
          ar: 'يعزل النبض الشرياني الذي يشكل نحو 1–5% فقط من الإشارة الكلية.',
          en: 'Isolates the small pulsatile arterial wave (1–5% of total signal).',
        },
      },
      {
        step: 3,
        title: { fr: 'Calcul du ratio R et conversion SpO₂', ar: 'حساب النسبة R وتحويلها إلى SpO2', en: 'Calculate ratio R & map SpO₂' },
        description: {
          fr: 'R ≈ 0,4 correspond à ~100 % ; R ≈ 1,0 correspond à ~85 %.',
          ar: 'تُحوّل النسبة عبر جدول معايرة إلى نسبة مئوية دقيقة.',
          en: 'R ≈ 0.4 corresponds to ~100%; R ≈ 1.0 corresponds to ~85%.',
        },
      },
      {
        step: 4,
        title: { fr: 'Affichage et alarme de désaturation', ar: 'العرض وإنذار هبوط الأكسجين', en: 'Display & desaturation alarm' },
        description: {
          fr: 'Alarme typique en dessous de 92–94 % selon le protocole clinique.',
          ar: 'إطلاق تنبيه تلقائي عند انخفاض القيمة عن العتبة المحددة.',
          en: 'Triggers alert below configured threshold (typically 92–94%).',
        },
      },
    ],
    applications: [
      { fr: 'Dépistage immédiat de l’hypoxémie aux urgences, en réanimation et anesthésie.', ar: 'الكشف السريع عن نقص الأكسجة في الطوارئ والإنعاش والتخدير.', en: 'Immediate hypoxemia screening in ER, ICU, and anesthesia.' },
      { fr: 'Suivi respiratoire à domicile (BPCO, apnée du sommeil).', ar: 'المتابعة المنزلية لمرضى التنفس المزمن.', en: 'Home respiratory monitoring (COPD, sleep apnea).' },
    ],
    advantages: [
      { fr: 'Rapide, continu, indolore et sans prélèvement sanguin.', ar: 'سريع، مستمر، غير مؤلم وبدون سحب دم.', en: 'Fast, continuous, painless, and needle-free.' },
      { fr: 'Compact et accessible dans tous les services cliniques.', ar: 'صغير الحجم ومتوفر في جميع الأقسام.', en: 'Compact and widely deployed across care areas.' },
    ],
    limitations: [
      { fr: 'Ne distingue pas la carboxyhémoglobine (intoxication CO) de l’HbO₂.', ar: 'لا يميز بين الهيموغلوبين المؤكسج وأول أكسيد الكربون.', en: 'Cannot distinguish carboxyhemoglobin (CO poisoning) from HbO₂.' },
      { fr: 'Perturbé par le froid/vasoconstriction, le vernis à ongles foncé et les mouvements.', ar: 'يتأثر ببرودة الأطراف وطلاء الأظافر الداكن والحركة.', en: 'Affected by cold extremities, dark nail polish, and motion.' },
    ],
    safetyPrecautions: [
      { fr: 'Changer régulièrement de site capteur chez le nouveau-né pour éviter les brûlures/escarres.', ar: 'تغيير موضع الحساس دورياً لدى الرضع لتفادي الضغط أو الحرق.', en: 'Rotate sensor site regularly in neonates to prevent skin injury.' },
      { fr: 'Toujours vérifier la cohérence de la courbe pléthysmographique.', ar: 'مطابقة انتظام المنحنى مع النبض الفعلي للمريض.', en: 'Always check plethysmogram quality before trusting the number.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle annuel sur simulateur optique SpO₂', ar: 'اختبار سنوي بجهاز محاكاة بصري لـ SpO2', en: 'Annual optical SpO₂ simulator check' },
      preventive: [
        { fr: 'Nettoyer les fenêtres optiques LED/photodiode et inspecter le câble.', ar: 'تنظيف النوافذ الضوئية وفحص سلامة الكابل.', en: 'Clean optical LED/photodiode windows and inspect cable jacket.' },
        { fr: 'Vérifier la précision (±2 % entre 70–100 %) sur testeur fonctionnel SpO₂.', ar: 'التأكد من دقة القراءة (±2%) بين 70 و100%.', en: 'Confirm accuracy (±2% in 70–100%) on a functional SpO₂ tester.' },
      ],
      corrective: [
        { fr: 'Aucune courbe détectée : vérifier le fonctionnement des LED, le connecteur et la perfusion distale.', ar: 'غياب المنحنى: فحص إضاءة الثنائيات والموصل وتروية الإصبع.', en: 'No pleth wave: inspect LED illumination, connector pins, and perfusion.' },
      ],
    },
    summary: {
      fr: 'L’oxymètre de pouls calcule la SpO₂ à partir du rapport d’absorption pulsatile rouge/infrarouge. Un tracé pléthysmographique régulier est indispensable pour valider la lecture.',
      ar: 'يحسب مقياس التأكسج نسبة SpO2 من امتصاص الضوء الأحمر وتحت الأحمر النابض. ويؤكد انتظام المنحنى الضوئي موثوقية القراءة.',
      en: 'Pulse oximetry derives SpO₂ from pulsatile red/infrared absorption ratios. A consistent plethysmogram validates reading quality.',
    },
  },
  {
    id: 'laboratory',
    order: 13,
    code: 'BIO-13',
    category: 'laboratory-surgery',
    deviceType: 'diagnostic',
    difficulty: 'medium',
    durationMinutes: 25,
    standardRef: 'IEC 61010-1 / ISO 15189',
    title: {
      fr: 'Équipements de laboratoire médical',
      ar: 'معدات المختبرات الطبية',
      en: 'Medical Laboratory Equipment',
    },
    shortTagline: {
      fr: 'Spectrophotomètre, centrifugeuse, microscope et analyseur d’hématologie.',
      ar: 'مقياس الطيف الضوئي، جهاز الطرد المركزي، المجهر ومحللات الدم.',
      en: 'Spectrophotometer, centrifuge, optical microscope, and hematology analyzer.',
    },
    diagramKind: 'laboratory',
    definition: {
      fr: 'Les équipements de laboratoire médical regroupent les instruments d’analyse biologique in vitro (IVD) permettant la séparation, l’observation, la quantification optique/chimique et le comptage cellulaire des échantillons biologiques (sang, urine, sérum).',
      ar: 'تشمل معدات المختبر الطبي أجهزة التحليل المخبري لفصل وملاحظة وقياس مكونات العينات الحيوية مثل الدم والمصل والبول.',
      en: 'Medical laboratory equipment includes in-vitro diagnostic (IVD) instruments used to separate, visualize, optically quantify, and count cells in biological samples.',
    },
    operatingPrinciple: {
      fr: 'Trois piliers techniques dominent : (1) la centrifugation (force centrifuge relative RCF = 1,118·10⁻⁵·r·RPM²) sépare les phases par densité ; (2) la spectrophotométrie applique la loi de Beer-Lambert (A = ε·c·l) pour doser les analytes ; (3) l’hématologie combine impédance électrique (principe Coulter) et cytométrie optique pour compter et différencier les cellules.',
      ar: 'تقوم على ثلاثة مبادئ: الطرد المركزي لفصل المكونات حسب الكثافة، والقياس الطيفي (بير-لامبرت) لقياس التراكيز، ومبدأ كولتر بالمعاوقة لعدّ خلايا الدم.',
      en: 'Three pillars dominate: (1) centrifugation (RCF = 1.118×10⁻⁵·r·RPM²) separates by density; (2) spectrophotometry applies Beer-Lambert (A = ε·c·l); (3) hematology counts cells via Coulter impedance.',
    },
    formula: {
      expression: 'A = ε · c · l   ·   RCF = 1,118 × 10⁻⁵ · r · RPM²',
      caption: {
        fr: 'Loi d’absorbance de Beer-Lambert et calcul de la force centrifuge relative (en g).',
        ar: 'قانون الامتصاص الضوئي وحساب قوة الطرد المركزي النسبية.',
        en: 'Beer-Lambert absorbance law and relative centrifugal force (g) equation.',
      },
    },
    components: [
      {
        id: 'centrifuge',
        name: { fr: 'Centrifugeuse (rotor, moteur & verrouillage)', ar: 'جهاز الطرد المركزي (الدوار وقفل الأمان)', en: 'Centrifuge (rotor, motor & lid lock)' },
        role: {
          fr: 'Sépare sérum/plasma et culot cellulaire à haute vitesse avec détection de balourd.',
          ar: 'يفصل المصل أو البلازما عن الخلايا بسرعة عالية مع كاشف اختلال التوازن.',
          en: 'Separates serum/plasma from cells at high speed with imbalance detection.',
        },
        hotspotX: 20,
        hotspotY: 48,
      },
      {
        id: 'spectro',
        name: { fr: 'Spectrophotomètre (lampe, monochromateur, cuve)', ar: 'مقياس الطيف الضوئي (مصدر ضوء وموحد طول موجي)', en: 'Spectrophotometer (lamp, monochromator, cuvette)' },
        role: {
          fr: 'Sélectionne une longueur d’onde précise pour quantifier glycémie, urée, enzymes et protéines.',
          ar: 'ينتقي طولاً موجياً محدداً لقياس السكر واليوريا والإنزيمات.',
          en: 'Selects a narrow wavelength to quantify glucose, urea, enzymes, and proteins.',
        },
        hotspotX: 50,
        hotspotY: 32,
      },
      {
        id: 'microscope',
        name: { fr: 'Microscope optique (objectifs & condenseur)', ar: 'المجهر الضوئي (العدسات والمكثف)', en: 'Optical microscope (objectives & condenser)' },
        role: {
          fr: 'Permet l’observation morphologique des frottis sanguins, bactéries et parasites.',
          ar: 'يسمح بفحص شكل خلايا الدم والبكتيريا والطفيليات.',
          en: 'Enables morphological inspection of blood smears, bacteria, and parasites.',
        },
        hotspotX: 50,
        hotspotY: 70,
      },
      {
        id: 'hematology',
        name: { fr: 'Automate d’hématologie (cellule Coulter)', ar: 'محلل الدم الآلي (خلية كولتر)', en: 'Hematology analyzer (Coulter aperture)' },
        role: {
          fr: 'Compte globules rouges, blancs et plaquettes par variation d’impédance dans un micro-orifice.',
          ar: 'يعدّ كريات الدم الحمراء والبيضاء والصفائح عبر تغير المعاوقة الكهربائية.',
          en: 'Counts RBCs, WBCs, and platelets via impedance pulses through a micro-aperture.',
        },
        hotspotX: 80,
        hotspotY: 48,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Phase pré-analytique et centrifugation équilibrée', ar: 'التحضير والطرد المركزي المتوازن', en: 'Pre-analytical prep & balanced spinning' },
        description: {
          fr: 'Identification du tube, équilibrage symétrique en masse du rotor et séparation du sérum.',
          ar: 'ترقيم العينات وموازنة الأنابيب بدقة قبل الفصل.',
          en: 'Label sample tubes, balance rotor mass symmetrically, and separate serum.',
        },
      },
      {
        step: 2,
        title: { fr: 'Calibration optique / blanc réactif', ar: 'المعايرة الضوئية (المحلول الشاهد)', en: 'Optical zeroing / reagent blank' },
        description: {
          fr: 'Mise à zéro de l’absorbance avant la mesure spectrophotométrique ou enzymatique.',
          ar: 'تصفير الامتصاص الضوئي قبل قياس العينات.',
          en: 'Zero absorbance against the blank before reading unknown samples.',
        },
      },
      {
        step: 3,
        title: { fr: 'Analyse et contrôle qualité interne (CQI)', ar: 'التحليل وضبط الجودة الداخلي', en: 'Analysis & internal QC' },
        description: {
          fr: 'Passage quotidien de sérums de contrôle pour valider exactitude et répétabilité.',
          ar: 'تمرير عينات ضبط جودة يومية للتحقق من دقة النتائج.',
          en: 'Run daily control sera to validate accuracy and repeatability.',
        },
      },
      {
        step: 4,
        title: { fr: 'Validation biologique et nettoyage fluidique', ar: 'المصادقة المخبرية وتنظيف الدارات', en: 'Result validation & fluidic rinse' },
        description: {
          fr: 'Rinçage automatique des aiguilles et élimination sécurisée des effluents biologiques.',
          ar: 'غسل الإبر آلياً والتخلص الآمن من النفايات الحيوية.',
          en: 'Flush probes automatically and dispose of biohazard waste safely.',
        },
      },
    ],
    applications: [
      { fr: 'Biochimie clinique (glycémie, bilan rénal, hépatique, lipidique).', ar: 'الكيمياء الحيوية (السكر، وظائف الكلى والكبد والدهون).', en: 'Clinical chemistry (glucose, renal, liver, lipid panels).' },
      { fr: 'Hématologie (numération formule sanguine NFS) et microbiologie.', ar: 'تحاليل الدم الشاملة والأحياء الدقيقة.', en: 'Hematology (CBC) and clinical microbiology.' },
    ],
    advantages: [
      { fr: 'Automatisation élevée réduisant les erreurs humaines et le délai de rendu.', ar: 'أتمتة عالية تقلل الأخطاء البشرية وتسرّع صدور النتائج.', en: 'High automation cuts human error and turnaround time.' },
      { fr: 'Traçabilité métrologique compatible avec l’accréditation ISO 15189.', ar: 'تتبع معايري متوافق مع معايير الاعتماد المخبري.', en: 'Traceable metrology compatible with ISO 15189 accreditation.' },
    ],
    limitations: [
      { fr: 'Sensibilité à la qualité des réactifs, de l’eau purifiée et à la stabilité thermique.', ar: 'حساسية لجودة الكواشف ونقاء الماء واستقرار الحرارة.', en: 'Sensitive to reagent freshness, pure water quality, and temperature stability.' },
      { fr: 'Risque biologique élevé imposant un confinement strict.', ar: 'مخاطر حيوية تتطلب إجراءات وقاية ومناولة صارمة.', en: 'Biohazard exposure requires strict containment procedures.' },
    ],
    safetyPrecautions: [
      { fr: 'Port d’EPI (blouse, gants, lunettes) et manipulation des aérosols sous PSM si nécessaire.', ar: 'ارتداء معدات الوقاية الشخصية واستخدام خزانة السلامة البيولوجية.', en: 'Wear PPE (coat, gloves, goggles) and use biosafety cabinets for aerosols.' },
      { fr: 'Équilibrage obligatoire des tubes dans la centrifugeuse avant fermeture du couvercle.', ar: 'التأكد المطلق من توازن الأنابيب في الطارد المركزي قبل التشغيل.', en: 'Always balance centrifuge tubes symmetrically before locking the lid.' },
    ],
    maintenance: {
      interval: { fr: 'CQI quotidien · Calibration optique & mécanique semestrielle', ar: 'ضبط جودة يومي · معايرة كل 6 أشهر', en: 'Daily QC · Semi-annual optical & mechanical calibration' },
      preventive: [
        { fr: 'Vérifier la vitesse réelle (tachymètre) et le verrouillage de couvercle des centrifugeuses.', ar: 'قياس السرعة الفعلية وفحص قفل الأمان في جهاز الطرد المركزي.', en: 'Verify centrifuge RPM (tachometer) and safety lid interlock.' },
        { fr: 'Contrôler la justesse des longueurs d’onde, de la linéarité et la durée des lampes halogènes.', ar: 'فحص دقة الأطوال الموجية وكفاءة مصابيح القياس الطيفي.', en: 'Check wavelength accuracy, linearity, and halogen lamp hours.' },
        { fr: 'Nettoyer les optiques du microscope et purger les conduits d’aspiration d’hématologie.', ar: 'تنظيف عدسات المجهر ومسارات السحب في محلل الدم.', en: 'Clean microscope optics and flush hematology aspiration lines.' },
      ],
      corrective: [
        { fr: 'Bouchage micro-orifice Coulter : lancer un cycle de déprotéinisation et vérifier le vide.', ar: 'انسداد فتحة العد: تنفيذ دورة تنظيف إنزيمي وفحص الضغط السالب.', en: 'Clogged Coulter aperture: run enzymatic deproteinization and check vacuum.' },
        { fr: 'Dérive d’absorbance : nettoyer la cuve optique ou remplacer la lampe source usagée.', ar: 'انحراف القراءة الطيفية: تنظيف الخلية أو استبدال المصباح.', en: 'Absorbance drift: clean optical cuvette or replace the aged lamp.' },
      ],
    },
    summary: {
      fr: 'Les instruments de laboratoire associent mécanique de précision, optique spectrophotométrique et impédance cellulaire. Le contrôle qualité quotidien garantit des diagnostics fiables.',
      ar: 'تجمع أجهزة المختبر بين الميكانيك الدقيق والقياس الطيفي وعدّ الخلايا بالمعاوقة، مع دور محوري لضبط الجودة اليومي.',
      en: 'Lab instruments blend precision mechanics, spectrophotometry, and cell impedance. Daily QC guarantees trustworthy diagnostics.',
    },
  },
  {
    id: 'surgical',
    order: 14,
    code: 'BIO-14',
    category: 'laboratory-surgery',
    deviceType: 'therapeutic',
    difficulty: 'medium',
    durationMinutes: 25,
    standardRef: 'IEC 60601-2-2 / ISO 17665',
    title: {
      fr: 'Instruments chirurgicaux & bistouri électrique',
      ar: 'الأدوات الجراحية والمشرط الكهربائي',
      en: 'Surgical Instruments & Electrosurgery',
    },
    shortTagline: {
      fr: 'Instrumentation chirurgicale, électrochirurgie haute fréquence et cycle de stérilisation.',
      ar: 'الأدوات الجراحية المعدنية، الجراحة الكهربائية عالية التردد والتعقيم.',
      en: 'Surgical steel tools, high-frequency electrosurgery, and steam sterilization.',
    },
    diagramKind: 'surgical',
    definition: {
      fr: 'Ce module couvre les instruments chirurgicaux manuels (acier inoxydable médical : bistouris, pinces, ciseaux, écarteurs) ainsi que les équipements électrochirurgicaux (bistouri électrique HF) et leur chaîne critique de retraitement et stérilisation par autoclave vapeur.',
      ar: 'تشمل الأدوات الجراحية اليدوية المصنوعة من الفولاذ المقاوم للصدأ، والمشرط الكهربائي عالي التردد، إضافة إلى سلسلة التعقيم بالبخار (الأوتوكلاف).',
      en: 'Covers stainless steel manual surgical instruments, HF electrosurgical units (ESU), and the critical reprocessing/steam autoclave sterilization cycle.',
    },
    operatingPrinciple: {
      fr: 'Le bistouri électrique génère un courant alternatif haute fréquence (> 300 kHz, typ. 400–500 kHz) afin d’éviter toute stimulation neuromusculaire (qui survient en basse fréquence). L’onde continue concentre la chaleur (effet Joule) pour sectionner les tissus (mode Coupe), tandis que l’onde modulée assure l’hémostase (Coagulation).',
      ar: 'يولد المشرط الكهربائي تياراً عالي التردد (> 300 كيلوهرتز) لتفادي تحفيز العضلات والأعصاب. تؤدي الموجة المستمرة إلى القطع الحراري، بينما تحقق الموجة المتقطعة التخثر وإيقاف النزف.',
      en: 'The ESU produces high-frequency AC (> 300 kHz, typically 400–500 kHz) to avoid neuromuscular stimulation. Continuous waves vaporize tissue (Cut), while modulated bursts achieve hemostasis (Coagulation).',
    },
    formula: {
      expression: 'P = I² · R   ·   f > 300 kHz (sans stimulation neuromusculaire)',
      caption: {
        fr: 'Effet Joule localisé à la pointe de l’électrode active à haute fréquence.',
        ar: 'تأثير جول الحراري المركز عند طرف القطب الجراحي بتردد عالٍ وآمن عصبياً.',
        en: 'Localized Joule heating at the active electrode tip at safe high frequency.',
      },
    },
    components: [
      {
        id: 'manual-inst',
        name: { fr: 'Instrumentation manuelle (acier 316L / titane)', ar: 'الأدوات اليدوية (فولاذ طبي / تيتانيوم)', en: 'Manual instruments (316L steel / titanium)' },
        role: {
          fr: 'Coupe, hémostase, préhension et exposition ; résiste à la corrosion et à 134 °C.',
          ar: 'القطع والإمساك وكشف الحقل الجراحي ومقاومة التآكل والتعقيم.',
          en: 'Cutting, clamping, grasping, and retraction; resists corrosion and 134 °C steam.',
        },
        hotspotX: 18,
        hotspotY: 36,
      },
      {
        id: 'esu-gen',
        name: { fr: 'Générateur électrochirurgical HF (monopolaire/bipolaire)', ar: 'مولد الجراحة الكهربائية (أحادي / ثنائي القطب)', en: 'HF ESU generator (monopolar / bipolar)' },
        role: {
          fr: 'Délivre des modes Coupe pure, Mixte et Coagulation avec surveillance REM de la plaque.',
          ar: 'يوفر أنماط القطع والتخثر مع مراقبة مستمرة للوحة العودة.',
          en: 'Supplies Cut, Blend, and Coag modes with Return Electrode Monitoring (REM).',
        },
        hotspotX: 50,
        hotspotY: 42,
      },
      {
        id: 'return-pad',
        name: { fr: 'Plaque neutre patient (monopolaire)', ar: 'لوحة العودة الأرضية للمريض', en: 'Patient return pad (monopolar)' },
        role: {
          fr: 'Offre une grande surface de contact pour dissiper la chaleur et éviter toute brûlure.',
          ar: 'توزع التيار على مساحة كبيرة لمنع حدوث حروق جلدية.',
          en: 'Provides a broad contact area to disperse current density and prevent burns.',
        },
        hotspotX: 50,
        hotspotY: 74,
      },
      {
        id: 'autoclave-unit',
        name: { fr: 'Autoclave vapeur (stérilisation 134 °C)', ar: 'جهاز الأوتوكلاف (التعقيم البخاري)', en: 'Steam autoclave (134 °C sterilization)' },
        role: {
          fr: 'Élimine tous micro-organismes et spores par vapeur saturée sous pression (134 °C / 18 min).',
          ar: 'يقضي على جميع الميكروبات والأبواغ ببخار مشبع تحت الضغط.',
          en: 'Eliminates microbes and spores using pressurized saturated steam (134 °C / 18 min).',
        },
        hotspotX: 82,
        hotspotY: 48,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Utilisation monopolaire ou bipolaire sécurisée', ar: 'الاستخدام الآمن أحادي أو ثنائي القطب', en: 'Safe monopolar or bipolar application' },
        description: {
          fr: 'En bipolaire, le courant circule uniquement entre les mors de la pince (sans plaque neutre).',
          ar: 'في ثنائي القطب يمر التيار بين طرفي الملقط فقط مما يزيد الأمان قرب الأعصاب.',
          en: 'Bipolar mode restricts current strictly between the forceps tips (no return pad needed).',
        },
      },
      {
        step: 2,
        title: { fr: 'Pré-désinfection et lavage ultrasons', ar: 'التنظيف الأولي والغسل بالموجات فوق الصوتية', en: 'Pre-soak & ultrasonic cleaning' },
        description: {
          fr: 'Élimine immédiatement les résidus organiques et le sang pour préserver les articulations.',
          ar: 'إزالة الدم والبقايا الحيوية فوراً لمنع الصدأ وتصلب المفاصل.',
          en: 'Removes blood and debris immediately to prevent biofilm and hinge corrosion.',
        },
      },
      {
        step: 3,
        title: { fr: 'Inspection, lubrification et conditionnement', ar: 'الفحص والتشحيم والتغليف', en: 'Inspection, lubrication & packaging' },
        description: {
          fr: 'Contrôle d’alignement des ciseaux, intégrité des gaines isolantes et emballage stérile.',
          ar: 'فحص سلامة العزل الكهربائي للمقابض وحِدّة الشفرات قبل التغليف.',
          en: 'Check jaw alignment, insulation sleeves, and sterile barrier packaging.',
        },
      },
      {
        step: 4,
        title: { fr: 'Stérilisation autoclave & traçabilité', ar: 'التعقيم بالأوتوكلاف والتتبع', en: 'Autoclave cycle & traceability' },
        description: {
          fr: 'Vérification des indicateurs physiques, chimiques (Bowie-Dick) et biologiques.',
          ar: 'مراقبة مؤشرات الحرارة والضغط والاختبارات الكيميائية والبيولوجية.',
          en: 'Validate physical logs, Bowie-Dick chemical strips, and biological indicators.',
        },
      },
    ],
    applications: [
      { fr: 'Chirurgie générale, orthopédique, cardiovasculaire et neurochirurgie.', ar: 'الجراحة العامة والعظمية وجراحة القلب والأعصاب.', en: 'General, orthopedic, cardiovascular, and neurosurgery.' },
      { fr: 'Cœlioscopie mini-invasive et microchirurgie de précision.', ar: 'جراحة المنظار والجراحة المجهرية الدقيقة.', en: 'Minimally invasive laparoscopy and microsurgery.' },
    ],
    advantages: [
      { fr: 'Hémostase rapide réduisant les pertes sanguines peropératoires.', ar: 'إيقاف سريع للنزيف مما يقلل فقدان الدم أثناء الجراحة.', en: 'Rapid hemostasis minimizes surgical blood loss.' },
      { fr: 'Instruments réutilisables durables lorsqu’ils sont bien entretenus.', ar: 'أدوات قابلة لإعادة الاستخدام بعمر طويل عند العناية الجيدة.', en: 'Reusable tools offer long service life with proper reprocessing.' },
    ],
    limitations: [
      { fr: 'Risque de brûlure au site alternatif ou sur plaque neutre mal collée.', ar: 'خطر حروق كهربائية عند سوء تثبيت لوحة العودة.', en: 'Burn hazards if return pad peels or alternate paths exist.' },
      { fr: 'Détérioration progressive des isolants et affûtage lors de cycles répétés.', ar: 'تآكل تدريجي لطبقات العزل مع تكرار دورات التعقيم.', en: 'Insulation wear and dulling over repeated sterilization cycles.' },
    ],
    safetyPrecautions: [
      { fr: 'Appliquer la plaque neutre sur un muscle sec, rasé et bien vascularisé près du site opératoire.', ar: 'تثبيت لوحة العودة على جلد جاف وسليم قرب موضع الجراحة.', en: 'Place return pad on clean, dry, well-vascularized muscle near the surgical site.' },
      { fr: 'Éviter les antiseptiques alcooliques non séchés (risque d’inflammation au bloc).', ar: 'انتظار جفاف المعقمات الكحولية تماماً قبل استخدام المشرط الكهربائي.', en: 'Wait for alcohol-based skin preps to dry completely before ESU activation.' },
    ],
    maintenance: {
      interval: { fr: 'Inspection à chaque cycle · Test annuel puissance HF & autoclave', ar: 'فحص في كل دورة تعقيم · معايرة سنوية للمولد والأوتوكلاف', en: 'Per-cycle visual check · Annual ESU power & autoclave QA' },
      preventive: [
        { fr: 'Tester les puissances HF délivrées et l’alarme qualité de contact plaque neutre (REM).', ar: 'اختبار قدرة المشرط الكهربائي وإنذار جودة تلامس اللوحة.', en: 'Measure HF power output and verify REM return-pad alarm trip.' },
        { fr: 'Réaliser le test Bowie-Dick quotidien sur l’autoclave vapeur et contrôler la pénétration vapeur.', ar: 'تنفيذ اختبار بوي-ديك اليومي للأوتوكلاف.', en: 'Run daily Bowie-Dick steam penetration test on autoclaves.' },
        { fr: 'Tester les gaines isolantes des instruments coelioscopiques au détecteur haute tension.', ar: 'فحص سلامة عزل أدوات المنظار.', en: 'High-voltage pinhole-test laparoscopic instrument insulation.' },
      ],
      corrective: [
        { fr: 'Défaut plaque neutre persistant : remplacer le câble patient ou inspecter le connecteur REM.', ar: 'إنذار اللوحة المستمر: استبدال الكابل أو فحص القابس.', en: 'Persistent pad fault: replace return cable or inspect REM socket.' },
        { fr: 'Instruments tachés/oxydés : revoir la qualité d’eau déminéralisée du cycle de lavage.', ar: 'تصبغ الأدوات: فحص نقاء الماء المستخدم في الغسل والتعقيم.', en: 'Stained/rusted tools: check demineralized water quality in the washer.' },
      ],
    },
    summary: {
      fr: 'La sécurité au bloc opératoire repose sur la maîtrise des courants HF (> 300 kHz), la surveillance REM de la plaque neutre et une stérilisation autoclave rigoureusement traçable.',
      ar: 'تعتمد سلامة غرفة العمليات على التحكم في التيارات عالية التردد، ومراقبة لوحة العودة، وسلسلة تعقيم بخاري موثوقة ومراقبة.',
      en: 'Operating room safety depends on controlled HF currents (> 300 kHz), REM return-pad monitoring, and traceable steam sterilization.',
    },
  },
];
