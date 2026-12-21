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
    },
    shortTagline: {
      fr: 'Mesure non invasive par méthode oscillométrique ou auscultatoire (mmHg).',
      ar: 'قياس غير باضع لضغط الدم بالطريقة التذبذبية أو السماعية.',
    },
    diagramKind: 'nibp',
    definition: {
      fr: 'Le tensiomètre (sphygmomanomètre) mesure la pression exercée par le sang sur les parois artérielles lors de la systole (PAS), de la diastole (PAD) ainsi que la pression artérielle moyenne (PAM), de manière manuelle ou automatisée.',
      ar: 'جهاز يقيس الضغط الذي يمارسه الدم على جدران الشرايين أثناء الانقباض والانبساط بالإضافة إلى الضغط الشرياني المتوسط، يدوياً أو آلياً.',
    },
    operatingPrinciple: {
      fr: 'Les tensiomètres automatiques utilisent la méthode oscillométrique : le brassard est gonflé au-dessus de la pression systolique puis dégonflé progressivement. Un capteur piézorésistif capte les micro-oscillations de pression engendrées par le pouls artériel. L’amplitude maximale correspond exactement à la PAM ; PAS et PAD sont déterminées par algorithmes empiriques.',
      ar: 'تستخدم الأجهزة الآلية الطريقة التذبذبية: تُنفخ الكفة فوق الضغط الانقباضي ثم يُفرغ الهواء تدريجياً، فيرصد حساس ضغط التذبذبات الناتجة عن نبض الشريان. يوافق أقصى تذبذب الضغط المتوسط (MAP).',
    },
    formula: {
      expression: 'PAM ≈ PAD + (PAS − PAD) / 3',
      caption: {
        fr: 'Estimation clinique classique de la pression artérielle moyenne (mmHg).',
        ar: 'المعادلة السريرية لتقدير الضغط الشرياني المتوسط.',
      },
    },
    components: [
      {
        id: 'cuff',
        name: { fr: 'Brassard pneumatique (taille adaptée)', ar: 'الكفة الهوائية (بمقاس مناسب للذراع)' },
        role: {
          fr: 'Comprime uniformément l’artère brachiale ; sa largeur doit couvrir ~40 % de la circonférence.',
          ar: 'تضغط على الشريان العضدي بانتظام ويجب أن تتناسب مع محيط الذراع.',
        },
        hotspotX: 18,
        hotspotY: 50,
      },
      {
        id: 'pump',
        name: { fr: 'Micro-pompe de gonflage & tubulure', ar: 'مضخة النفخ والأنبوب الهوائي' },
        role: {
          fr: 'Monte la pression au-dessus de la systole (généralement +30 mmHg).',
          ar: 'ترفع ضغط الهواء فوق الضغط الانقباضي بمقدار مناسب.',
        },
        hotspotX: 44,
        hotspotY: 34,
      },
      {
        id: 'valve',
        name: { fr: 'Électrovanne de dégonflage contrôlé', ar: 'صمام التفريغ المضبوط' },
        role: {
          fr: 'Assure une purge linéaire ou par paliers (2–3 mmHg/s) et une sécurité rapide.',
          ar: 'يفرغ الهواء بمعدل منتظم أو على مراحل مع تفريغ سريع للطوارئ.',
        },
        hotspotX: 44,
        hotspotY: 66,
      },
      {
        id: 'sensor',
        name: { fr: 'Capteur de pression piézorésistif & filtre', ar: 'حساس الضغط ومفكك التذبذبات' },
        role: {
          fr: 'Sépare la pression statique du brassard (DC) des oscillations pulsatiles (AC).',
          ar: 'يفصل الضغط الثابت للكفة عن التذبذبات الدقيقة للنبض.',
        },
        hotspotX: 66,
        hotspotY: 50,
      },
      {
        id: 'algo',
        name: { fr: 'Microcontrôleur & affichage PAS/PAD/PAM', ar: 'المعالج الدقيق وشاشة القيم' },
        role: {
          fr: 'Trace l’enveloppe oscillométrique, calcule PAS/PAD/FC et rejette les artefacts.',
          ar: 'يحلل غلاف التذبذبات ويحسب الضغط الانقباضي والانبساطي والنبض.',
        },
        hotspotX: 85,
        hotspotY: 50,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Positionnement du brassard au niveau du cœur', ar: 'تثبيت الكفة بمستوى القلب' },
        description: {
          fr: 'Patient assis au repos 5 minutes, bras soutenu, brassard ajusté à la bonne taille.',
          ar: 'راحة المريض 5 دقائق مع وضع الذراع بمستوى القلب.',
        },
      },
      {
        step: 2,
        title: { fr: 'Gonflage jusqu’à occlusion artérielle', ar: 'النفخ حتى إغلاق الشريان مؤقتاً' },
        description: {
          fr: 'La micro-pompe stoppe lorsque les oscillations pulsatiles s’atténuent.',
          ar: 'تتوقف المضخة عند اختفاء التذبذبات الشريانية.',
        },
      },
      {
        step: 3,
        title: { fr: 'Dégonflage progressif et mesure AC/DC', ar: 'التفريغ التدريجي وقياس التذبذبات' },
        description: {
          fr: 'Le capteur enregistre l’enveloppe oscillométrique en fonction de la pression brassard.',
          ar: 'يسجل الحساس تغير سعة النبض مع انخفاض الضغط.',
        },
      },
      {
        step: 4,
        title: { fr: 'Calcul PAS / PAM / PAD et purge totale', ar: 'حساب القيم وتفريغ الكفة' },
        description: {
          fr: 'Affichage instantané et ouverture complète de l’électrovanne.',
          ar: 'عرض القيم فوراً وتفريغ الهواء بالكامل.',
        },
      },
    ],
    applications: [
      { fr: 'Dépistage et suivi de l’hypertension artérielle en cabinet et à domicile.', ar: 'تشخيص ومتابعة ارتفاع ضغط الدم في العيادات والمنزل.' },
      { fr: 'Surveillance hémodynamique périodique en hospitalisation.', ar: 'المراقبة الدورية لضغط الدم في المستشفيات.' },
    ],
    advantages: [
      { fr: 'Totalement non invasif, rapide et utilisable sans stéthoscope.', ar: 'غير باضع، سريع ولا يحتاج سماعة طبية.' },
      { fr: 'Mesure automatisable à intervalles programmables.', ar: 'قابل للأتمتة على فترات زمنية منتظمة.' },
    ],
    limitations: [
      { fr: 'Imprécis en cas d’arythmie sévère (FA), de tremblements ou de choc profond.', ar: 'أقل دقة عند اضطراب النظم الشديد أو الحركة المستمرة.' },
      { fr: 'Un brassard trop petit surestime fortement la pression artérielle.', ar: 'استخدام كفة صغيرة يعطي قراءات مرتفعة خاطئة.' },
    ],
    safetyPrecautions: [
      { fr: 'Ne pas poser sur un bras porteur d’une fistule artério-veineuse, perfusion ou curage ganglionnaire.', ar: 'عدم وضعه على ذراع بها ناسور غسيل كلوي أو قسطرة وريدية.' },
      { fr: 'Tester régulièrement l’arrêt de sécurité surpression (< 300 mmHg adulte).', ar: 'التأكد من عمل حماية فرط الضغط أقل من 300 ملم زئبق.' },
    ],
    maintenance: {
      interval: { fr: 'Vérification métrologique annuelle (statique & dynamique)', ar: 'معايرة سنوية للضغط الثابت والديناميكي' },
      preventive: [
        { fr: 'Contrôler la justesse statique sur manomètre étalon (erreur ≤ ±3 mmHg).', ar: 'مقارنة القراءة بجهاز قياس مرجعي (خطأ ≤ ±3 ملم زئبق).' },
        { fr: 'Réaliser le test de fuite pneumatique (< 6 mmHg/min) et la surpression.', ar: 'فحص عدم تسرب الهواء وحماية الضغط الأقصى.' },
      ],
      corrective: [
        { fr: 'Gonflage interminable ou échec : inspecter le brassard percé ou le raccord rapide.', ar: 'فشل النفخ: فحص الكفة أو الوصلة الهوائية بحثاً عن ثقب.' },
      ],
    },
    summary: {
      fr: 'L’oscillométrie détecte la pression artérielle moyenne au maximum des micro-oscillations du brassard. La taille du brassard et l’étanchéité pneumatique déterminent la fiabilité de la mesure.',
      ar: 'يحدد القياس التذبذبي الضغط المتوسط عند أقصى اتساع للتذبذبات. وتُعد ملاءمة مقاس الكفة وخلو الدارة من التسرب شرطين أساسيين لدقة القراءة.',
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
    },
    shortTagline: {
      fr: 'Spectrophotométrie optique bicouleur (660/940 nm) et pléthysmographie pulsatile.',
      ar: 'قياس طيفي ضوئي بطولين موجيين (660 و940 نانومتر) لحساب تشبع الأكسجين.',
    },
    diagramKind: 'spo2',
    definition: {
      fr: 'L’oxymètre de pouls est un capteur optique non invasif qui estime en continu la saturation fonctionnelle en oxygène de l’hémoglobine artérielle (SpO2, en %) ainsi que la fréquence cardiaque.',
      ar: 'جهاز بصري غير باضع يقدر باستمرار نسبة تشبع الهيموغلوبين الشرياني بالأكسجين (SpO2%) مع عرض معدل النبض.',
    },
    operatingPrinciple: {
      fr: 'Fondé sur la loi de Beer-Lambert et la photopléthysmographie : deux LED émettent alternativement de la lumière rouge (660 nm, fortement absorbée par l’hémoglobine désoxygénée Hb) et infrarouge (940 nm, absorbée par l’oxyhémoglobine HbO₂). Le microcontrôleur isole la composante pulsatile (AC, sang artériel) du fond constant (DC, tissus/sang veineux) pour calculer le ratio R et en déduire la SpO2.',
      ar: 'يعتمد على قانون بير-لامبرت: يبث ثنائيا ضوء الأحمر (660 نانومتر) وتحت الأحمر (940 نانومتر) عبر الإصبع، ثم يفصل الجهاز الإشارة النبضية المتغيرة (الدم الشرياني) عن الخلفية الثابتة لحساب النسبة R واستنتاج SpO2.',
    },
    formula: {
      expression: 'R = (AC₆₆₀ / DC₆₆₀) / (AC₉₄₀ / DC₉₄₀)  →  SpO₂ = f(R)',
      caption: {
        fr: 'Ratio d’absorption normalisé converti en SpO₂ via une courbe d’étalonnage clinique.',
        ar: 'نسبة الامتصاص الضوئي المعايرة التي تُحوّل إلى نسبة SpO2 عبر منحنى قياسي.',
      },
    },
    components: [
      {
        id: 'leds',
        name: { fr: 'Émetteurs LED rouge (660 nm) & IR (940 nm)', ar: 'مصدر الضوء: أحمر 660 وتحت أحمر 940 نانومتر' },
        role: {
          fr: 'Émettent alternativement en haute fréquence pour distinguer la lumière ambiante.',
          ar: 'يبثان بالتناوب وبسرعة عالية لعزل إضاءة الغرفة المحيطة.',
        },
        hotspotX: 28,
        hotspotY: 26,
      },
      {
        id: 'finger',
        name: { fr: 'Lit vasculaire pulsatile (doigt, oreille, front)', ar: 'النسيج الوعائي النابض (إصبع، أذن، جبهة)' },
        role: {
          fr: 'Milieu optique modulant la lumière au rythme du volume sanguin artériel.',
          ar: 'يمتص الضوء بتفاوت مع كل نبضة شريانية.',
        },
        hotspotX: 28,
        hotspotY: 50,
      },
      {
        id: 'pd',
        name: { fr: 'Photodiode au silicium', ar: 'الثنائي الضوئي المستقبِل' },
        role: {
          fr: 'Convertit l’intensité lumineuse transmise en micro-courant électrique.',
          ar: 'يحول شدة الضوء النافذ إلى تيار كهربائي ضعيف.',
        },
        hotspotX: 28,
        hotspotY: 74,
      },
      {
        id: 'ac-dc',
        name: { fr: 'Séparateur AC/DC & filtrage du mouvement', ar: 'فاصل الإشارة AC/DC ومرشح الحركة' },
        role: {
          fr: 'Extrait la composante artérielle pulsatile et calcule le rapport R et l’indice de perfusion (PI).',
          ar: 'يعزل إشارة الشريان ويحسب النسبة R ومؤشر التروية.',
        },
        hotspotX: 60,
        hotspotY: 50,
      },
      {
        id: 'readout',
        name: { fr: 'Écran SpO₂ (%), FC et courbe pléthysmographique', ar: 'شاشة SpO2 ومعدل النبض والمنحنى' },
        role: {
          fr: 'La qualité de la courbe permet de valider visuellement la fiabilité du chiffre affiché.',
          ar: 'يسمح المنحنى بالتحقق البصري من موثوقية القراءة.',
        },
        hotspotX: 84,
        hotspotY: 50,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Émission séquentielle (Rouge / IR / Éteint)', ar: 'البث المتعاقب (أحمر / تحت أحمر / إطفاء)' },
        description: {
          fr: 'La phase éteinte mesure la lumière ambiante pour la soustraire numériquement.',
          ar: 'تُقاس إضاءة الغرفة أثناء لحظة الإطفاء لطرحها من الإشارة.',
        },
      },
      {
        step: 2,
        title: { fr: 'Extraction des composantes AC et DC', ar: 'استخلاص المركبتين المتغيرة والثابتة' },
        description: {
          fr: 'Isole le battement artériel (1–5 % du signal total).',
          ar: 'يعزل النبض الشرياني الذي يشكل نحو 1–5% فقط من الإشارة الكلية.',
        },
      },
      {
        step: 3,
        title: { fr: 'Calcul du ratio R et conversion SpO₂', ar: 'حساب النسبة R وتحويلها إلى SpO2' },
        description: {
          fr: 'R ≈ 0,4 correspond à ~100 % ; R ≈ 1,0 correspond à ~85 %.',
          ar: 'تُحوّل النسبة عبر جدول معايرة إلى نسبة مئوية دقيقة.',
        },
      },
      {
        step: 4,
        title: { fr: 'Affichage et alarme de désaturation', ar: 'العرض وإنذار هبوط الأكسجين' },
        description: {
          fr: 'Alarme typique en dessous de 92–94 % selon le protocole clinique.',
          ar: 'إطلاق تنبيه تلقائي عند انخفاض القيمة عن العتبة المحددة.',
        },
      },
    ],
    applications: [
      { fr: 'Dépistage immédiat de l’hypoxémie aux urgences, en réanimation et anesthésie.', ar: 'الكشف السريع عن نقص الأكسجة في الطوارئ والإنعاش والتخدير.' },
      { fr: 'Suivi respiratoire à domicile (BPCO, apnée du sommeil).', ar: 'المتابعة المنزلية لمرضى التنفس المزمن.' },
    ],
    advantages: [
      { fr: 'Rapide, continu, indolore et sans prélèvement sanguin.', ar: 'سريع، مستمر، غير مؤلم وبدون سحب دم.' },
      { fr: 'Compact et accessible dans tous les services cliniques.', ar: 'صغير الحجم ومتوفر في جميع الأقسام.' },
    ],
    limitations: [
      { fr: 'Ne distingue pas la carboxyhémoglobine (intoxication CO) de l’HbO₂.', ar: 'لا يميز بين الهيموغلوبين المؤكسج وأول أكسيد الكربون.' },
      { fr: 'Perturbé par le froid/vasoconstriction, le vernis à ongles foncé et les mouvements.', ar: 'يتأثر ببرودة الأطراف وطلاء الأظافر الداكن والحركة.' },
    ],
    safetyPrecautions: [
      { fr: 'Changer régulièrement de site capteur chez le nouveau-né pour éviter les brûlures/escarres.', ar: 'تغيير موضع الحساس دورياً لدى الرضع لتفادي الضغط أو الحرق.' },
      { fr: 'Toujours vérifier la cohérence de la courbe pléthysmographique.', ar: 'مطابقة انتظام المنحنى مع النبض الفعلي للمريض.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle annuel sur simulateur optique SpO₂', ar: 'اختبار سنوي بجهاز محاكاة بصري لـ SpO2' },
      preventive: [
        { fr: 'Nettoyer les fenêtres optiques LED/photodiode et inspecter le câble.', ar: 'تنظيف النوافذ الضوئية وفحص سلامة الكابل.' },
        { fr: 'Vérifier la précision (±2 % entre 70–100 %) sur testeur fonctionnel SpO₂.', ar: 'التأكد من دقة القراءة (±2%) بين 70 و100%.' },
      ],
      corrective: [
        { fr: 'Aucune courbe détectée : vérifier le fonctionnement des LED, le connecteur et la perfusion distale.', ar: 'غياب المنحنى: فحص إضاءة الثنائيات والموصل وتروية الإصبع.' },
      ],
    },
    summary: {
      fr: 'L’oxymètre de pouls calcule la SpO₂ à partir du rapport d’absorption pulsatile rouge/infrarouge. Un tracé pléthysmographique régulier est indispensable pour valider la lecture.',
      ar: 'يحسب مقياس التأكسج نسبة SpO2 من امتصاص الضوء الأحمر وتحت الأحمر النابض. ويؤكد انتظام المنحنى الضوئي موثوقية القراءة.',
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
    },
    shortTagline: {
      fr: 'Spectrophotomètre, centrifugeuse, microscope et analyseur d’hématologie.',
      ar: 'مقياس الطيف الضوئي، جهاز الطرد المركزي، المجهر ومحللات الدم.',
    },
    diagramKind: 'laboratory',
    definition: {
      fr: 'Les équipements de laboratoire médical regroupent les instruments d’analyse biologique in vitro (IVD) permettant la séparation, l’observation, la quantification optique/chimique et le comptage cellulaire des échantillons biologiques (sang, urine, sérum).',
      ar: 'تشمل معدات المختبر الطبي أجهزة التحليل المخبري لفصل وملاحظة وقياس مكونات العينات الحيوية مثل الدم والمصل والبول.',
    },
    operatingPrinciple: {
      fr: 'Trois piliers techniques dominent : (1) la centrifugation (force centrifuge relative RCF = 1,118·10⁻⁵·r·RPM²) sépare les phases par densité ; (2) la spectrophotométrie applique la loi de Beer-Lambert (A = ε·c·l) pour doser les analytes ; (3) l’hématologie combine impédance électrique (principe Coulter) et cytométrie optique pour compter et différencier les cellules.',
      ar: 'تقوم على ثلاثة مبادئ: الطرد المركزي لفصل المكونات حسب الكثافة، والقياس الطيفي (بير-لامبرت) لقياس التراكيز، ومبدأ كولتر بالمعاوقة لعدّ خلايا الدم.',
    },
    formula: {
      expression: 'A = ε · c · l   ·   RCF = 1,118 × 10⁻⁵ · r · RPM²',
      caption: {
        fr: 'Loi d’absorbance de Beer-Lambert et calcul de la force centrifuge relative (en g).',
        ar: 'قانون الامتصاص الضوئي وحساب قوة الطرد المركزي النسبية.',
      },
    },
    components: [
      {
        id: 'centrifuge',
        name: { fr: 'Centrifugeuse (rotor, moteur & verrouillage)', ar: 'جهاز الطرد المركزي (الدوار وقفل الأمان)' },
        role: {
          fr: 'Sépare sérum/plasma et culot cellulaire à haute vitesse avec détection de balourd.',
          ar: 'يفصل المصل أو البلازما عن الخلايا بسرعة عالية مع كاشف اختلال التوازن.',
        },
        hotspotX: 20,
        hotspotY: 48,
      },
      {
        id: 'spectro',
        name: { fr: 'Spectrophotomètre (lampe, monochromateur, cuve)', ar: 'مقياس الطيف الضوئي (مصدر ضوء وموحد طول موجي)' },
        role: {
          fr: 'Sélectionne une longueur d’onde précise pour quantifier glycémie, urée, enzymes et protéines.',
          ar: 'ينتقي طولاً موجياً محدداً لقياس السكر واليوريا والإنزيمات.',
        },
        hotspotX: 50,
        hotspotY: 32,
      },
      {
        id: 'microscope',
        name: { fr: 'Microscope optique (objectifs & condenseur)', ar: 'المجهر الضوئي (العدسات والمكثف)' },
        role: {
          fr: 'Permet l’observation morphologique des frottis sanguins, bactéries et parasites.',
          ar: 'يسمح بفحص شكل خلايا الدم والبكتيريا والطفيليات.',
        },
        hotspotX: 50,
        hotspotY: 70,
      },
      {
        id: 'hematology',
        name: { fr: 'Automate d’hématologie (cellule Coulter)', ar: 'محلل الدم الآلي (خلية كولتر)' },
        role: {
          fr: 'Compte globules rouges, blancs et plaquettes par variation d’impédance dans un micro-orifice.',
          ar: 'يعدّ كريات الدم الحمراء والبيضاء والصفائح عبر تغير المعاوقة الكهربائية.',
        },
        hotspotX: 80,
        hotspotY: 48,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Phase pré-analytique et centrifugation équilibrée', ar: 'التحضير والطرد المركزي المتوازن' },
        description: {
          fr: 'Identification du tube, équilibrage symétrique en masse du rotor et séparation du sérum.',
          ar: 'ترقيم العينات وموازنة الأنابيب بدقة قبل الفصل.',
        },
      },
      {
        step: 2,
        title: { fr: 'Calibration optique / blanc réactif', ar: 'المعايرة الضوئية (المحلول الشاهد)' },
        description: {
          fr: 'Mise à zéro de l’absorbance avant la mesure spectrophotométrique ou enzymatique.',
          ar: 'تصفير الامتصاص الضوئي قبل قياس العينات.',
        },
      },
      {
        step: 3,
        title: { fr: 'Analyse et contrôle qualité interne (CQI)', ar: 'التحليل وضبط الجودة الداخلي' },
        description: {
          fr: 'Passage quotidien de sérums de contrôle pour valider exactitude et répétabilité.',
          ar: 'تمرير عينات ضبط جودة يومية للتحقق من دقة النتائج.',
        },
      },
      {
        step: 4,
        title: { fr: 'Validation biologique et nettoyage fluidique', ar: 'المصادقة المخبرية وتنظيف الدارات' },
        description: {
          fr: 'Rinçage automatique des aiguilles et élimination sécurisée des effluents biologiques.',
          ar: 'غسل الإبر آلياً والتخلص الآمن من النفايات الحيوية.',
        },
      },
    ],
    applications: [
      { fr: 'Biochimie clinique (glycémie, bilan rénal, hépatique, lipidique).', ar: 'الكيمياء الحيوية (السكر، وظائف الكلى والكبد والدهون).' },
      { fr: 'Hématologie (numération formule sanguine NFS) et microbiologie.', ar: 'تحاليل الدم الشاملة والأحياء الدقيقة.' },
    ],
    advantages: [
      { fr: 'Automatisation élevée réduisant les erreurs humaines et le délai de rendu.', ar: 'أتمتة عالية تقلل الأخطاء البشرية وتسرّع صدور النتائج.' },
      { fr: 'Traçabilité métrologique compatible avec l’accréditation ISO 15189.', ar: 'تتبع معايري متوافق مع معايير الاعتماد المخبري.' },
    ],
    limitations: [
      { fr: 'Sensibilité à la qualité des réactifs, de l’eau purifiée et à la stabilité thermique.', ar: 'حساسية لجودة الكواشف ونقاء الماء واستقرار الحرارة.' },
      { fr: 'Risque biologique élevé imposant un confinement strict.', ar: 'مخاطر حيوية تتطلب إجراءات وقاية ومناولة صارمة.' },
    ],
    safetyPrecautions: [
      { fr: 'Port d’EPI (blouse, gants, lunettes) et manipulation des aérosols sous PSM si nécessaire.', ar: 'ارتداء معدات الوقاية الشخصية واستخدام خزانة السلامة البيولوجية.' },
      { fr: 'Équilibrage obligatoire des tubes dans la centrifugeuse avant fermeture du couvercle.', ar: 'التأكد المطلق من توازن الأنابيب في الطارد المركزي قبل التشغيل.' },
    ],
    maintenance: {
      interval: { fr: 'CQI quotidien · Calibration optique & mécanique semestrielle', ar: 'ضبط جودة يومي · معايرة كل 6 أشهر' },
      preventive: [
        { fr: 'Vérifier la vitesse réelle (tachymètre) et le verrouillage de couvercle des centrifugeuses.', ar: 'قياس السرعة الفعلية وفحص قفل الأمان في جهاز الطرد المركزي.' },
        { fr: 'Contrôler la justesse des longueurs d’onde, de la linéarité et la durée des lampes halogènes.', ar: 'فحص دقة الأطوال الموجية وكفاءة مصابيح القياس الطيفي.' },
        { fr: 'Nettoyer les optiques du microscope et purger les conduits d’aspiration d’hématologie.', ar: 'تنظيف عدسات المجهر ومسارات السحب في محلل الدم.' },
      ],
      corrective: [
        { fr: 'Bouchage micro-orifice Coulter : lancer un cycle de déprotéinisation et vérifier le vide.', ar: 'انسداد فتحة العد: تنفيذ دورة تنظيف إنزيمي وفحص الضغط السالب.' },
        { fr: 'Dérive d’absorbance : nettoyer la cuve optique ou remplacer la lampe source usagée.', ar: 'انحراف القراءة الطيفية: تنظيف الخلية أو استبدال المصباح.' },
      ],
    },
    summary: {
      fr: 'Les instruments de laboratoire associent mécanique de précision, optique spectrophotométrique et impédance cellulaire. Le contrôle qualité quotidien garantit des diagnostics fiables.',
      ar: 'تجمع أجهزة المختبر بين الميكانيك الدقيق والقياس الطيفي وعدّ الخلايا بالمعاوقة، مع دور محوري لضبط الجودة اليومي.',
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
    },
    shortTagline: {
      fr: 'Instrumentation chirurgicale, électrochirurgie haute fréquence et cycle de stérilisation.',
      ar: 'الأدوات الجراحية المعدنية، الجراحة الكهربائية عالية التردد والتعقيم.',
    },
    diagramKind: 'surgical',
    definition: {
      fr: 'Ce module couvre les instruments chirurgicaux manuels (acier inoxydable médical : bistouris, pinces, ciseaux, écarteurs) ainsi que les équipements électrochirurgicaux (bistouri électrique HF) et leur chaîne critique de retraitement et stérilisation par autoclave vapeur.',
      ar: 'تشمل الأدوات الجراحية اليدوية المصنوعة من الفولاذ المقاوم للصدأ، والمشرط الكهربائي عالي التردد، إضافة إلى سلسلة التعقيم بالبخار (الأوتوكلاف).',
    },
    operatingPrinciple: {
      fr: 'Le bistouri électrique génère un courant alternatif haute fréquence (> 300 kHz, typ. 400–500 kHz) afin d’éviter toute stimulation neuromusculaire (qui survient en basse fréquence). L’onde continue concentre la chaleur (effet Joule) pour sectionner les tissus (mode Coupe), tandis que l’onde modulée assure l’hémostase (Coagulation).',
      ar: 'يولد المشرط الكهربائي تياراً عالي التردد (> 300 كيلوهرتز) لتفادي تحفيز العضلات والأعصاب. تؤدي الموجة المستمرة إلى القطع الحراري، بينما تحقق الموجة المتقطعة التخثر وإيقاف النزف.',
    },
    formula: {
      expression: 'P = I² · R   ·   f > 300 kHz (sans stimulation neuromusculaire)',
      caption: {
        fr: 'Effet Joule localisé à la pointe de l’électrode active à haute fréquence.',
        ar: 'تأثير جول الحراري المركز عند طرف القطب الجراحي بتردد عالٍ وآمن عصبياً.',
      },
    },
    components: [
      {
        id: 'manual-inst',
        name: { fr: 'Instrumentation manuelle (acier 316L / titane)', ar: 'الأدوات اليدوية (فولاذ طبي / تيتانيوم)' },
        role: {
          fr: 'Coupe, hémostase, préhension et exposition ; résiste à la corrosion et à 134 °C.',
          ar: 'القطع والإمساك وكشف الحقل الجراحي ومقاومة التآكل والتعقيم.',
        },
        hotspotX: 18,
        hotspotY: 36,
      },
      {
        id: 'esu-gen',
        name: { fr: 'Générateur électrochirurgical HF (monopolaire/bipolaire)', ar: 'مولد الجراحة الكهربائية (أحادي / ثنائي القطب)' },
        role: {
          fr: 'Délivre des modes Coupe pure, Mixte et Coagulation avec surveillance REM de la plaque.',
          ar: 'يوفر أنماط القطع والتخثر مع مراقبة مستمرة للوحة العودة.',
        },
        hotspotX: 50,
        hotspotY: 42,
      },
      {
        id: 'return-pad',
        name: { fr: 'Plaque neutre patient (monopolaire)', ar: 'لوحة العودة الأرضية للمريض' },
        role: {
          fr: 'Offre une grande surface de contact pour dissiper la chaleur et éviter toute brûlure.',
          ar: 'توزع التيار على مساحة كبيرة لمنع حدوث حروق جلدية.',
        },
        hotspotX: 50,
        hotspotY: 74,
      },
      {
        id: 'autoclave-unit',
        name: { fr: 'Autoclave vapeur (stérilisation 134 °C)', ar: 'جهاز الأوتوكلاف (التعقيم البخاري)' },
        role: {
          fr: 'Élimine tous micro-organismes et spores par vapeur saturée sous pression (134 °C / 18 min).',
          ar: 'يقضي على جميع الميكروبات والأبواغ ببخار مشبع تحت الضغط.',
        },
        hotspotX: 82,
        hotspotY: 48,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Utilisation monopolaire ou bipolaire sécurisée', ar: 'الاستخدام الآمن أحادي أو ثنائي القطب' },
        description: {
          fr: 'En bipolaire, le courant circule uniquement entre les mors de la pince (sans plaque neutre).',
          ar: 'في ثنائي القطب يمر التيار بين طرفي الملقط فقط مما يزيد الأمان قرب الأعصاب.',
        },
      },
      {
        step: 2,
        title: { fr: 'Pré-désinfection et lavage ultrasons', ar: 'التنظيف الأولي والغسل بالموجات فوق الصوتية' },
        description: {
          fr: 'Élimine immédiatement les résidus organiques et le sang pour préserver les articulations.',
          ar: 'إزالة الدم والبقايا الحيوية فوراً لمنع الصدأ وتصلب المفاصل.',
        },
      },
      {
        step: 3,
        title: { fr: 'Inspection, lubrification et conditionnement', ar: 'الفحص والتشحيم والتغليف' },
        description: {
          fr: 'Contrôle d’alignement des ciseaux, intégrité des gaines isolantes et emballage stérile.',
          ar: 'فحص سلامة العزل الكهربائي للمقابض وحِدّة الشفرات قبل التغليف.',
        },
      },
      {
        step: 4,
        title: { fr: 'Stérilisation autoclave & traçabilité', ar: 'التعقيم بالأوتوكلاف والتتبع' },
        description: {
          fr: 'Vérification des indicateurs physiques, chimiques (Bowie-Dick) et biologiques.',
          ar: 'مراقبة مؤشرات الحرارة والضغط والاختبارات الكيميائية والبيولوجية.',
        },
      },
    ],
    applications: [
      { fr: 'Chirurgie générale, orthopédique, cardiovasculaire et neurochirurgie.', ar: 'الجراحة العامة والعظمية وجراحة القلب والأعصاب.' },
      { fr: 'Cœlioscopie mini-invasive et microchirurgie de précision.', ar: 'جراحة المنظار والجراحة المجهرية الدقيقة.' },
    ],
    advantages: [
      { fr: 'Hémostase rapide réduisant les pertes sanguines peropératoires.', ar: 'إيقاف سريع للنزيف مما يقلل فقدان الدم أثناء الجراحة.' },
      { fr: 'Instruments réutilisables durables lorsqu’ils sont bien entretenus.', ar: 'أدوات قابلة لإعادة الاستخدام بعمر طويل عند العناية الجيدة.' },
    ],
    limitations: [
      { fr: 'Risque de brûlure au site alternatif ou sur plaque neutre mal collée.', ar: 'خطر حروق كهربائية عند سوء تثبيت لوحة العودة.' },
      { fr: 'Détérioration progressive des isolants et affûtage lors de cycles répétés.', ar: 'تآكل تدريجي لطبقات العزل مع تكرار دورات التعقيم.' },
    ],
    safetyPrecautions: [
      { fr: 'Appliquer la plaque neutre sur un muscle sec, rasé et bien vascularisé près du site opératoire.', ar: 'تثبيت لوحة العودة على جلد جاف وسليم قرب موضع الجراحة.' },
      { fr: 'Éviter les antiseptiques alcooliques non séchés (risque d’inflammation au bloc).', ar: 'انتظار جفاف المعقمات الكحولية تماماً قبل استخدام المشرط الكهربائي.' },
    ],
    maintenance: {
      interval: { fr: 'Inspection à chaque cycle · Test annuel puissance HF & autoclave', ar: 'فحص في كل دورة تعقيم · معايرة سنوية للمولد والأوتوكلاف' },
      preventive: [
        { fr: 'Tester les puissances HF délivrées et l’alarme qualité de contact plaque neutre (REM).', ar: 'اختبار قدرة المشرط الكهربائي وإنذار جودة تلامس اللوحة.' },
        { fr: 'Réaliser le test Bowie-Dick quotidien sur l’autoclave vapeur et contrôler la pénétration vapeur.', ar: 'تنفيذ اختبار بوي-ديك اليومي للأوتوكلاف.' },
        { fr: 'Tester les gaines isolantes des instruments coelioscopiques au détecteur haute tension.', ar: 'فحص سلامة عزل أدوات المنظار.' },
      ],
      corrective: [
        { fr: 'Défaut plaque neutre persistant : remplacer le câble patient ou inspecter le connecteur REM.', ar: 'إنذار اللوحة المستمر: استبدال الكابل أو فحص القابس.' },
        { fr: 'Instruments tachés/oxydés : revoir la qualité d’eau déminéralisée du cycle de lavage.', ar: 'تصبغ الأدوات: فحص نقاء الماء المستخدم في الغسل والتعقيم.' },
      ],
    },
    summary: {
      fr: 'La sécurité au bloc opératoire repose sur la maîtrise des courants HF (> 300 kHz), la surveillance REM de la plaque neutre et une stérilisation autoclave rigoureusement traçable.',
      ar: 'تعتمد سلامة غرفة العمليات على التحكم في التيارات عالية التردد، ومراقبة لوحة العودة، وسلسلة تعقيم بخاري موثوقة ومراقبة.',
    },
  },
];
