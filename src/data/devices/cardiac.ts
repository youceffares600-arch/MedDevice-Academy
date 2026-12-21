import type { DeviceLesson } from '../../types/academy.ts';

export const CARDIAC_DEVICES: DeviceLesson[] = [
  {
    id: 'ecg',
    order: 1,
    code: 'BIO-01',
    category: 'cardiology',
    deviceType: 'diagnostic',
    difficulty: 'easy',
    durationMinutes: 25,
    standardRef: 'IEC 60601-2-25',
    title: {
      fr: 'Électrocardiographe (ECG)',
      ar: 'جهاز تخطيط القلب الكهربائي (ECG)',
    },
    shortTagline: {
      fr: 'Acquisition différentielle et analyse des potentiels électriques cardiaques (12 dérivations).',
      ar: 'التقاط تفاضلي وتحليل للجهود الكهربائية القلبية عبر 12 مسرى.',
    },
    imageUrl: '/src/assets/images/device_ecg_monitor_1797856614838.jpg',
    diagramKind: 'ecg',
    definition: {
      fr: 'L’électrocardiographe (ECG) est un dispositif médical de diagnostic qui capte, amplifie, filtre et enregistre l’activité électrique produite par la dépolarisation et la repolarisation du myocarde à travers des électrodes placées à la surface de la peau.',
      ar: 'جهاز تخطيط القلب الكهربائي هو أداة تشخيصية طبية تلتقط وتضخم وترشح وتسجل النشاط الكهربائي الناتج عن إزالة الاستقطاب وإعادة الاستقطاب في عضلة القلب عبر أقطاب موضوعة على سطح الجلد.',
    },
    operatingPrinciple: {
      fr: 'Le signal cardiaque de surface présente une très faible amplitude (0,5 à 5 mV) dans un environnement fortement bruité (interférences secteur 50/60 Hz, potentiels de polarisation d’électrode, artefacts musculaires EMG). L’appareil repose sur un amplificateur d’instrumentation à très haut CMRR (> 100 dB), une impédance d’entrée élevée (> 10 MΩ), une boucle de jambe droite (DRL) et un filtrage passe-bande diagnostique (0,05–150 Hz).',
      ar: 'تتميز الإشارة القلبية السطحية بسعة ضعيفة جداً (0.5 إلى 5 ميلي فولت) وسط ضوضاء عالية (تشويش الشبكة 50/60 هرتز، جهد استقطاب الأقطاب، وإشارات العضلات). يعتمد الجهاز على مكبر قياس تفاضلي بنسبة رفض وضع مشترك عالية (CMRR > 100 dB)، ومعاوقة دخل مرتفعة، ودارة الساق اليمنى (DRL)، وترشيح تمرير نطاقي بين 0.05 و150 هرتز.',
    },
    formula: {
      expression: 'CMRR (dB) = 20 · log₁₀(A_d / A_cm) ≥ 100 dB',
      caption: {
        fr: 'Rapport entre le gain différentiel (signal ECG) et le gain en mode commun (bruit secteur 50/60 Hz).',
        ar: 'النسبة بين الكسب التفاضلي (إشارة القلب) والكسب في الوضع المشترك (الضوضاء الكهربائية).',
      },
    },
    components: [
      {
        id: 'electrodes',
        name: { fr: 'Électrodes Ag/AgCl et câbles patient', ar: 'أقطاب Ag/AgCl وكابلات المريض' },
        role: {
          fr: 'Transduction ionique-électronique à faible potentiel de polarisation avec blindage contre le bruit capacitif.',
          ar: 'تحويل الإشارة الأيونية إلى إلكترونية بجهد استقطاب منخفض مع درع واقٍ من التشويش.',
        },
        spec: { fr: '10 câbles pour 12 dérivations standard', ar: '10 كابلات لتوليد 12 مسرى قياسياً' },
        hotspotX: 16,
        hotspotY: 48,
      },
      {
        id: 'protection',
        name: { fr: 'Circuit de protection & isolation CF', ar: 'دارة الحماية والعزل من الفئة CF' },
        role: {
          fr: 'Protège les étages d’entrée contre les chocs de défibrillation et limite le courant de fuite patient (< 10 µA).',
          ar: 'تحمي مراحل الإدخال من صدمات مزيل الرجفان وتحد من تيار التسرب للمريض لأقل من 10 ميكروأمبير.',
        },
        spec: { fr: 'Barrière optique / capacitive 4 kV', ar: 'حاجز عزل بصري / سعوي حتى 4 كيلوفولت' },
        hotspotX: 35,
        hotspotY: 48,
      },
      {
        id: 'amplifier',
        name: { fr: 'Amplificateur d’instrumentation & DRL', ar: 'مكبر القياس ودارة DRL' },
        role: {
          fr: 'Amplifie la différence de potentiel (gain ~1000) tout en rejetant le mode commun via la boucle Right Leg Drive.',
          ar: 'يكبر فرق الجهد (كسب ~1000) مع رفض التشويش المشترك عبر دارة قيادة الساق اليمنى.',
        },
        spec: { fr: 'Impédance d’entrée > 10 MΩ', ar: 'معاوقة دخل أعلى من 10 ميغاأوم' },
        hotspotX: 54,
        hotspotY: 36,
      },
      {
        id: 'filters',
        name: { fr: 'Filtres analogiques & CAN (ADC)', ar: 'المرشحات التماثلية والمحول التماثلي-الرقمي' },
        role: {
          fr: 'Supprime la dérive de ligne de base (< 0,05 Hz), le 50/60 Hz (filtre réjecteur) et numérise le signal à 500–1000 Hz.',
          ar: 'تزيل انجراف خط الأساس والتشويش الترددي 50/60 هرتز ثم تحول الإشارة إلى رقمية بتردد 500–1000 هرتز.',
        },
        spec: { fr: 'Résolution 16–24 bits', ar: 'دقة تحويل 16 إلى 24 بت' },
        hotspotX: 73,
        hotspotY: 48,
      },
      {
        id: 'display',
        name: { fr: 'Processeur, écran & imprimante thermique', ar: 'المعالج، الشاشة والطابعة الحرارية' },
        role: {
          fr: 'Calcule les 12 dérivations (DI–DIII, aVR/aVL/aVF, V1–V6), détecte l’onde R et imprime sur papier millimétré (25 mm/s).',
          ar: 'يحسب المساري الـ 12 ويكتشف موجة R ويعرض المخطط أو يطبعه على ورق متدرج بسرعة 25 ملم/ث.',
        },
        spec: { fr: 'Étalonnage standard 10 mm/mV', ar: 'معايرة قياسية 10 ملم/ميلي فولت' },
        hotspotX: 89,
        hotspotY: 48,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Préparation cutanée et pose des 10 électrodes', ar: 'تهيئة الجلد وتثبيت الأقطاب العشرة' },
        description: {
          fr: 'Les électrodes des membres (R, L, F, N) et précordiales (V1 à V6) sont placées après nettoyage cutané pour réduire l’impédance de contact.',
          ar: 'تُوضع أقطاب الأطراف والصدر (V1 إلى V6) بعد تنظيف الجلد لتقليل معاوقة التلامس.',
        },
      },
      {
        step: 2,
        title: { fr: 'Formation des dérivations bipolaires et unipolaires', ar: 'تشكيل المساري ثنائية وأحادية القطب' },
        description: {
          fr: 'Le réseau de résistances de Wilson génère la référence centrale (WCT) pour obtenir les 6 dérivations frontales et 6 précordiales.',
          ar: 'تُنشئ شبكة ويلسون نقطة مرجعية مركزية لتوليد 6 مسارٍ جبهية و6 مسارٍ صدرية.',
        },
      },
      {
        step: 3,
        title: { fr: 'Amplification différentielle et réjection du bruit', ar: 'التكبير التفاضلي ورفض الضوضاء' },
        description: {
          fr: 'Les potentiels millivolts sont portés au niveau volt tandis que la boucle DRL annule activement le bruit de mode commun.',
          ar: 'يتم رفع الجهود الضعيفة مع إلغاء الضوضاء المشتركة بشكل نشط عبر دارة DRL.',
        },
      },
      {
        step: 4,
        title: { fr: 'Numérisation et filtrage numérique', ar: 'الرقمنة والترشيح الرقمي' },
        description: {
          fr: 'Le signal est échantillonné (≥ 500 Hz) et traité pour extraire l’onde P, le complexe QRS, le segment ST et l’onde T.',
          ar: 'تُؤخذ عينات الإشارة وتُعالج لإبراز موجة P ومركب QRS ومقطع ST وموجة T بدقة.',
        },
      },
      {
        step: 5,
        title: { fr: 'Affichage, calcul de FC et archivage', ar: 'العرض، حساب النبض والأرشفة' },
        description: {
          fr: 'La fréquence cardiaque (bpm) est déduite de l’intervalle R-R et le tracé est imprimé ou exporté vers le dossier patient.',
          ar: 'يُحسب معدل النبض من الفترة R-R ويُطبع التخطيط أو يُحفظ في ملف المريض.',
        },
      },
    ],
    applications: [
      { fr: 'Dépistage des troubles du rythme (fibrillation auriculaire, bradycardie, tachycardie).', ar: 'كشف اضطرابات نظم القلب (الرجفان الأذيني، البطء، التسارع).' },
      { fr: 'Diagnostic de l’ischémie et de l’infarctus du myocarde (élévation/dépression ST).', ar: 'تشخيص نقص التروية واحتشاء عضلة القلب (تغيرات مقطع ST).' },
      { fr: 'Bilan préopératoire et suivi de la toxicité cardiaque médicamenteuse (QT long).', ar: 'الفحص قبل الجراحة ومتابعة تأثير الأدوية على فترة QT.' },
      { fr: 'Épreuves d’effort et télémétrie en cardiologie ambulatoire.', ar: 'اختبارات الجهد والمراقبة القلبية عن بُعد.' },
    ],
    advantages: [
      { fr: 'Examen totalement non invasif, indolore, rapide (< 5 min) et peu coûteux.', ar: 'فحص غير باضع تماماً، غير مؤلم، سريع (أقل من 5 دقائق) ومنخفض التكلفة.' },
      { fr: 'Haute résolution temporelle permettant l’analyse précise des conductions.', ar: 'دقة زمنية عالية تسمح بتحليل دقيق لمسارات التوصيل القلبي.' },
    ],
    limitations: [
      { fr: 'Sensible aux artefacts de mouvement, aux tremblements musculaires et au mauvais gel.', ar: 'حساس لتشويش الحركة وارتعاش العضلات وجفاف جل الأقطاب.' },
      { fr: 'Ne visualise pas directement l’anatomie des valves ou la contractilité mécanique.', ar: 'لا يُظهر مباشرة تشريح الصمامات أو قوة الانقباض الميكانيكي.' },
    ],
    safetyPrecautions: [
      { fr: 'Utiliser exclusivement des câbles patient intacts et classés type CF (protégés défibrillation).', ar: 'استخدام كابلات سليمة ومصنفة من الفئة CF المحمية من صدمات إزالة الرجفان.' },
      { fr: 'Éloigner les câbles d’alimentation secteur et vérifier l’équipotentialité de la prise de terre.', ar: 'إبعاد كابلات الطاقة الكهربائية والتأكد من سلامة التأريض.' },
      { fr: 'Ne jamais reconnecter un câble endommagé exposant des conducteurs nus.', ar: 'يُمنع استخدام أي كابل تالف أو ذي أسلاك مكشوفة.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle mensuel des câbles · Vérification métrologique annuelle', ar: 'فحص شهري للكابلات · معايرة سنوية' },
      preventive: [
        { fr: 'Nettoyer la tête d’impression thermique à l’alcool isopropylique et inspecter l’avance papier.', ar: 'تنظيف رأس الطباعة الحرارية بكحول الأيزوبروبيل وفحص سحب الورق.' },
        { fr: 'Tester le gain (1 mV → 10 mm), la vitesse (25 mm/s) et le CMRR sur simulateur patient.', ar: 'اختبار الكسب والسرعة ونسبة CMRR باستخدام محاكي إشارة مريض.' },
        { fr: 'Réaliser le test de sécurité électrique IEC 62353 (courants de fuite et continuité de terre).', ar: 'إجراء اختبار السلامة الكهربائية IEC 62353 (تيارات التسرب والتأريض).' },
      ],
      corrective: [
        { fr: 'Ligne plate sur une dérivation : remplacer le fil d’électrode ou contrôler la résistance de protection.', ar: 'خط مستوٍ في أحد المساري: استبدال سلك القطب أو فحص مقاومة الحماية.' },
        { fr: 'Parasites 50/60 Hz persistants : vérifier le contact de l’électrode N (RL), le filtre Notch et la terre.', ar: 'تشويش مستمر 50/60 هرتز: فحص قطب الساق اليمنى والمرشح والتأريض.' },
      ],
    },
    summary: {
      fr: 'L’ECG enregistre les potentiels électriques cardiaques (mV) grâce à une amplification différentielle isolée de type CF à très haut CMRR. Un bon contact cutané et un filtrage maîtrisé (0,05–150 Hz) sont indispensables à un tracé fiable.',
      ar: 'يسجل جهاز ECG الجهود الكهربائية القلبية الضعيفة عبر تكبير تفاضلي معزول (CF) بنسبة رفض تشويش عالية. جودة تلامس الأقطاب والترشيح الدقيق أساسان لتخطيط موثوق.',
    },
  },
  {
    id: 'monitor',
    order: 6,
    code: 'BIO-06',
    category: 'cardiology',
    deviceType: 'monitoring',
    difficulty: 'medium',
    durationMinutes: 25,
    standardRef: 'IEC 60601-2-49',
    title: {
      fr: 'Moniteur patient multiparamétrique',
      ar: 'جهاز مراقبة العلامات الحيوية متعدد المعلمات',
    },
    shortTagline: {
      fr: 'Surveillance continue en temps réel des constantes vitales (ECG, SpO2, NIBP, Resp, Temp, EtCO2).',
      ar: 'مراقبة مستمرة في الوقت الحقيقي للمؤشرات الحيوية الأساسية.',
    },
    diagramKind: 'monitor',
    definition: {
      fr: 'Le moniteur patient multiparamétrique est un système de surveillance continue qui agrège, traite et affiche simultanément plusieurs paramètres physiologiques vitaux (ECG, fréquence cardiaque, SpO2, pression artérielle non invasive ou invasive, fréquence respiratoire, température et parfois capnographie EtCO2) avec des alarmes visuelles et sonores.',
      ar: 'هو نظام مراقبة مستمرة يجمع ويعالج ويعرض في آنٍ واحد عدة مؤشرات فسيولوجية حيوية (ECG، النبض، الأكسجة SpO2، ضغط الدم، التنفس، الحرارة، وأحياناً ثاني أكسيد الكربون) مع إنذارات ضوئية وصوتية.',
    },
    operatingPrinciple: {
      fr: 'Chaque paramètre est acquis par un module électronique dédié et isolé électriquement du secteur. Une unité centrale coordonne la synchronisation des courbes, calcule les tendances numériques (toutes les minutes à 24 h) et compare chaque valeur aux seuils d’alarme hiérarchisés définis selon la norme IEC 60601-1-8 (priorité haute rouge, moyenne jaune, basse cyan).',
      ar: 'يتم التقاط كل مؤشر عبر وحدة إلكترونية مخصصة ومعزولة كهربائياً. تنسق وحدة المعالجة المركزية مزامنة المنحنيات وتحسب الاتجاهات الزمنية وتقارن القيم بحدود الإنذار المصنفة حسب المعيار IEC 60601-1-8.',
    },
    components: [
      {
        id: 'ecg-resp-mod',
        name: { fr: 'Module ECG & Respiration (impédance)', ar: 'وحدة ECG والتنفس بالمعاوقة' },
        role: {
          fr: 'Acquiert l’ECG 3/5 dérivations et mesure la fréquence respiratoire par variation d’impédance thoracique.',
          ar: 'تلتقط إشارة ECG وتقيس معدل التنفس عبر تغير معاوقة الصدر الكهربائية.',
        },
        spec: { fr: 'Courant porteur haute fréquence < 100 µA', ar: 'تيار قياس عالي التردد أقل من 100 ميكروأمبير' },
        hotspotX: 20,
        hotspotY: 32,
      },
      {
        id: 'spo2-mod',
        name: { fr: 'Module SpO2 & courbe pléthysmographique', ar: 'وحدة SpO2 ومنحنى النبض الضوئي' },
        role: {
          fr: 'Détermine la saturation artérielle fonctionnelle et l’indice de perfusion (PI).',
          ar: 'تحسب نسبة تشبع الأكسجين ومؤشر التروية الطرفية.',
        },
        spec: { fr: 'Double LED 660 nm / 940 nm', ar: 'ثنائيا ضوء 660 و940 نانومتر' },
        hotspotX: 20,
        hotspotY: 56,
      },
      {
        id: 'nibp-mod',
        name: { fr: 'Module NIBP (pompe & valve proportionnelle)', ar: 'وحدة ضغط الدم غير الباضع' },
        role: {
          fr: 'Gonfle le brassard pneumatique à intervalles programmables et mesure par oscillométrie.',
          ar: 'تنفخ الكفة تلقائياً وتقيس الضغط بالطريقة التذبذبية.',
        },
        spec: { fr: 'Sécurité surpression < 300 mmHg (adulte)', ar: 'حماية من فرط الضغط أقل من 300 ملم زئبق' },
        hotspotX: 20,
        hotspotY: 78,
      },
      {
        id: 'cpu-alarm',
        name: { fr: 'Unité centrale & gestionnaire d’alarmes', ar: 'وحدة المعالجة وإدارة الإنذارات' },
        role: {
          fr: 'Affiche courbes/tendances, déclenche les alarmes IEC 60601-1-8 et communique via réseau central (HL7).',
          ar: 'تعرض المنحنيات وتطلق الإنذارات المتدرجة وتتصل بمحطة المراقبة المركزية.',
        },
        spec: { fr: 'Autonomie batterie Li-ion ≥ 2 h', ar: 'بطارية احتياطية لمدة ساعتين على الأقل' },
        hotspotX: 60,
        hotspotY: 46,
      },
      {
        id: 'network',
        name: { fr: 'Interface centrale & batterie de secours', ar: 'واجهة الشبكة المركزية والبطارية' },
        role: {
          fr: 'Assure la continuité lors du transport intrahospitalier et l’envoi des données au poste infirmier.',
          ar: 'تضمن استمرارية المراقبة أثناء نقل المريض وإرسال البيانات لمحطة التمريض.',
        },
        hotspotX: 84,
        hotspotY: 66,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Connexion des capteurs selon le profil patient', ar: 'توصيل الحساسات حسب فئة المريض' },
        description: {
          fr: 'Sélectionner le mode Adulte, Pédiatrique ou Néonatal pour adapter automatiquement les limites de pression et d’alarme.',
          ar: 'اختيار وضع بالغ أو طفل أو حديث ولادة لضبط حدود الضغط والإنذارات تلقائياً.',
        },
      },
      {
        step: 2,
        title: { fr: 'Acquisition multicanale simultanée', ar: 'الالتقاط المتزامن لعدة قنوات' },
        description: {
          fr: 'Chaque module traite son signal isolé avant de transmettre les paquets numériques au bus interne.',
          ar: 'تعالج كل وحدة إشارتها المعزولة قبل إرسال البيانات الرقمية للمعالج الرئيسي.',
        },
      },
      {
        step: 3,
        title: { fr: 'Détection des arythmies et seuils critiques', ar: 'كشف اضطرابات النظم والعتبات الحرجة' },
        description: {
          fr: 'Les algorithmes surveillent l’asystolie, la FV/TV, la désaturation ou l’hypotension en continu.',
          ar: 'تراقب الخوارزميات توقف القلب أو هبوط الأكسجين أو الضغط بشكل متواصل.',
        },
      },
      {
        step: 4,
        title: { fr: 'Émission d’alarmes hiérarchisées', ar: 'إصدار إنذارات مصنفة حسب الأولوية' },
        description: {
          fr: 'Alarme rouge (haute priorité vitale), jaune (moyenne) ou cyan/bleue (technique : capteur débranché).',
          ar: 'إنذار أحمر (خطر حيوي عالٍ)، أصفر (متوسط)، أو سماوي (خلل تقني كفصل حساس).',
        },
      },
    ],
    applications: [
      { fr: 'Unités de soins intensifs (USI), réanimation et salles de réveil.', ar: 'وحدات العناية المركزة والإنعاش وغرف الإفاقة.' },
      { fr: 'Blocs opératoires pour le suivi anesthésique continu.', ar: 'غرف العمليات لمراقبة المريض أثناء التخدير.' },
      { fr: 'Services d’urgences et transport médicalisé inter-services.', ar: 'أقسام الطوارئ ونقل المرضى بين الأقسام.' },
    ],
    advantages: [
      { fr: 'Centralisation claire des constantes vitales avec tendances historiques.', ar: 'عرض موحد وواضح للمؤشرات الحيوية مع سجل اتجاهات زمنية.' },
      { fr: 'Détection précoce des détériorations cliniques grâce aux alarmes intelligentes.', ar: 'رصد مبكر لتدهور حالة المريض بفضل الإنذارات المتدرجة.' },
    ],
    limitations: [
      { fr: 'Risque de fatigue d’alarme si les seuils sont mal réglés.', ar: 'خطر إرهاق الإنذارات عند ضبط حدود غير مناسبة.' },
      { fr: 'Multiples câbles nécessitant une organisation soignée autour du lit.', ar: 'كثرة الكابلات تتطلب تنظيماً دقيقاً حول سرير المريض.' },
    ],
    safetyPrecautions: [
      { fr: 'Ne jamais désactiver définitivement les alarmes vitales en service clinique.', ar: 'عدم تعطيل الإنذارات الحيوية نهائياً أبداً أثناء الاستخدام السريري.' },
      { fr: 'Vérifier systématiquement le mode patient (Néonatal vs Adulte) avant une mesure NIBP.', ar: 'التحقق من وضع المريض (رضيع/بالغ) قبل قياس ضغط الدم لتفادي الإصابة.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle annuel de performance et batterie · Nettoyage entre patients', ar: 'فحص سنوي للأداء والبطارية · تعقيم بين المرضى' },
      preventive: [
        { fr: 'Tester les alarmes sonores et visuelles et vérifier la capacité de la batterie interne.', ar: 'اختبار الإنذارات الصوتية والضوئية والتحقق من كفاءة البطارية.' },
        { fr: 'Valider ECG, SpO2, NIBP et température avec un simulateur multiparamétrique.', ar: 'التحقق من دقة القنوات الأربع باستخدام جهاز محاكاة حيوي.' },
        { fr: 'Effectuer un test d’étanchéité pneumatique du circuit NIBP (< 6 mmHg/min).', ar: 'إجراء اختبار عدم تسرب الهواء في دارة ضغط الدم.' },
      ],
      corrective: [
        { fr: 'Erreur NIBP de fuite : inspecter le brassard, la tubulure rapide et les joints de l’électrovanne.', ar: 'خطأ تسرب الضغط: فحص الكفة والأنبوب وصمام الهواء.' },
        { fr: 'Autonomie réduite : remplacer la batterie Li-ion ou contrôler la carte de charge.', ar: 'انخفاض مدة البطارية: استبدال البطارية أو فحص دارة الشحن.' },
      ],
    },
    summary: {
      fr: 'Véritable tableau de bord clinique, le moniteur multiparamétrique réunit des modules isolés et des alarmes hiérarchisées (IEC 60601-1-8) pour une surveillance continue fiable.',
      ar: 'يمثل جهاز مراقبة العلامات الحيوية لوحة القيادة السريرية، حيث يجمع وحدات قياس معزولة وإنذارات مصنفة لضمان سلامة المريض على مدار الساعة.',
    },
  },
  {
    id: 'defibrillator',
    order: 7,
    code: 'BIO-07',
    category: 'cardiology',
    deviceType: 'therapeutic',
    difficulty: 'medium',
    durationMinutes: 25,
    standardRef: 'IEC 60601-2-4',
    title: {
      fr: 'Défibrillateur cardiaque',
      ar: 'جهاز إزالة الرجفان القلبي',
    },
    shortTagline: {
      fr: 'Délivrance d’un choc électrique biphasique contrôlé pour restaurer un rythme sinusal.',
      ar: 'إطلاق صدمة كهربائية ثنائية الطور مضبوطة لاستعادة نظم القلب الطبيعي.',
    },
    diagramKind: 'defibrillator',
    definition: {
      fr: 'Le défibrillateur est un appareil thérapeutique d’urgence destiné à délivrer une impulsion électrique brève et de haute énergie (en joules) à travers le thorax afin de dépolariser simultanément la masse myocardique et interrompre une fibrillation ventriculaire (FV) ou une tachycardie ventriculaire (TV) sans pouls.',
      ar: 'جهاز علاجي طارئ يطلق نبضة كهربائية قصيرة وعالية الطاقة (بالجول) عبر الصدر لإزالة استقطاب خلايا عضلة القلب في لحظة واحدة وإيقاف الرجفان البطيني أو التسارع البطيني الخطير.',
    },
    operatingPrinciple: {
      fr: 'Un convertisseur élévateur charge un condensateur haute tension (jusqu’à ~2 000 V) à partir de la batterie ou du secteur. Lors de la décharge, un pont en H (IGBT) façonne une onde biphasique tronquée exponentielle (BTE) compensant l’impédance thoracique du patient (25–175 Ω) pour maximiser l’efficacité tout en réduisant les lésions myocardiques.',
      ar: 'يقوم محول رافع للجهد بشحن مكثف عالي الجهد (حتى قرابة 2000 فولت). وعند التفريغ، تشكل قنطرة إلكترونية موجة ثنائية الطور تعوض معاوقة صدر المريض (25–175 أوم) لتحقيق أعلى فعالية بأقل ضرر للعضلة.',
    },
    formula: {
      expression: 'E = ½ · C · V²   (120–200 J biphasique)',
      caption: {
        fr: 'Énergie stockée dans le condensateur haute tension avant la délivrance du choc.',
        ar: 'الطاقة المخزنة داخل المكثف عالي الجهد قبل إطلاق الصدمة الكهربائية.',
      },
    },
    components: [
      {
        id: 'battery',
        name: { fr: 'Batterie haute décharge & alimentation', ar: 'بطارية التفريغ العالي ومصدر الطاقة' },
        role: {
          fr: 'Permet la charge rapide du condensateur (< 5 s à 200 J) même en intervention extrahospitalière.',
          ar: 'تسمح بشحن سريع للمكثف (أقل من 5 ثوانٍ) حتى خارج المستشفى.',
        },
        hotspotX: 18,
        hotspotY: 66,
      },
      {
        id: 'hv-cap',
        name: { fr: 'Chargeur HT & condensateur de stockage', ar: 'الشاحن عالي الجهد ومكثف التخزين' },
        role: {
          fr: 'Accumule l’énergie sélectionnée (en joules) sous haute tension continue isolée.',
          ar: 'يخزن الطاقة المحددة بالجول عند جهد مستمر مرتفع ومعزول.',
        },
        spec: { fr: 'Temps de charge < 5 s à 200 J', ar: 'زمن الشحن أقل من 5 ثوانٍ عند 200 جول' },
        hotspotX: 44,
        hotspotY: 42,
      },
      {
        id: 'h-bridge',
        name: { fr: 'Pont en H (mise en forme biphasique)', ar: 'قنطرة H لتشكيل الموجة ثنائية الطور' },
        role: {
          fr: 'Inverse la polarité en cours d’impulsion et ajuste la durée selon l’impédance mesurée.',
          ar: 'تعكس القطبية أثناء النبضة وتضبط الزمن حسب معاوقة الصدر المقاسة.',
        },
        hotspotX: 64,
        hotspotY: 42,
      },
      {
        id: 'sync-ecg',
        name: { fr: 'Module d’analyse ECG & mode synchrone', ar: 'وحدة تحليل ECG والتزامن' },
        role: {
          fr: 'Détecte l’onde R pour la cardioversion synchrone ou analyse automatiquement en mode DSA/AED.',
          ar: 'ترصد موجة R لتقويم النظم المتزامن أو تحلل تلقائياً في وضع مزيل الرجفان الآلي.',
        },
        hotspotX: 44,
        hotspotY: 70,
      },
      {
        id: 'paddles',
        name: { fr: 'Électrodes / palettes (Sternum–Apex)', ar: 'الأقطاب أو المجاديف (القص–القمة)' },
        role: {
          fr: 'Délivrent le choc à faible résistance de contact et mesurent l’impédance transthoracique.',
          ar: 'توصل الصدمة بمقاومة تلامس منخفضة وتقيس المعاوقة عبر الصدر.',
        },
        hotspotX: 84,
        hotspotY: 50,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Diagnostic du rythme (choquable ou non)', ar: 'تحليل النظم (قابل للصدمة أم لا)' },
        description: {
          fr: 'L’opérateur ou l’algorithme DSA identifie une fibrillation ventriculaire ou une tachycardie ventriculaire sans pouls.',
          ar: 'يحدد الطبيب أو الخوارزمية وجود رجفان بطيني أو تسارع بطيني بدون نبض.',
        },
      },
      {
        step: 2,
        title: { fr: 'Sélection de l’énergie et charge du condensateur', ar: 'اختيار الطاقة وشحن المكثف' },
        description: {
          fr: 'Réglage typique entre 120 et 200 J en biphasique (2 à 4 J/kg en pédiatrie).',
          ar: 'ضبط الطاقة عادة بين 120 و200 جول (2 إلى 4 جول/كغ للأطفال).',
        },
      },
      {
        step: 3,
        title: { fr: 'Contrôle de sécurité autour du patient', ar: 'التحقق من أمان المحيط' },
        description: {
          fr: 'Vérifier que personne ne touche le patient, le lit métallique ou un masque à oxygène ouvert.',
          ar: 'التأكد من ابتعاد الجميع عن المريض والسرير ومصدر الأكسجين المفتوح.',
        },
      },
      {
        step: 4,
        title: { fr: 'Décharge biphasique contrôlée', ar: 'التفريغ الكهربائي ثنائي الطور' },
        description: {
          fr: 'En cardioversion synchrone, l’appareil attend la détection de l’onde R pour éviter la phase vulnérable (onde T).',
          ar: 'في التقويم المتزامن ينتظر الجهاز موجة R لتفادي الموجة T الحرجة.',
        },
      },
    ],
    applications: [
      { fr: 'Réanimation de l’arrêt cardiaque (fibrillation ventriculaire / TV sans pouls).', ar: 'إنعاش السكتة القلبية (الرجفان البطيني والتسارع البطيني).' },
      { fr: 'Cardioversion électrique synchrone (fibrillation auriculaire, flutter).', ar: 'تقويم النظم المتزامن (الرجفان الأذيني والرفرفة الأذينية).' },
      { fr: 'Stimulation cardiaque externe transcutanée (pacing) sur modèles avancés.', ar: 'تحفيز القلب الخارجي المؤقت في الأجهزة المتقدمة.' },
    ],
    advantages: [
      { fr: 'Onde biphasique plus efficace à plus faible énergie (moins de brûlures cutanées).', ar: 'الموجة ثنائية الطور أكثر فعالية بطاقة أقل وتقليل خطر الحروق.' },
      { fr: 'Autotests quotidiens automatiques assurant la disponibilité immédiate en urgence.', ar: 'اختبارات ذاتية يومية تضمن جاهزية الجهاز في حالات الطوارئ.' },
    ],
    limitations: [
      { fr: 'Inefficace sur l’asystolie et l’activité électrique sans pouls (AESP).', ar: 'غير فعال في حالة التوقف الكامل (Asystolie) أو النشاط الكهربائي بدون نبض.' },
      { fr: 'Dégradation rapide des électrodes jetables après la date de péremption.', ar: 'تلف جل الأقطاب اللاصقة بعد انتهاء الصلاحية.' },
    ],
    safetyPrecautions: [
      { fr: 'Écarter toute source d’oxygène libre à plus d’un mètre pour éviter le risque d’incendie.', ar: 'إبعاد مصادر الأكسجين الحر لتفادي خطر الاشتعال أثناء التفريغ.' },
      { fr: 'Sécher le thorax du patient et éloigner tout objet conducteur avant le choc.', ar: 'تجفيف صدر المريض وإزالة أي جسم ناقل قبل إطلاق الصدمة.' },
      { fr: 'Décharger en interne le condensateur si le choc n’est finalement pas administré.', ar: 'تفريغ المكثف داخلياً إذا لم تُنفذ الصدمة.' },
    ],
    maintenance: {
      interval: { fr: 'Vérification visuelle quotidienne · Test d’énergie semestriel', ar: 'فحص ظاهري يومي · قياس طاقة كل 6 أشهر' },
      preventive: [
        { fr: 'Contrôler les dates de péremption des patchs multifonctions et du papier d’enregistrement.', ar: 'فحص تاريخ صلاحية الأقطاب اللاصقة والورق الحراري.' },
        { fr: 'Mesurer l’énergie réellement délivrée sur analyseur de défibrillateur (charge 50 Ω, tolérance ±15 %).', ar: 'قياس الطاقة الفعلية على جهاز فحص مزيل الرجفان عند حمل 50 أوم (±15%).' },
        { fr: 'Vérifier le temps de charge et le décalage de synchronisation sur onde R (< 60 ms).', ar: 'فحص زمن الشحن ودقة التزامن مع موجة R (أقل من 60 ميلي ثانية).' },
      ],
      corrective: [
        { fr: 'Échec d’autotest énergie basse : contrôler la batterie, les relais haute tension ou le condensateur.', ar: 'فشل اختبار الطاقة: فحص البطارية ومرحلات الجهد العالي والمكثف.' },
        { fr: 'Impédance élevée affichée : nettoyer les palettes ou remplacer le câble patient.', ar: 'ارتفاع المعاوقة: تنظيف المجاديف أو استبدال الكابل.' },
      ],
    },
    summary: {
      fr: 'Le défibrillateur biphasique stocke et délivre une énergie contrôlée (120–200 J) adaptée à l’impédance du patient. La précision de la synchronisation sur l’onde R et la disponibilité de la batterie sont vitales.',
      ar: 'يخزن مزيل الرجفان طاقة كهربائية ويفرغها كموجة ثنائية الطور تتكيف مع معاوقة الصدر. جاهزية البطارية ودقة التزامن على موجة R عاملان حاسمان لإنقاذ الحياة.',
    },
  },
];
