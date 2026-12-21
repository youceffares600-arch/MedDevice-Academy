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
      en: 'Electrocardiograph (ECG)',
    },
    shortTagline: {
      fr: 'Acquisition différentielle et analyse des potentiels électriques cardiaques (12 dérivations).',
      ar: 'التقاط تفاضلي وتحليل للجهود الكهربائية القلبية عبر 12 مسرى.',
      en: 'Differential acquisition and analysis of cardiac electrical potentials (12 leads).',
    },
    imageUrl: '/src/assets/images/device_ecg_monitor_1797856614838.jpg',
    diagramKind: 'ecg',
    definition: {
      fr: 'L’électrocardiographe (ECG) est un dispositif médical de diagnostic qui capte, amplifie, filtre et enregistre l’activité électrique produite par la dépolarisation et la repolarisation du myocarde à travers des électrodes placées à la surface de la peau.',
      ar: 'جهاز تخطيط القلب الكهربائي هو أداة تشخيصية طبية تلتقط وتضخم وترشح وتسجل النشاط الكهربائي الناتج عن إزالة الاستقطاب وإعادة الاستقطاب في عضلة القلب عبر أقطاب موضوعة على سطح الجلد.',
      en: 'The electrocardiograph (ECG) is a diagnostic medical device that captures, amplifies, filters, and records the electrical activity produced by myocardial depolarization and repolarization through surface skin electrodes.',
    },
    operatingPrinciple: {
      fr: 'Le signal cardiaque de surface présente une très faible amplitude (0,5 à 5 mV) dans un environnement fortement bruité (interférences secteur 50/60 Hz, potentiels de polarisation d’électrode, artefacts musculaires EMG). L’appareil repose sur un amplificateur d’instrumentation à très haut CMRR (> 100 dB), une impédance d’entrée élevée (> 10 MΩ), une boucle de jambe droite (DRL) et un filtrage passe-bande diagnostique (0,05–150 Hz).',
      ar: 'تتميز الإشارة القلبية السطحية بسعة ضعيفة جداً (0.5 إلى 5 ميلي فولت) وسط ضوضاء عالية (تشويش الشبكة 50/60 هرتز، جهد استقطاب الأقطاب، وإشارات العضلات). يعتمد الجهاز على مكبر قياس تفاضلي بنسبة رفض وضع مشترك عالية (CMRR > 100 dB)، ومعاوقة دخل مرتفعة، ودارة الساق اليمنى (DRL)، وترشيح تمرير نطاقي بين 0.05 و150 هرتز.',
      en: 'The surface cardiac signal has very low amplitude (0.5–5 mV) inside a noisy environment (50/60 Hz powerline interference, electrode polarization offsets, EMG muscle artifacts). The device relies on a high-CMRR instrumentation amplifier (> 100 dB), high input impedance (> 10 MΩ), a Right Leg Drive (DRL) loop, and diagnostic bandpass filtering (0.05–150 Hz).',
    },
    formula: {
      expression: 'CMRR (dB) = 20 · log₁₀(A_d / A_cm) ≥ 100 dB',
      caption: {
        fr: 'Rapport entre le gain différentiel (signal ECG) et le gain en mode commun (bruit secteur 50/60 Hz).',
        ar: 'النسبة بين الكسب التفاضلي (إشارة القلب) والكسب في الوضع المشترك (الضوضاء الكهربائية).',
        en: 'Ratio between differential gain (ECG signal) and common-mode gain (50/60 Hz interference).',
      },
    },
    components: [
      {
        id: 'electrodes',
        name: { fr: 'Électrodes Ag/AgCl et câbles patient', ar: 'أقطاب Ag/AgCl وكابلات المريض', en: 'Ag/AgCl electrodes & patient cables' },
        role: {
          fr: 'Transduction ionique-électronique à faible potentiel de polarisation avec blindage contre le bruit capacitif.',
          ar: 'تحويل الإشارة الأيونية إلى إلكترونية بجهد استقطاب منخفض مع درع واقٍ من التشويش.',
          en: 'Ionic-to-electronic transduction with low polarization offset and shielding against capacitive noise.',
        },
        spec: { fr: '10 câbles pour 12 dérivations standard', ar: '10 كابلات لتوليد 12 مسرى قياسياً', en: '10 lead wires for 12 standard leads' },
        hotspotX: 16,
        hotspotY: 48,
      },
      {
        id: 'protection',
        name: { fr: 'Circuit de protection & isolation CF', ar: 'دارة الحماية والعزل من الفئة CF', en: 'Protection circuit & Type CF isolation' },
        role: {
          fr: 'Protège les étages d’entrée contre les chocs de défibrillation et limite le courant de fuite patient (< 10 µA).',
          ar: 'تحمي مراحل الإدخال من صدمات مزيل الرجفان وتحد من تيار التسرب للمريض لأقل من 10 ميكروأمبير.',
          en: 'Protects input stages against defibrillation pulses and limits patient leakage current (< 10 µA).',
        },
        spec: { fr: 'Barrière optique / capacitive 4 kV', ar: 'حاجز عزل بصري / سعوي حتى 4 كيلوفولت', en: '4 kV optical/capacitive barrier' },
        hotspotX: 35,
        hotspotY: 48,
      },
      {
        id: 'amplifier',
        name: { fr: 'Amplificateur d’instrumentation & DRL', ar: 'مكبر القياس ودارة DRL', en: 'Instrumentation amplifier & DRL' },
        role: {
          fr: 'Amplifie la différence de potentiel (gain ~1000) tout en rejetant le mode commun via la boucle Right Leg Drive.',
          ar: 'يكبر فرق الجهد (كسب ~1000) مع رفض التشويش المشترك عبر دارة قيادة الساق اليمنى.',
          en: 'Amplifies the potential difference (gain ~1000) while suppressing common-mode noise via Right Leg Drive.',
        },
        spec: { fr: 'Impédance d’entrée > 10 MΩ', ar: 'معاوقة دخل أعلى من 10 ميغاأوم', en: 'Input impedance > 10 MΩ' },
        hotspotX: 54,
        hotspotY: 36,
      },
      {
        id: 'filters',
        name: { fr: 'Filtres analogiques & CAN (ADC)', ar: 'المرشحات التماثلية والمحول التماثلي-الرقمي', en: 'Analog filters & ADC' },
        role: {
          fr: 'Supprime la dérive de ligne de base (< 0,05 Hz), le 50/60 Hz (filtre réjecteur) et numérise le signal à 500–1000 Hz.',
          ar: 'تزيل انجراف خط الأساس والتشويش الترددي 50/60 هرتز ثم تحول الإشارة إلى رقمية بتردد 500–1000 هرتز.',
          en: 'Removes baseline wander (< 0.05 Hz) and 50/60 Hz interference, then digitizes at 500–1000 Hz.',
        },
        spec: { fr: 'Résolution 16–24 bits', ar: 'دقة تحويل 16 إلى 24 بت', en: '16–24 bit resolution' },
        hotspotX: 73,
        hotspotY: 48,
      },
      {
        id: 'display',
        name: { fr: 'Processeur, écran & imprimante thermique', ar: 'المعالج، الشاشة والطابعة الحرارية', en: 'Processor, display & thermal printer' },
        role: {
          fr: 'Calcule les 12 dérivations (DI–DIII, aVR/aVL/aVF, V1–V6), détecte l’onde R et imprime sur papier millimétré (25 mm/s).',
          ar: 'يحسب المساري الـ 12 ويكتشف موجة R ويعرض المخطط أو يطبعه على ورق متدرج بسرعة 25 ملم/ث.',
          en: 'Computes the 12 leads, detects R-waves, and prints waveforms on calibrated grid paper (25 mm/s).',
        },
        spec: { fr: 'Étalonnage standard 10 mm/mV', ar: 'معايرة قياسية 10 ملم/ميلي فولت', en: 'Standard calibration 10 mm/mV' },
        hotspotX: 89,
        hotspotY: 48,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Préparation cutanée et pose des 10 électrodes', ar: 'تهيئة الجلد وتثبيت الأقطاب العشرة', en: 'Skin preparation & placement of 10 electrodes' },
        description: {
          fr: 'Les électrodes des membres (R, L, F, N) et précordiales (V1 à V6) sont placées après nettoyage cutané pour réduire l’impédance de contact.',
          ar: 'تُوضع أقطاب الأطراف والصدر (V1 إلى V6) بعد تنظيف الجلد لتقليل معاوقة التلامس.',
          en: 'Limb electrodes (R, L, F, N) and precordial leads (V1–V6) are positioned after skin prep to lower contact impedance.',
        },
      },
      {
        step: 2,
        title: { fr: 'Formation des dérivations bipolaires et unipolaires', ar: 'تشكيل المساري ثنائية وأحادية القطب', en: 'Formation of bipolar & unipolar leads' },
        description: {
          fr: 'Le réseau de résistances de Wilson génère la référence centrale (WCT) pour obtenir les 6 dérivations frontales et 6 précordiales.',
          ar: 'تُنشئ شبكة ويلسون نقطة مرجعية مركزية لتوليد 6 مسارٍ جبهية و6 مسارٍ صدرية.',
          en: 'Wilson’s central terminal resistor network generates the reference point to derive 6 limb and 6 chest leads.',
        },
      },
      {
        step: 3,
        title: { fr: 'Amplification différentielle et réjection du bruit', ar: 'التكبير التفاضلي ورفض الضوضاء', en: 'Differential amplification & noise rejection' },
        description: {
          fr: 'Les potentiels millivolts sont portés au niveau volt tandis que la boucle DRL annule activement le bruit de mode commun.',
          ar: 'يتم رفع الجهود الضعيفة مع إلغاء الضوضاء المشتركة بشكل نشط عبر دارة DRL.',
          en: 'Millivolt signals are boosted to volt levels while the DRL loop actively cancels common-mode powerline noise.',
        },
      },
      {
        step: 4,
        title: { fr: 'Numérisation et filtrage numérique', ar: 'الرقمنة والترشيح الرقمي', en: 'Digitization & digital filtering' },
        description: {
          fr: 'Le signal est échantillonné (≥ 500 Hz) et traité pour extraire l’onde P, le complexe QRS, le segment ST et l’onde T.',
          ar: 'تُؤخذ عينات الإشارة وتُعالج لإبراز موجة P ومركب QRS ومقطع ST وموجة T بدقة.',
          en: 'The signal is sampled (≥ 500 Hz) and processed to preserve the P wave, QRS complex, ST segment, and T wave.',
        },
      },
      {
        step: 5,
        title: { fr: 'Affichage, calcul de FC et archivage', ar: 'العرض، حساب النبض والأرشفة', en: 'Display, heart rate calculation & archiving' },
        description: {
          fr: 'La fréquence cardiaque (bpm) est déduite de l’intervalle R-R et le tracé est imprimé ou exporté vers le dossier patient.',
          ar: 'يُحسب معدل النبض من الفترة R-R ويُطبع التخطيط أو يُحفظ في ملف المريض.',
          en: 'Heart rate (bpm) is derived from the R-R interval and the trace is printed or archived in the patient record.',
        },
      },
    ],
    applications: [
      { fr: 'Dépistage des troubles du rythme (fibrillation auriculaire, bradycardie, tachycardie).', ar: 'كشف اضطرابات نظم القلب (الرجفان الأذيني، البطء، التسارع).', en: 'Detection of cardiac arrhythmias (atrial fibrillation, bradycardia, tachycardia).' },
      { fr: 'Diagnostic de l’ischémie et de l’infarctus du myocarde (élévation/dépression ST).', ar: 'تشخيص نقص التروية واحتشاء عضلة القلب (تغيرات مقطع ST).', en: 'Diagnosis of myocardial ischemia and infarction (ST elevation/depression).' },
      { fr: 'Bilan préopératoire et suivi de la toxicité cardiaque médicamenteuse (QT long).', ar: 'الفحص قبل الجراحة ومتابعة تأثير الأدوية على فترة QT.', en: 'Pre-operative screening and monitoring drug-induced QT prolongation.' },
      { fr: 'Épreuves d’effort et télémétrie en cardiologie ambulatoire.', ar: 'اختبارات الجهد والمراقبة القلبية عن بُعد.', en: 'Cardiac stress testing and ambulatory telemetry monitoring.' },
    ],
    advantages: [
      { fr: 'Examen totalement non invasif, indolore, rapide (< 5 min) et peu coûteux.', ar: 'فحص غير باضع تماماً، غير مؤلم، سريع (أقل من 5 دقائق) ومنخفض التكلفة.', en: 'Completely non-invasive, painless, fast (< 5 min), and cost-effective.' },
      { fr: 'Haute résolution temporelle permettant l’analyse précise des conductions.', ar: 'دقة زمنية عالية تسمح بتحليل دقيق لمسارات التوصيل القلبي.', en: 'High temporal resolution for precise cardiac conduction analysis.' },
    ],
    limitations: [
      { fr: 'Sensible aux artefacts de mouvement, aux tremblements musculaires et au mauvais gel.', ar: 'حساس لتشويش الحركة وارتعاش العضلات وجفاف جل الأقطاب.', en: 'Sensitive to motion artifacts, muscle tremor, and dried electrode gel.' },
      { fr: 'Ne visualise pas directement l’anatomie des valves ou la contractilité mécanique.', ar: 'لا يُظهر مباشرة تشريح الصمامات أو قوة الانقباض الميكانيكي.', en: 'Does not directly visualize heart valve anatomy or mechanical pumping.' },
    ],
    safetyPrecautions: [
      { fr: 'Utiliser exclusivement des câbles patient intacts et classés type CF (protégés défibrillation).', ar: 'استخدام كابلات سليمة ومصنفة من الفئة CF المحمية من صدمات إزالة الرجفان.', en: 'Use only intact Type CF defibrillator-proof patient cables.' },
      { fr: 'Éloigner les câbles d’alimentation secteur et vérifier l’équipotentialité de la prise de terre.', ar: 'إبعاد كابلات الطاقة الكهربائية والتأكد من سلامة التأريض.', en: 'Keep mains power cords separated and verify proper protective earthing.' },
      { fr: 'Ne jamais reconnecter un câble endommagé exposant des conducteurs nus.', ar: 'يُمنع استخدام أي كابل تالف أو ذي أسلاك مكشوفة.', en: 'Never use damaged cables with exposed conductors.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle mensuel des câbles · Vérification métrologique annuelle', ar: 'فحص شهري للكابلات · معايرة سنوية', en: 'Monthly cable inspection · Annual metrology check' },
      preventive: [
        { fr: 'Nettoyer la tête d’impression thermique à l’alcool isopropylique et inspecter l’avance papier.', ar: 'تنظيف رأس الطباعة الحرارية بكحول الأيزوبروبيل وفحص سحب الورق.', en: 'Clean the thermal printhead with isopropyl alcohol and check paper feed.' },
        { fr: 'Tester le gain (1 mV → 10 mm), la vitesse (25 mm/s) et le CMRR sur simulateur patient.', ar: 'اختبار الكسب والسرعة ونسبة CMRR باستخدام محاكي إشارة مريض.', en: 'Verify gain (1 mV → 10 mm), speed (25 mm/s), and CMRR with a patient simulator.' },
        { fr: 'Réaliser le test de sécurité électrique IEC 62353 (courants de fuite et continuité de terre).', ar: 'إجراء اختبار السلامة الكهربائية IEC 62353 (تيارات التسرب والتأريض).', en: 'Perform IEC 62353 electrical safety testing (leakage currents and ground continuity).' },
      ],
      corrective: [
        { fr: 'Ligne plate sur une dérivation : remplacer le fil d’électrode ou contrôler la résistance de protection.', ar: 'خط مستوٍ في أحد المساري: استبدال سلك القطب أو فحص مقاومة الحماية.', en: 'Flat line on one lead: replace the lead wire or check the protection resistor.' },
        { fr: 'Parasites 50/60 Hz persistants : vérifier le contact de l’électrode N (RL), le filtre Notch et la terre.', ar: 'تشويش مستمر 50/60 هرتز: فحص قطب الساق اليمنى والمرشح والتأريض.', en: 'Persistent 50/60 Hz noise: inspect RL (N) electrode contact, notch filter, and earth.' },
      ],
    },
    summary: {
      fr: 'L’ECG enregistre les potentiels électriques cardiaques (mV) grâce à une amplification différentielle isolée de type CF à très haut CMRR. Un bon contact cutané et un filtrage maîtrisé (0,05–150 Hz) sont indispensables à un tracé fiable.',
      ar: 'يسجل جهاز ECG الجهود الكهربائية القلبية الضعيفة عبر تكبير تفاضلي معزول (CF) بنسبة رفض تشويش عالية. جودة تلامس الأقطاب والترشيح الدقيق أساسان لتخطيط موثوق.',
      en: 'The ECG records millivolt cardiac potentials using high-CMRR, Type CF isolated differential amplification. Proper skin preparation and 0.05–150 Hz filtering are essential for diagnostic reliability.',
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
      en: 'Multiparameter Patient Monitor',
    },
    shortTagline: {
      fr: 'Surveillance continue en temps réel des constantes vitales (ECG, SpO2, NIBP, Resp, Temp, EtCO2).',
      ar: 'مراقبة مستمرة في الوقت الحقيقي للمؤشرات الحيوية الأساسية.',
      en: 'Continuous real-time tracking of vital signs (ECG, SpO2, NIBP, Resp, Temp, EtCO2).',
    },
    diagramKind: 'monitor',
    definition: {
      fr: 'Le moniteur patient multiparamétrique est un système de surveillance continue qui agrège, traite et affiche simultanément plusieurs paramètres physiologiques vitaux (ECG, fréquence cardiaque, SpO2, pression artérielle non invasive ou invasive, fréquence respiratoire, température et parfois capnographie EtCO2) avec des alarmes visuelles et sonores.',
      ar: 'هو نظام مراقبة مستمرة يجمع ويعالج ويعرض في آنٍ واحد عدة مؤشرات فسيولوجية حيوية (ECG، النبض، الأكسجة SpO2، ضغط الدم، التنفس، الحرارة، وأحياناً ثاني أكسيد الكربون) مع إنذارات ضوئية وصوتية.',
      en: 'A multiparameter patient monitor is a continuous surveillance system that aggregates, processes, and displays vital physiological parameters simultaneously (ECG, heart rate, SpO2, NIBP/IBP, respiration, temperature, and EtCO2) with tiered visual and audible alarms.',
    },
    operatingPrinciple: {
      fr: 'Chaque paramètre est acquis par un module électronique dédié et isolé électriquement du secteur. Une unité centrale coordonne la synchronisation des courbes, calcule les tendances numériques (toutes les minutes à 24 h) et compare chaque valeur aux seuils d’alarme hiérarchisés définis selon la norme IEC 60601-1-8 (priorité haute rouge, moyenne jaune, basse cyan).',
      ar: 'يتم التقاط كل مؤشر عبر وحدة إلكترونية مخصصة ومعزولة كهربائياً. تنسق وحدة المعالجة المركزية مزامنة المنحنيات وتحسب الاتجاهات الزمنية وتقارن القيم بحدود الإنذار المصنفة حسب المعيار IEC 60601-1-8.',
      en: 'Each parameter is captured by a dedicated, electrically isolated acquisition module. The central unit synchronizes waveforms, computes numeric trends, and compares readings against tiered alarm limits defined by IEC 60601-1-8 (red high, yellow medium, cyan technical/low).',
    },
    components: [
      {
        id: 'ecg-resp-mod',
        name: { fr: 'Module ECG & Respiration (impédance)', ar: 'وحدة ECG والتنفس بالمعاوقة', en: 'ECG & Impedance Respiration Module' },
        role: {
          fr: 'Acquiert l’ECG 3/5 dérivations et mesure la fréquence respiratoire par variation d’impédance thoracique.',
          ar: 'تلتقط إشارة ECG وتقيس معدل التنفس عبر تغير معاوقة الصدر الكهربائية.',
          en: 'Acquires 3/5-lead ECG and estimates respiratory rate through thoracic impedance changes.',
        },
        spec: { fr: 'Courant porteur haute fréquence < 100 µA', ar: 'تيار قياس عالي التردد أقل من 100 ميكروأمبير', en: 'HF carrier current < 100 µA' },
        hotspotX: 20,
        hotspotY: 32,
      },
      {
        id: 'spo2-mod',
        name: { fr: 'Module SpO2 & courbe pléthysmographique', ar: 'وحدة SpO2 ومنحنى النبض الضوئي', en: 'SpO2 & Plethysmogram Module' },
        role: {
          fr: 'Détermine la saturation artérielle fonctionnelle et l’indice de perfusion (PI).',
          ar: 'تحسب نسبة تشبع الأكسجين ومؤشر التروية الطرفية.',
          en: 'Computes functional arterial oxygen saturation and perfusion index (PI).',
        },
        spec: { fr: 'Double LED 660 nm / 940 nm', ar: 'ثنائيا ضوء 660 و940 نانومتر', en: 'Dual LED 660 nm / 940 nm' },
        hotspotX: 20,
        hotspotY: 56,
      },
      {
        id: 'nibp-mod',
        name: { fr: 'Module NIBP (pompe & valve proportionnelle)', ar: 'وحدة ضغط الدم غير الباضع', en: 'NIBP Module (Pump & Valve)' },
        role: {
          fr: 'Gonfle le brassard pneumatique à intervalles programmables et mesure par oscillométrie.',
          ar: 'تنفخ الكفة تلقائياً وتقيس الضغط بالطريقة التذبذبية.',
          en: 'Inflates the pneumatic cuff on timed cycles and measures BP via oscillometry.',
        },
        spec: { fr: 'Sécurité surpression < 300 mmHg (adulte)', ar: 'حماية من فرط الضغط أقل من 300 ملم زئبق', en: 'Overpressure cutoff < 300 mmHg (adult)' },
        hotspotX: 20,
        hotspotY: 78,
      },
      {
        id: 'cpu-alarm',
        name: { fr: 'Unité centrale & gestionnaire d’alarmes', ar: 'وحدة المعالجة وإدارة الإنذارات', en: 'Central CPU & Alarm Manager' },
        role: {
          fr: 'Affiche courbes/tendances, déclenche les alarmes IEC 60601-1-8 et communique via réseau central (HL7).',
          ar: 'تعرض المنحنيات وتطلق الإنذارات المتدرجة وتتصل بمحطة المراقبة المركزية.',
          en: 'Renders waveforms/trends, triggers IEC 60601-1-8 alarms, and communicates over HL7.',
        },
        spec: { fr: 'Autonomie batterie Li-ion ≥ 2 h', ar: 'بطارية احتياطية لمدة ساعتين على الأقل', en: 'Li-ion battery backup ≥ 2 h' },
        hotspotX: 60,
        hotspotY: 46,
      },
      {
        id: 'network',
        name: { fr: 'Interface centrale & batterie de secours', ar: 'واجهة الشبكة المركزية والبطارية', en: 'Central Station Link & Backup Battery' },
        role: {
          fr: 'Assure la continuité lors du transport intrahospitalier et l’envoi des données au poste infirmier.',
          ar: 'تضمن استمرارية المراقبة أثناء نقل المريض وإرسال البيانات لمحطة التمريض.',
          en: 'Maintains monitoring during hospital transport and streams vitals to the central nursing desk.',
        },
        hotspotX: 84,
        hotspotY: 66,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Connexion des capteurs selon le profil patient', ar: 'توصيل الحساسات حسب فئة المريض', en: 'Connect sensors by patient profile' },
        description: {
          fr: 'Sélectionner le mode Adulte, Pédiatrique ou Néonatal pour adapter automatiquement les limites de pression et d’alarme.',
          ar: 'اختيار وضع بالغ أو طفل أو حديث ولادة لضبط حدود الضغط والإنذارات تلقائياً.',
          en: 'Select Adult, Pediatric, or Neonatal mode to automatically adjust pressure and alarm limits.',
        },
      },
      {
        step: 2,
        title: { fr: 'Acquisition multicanale simultanée', ar: 'الالتقاط المتزامن لعدة قنوات', en: 'Simultaneous multichannel acquisition' },
        description: {
          fr: 'Chaque module traite son signal isolé avant de transmettre les paquets numériques au bus interne.',
          ar: 'تعالج كل وحدة إشارتها المعزولة قبل إرسال البيانات الرقمية للمعالج الرئيسي.',
          en: 'Each isolated module filters its signal before streaming digital packets to the main bus.',
        },
      },
      {
        step: 3,
        title: { fr: 'Détection des arythmies et seuils critiques', ar: 'كشف اضطرابات النظم والعتبات الحرجة', en: 'Arrhythmia & critical threshold detection' },
        description: {
          fr: 'Les algorithmes surveillent l’asystolie, la FV/TV, la désaturation ou l’hypotension en continu.',
          ar: 'تراقب الخوارزميات توقف القلب أو هبوط الأكسجين أو الضغط بشكل متواصل.',
          en: 'Algorithms continuously watch for asystole, VF/VT, desaturation, and hypotension.',
        },
      },
      {
        step: 4,
        title: { fr: 'Émission d’alarmes hiérarchisées', ar: 'إصدار إنذارات مصنفة حسب الأولوية', en: 'Tiered alarm notification' },
        description: {
          fr: 'Alarme rouge (haute priorité vitale), jaune (moyenne) ou cyan/bleue (technique : capteur débranché).',
          ar: 'إنذار أحمر (خطر حيوي عالٍ)، أصفر (متوسط)، أو سماوي (خلل تقني كفصل حساس).',
          en: 'Red (high vital priority), yellow (medium), or cyan/blue (technical alert such as lead off).',
        },
      },
    ],
    applications: [
      { fr: 'Unités de soins intensifs (USI), réanimation et salles de réveil.', ar: 'وحدات العناية المركزة والإنعاش وغرف الإفاقة.', en: 'Intensive care units (ICU), resuscitation rooms, and PACU recovery.' },
      { fr: 'Blocs opératoires pour le suivi anesthésique continu.', ar: 'غرف العمليات لمراقبة المريض أثناء التخدير.', en: 'Operating rooms for continuous anesthesia monitoring.' },
      { fr: 'Services d’urgences et transport médicalisé inter-services.', ar: 'أقسام الطوارئ ونقل المرضى بين الأقسام.', en: 'Emergency departments and inter-department patient transport.' },
    ],
    advantages: [
      { fr: 'Centralisation claire des constantes vitales avec tendances historiques.', ar: 'عرض موحد وواضح للمؤشرات الحيوية مع سجل اتجاهات زمنية.', en: 'Unified real-time vitals view with historical trend records.' },
      { fr: 'Détection précoce des détériorations cliniques grâce aux alarmes intelligentes.', ar: 'رصد مبكر لتدهور حالة المريض بفضل الإنذارات المتدرجة.', en: 'Early detection of clinical deterioration via prioritized smart alarms.' },
    ],
    limitations: [
      { fr: 'Risque de fatigue d’alarme si les seuils sont mal réglés.', ar: 'خطر إرهاق الإنذارات عند ضبط حدود غير مناسبة.', en: 'Risk of alarm fatigue if thresholds are poorly configured.' },
      { fr: 'Multiples câbles nécessitant une organisation soignée autour du lit.', ar: 'كثرة الكابلات تتطلب تنظيماً دقيقاً حول سرير المريض.', en: 'Multiple bedside cables require neat cable management.' },
    ],
    safetyPrecautions: [
      { fr: 'Ne jamais désactiver définitivement les alarmes vitales en service clinique.', ar: 'عدم تعطيل الإنذارات الحيوية نهائياً أبداً أثناء الاستخدام السريري.', en: 'Never permanently disable vital clinical alarms.' },
      { fr: 'Vérifier systématiquement le mode patient (Néonatal vs Adulte) avant une mesure NIBP.', ar: 'التحقق من وضع المريض (رضيع/بالغ) قبل قياس ضغط الدم لتفادي الإصابة.', en: 'Always verify the patient category (Neonatal vs Adult) before starting NIBP inflation.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle annuel de performance et batterie · Nettoyage entre patients', ar: 'فحص سنوي للأداء والبطارية · تعقيم بين المرضى', en: 'Annual performance & battery check · Disinfection between patients' },
      preventive: [
        { fr: 'Tester les alarmes sonores et visuelles et vérifier la capacité de la batterie interne.', ar: 'اختبار الإنذارات الصوتية والضوئية والتحقق من كفاءة البطارية.', en: 'Test audible/visual alarms and confirm internal battery capacity.' },
        { fr: 'Valider ECG, SpO2, NIBP et température avec un simulateur multiparamétrique.', ar: 'التحقق من دقة القنوات الأربع باستخدام جهاز محاكاة حيوي.', en: 'Verify ECG, SpO2, NIBP, and temperature with a multiparameter simulator.' },
        { fr: 'Effectuer un test d’étanchéité pneumatique du circuit NIBP (< 6 mmHg/min).', ar: 'إجراء اختبار عدم تسرب الهواء في دارة ضغط الدم.', en: 'Run a pneumatic leak test on the NIBP circuit (< 6 mmHg/min).' },
      ],
      corrective: [
        { fr: 'Erreur NIBP de fuite : inspecter le brassard, la tubulure rapide et les joints de l’électrovanne.', ar: 'خطأ تسرب الضغط: فحص الكفة والأنبوب وصمام الهواء.', en: 'NIBP leak error: inspect cuff, hose, quick connector, and valve seals.' },
        { fr: 'Autonomie réduite : remplacer la batterie Li-ion ou contrôler la carte de charge.', ar: 'انخفاض مدة البطارية: استبدال البطارية أو فحص دارة الشحن.', en: 'Short battery life: replace the Li-ion pack or inspect the charging board.' },
      ],
    },
    summary: {
      fr: 'Véritable tableau de bord clinique, le moniteur multiparamétrique réunit des modules isolés et des alarmes hiérarchisées (IEC 60601-1-8) pour une surveillance continue fiable.',
      ar: 'يمثل جهاز مراقبة العلامات الحيوية لوحة القيادة السريرية، حيث يجمع وحدات قياس معزولة وإنذارات مصنفة لضمان سلامة المريض على مدار الساعة.',
      en: 'Serving as the bedside clinical dashboard, the multiparameter monitor unites isolated acquisition modules with IEC 60601-1-8 alarms for reliable continuous care.',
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
      en: 'Cardiac Defibrillator',
    },
    shortTagline: {
      fr: 'Délivrance d’un choc électrique biphasique contrôlé pour restaurer un rythme sinusal.',
      ar: 'إطلاق صدمة كهربائية ثنائية الطور مضبوطة لاستعادة نظم القلب الطبيعي.',
      en: 'Controlled biphasic electrical pulse delivery to restore normal sinus rhythm.',
    },
    diagramKind: 'defibrillator',
    definition: {
      fr: 'Le défibrillateur est un appareil thérapeutique d’urgence destiné à délivrer une impulsion électrique brève et de haute énergie (en joules) à travers le thorax afin de dépolariser simultanément la masse myocardique et interrompre une fibrillation ventriculaire (FV) ou une tachycardie ventriculaire (TV) sans pouls.',
      ar: 'جهاز علاجي طارئ يطلق نبضة كهربائية قصيرة وعالية الطاقة (بالجول) عبر الصدر لإزالة استقطاب خلايا عضلة القلب في لحظة واحدة وإيقاف الرجفان البطيني أو التسارع البطيني الخطير.',
      en: 'A defibrillator is an emergency therapeutic device that delivers a brief, high-energy electrical impulse (in joules) across the thorax to simultaneously depolarize myocardial fibers and terminate ventricular fibrillation (VF) or pulseless ventricular tachycardia (VT).',
    },
    operatingPrinciple: {
      fr: 'Un convertisseur élévateur charge un condensateur haute tension (jusqu’à ~2 000 V) à partir de la batterie ou du secteur. Lors de la décharge, un pont en H (IGBT) façonne une onde biphasique tronquée exponentielle (BTE) compensant l’impédance thoracique du patient (25–175 Ω) pour maximiser l’efficacité tout en réduisant les lésions myocardiques.',
      ar: 'يقوم محول رافع للجهد بشحن مكثف عالي الجهد (حتى قرابة 2000 فولت). وعند التفريغ، تشكل قنطرة إلكترونية موجة ثنائية الطور تعوض معاوقة صدر المريض (25–175 أوم) لتحقيق أعلى فعالية بأقل ضرر للعضلة.',
      en: 'A step-up converter charges a high-voltage capacitor (~2,000 V). During discharge, an IGBT H-bridge shapes a biphasic truncated exponential (BTE) waveform compensating for thoracic impedance (25–175 Ω) to maximize efficacy while minimizing tissue injury.',
    },
    formula: {
      expression: 'E = ½ · C · V²   (120–200 J biphasique)',
      caption: {
        fr: 'Énergie stockée dans le condensateur haute tension avant la délivrance du choc.',
        ar: 'الطاقة المخزنة داخل المكثف عالي الجهد قبل إطلاق الصدمة الكهربائية.',
        en: 'Energy stored inside the high-voltage capacitor prior to discharge.',
      },
    },
    components: [
      {
        id: 'battery',
        name: { fr: 'Batterie haute décharge & alimentation', ar: 'بطارية التفريغ العالي ومصدر الطاقة', en: 'High-discharge battery & PSU' },
        role: {
          fr: 'Permet la charge rapide du condensateur (< 5 s à 200 J) même en intervention extrahospitalière.',
          ar: 'تسمح بشحن سريع للمكثف (أقل من 5 ثوانٍ) حتى خارج المستشفى.',
          en: 'Supports rapid capacitor charging (< 5 s to 200 J) even during field emergencies.',
        },
        hotspotX: 18,
        hotspotY: 66,
      },
      {
        id: 'hv-cap',
        name: { fr: 'Chargeur HT & condensateur de stockage', ar: 'الشاحن عالي الجهد ومكثف التخزين', en: 'HV charger & storage capacitor' },
        role: {
          fr: 'Accumule l’énergie sélectionnée (en joules) sous haute tension continue isolée.',
          ar: 'يخزن الطاقة المحددة بالجول عند جهد مستمر مرتفع ومعزول.',
          en: 'Accumulates the selected energy (in joules) at isolated high DC voltage.',
        },
        spec: { fr: 'Temps de charge < 5 s à 200 J', ar: 'زمن الشحن أقل من 5 ثوانٍ عند 200 جول', en: 'Charge time < 5 s at 200 J' },
        hotspotX: 44,
        hotspotY: 42,
      },
      {
        id: 'h-bridge',
        name: { fr: 'Pont en H (mise en forme biphasique)', ar: 'قنطرة H لتشكيل الموجة ثنائية الطور', en: 'H-Bridge biphasic waveform shaper' },
        role: {
          fr: 'Inverse la polarité en cours d’impulsion et ajuste la durée selon l’impédance mesurée.',
          ar: 'تعكس القطبية أثناء النبضة وتضبط الزمن حسب معاوقة الصدر المقاسة.',
          en: 'Reverses current polarity mid-pulse and adjusts duration based on measured impedance.',
        },
        hotspotX: 64,
        hotspotY: 42,
      },
      {
        id: 'sync-ecg',
        name: { fr: 'Module d’analyse ECG & mode synchrone', ar: 'وحدة تحليل ECG والتزامن', en: 'ECG analysis & R-wave sync module' },
        role: {
          fr: 'Détecte l’onde R pour la cardioversion synchrone ou analyse automatiquement en mode DSA/AED.',
          ar: 'ترصد موجة R لتقويم النظم المتزامن أو تحلل تلقائياً في وضع مزيل الرجفان الآلي.',
          en: 'Detects the R-wave for synchronized cardioversion or analyzes rhythm automatically in AED mode.',
        },
        hotspotX: 44,
        hotspotY: 70,
      },
      {
        id: 'paddles',
        name: { fr: 'Électrodes / palettes (Sternum–Apex)', ar: 'الأقطاب أو المجاديف (القص–القمة)', en: 'Pads / paddles (Sternum–Apex)' },
        role: {
          fr: 'Délivrent le choc à faible résistance de contact et mesurent l’impédance transthoracique.',
          ar: 'توصل الصدمة بمقاومة تلامس منخفضة وتقيس المعاوقة عبر الصدر.',
          en: 'Deliver energy with low contact resistance and sense transthoracic impedance.',
        },
        hotspotX: 84,
        hotspotY: 50,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Diagnostic du rythme (choquable ou non)', ar: 'تحليل النظم (قابل للصدمة أم لا)', en: 'Rhythm assessment (shockable vs non-shockable)' },
        description: {
          fr: 'L’opérateur ou l’algorithme DSA identifie une fibrillation ventriculaire ou une tachycardie ventriculaire sans pouls.',
          ar: 'يحدد الطبيب أو الخوارزمية وجود رجفان بطيني أو تسارع بطيني بدون نبض.',
          en: 'The operator or AED algorithm identifies VF or pulseless VT.',
        },
      },
      {
        step: 2,
        title: { fr: 'Sélection de l’énergie et charge du condensateur', ar: 'اختيار الطاقة وشحن المكثف', en: 'Energy selection & capacitor charging' },
        description: {
          fr: 'Réglage typique entre 120 et 200 J en biphasique (2 à 4 J/kg en pédiatrie).',
          ar: 'ضبط الطاقة عادة بين 120 و200 جول (2 إلى 4 جول/كغ للأطفال).',
          en: 'Typical biphasic educational reference settings are 120–200 J (adult).',
        },
      },
      {
        step: 3,
        title: { fr: 'Contrôle de sécurité autour du patient', ar: 'التحقق من أمان المحيط', en: 'Perimeter safety clearance' },
        description: {
          fr: 'Vérifier que personne ne touche le patient, le lit métallique ou un masque à oxygène ouvert.',
          ar: 'التأكد من ابتعاد الجميع عن المريض والسرير ومصدر الأكسجين المفتوح.',
          en: 'Ensure nobody touches the patient, conductive frames, or open oxygen flow.',
        },
      },
      {
        step: 4,
        title: { fr: 'Décharge biphasique contrôlée', ar: 'التفريغ الكهربائي ثنائي الطور', en: 'Controlled biphasic discharge' },
        description: {
          fr: 'En cardioversion synchrone, l’appareil attend la détection de l’onde R pour éviter la phase vulnérable (onde T).',
          ar: 'في التقويم المتزامن ينتظر الجهاز موجة R لتفادي الموجة T الحرجة.',
          en: 'In synchronized mode, the unit waits for the R-wave marker to avoid the vulnerable T-wave.',
        },
      },
    ],
    applications: [
      { fr: 'Réanimation de l’arrêt cardiaque (fibrillation ventriculaire / TV sans pouls).', ar: 'إنعاش السكتة القلبية (الرجفان البطيني والتسارع البطيني).', en: 'Resuscitation of cardiac arrest caused by shockable rhythms.' },
      { fr: 'Cardioversion électrique synchrone (fibrillation auriculaire, flutter).', ar: 'تقويم النظم المتزامن (الرجفان الأذيني والرفرفة الأذينية).', en: 'Synchronized cardioversion for organized tachyarrhythmias.' },
      { fr: 'Stimulation cardiaque externe transcutanée (pacing) sur modèles avancés.', ar: 'تحفيز القلب الخارجي المؤقت في الأجهزة المتقدمة.', en: 'Transcutaneous external cardiac pacing on advanced models.' },
    ],
    advantages: [
      { fr: 'Onde biphasique plus efficace à plus faible énergie (moins de brûlures cutanées).', ar: 'الموجة ثنائية الطور أكثر فعالية بطاقة أقل وتقليل خطر الحروق.', en: 'Biphasic waveforms achieve high efficacy at lower energy with fewer skin burns.' },
      { fr: 'Autotests quotidiens automatiques assurant la disponibilité immédiate en urgence.', ar: 'اختبارات ذاتية يومية تضمن جاهزية الجهاز في حالات الطوارئ.', en: 'Automated daily self-tests help ensure immediate emergency readiness.' },
    ],
    limitations: [
      { fr: 'Inefficace sur l’asystolie et l’activité électrique sans pouls (AESP).', ar: 'غير فعال في حالة التوقف الكامل (Asystolie) أو النشاط الكهربائي بدون نبض.', en: 'Not effective for asystole or pulseless electrical activity (PEA).' },
      { fr: 'Dégradation rapide des électrodes jetables après la date de péremption.', ar: 'تلف جل الأقطاب اللاصقة بعد انتهاء الصلاحية.', en: 'Disposable adhesive electrode gel dries out after its expiration date.' },
    ],
    safetyPrecautions: [
      { fr: 'Écarter toute source d’oxygène libre à plus d’un mètre pour éviter le risque d’incendie.', ar: 'إبعاد مصادر الأكسجين الحر لتفادي خطر الاشتعال أثناء التفريغ.', en: 'Move open oxygen delivery sources away (> 1 m) to prevent fire hazards.' },
      { fr: 'Sécher le thorax du patient et éloigner tout objet conducteur avant le choc.', ar: 'تجفيف صدر المريض وإزالة أي جسم ناقل قبل إطلاق الصدمة.', en: 'Ensure the surface is dry and free of conductive objects before discharge.' },
      { fr: 'Décharger en interne le condensateur si le choc n’est finalement pas administré.', ar: 'تفريغ المكثف داخلياً إذا لم تُنفذ الصدمة.', en: 'Internally disarm/dump the capacitor energy if discharge is aborted.' },
    ],
    maintenance: {
      interval: { fr: 'Vérification visuelle quotidienne · Test d’énergie semestriel', ar: 'فحص ظاهري يومي · قياس طاقة كل 6 أشهر', en: 'Daily readiness check · Semi-annual energy verification' },
      preventive: [
        { fr: 'Contrôler les dates de péremption des patchs multifonctions et du papier d’enregistrement.', ar: 'فحص تاريخ صلاحية الأقطاب اللاصقة والورق الحراري.', en: 'Verify expiration dates of multifunction pads and recorder paper.' },
        { fr: 'Mesurer l’énergie réellement délivrée sur analyseur de défibrillateur (charge 50 Ω, tolérance ±15 %).', ar: 'قياس الطاقة الفعلية على جهاز فحص مزيل الرجفان عند حمل 50 أوم (±15%).', en: 'Measure delivered energy on a defibrillator analyzer into a 50 Ω load (±15%).' },
        { fr: 'Vérifier le temps de charge et le décalage de synchronisation sur onde R (< 60 ms).', ar: 'فحص زمن الشحن ودقة التزامن مع موجة R (أقل من 60 ميلي ثانية).', en: 'Check charge time and R-wave sync delay (< 60 ms).' },
      ],
      corrective: [
        { fr: 'Échec d’autotest énergie basse : contrôler la batterie, les relais haute tension ou le condensateur.', ar: 'فشل اختبار الطاقة: فحص البطارية ومرحلات الجهد العالي والمكثف.', en: 'Low energy self-test fault: inspect battery, HV relays, or storage capacitor.' },
        { fr: 'Impédance élevée affichée : nettoyer les palettes ou remplacer le câble patient.', ar: 'ارتفاع المعاوقة: تنظيف المجاديف أو استبدال الكابل.', en: 'High impedance warning: clean paddles or replace the therapy cable.' },
      ],
    },
    summary: {
      fr: 'Le défibrillateur biphasique stocke et délivre une énergie contrôlée (120–200 J) adaptée à l’impédance du patient. La précision de la synchronisation sur l’onde R et la disponibilité de la batterie sont vitales.',
      ar: 'يخزن مزيل الرجفان طاقة كهربائية ويفرغها كموجة ثنائية الطور تتكيف مع معاوقة الصدر. جاهزية البطارية ودقة التزامن على موجة R عاملان حاسمان لإنقاذ الحياة.',
      en: 'A biphasic defibrillator stores and shapes controlled energy adapted to chest impedance. Battery readiness, pad integrity, and accurate R-wave synchronization are critical.',
    },
  },
];
