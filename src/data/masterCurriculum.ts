import type { AcademicLevel, LocalizedText, MasterModuleItem } from '../types/academy.ts';

export const ACADEMIC_LEVEL_OPTIONS: {
  id: AcademicLevel;
  short: string;
  label: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    id: 'L1',
    short: 'L1',
    label: {
      fr: 'L1 — Licence 1ère année',
      ar: 'L1 — السنة الأولى ليسانس',
      en: "L1 — 1st Year Bachelor's",
    },
    description: {
      fr: 'Bases en électricité médicale, physique, sécurité IEC et anatomie des dispositifs.',
      ar: 'أساسيات الكهرباء الطبية، الفيزياء، السلامة ومكونات الأجهزة.',
      en: 'Foundations in medical electricity, physics, safety, and device anatomy.',
    },
  },
  {
    id: 'L2',
    short: 'L2',
    label: {
      fr: 'L2 — Licence 2ème année',
      ar: 'L2 — السنة الثانية ليسانس',
      en: "L2 — 2nd Year Bachelor's",
    },
    description: {
      fr: 'Instrumentation, capteurs physiologiques, filtrage et imagerie de base.',
      ar: 'الأجهزة، المجسات الحيوية، الترشيح ومبادئ التصوير الطبي.',
      en: 'Instrumentation, physiological sensors, filtering, and core imaging.',
    },
  },
  {
    id: 'L3',
    short: 'L3',
    label: {
      fr: 'L3 — Licence 3ème année',
      ar: 'L3 — السنة الثالثة ليسانس',
      en: "L3 — 3rd Year Bachelor's",
    },
    description: {
      fr: 'Systèmes avancés, IRM, contrôle qualité, calculs biomédicaux et normes ISO.',
      ar: 'الأنظمة المتقدمة، الرنين المغناطيسي، ضبط الجودة ومعايير ISO.',
      en: 'Advanced systems, MRI physics, quality assurance, and ISO standards.',
    },
  },
  {
    id: 'M1',
    short: 'M1',
    label: {
      fr: 'M1 — Master 1ère année',
      ar: 'M1 — السنة الأولى ماستر',
      en: "M1 — 1st Year Master's",
    },
    description: {
      fr: 'Instrumentation avancée, traitement du signal, IA en santé, biomécanique et fiabilité.',
      ar: 'أجهزة طبية متقدمة، معالجة الإشارة، الذكاء الاصطناعي في الصحة، الميكانيكا الحيوية والموثوقية.',
      en: 'Advanced instrumentation, signal processing, healthcare AI, biomechanics, and reliability.',
    },
  },
  {
    id: 'M2',
    short: 'M2',
    label: {
      fr: 'M2 — Master 2ème année',
      ar: 'M2 — السنة الثانية ماستر',
      en: "M2 — 2nd Year Master's",
    },
    description: {
      fr: 'Deep learning médical, robotique chirurgicale, ingénierie clinique, conception DM et recherche.',
      ar: 'التعلم العميق الطبي، الروبوتات الجراحية، الهندسة السريرية، تصميم الأجهزة والبحث العلمي.',
      en: 'Medical deep learning, surgical robotics, clinical engineering, device design, and research.',
    },
  },
];

export const M1_MODULES: MasterModuleItem[] = [
  {
    id: 'm1-adv-inst',
    code: 'M1-INS-01',
    level: 'M1',
    keyConcept: 'AFE · 24-bit ΔΣ ADC · Isolation 4 kV',
    title: {
      fr: 'Instrumentation Biomédicale Avancée',
      ar: 'الأجهزة الطبية الحيوية المتقدمة',
      en: 'Advanced Biomedical Instrumentation',
    },
    summary: {
      fr: 'Architecture des chaînes d’acquisition bas bruit, convertisseurs delta-sigma, isolation galvanique et compatibilité électromagnétique.',
      ar: 'تصميم سلاسل الاكتساب منخفضة الضوضاء، المحولات التناظرية الرقمية، العزل الجلفاني والتوافق الكهرومغناطيسي.',
      en: 'Low-noise analog front-ends, delta-sigma ADCs, reinforced galvanic isolation, and medical EMC design.',
    },
    objectives: [
      { fr: 'Calculer le budget de bruit et de TRMC d’un AFE cardiaque.', ar: 'حساب ميزانية الضوضاء ومعامل CMRR لواجهة القياس.', en: 'Compute noise budget and CMRR for a biopotential AFE.' },
      { fr: 'Dimensionner les barrières d’isolation patient IEC 60601-1.', ar: 'تحديد متطلبات العزل الكهربائي للمريض وفق IEC 60601-1.', en: 'Size reinforced isolation barriers per IEC 60601-1.' },
    ],
    caseStudy: {
      title: { fr: 'Étude de cas : Front-end ECG portable 12 dérivations', ar: 'دراسة حالة: تصميم واجهة تخطيط قلب محمول', en: 'Case Study: Wearable 12-Lead ECG Front-End' },
      scenario: { fr: 'Une dérive thermique et des parasites de mode commun dégradent la détection QRS en ambulance.', ar: 'انجراف حراري وتشويش مشترك يعيقان كشف مركب QRS داخل سيارة إسعاف.', en: 'Thermal drift and EMI degrade QRS detection inside a mobile ambulance monitor.' },
      deliverable: { fr: 'Proposer le schéma bloc (RLD, filtrage anti-repliement, blindage) et justifier les tolérances.', ar: 'اقتراح مخطط كتلي مع مرشحات منع التداخل وتبرير التفاوتات.', en: 'Specify an AFE block diagram (RLD, anti-aliasing, shielding) and tolerance budget.' },
    },
    suggestedLab3DId: 'ecg',
  },
  {
    id: 'm1-imaging',
    code: 'M1-IMG-02',
    level: 'M1',
    keyConcept: 'Radon · k-space · SNR / CNR',
    title: {
      fr: 'Systèmes d’Imagerie Médicale',
      ar: 'أنظمة التصوير الطبي',
      en: 'Medical Imaging Systems',
    },
    summary: {
      fr: 'Chaîne physique complète des modalités TDM, IRM, échographie avancée et médecine nucléaire (TEP/SPECT).',
      ar: 'الفيزياء المتقدمة لأنظمة التصوير المقطعي والرنين المغناطيسي والإيكوغراف والطب النووي.',
      en: 'Full imaging physics of CT, MRI k-space encoding, phased-array ultrasound, and PET/SPECT.',
    },
    objectives: [
      { fr: 'Comparer résolution spatiale, résolution temporelle et dose entre modalités.', ar: 'مقارنة الدقة المكانية والزمنية والجرعة بين الأنظمة.', en: 'Compare spatial/temporal resolution and dose trade-offs.' },
      { fr: 'Expliquer la rétroprojection filtrée et le remplissage de l’espace k.', ar: 'شرح إعادة البناء المقطعي وفضاء k في الرنين.', en: 'Explain filtered back-projection and MRI k-space sampling.' },
    ],
    caseStudy: {
      title: { fr: 'Optimisation SNR vs temps d’acquisition IRM', ar: 'موازنة نسبة الإشارة للضوضاء مقابل زمن الفحص', en: 'MRI SNR vs Acquisition Time Optimization' },
      scenario: { fr: 'Un protocole cérébral produit des images bruitées pour des patients peu coopératifs.', ar: 'بروتوكول تصوير الدماغ يعطي صوراً مشوشة لمرضى غير قادرين على الثبات.', en: 'A brain protocol shows noisy images during short breath-hold scans.' },
      deliverable: { fr: 'Analyser l’impact de NEX, épaisseur de coupe et imagerie parallèle (SENSE/GRAPPA).', ar: 'تحليل أثر عدد المتوسطات وسماكة الشريحة والتصوير المتوازي.', en: 'Evaluate NEX, slice thickness, and parallel imaging acceleration.' },
    },
    suggestedLab3DId: 'mri',
  },
  {
    id: 'm1-dsp',
    code: 'M1-SIG-03',
    level: 'M1',
    keyConcept: 'FFT · Wavelets · Pan-Tompkins',
    title: {
      fr: 'Traitement du Signal Biomédical',
      ar: 'معالجة الإشارات الطبية الحيوية',
      en: 'Biomedical Signal Processing',
    },
    summary: {
      fr: 'Filtrage numérique IIR/FIR, transformée de Fourier, analyse temps-fréquence (ondelettes) et détection automatique QRS.',
      ar: 'الترشيح الرقمي IIR/FIR، تحويل فورييه، المويجات، وكشف الذروة QRS تلقائياً.',
      en: 'Digital FIR/IIR filtering, spectral estimation, wavelet decomposition, and QRS peak detection.',
    },
    objectives: [
      { fr: 'Concevoir un filtre coupe-bande 50 Hz à phase linéaire.', ar: 'تصميم مرشح رقمي لإلغاء 50 هرتز دون تشويه الطور.', en: 'Design a linear-phase 50 Hz notch and band-pass chain.' },
      { fr: 'Appliquer la décomposition en ondelettes aux signaux EEG/EMG.', ar: 'تطبيق تحليل المويجات على إشارات الدماغ والعضلات.', en: 'Apply wavelet denoising to ECG, EEG, and EMG signals.' },
    ],
    caseStudy: {
      title: { fr: 'Détection d’arythmie par algorithme Pan-Tompkins', ar: 'كشف اضطراب النظم بخوارزمية Pan-Tompkins', en: 'Real-Time Arrhythmia Detection Pipeline' },
      scenario: { fr: 'Calculer l’intervalle R-R et la variabilité HRV sur un enregistrement bruité.', ar: 'حساب فترات R-R وتقلب معدل ضربات القلب من تسجيل مشوش.', en: 'Extract robust R-R intervals and HRV metrics from noisy ECG recordings.' },
      deliverable: { fr: 'Détailler chaque étape : passe-bande, dérivation, élévation au carré, intégration.', ar: 'تفصيل خطوات الخوارزمية مع اختيار عتبة الكشف التكيفية.', en: 'Detail band-pass, derivative, squaring, moving window, and adaptive threshold.' },
    },
    suggestedSimId: 'ecg',
  },
  {
    id: 'm1-elec',
    code: 'M1-ELC-04',
    level: 'M1',
    keyConcept: 'Low-Noise OpAmp · Power DC-DC · ESD',
    title: {
      fr: 'Électronique Médicale Avancée',
      ar: 'الإلكترونيات الطبية المتقدمة',
      en: 'Advanced Medical Electronics',
    },
    summary: {
      fr: 'Conception analogique/numérique haute fiabilité, alimentations médicales isolées, FPGA et protection anti-défibrillation.',
      ar: 'تصميم الدوائر الطبية عالية الاعتمادية، مزودات الطاقة المعزولة، وحماية مداخل المريض.',
      en: 'High-reliability analog/digital circuits, medical isolated power supplies, and defib protection.',
    },
    objectives: [
      { fr: 'Dimensionner les circuits de protection TVS / résistances anti-choc.', ar: 'تصميم دوائر الحماية ضد صدمات مزيل الرجفان.', en: 'Design defibrillation-proof clamp and limiting resistor networks.' },
      { fr: 'Maîtriser les contraintes de courant de fuite (MOPP/MOOP).', ar: 'فهم متطلبات تيار التسرب ومستويات الحماية.', en: 'Distinguish 2×MOPP vs 2×MOOP power isolation grades.' },
    ],
    caseStudy: {
      title: { fr: 'Alimentation médicale isolée 2×MOPP', ar: 'تصميم وحدة تغذية طبية معزولة 2×MOPP', en: '2×MOPP Isolated Power Supply Review' },
      scenario: { fr: 'Audit d’une carte d’acquisition alimentée par chargeur secteur externe.', ar: 'مراجعة أمان لوحة قياس مغذاة بشاحن كهربائي خارجي.', en: 'Verify creepage, clearance, and leakage limits of an external medical adapter.' },
      deliverable: { fr: 'Tableau de conformité tension de tenue et courants de fuite.', ar: 'إعداد جدول مطابقة لجهد العزل وتيارات التسرب.', en: 'Complete creepage/clearance and leakage verification table.' },
    },
  },
  {
    id: 'm1-ai',
    code: 'M1-AI-05',
    level: 'M1',
    keyConcept: 'ROC-AUC · F1 · Bias & Fairness',
    title: {
      fr: 'Intelligence Artificielle en Santé',
      ar: 'الذكاء الاصطناعي في الرعاية الصحية',
      en: 'Artificial Intelligence in Healthcare',
    },
    summary: {
      fr: 'Apprentissage supervisé appliqué aux données cliniques, validation croisée, métriques diagnostiques et éthique des algorithmes médicaux.',
      ar: 'التعلم الآلي المطبق على البيانات الطبية، التحقق المتقاطع، مقاييس الأداء وأخلاقيات الذكاء الاصطناعي.',
      en: 'Supervised ML for clinical datasets, cross-validation, ROC/AUC metrics, and healthcare AI ethics.',
    },
    objectives: [
      { fr: 'Interpréter sensibilité, spécificité, VPP, VPN et courbe ROC.', ar: 'تفسير الحساسية والنوعية ومنحنى ROC في الفحوصات الطبية.', en: 'Interpret sensitivity, specificity, PPV, NPV, and ROC-AUC.' },
      { fr: 'Identifier le surapprentissage et le biais de cohorte.', ar: 'كشف فرط التخصيص والانحياز في مجموعات البيانات السريرية.', en: 'Identify overfitting, data leakage, and demographic bias.' },
    ],
    caseStudy: {
      title: { fr: 'Triage d’anomalies ECG : déséquilibre de classes', ar: 'تصنيف اضطرابات ECG مع عدم توازن الفئات', en: 'Imbalanced ECG Classification Audit' },
      scenario: { fr: 'Un modèle obtient 97 % d’exactitude mais manque 60 % des arythmies rares.', ar: 'نموذج يحقق دقة 97% لكنه يفشل في كشف 60% من الحالات النادرة.', en: 'A classifier reports 97% accuracy yet misses 60% of rare arrhythmia events.' },
      deliverable: { fr: 'Recommander F1-score, matrice de confusion et rééchantillonnage approprié.', ar: 'اقتراح مصفوفة الالتباس ومقياس F1 وتحسين تدريب النموذج.', en: 'Justify precision-recall metrics, confusion matrix, and cost-sensitive loss.' },
    },
  },
  {
    id: 'm1-maint',
    code: 'M1-MNT-06',
    level: 'M1',
    keyConcept: 'MTBF · MTTR · FMECA / AMDEC',
    title: {
      fr: 'Maintenance & Fiabilité des Équipements',
      ar: 'صيانة وموثوقية الأجهزة الطبية',
      en: 'Medical Equipment Maintenance & Reliability',
    },
    summary: {
      fr: 'Analyse de fiabilité (lois exponentielles/Weibull), AMDEC biomédicale, gestion par criticité et plans de maintenance préventive.',
      ar: 'تحليل الموثوقية، تحليل أنماط الفشل (FMECA)، وتخطيط الصيانة الوقائية حسب الخطورة.',
      en: 'Reliability modeling, FMECA risk analysis, failure-rate curves, and risk-based PM scheduling.',
    },
    objectives: [
      { fr: 'Calculer la disponibilité opérationnelle à partir de MTBF et MTTR.', ar: 'حساب الجاهزية التشغيلية من MTBF و MTTR.', en: 'Calculate operational availability from MTBF and MTTR.' },
      { fr: 'Réaliser une grille AMDEC pour un ventilateur de réanimation.', ar: 'إعداد مصفوفة المخاطر لجهاز تنفس صناعي.', en: 'Build an FMECA table prioritizing critical ICU devices.' },
    ],
    caseStudy: {
      title: { fr: 'Disponibilité d’un parc de 20 pompes à perfusion', ar: 'تحسين جاهزية أسطول من 20 مضخة حقن', en: 'Fleet Reliability Study: 20 Infusion Pumps' },
      scenario: { fr: 'Des pannes récurrentes de batteries réduisent la disponibilité sous 92 %.', ar: 'أعطال متكررة في البطاريات تخفض جاهزية المضخات دون 92%.', en: 'Recurring battery faults push fleet uptime below 92%.' },
      deliverable: { fr: 'Estimer le stock de sécurité et proposer un calendrier de test capacité.', ar: 'تقدير المخزون الاحتياطي وجدول اختبار سعة البطاريات.', en: 'Estimate spare stock and preventive battery capacity test cycle.' },
    },
    suggestedLab3DId: 'infusion',
  },
  {
    id: 'm1-sensors',
    code: 'M1-SEN-07',
    level: 'M1',
    keyConcept: 'MEMS · Biosensors · Electrochemical',
    title: {
      fr: 'Capteurs Biomédicaux & Transducteurs Avancés',
      ar: 'المجسات الطبية الحيوية والمحولات المتقدمة',
      en: 'Biomedical Sensors & Advanced Transducers',
    },
    summary: {
      fr: 'Capteurs MEMS, biocapteurs enzymatiques (glucose), fibres optiques médicales, dérive et méthodes d’étalonnage multipoint.',
      ar: 'مجسات MEMS، المجسات الحيوية الإنزيمية، الألياف البصرية الطبية، ومعايرة الانجراف.',
      en: 'MEMS pressure sensors, enzymatic biosensors, optical fibers, linearity error, and calibration.',
    },
    objectives: [
      { fr: 'Quantifier sensibilité, hystérésis, dérive du zéro et temps de réponse.', ar: 'قياس الحساسية والتباطؤ والانجراف وزمن الاستجابة.', en: 'Quantify sensitivity, hysteresis, zero drift, and response time.' },
      { fr: 'Comparer transducteurs capacitifs, piézoélectriques et optiques.', ar: 'مقارنة المحولات السعوية والكهروضغطية والبصرية.', en: 'Contrast capacitive, piezoelectric, and optical transduction.' },
    ],
    caseStudy: {
      title: { fr: 'Étalonnage d’un capteur de pression invasive (IBP)', ar: 'معايرة مجس قياس الضغط الشرياني الباضع', en: 'Invasive Blood Pressure Transducer Calibration' },
      scenario: { fr: 'Un décalage hydrostatique de 10 cm fausse la lecture systolique.', ar: 'فرق ارتفاع بمقدار 10 سم يؤثر على دقة قراءة الضغط.', en: 'A 10 cm hydrostatic leveling error shifts measured blood pressure.' },
      deliverable: { fr: 'Calculer l’erreur en mmHg (ρ·g·h) et détailler la procédure de mise à zéro.', ar: 'حساب الخطأ بالملليمتر زئبق وشرح خطوات التصفير.', en: 'Convert ρ·g·h hydrostatic head to mmHg and write zeroing SOP.' },
    },
    suggestedSimId: 'monitor',
  },
  {
    id: 'm1-biomech',
    code: 'M1-BIO-08',
    level: 'M1',
    keyConcept: 'Stress-Strain · Viscoelasticity · Gait',
    title: {
      fr: 'Biomécanique',
      ar: 'الميكانيكا الحيوية',
      en: 'Biomechanics',
    },
    summary: {
      fr: 'Propriétés mécaniques des tissus biologiques, cinématique articulaire, prothèses orthopédiques et analyse de la marche.',
      ar: 'الخصائص الميكانيكية للأنسجة، حركية المفاصل، الأطراف الصناعية وتحليل المشي.',
      en: 'Tissue viscoelasticity, joint kinematics, orthopedic implants, and motion-capture gait analysis.',
    },
    objectives: [
      { fr: 'Analyser la courbe contrainte-déformation de l’os et du tendon.', ar: 'تحليل منحنى الإجهاد والانفعال للعظم والوتر.', en: 'Analyze stress-strain curves for bone and soft tissue.' },
      { fr: 'Calculer les moments articulaires à partir de plateformes de force.', ar: 'حساب العزوم المفصلية باستخدام منصات قياس القوة.', en: 'Calculate joint torque from force-plate ground reactions.' },
    ],
    caseStudy: {
      title: { fr: 'Sélection biomatériau pour prothèse de hanche', ar: 'اختيار مادة حيوية لمفصل الورك الصناعي', en: 'Hip Implant Biomaterial Selection' },
      scenario: { fr: 'Éviter le « stress shielding » dû à un écart de module d’Young trop élevé.', ar: 'تجنب ضعف العظم الناتج عن فرق معامل المرونة بين الزرعة والعظم.', en: 'Minimize stress shielding caused by Young’s modulus mismatch.' },
      deliverable: { fr: 'Comparer alliage Ti-6Al-4V, acier 316L et céramique zircone.', ar: 'مقارنة سبائك التيتانيوم والفولاذ والسيراميك الطبي.', en: 'Rank Ti-6Al-4V, 316L stainless steel, and zirconia ceramics.' },
    },
  },
  {
    id: 'm1-info',
    code: 'M1-INF-09',
    level: 'M1',
    keyConcept: 'DICOM · HL7 FHIR · Interoperability',
    title: {
      fr: 'Informatique Médicale',
      ar: 'المعلوماتية الطبية',
      en: 'Medical Informatics',
    },
    summary: {
      fr: 'Standards d’interopérabilité HL7 FHIR, architecture PACS/DICOM, cybersécurité des dispositifs connectés et dossiers patients.',
      ar: 'معايير التبادل HL7 FHIR، أنظمة PACS/DICOM، والأمن السيبراني للأجهزة الطبية المتصلة.',
      en: 'HL7 FHIR interoperability, DICOM/PACS architecture, EHR integration, and IoMT security.',
    },
    objectives: [
      { fr: 'Décrire la hiérarchie DICOM (Patient → Study → Series → Instance).', ar: 'شرح التسلسل الهرمي لبروتوكول الصور الطبية DICOM.', en: 'Trace the DICOM hierarchy (Patient → Study → Series → Instance).' },
      { fr: 'Identifier les risques cybersécurité d’un réseau hospitalier IoMT.', ar: 'تحديد مخاطر الأمن السيبراني لشبكات الأجهزة الطبية.', en: 'Assess cybersecurity threats on hospital IoMT networks.' },
    ],
    caseStudy: {
      title: { fr: 'Architecture VLAN pour moniteurs connectés', ar: 'تصميم شبكة معزولة لأجهزة المراقبة المتصلة', en: 'Segmented VLAN Design for Patient Monitors' },
      scenario: { fr: 'Intégrer 40 moniteurs Wi-Fi vers le dossier patient informatisé sans exposer le réseau.', ar: 'ربط 40 جهاز مراقبة بنظام المستشفى مع حماية الشبكة.', en: 'Integrate 40 bedside monitors to EHR securely with VLAN segmentation.' },
      deliverable: { fr: 'Schéma de segmentation, pare-feu et journalisation des accès.', ar: 'مخطط تقسيم الشبكة وسياسة جدار الحماية.', en: 'Produce VLAN segmentation, firewall ACL, and audit logging plan.' },
    },
  },
  {
    id: 'm1-htm',
    code: 'M1-HTM-10',
    level: 'M1',
    keyConcept: 'TCO · Life-Cycle · Risk Scoring',
    title: {
      fr: 'Gestion des Technologies de Santé (HTM)',
      ar: 'إدارة التكنولوجيا الصحية',
      en: 'Healthcare Technology Management',
    },
    summary: {
      fr: 'Évaluation des technologies médicales, coût total de possession (TCO), appels d’offres hospitaliers et cycle de vie des équipements.',
      ar: 'تقييم التكنولوجيا الطبية، التكلفة الإجمالية للملكية، المناقصات ودورة حياة الأجهزة.',
      en: 'Health technology assessment, Total Cost of Ownership (TCO), procurement, and lifecycle planning.',
    },
    objectives: [
      { fr: 'Estimer le TCO sur 10 ans (achat, consommables, maintenance, formation).', ar: 'حساب التكلفة الكلية على 10 سنوات شاملة الصيانة والمستهلكات.', en: 'Estimate 10-year TCO including consumables and service contracts.' },
      { fr: 'Rédiger un cahier des charges technique objectif.', ar: 'صياغة دفتر شروط تقني موضوعي لشراء الأجهزة.', en: 'Draft objective technical specifications for tender evaluation.' },
    ],
    caseStudy: {
      title: { fr: 'Comparaison de deux offres de scanner TDM', ar: 'مقارنة عرضين لاقتناء جهاز تصوير مقطعي', en: 'CT Scanner Tender Technical Comparison' },
      scenario: { fr: 'L’offre A coûte moins cher à l’achat mais impose des contrats de maintenance élevés.', ar: 'العرض الأول أقل سعراً لكنه أعلى تكلفة في الصيانة السنوية.', en: 'Bid A has lower purchase price but higher 7-year tube/service fees.' },
      deliverable: { fr: 'Matrice de pondération coût/qualité/disponibilité pièces.', ar: 'جدول تقييم موزون للسعر والجودة وتوفر قطع الغيار.', en: 'Weighted scoring matrix comparing TCO, downtime risk, and parts lead time.' },
    },
  },
];

export const M2_MODULES: MasterModuleItem[] = [
  {
    id: 'm2-adv-img',
    code: 'M2-IMG-01',
    level: 'M2',
    keyConcept: 'Registration · Segmentation · Radiomics',
    title: {
      fr: 'Imagerie Médicale Avancée & Traitement d’Image',
      ar: 'التصوير الطبي المتقدم ومعالجة الصور',
      en: 'Advanced Medical Imaging & Image Processing',
    },
    summary: {
      fr: 'Recalage multimodal (IRM/TDM/TEP), segmentation volumétrique 3D, déconvolution et extraction de biomarqueurs radiomiques.',
      ar: 'المحاذاة متعددة الوسائط، التجزئة ثلاثية الأبعاد، واستخراج المؤشرات الحيوية من الصور.',
      en: 'Multimodal registration (MRI/CT/PET), 3D volumetric segmentation, reconstruction, and radiomics.',
    },
    objectives: [
      { fr: 'Implémenter un pipeline prétraitement (biais N4, normalisation intensité).', ar: 'تصميم خط معالجة أولي للصور الطبية وتوحيد الشدة.', en: 'Build preprocessing pipelines (bias correction, resampling, normalization).' },
      { fr: 'Évaluer la segmentation avec le coefficient de Dice et la distance de Hausdorff.', ar: 'تقييم دقة التجزئة باستخدام معامل Dice ومسافة هاوسدورف.', en: 'Evaluate segmentations using Dice score and Hausdorff distance.' },
    ],
    caseStudy: {
      title: { fr: 'Recalage rigide vs déformable IRM/TEP', ar: 'مقارنة المحاذاة الصلبة والمرنة بين IRM و PET', en: 'Rigid vs Deformable MRI-PET Registration' },
      scenario: { fr: 'Fusionner l’anatomie IRM haute résolution et le métabolisme TEP.', ar: 'دمج صورة الرنين التشريحية مع الصورة الوظيفية PET.', en: 'Align anatomical MRI volumes with functional PET scans accurately.' },
      deliverable: { fr: 'Critère d’information mutuelle et protocole de contrôle visuel.', ar: 'اختيار معيار المعلومات المتبادلة والتحقق البصري.', en: 'Mutual information objective and quantitative error report.' },
    },
    suggestedLab3DId: 'ct',
  },
  {
    id: 'm2-dl',
    code: 'M2-DL-02',
    level: 'M2',
    keyConcept: 'U-Net · ViT · Grad-CAM · External Val',
    title: {
      fr: 'Deep Learning pour Applications Biomédicales',
      ar: 'التعلم العميق للتطبيقات الطبية الحيوية',
      en: 'Deep Learning for Biomedical Applications',
    },
    summary: {
      fr: 'Architectures CNN, U-Net 3D, Vision Transformers, apprentissage fédéré, explicabilité (Grad-CAM) et validation clinique externe.',
      ar: 'شبكات CNN و U-Net ثلاثية الأبعاد، المحولات البصرية، التعلم الفيدرالي وقابلية التفسير.',
      en: 'CNNs, 3D U-Net, Vision Transformers, federated learning, explainability, and external validation.',
    },
    objectives: [
      { fr: 'Choisir les fonctions de perte adaptées (Dice + Cross-Entropy).', ar: 'اختيار دوال الخسارة المناسبة لتجزئة الأعضاء والأورام.', en: 'Select hybrid loss functions (Dice + Focal/CE) for small lesions.' },
      { fr: 'Analyser l’explicabilité clinique et la généralisation inter-hôpitaux.', ar: 'تحليل قابلية التفسير والتعميم بين عدة مستشفيات.', en: 'Audit Grad-CAM heatmaps and multi-center domain shift.' },
    ],
    caseStudy: {
      title: { fr: 'Projet recherche : Validation d’un U-Net multicentre', ar: 'مشروع بحثي: التحقق من نموذج U-Net متعدد المراكز', en: 'Research Assignment: Multi-Center U-Net Validation' },
      scenario: { fr: 'Le score Dice chute de 0,91 à 0,76 sur un scanner d’un autre constructeur.', ar: 'انخفاض معامل Dice عند الاختبار على جهاز من مصنّع مختلف.', en: 'Dice drops from 0.91 internally to 0.76 on an external vendor scanner.' },
      deliverable: { fr: 'Proposer normalisation domaine, augmentation physique et rapport TRIPOD.', ar: 'اقتراح استراتيجية تكييف المجال وتقرير علمي منهجي.', en: 'Propose domain adaptation strategy and TRIPOD-compliant reporting.' },
    },
  },
  {
    id: 'm2-adv-sig',
    code: 'M2-SIG-03',
    level: 'M2',
    keyConcept: 'ICA · BCI · Spectral Entropy · HRV',
    title: {
      fr: 'Analyse Avancée des Signaux Biomédicaux',
      ar: 'التحليل المتقدم للإشارات الطبية الحيوية',
      en: 'Advanced Biomedical Signal Analysis',
    },
    summary: {
      fr: 'Séparation aveugle de sources (ICA), interfaces cerveau-machine (EEG-BCI), entropie spectrale et modélisation non linéaire.',
      ar: 'فصل المصادر الأعمى (ICA)، واجهات الدماغ والحاسوب، والتحليل غير الخطي للإشارات.',
      en: 'Independent Component Analysis (ICA), EEG-BCI decoding, time-frequency coherence, and nonlinear HRV.',
    },
    objectives: [
      { fr: 'Éliminer les artéfacts oculaires (EOG) d’un EEG multicanal par ICA.', ar: 'إزالة تشوهات حركة العين من تخطيط الدماغ بواسطة ICA.', en: 'Suppress ocular artifacts from multi-channel EEG using ICA.' },
      { fr: 'Extraire les bandes α, β, θ, δ pour un classifieur BCI.', ar: 'استخراج النطاقات الترددية لتصنيف إشارات الدماغ.', en: 'Extract spectral power features for motor-imagery BCI.' },
    ],
    caseStudy: {
      title: { fr: 'Décodage EEG d’imagerie motrice', ar: 'فك تشفير إشارات الدماغ للحركة المتخيلة', en: 'Motor-Imagery EEG Feature Pipeline' },
      scenario: { fr: 'Conception d’un pipeline reproductible de filtrage spatial CSP et classification.', ar: 'تصميم خوارزمية قابلة للتكرار لتمييز أوامر الحركة.', en: 'Build reproducible Common Spatial Patterns (CSP) + regularized LDA.' },
      deliverable: { fr: 'Validation croisée intra-sujet et inter-sujet avec intervalles de confiance.', ar: 'نتائج التحقق المتقاطع مع فواصل الثقة الإحصائية.', en: 'Cross-subject accuracy report with confidence intervals.' },
    },
  },
  {
    id: 'm2-robotics',
    code: 'M2-ROB-04',
    level: 'M2',
    keyConcept: 'Kinematics · Teleoperation · Force Feedback',
    title: {
      fr: 'Robotique Médicale',
      ar: 'الروبوتات الطبية والجراحية',
      en: 'Medical Robotics',
    },
    summary: {
      fr: 'Cinématique directe/inverse, téléopération chirurgicale, retour haptique, navigation stéréotaxique et robots de rééducation.',
      ar: 'الحركية الأمامية والعكسية، الجراحة عن بعد، التغذية الراجعة اللمسية وروبوتات التأهيل.',
      en: 'Forward/inverse kinematics, surgical teleoperation, haptic feedback, and rehabilitation exoskeletons.',
    },
    objectives: [
      { fr: 'Décrire la contrainte de point fixe (RCM) en chirurgie mini-invasive.', ar: 'شرح قيد المركز البعيد للحركة (RCM) في الجراحة بالمنظار.', en: 'Explain Remote Center of Motion (RCM) constraints.' },
      { fr: 'Analyser les mécanismes de sécurité redondants (IEC 80601-2-77).', ar: 'تحليل أنظمة الأمان المزدوجة في الروبوت الجراحي.', en: 'Review redundant watchdog safety architectures (IEC 80601-2-77).' },
    ],
    caseStudy: {
      title: { fr: 'Étude de sécurité : Bras téléopéré chirurgical', ar: 'تحليل أمان لذراع روبوت جراحي', en: 'Surgical Manipulator Safety Case' },
      scenario: { fr: 'Évaluer la réponse système en cas de perte réseau ou dépassement de couple.', ar: 'دراسة استجابة الروبوت عند انقطاع الاتصال أو تجاوز العزم.', en: 'Specify fail-safe freeze behavior under latency spike or torque fault.' },
      deliverable: { fr: 'Architecture de supervision et matrice de mitigation ISO 14971.', ar: 'مخطط الإشراف ومصفوفة تقليل المخاطر.', en: 'Supervisory state machine and ISO 14971 hazard mitigation matrix.' },
    },
  },
  {
    id: 'm2-hosp-mgmt',
    code: 'M2-HMG-05',
    level: 'M2',
    keyConcept: 'CMMS · CapEx / OpEx · Audits',
    title: {
      fr: 'Gestion du Parc Équipements Hospitaliers',
      ar: 'إدارة معدات المستشفيات',
      en: 'Hospital Equipment Management',
    },
    summary: {
      fr: 'Gouvernance stratégique du parc biomédical, GMAO avancée, contrats multi-constructeurs et gestion de la continuité d’activité.',
      ar: 'الحوكمة الاستراتيجية للتجهيزات الطبية، أنظمة CMMS، عقود الصيانة وخطط استمرارية العمل.',
      en: 'Enterprise CMMS governance, multi-vendor service optimization, budgets, and business continuity.',
    },
    objectives: [
      { fr: 'Optimiser la répartition interne vs sous-traitance des maintenances.', ar: 'موازنة الصيانة الداخلية مقابل العقود الخارجية.', en: 'Model in-house vs OEM service-contract trade-offs.' },
      { fr: 'Préparer un plan directeur pluriannuel de renouvellement.', ar: 'إعداد خطة استراتيجية لتجديد الأجهزة الطبية.', en: 'Build a multi-year capital replacement roadmap.' },
    ],
    caseStudy: {
      title: { fr: 'Plan de continuité en bloc opératoire', ar: 'خطة استمرارية العمل في غرفة العمليات', en: 'OR Equipment Continuity Plan' },
      scenario: { fr: 'Prioriser l’allocation d’équipements de secours lors d’une panne électrique.', ar: 'تحديد أولويات التشغيل الاحتياطي عند انقطاع الكهرباء.', en: 'Prioritize backup life-support allocation during power failover.' },
      deliverable: { fr: 'Matrice de criticité et indicateurs KPI trimestriels.', ar: 'مصفوفة الأولويات ومؤشرات الأداء الفصلية.', en: 'Criticality matrix and quarterly executive KPI dashboard.' },
    },
  },
  {
    id: 'm2-research',
    code: 'M2-RES-06',
    level: 'M2',
    keyConcept: 'PRISMA · Statistical Power · IRB',
    title: {
      fr: 'Méthodologie de la Recherche Biomédicale',
      ar: 'منهجية البحث العلمي الطبي الحيوي',
      en: 'Biomedical Research Methodology',
    },
    summary: {
      fr: 'Formulation d’hypothèses, revue systématique PRISMA, biostatistique, calcul de puissance et éthique de la recherche clinique.',
      ar: 'صياغة الفرضيات، المراجعة المنهجية PRISMA، الإحصاء الحيوي وأخلاقيات البحث.',
      en: 'Hypothesis framing, PRISMA systematic reviews, biostatistics, power analysis, and IRB ethics.',
    },
    objectives: [
      { fr: 'Construire une question de recherche PICO structurée.', ar: 'صياغة سؤال بحثي واضح وفق منهجية PICO.', en: 'Formulate a structured PICO research question.' },
      { fr: 'Choisir le test statistique adapté (paramétrique vs non paramétrique).', ar: 'اختيار الاختبار الإحصائي الملائم لحجم وتوزيع العينة.', en: 'Select parametric vs non-parametric hypothesis tests accurately.' },
    ],
    caseStudy: {
      title: { fr: 'Protocole de validation d’un capteur non invasif', ar: 'بروتوكول تحقق علمي لمجس غير باضع', en: 'Non-Invasive Sensor Validation Protocol' },
      scenario: { fr: 'Comparer un prototype optique face à une référence clinique par méthode Bland-Altman.', ar: 'مقارنة نموذج أولي بجهاز مرجعي باستخدام تحليل Bland-Altman.', en: 'Benchmark a prototype pulse sensor against reference using Bland-Altman.' },
      deliverable: { fr: 'Protocole expérimental, taille d’échantillon et critères d’acceptation.', ar: 'خطة التجربة وحساب حجم العينة ومعايير القبول.', en: 'Experimental protocol, sample-size justification, and acceptance bounds.' },
    },
  },
  {
    id: 'm2-design',
    code: 'M2-DES-07',
    level: 'M2',
    keyConcept: 'DHF · V&V · ISO 13485 · Usability',
    title: {
      fr: 'Conception & Innovation des Dispositifs Médicaux',
      ar: 'تصميم وابتكار الأجهزة الطبية',
      en: 'Medical Device Design & Innovation',
    },
    summary: {
      fr: 'Cycle de conception en V, dossier de conception (DHF), vérification & validation, ergonomie IEC 62366 et marquage CE/MDR.',
      ar: 'دورة التصميم الهندسي، ملف التاريخ التصميمي، التحقق والمصادقة وقواعد الاعتماد CE/MDR.',
      en: 'V-model design control, Design History File (DHF), V&V, IEC 62366 usability, and EU MDR.',
    },
    objectives: [
      { fr: 'Distinguer vérification (« bien construire ») et validation (« bon produit »).', ar: 'التمييز بين التحقق (Verification) والمصادقة (Validation).', en: 'Distinguish design verification from clinical validation.' },
      { fr: 'Établir la traçabilité exigences → risques → tests.', ar: 'ربط المتطلبات الهندسية بالمخاطر واختبارات الاعتماد.', en: 'Build requirements-to-risk-to-test traceability matrix.' },
    ],
    caseStudy: {
      title: { fr: 'Dossier DHF d’un moniteur d’apnée néonatal', ar: 'ملف تصميم جهاز مراقبة انقطاع النفس', en: 'Design Traceability for Neonatal Monitor' },
      scenario: { fr: 'Transformer un besoin clinique en exigences techniques vérifiables.', ar: 'تحويل حاجة سريرية إلى مواصفات هندسية قابلة للاختبار.', en: 'Translate clinical user needs into verifiable engineering specs.' },
      deliverable: { fr: 'Matrice de traçabilité V&V et plan d’essais d’aptitude à l’utilisation.', ar: 'مصفوفة التتبع وخطة اختبار قابلية الاستخدام.', en: 'Traceability matrix and summative usability test plan.' },
    },
  },
  {
    id: 'm2-clin-eng',
    code: 'M2-CLN-08',
    level: 'M2',
    keyConcept: 'Patient Safety · Alert Fatigue · HTA',
    title: {
      fr: 'Ingénierie Clinique',
      ar: 'الهندسة السريرية',
      en: 'Clinical Engineering',
    },
    summary: {
      fr: 'Intégration des dispositifs au lit du patient, investigation d’incidents (matériovigilance), fatigue d’alarme et conseil aux équipes.',
      ar: 'دمج الأجهزة في بيئة الرعاية، اليقظة المادية للحوادث، تقليل إجهاد الإنذارات والدعم الفني.',
      en: 'Bedside systems integration, incident investigation, alarm fatigue mitigation, and clinical advising.',
    },
    objectives: [
      { fr: 'Appliquer l’analyse des causes racines (RCA) après un incident matériel.', ar: 'تطبيق تحليل الأسباب الجذرية (RCA) بعد الحوادث التقنية.', en: 'Lead root-cause analysis (RCA) for medical device incidents.' },
      { fr: 'Concevoir un programme de réduction des fausses alarmes en USI.', ar: 'اقتراح خطة لتقليل الإنذارات الكاذبة في العناية المركزة.', en: 'Design an ICU alarm-optimization governance program.' },
    ],
    caseStudy: {
      title: { fr: 'Matériovigilance : Analyse d’un arrêt intempestif', ar: 'اليقظة الطبية: تحليل توقف مفاجئ لجهاز', en: 'Incident Investigation & CAPA Report' },
      scenario: { fr: 'Reconstruire la chronologie technique sans jamais exposer le patient.', ar: 'تحليل التسلسل الزمني للخلل وإعداد إجراءات تصحيحية.', en: 'Document failure timeline, quarantine procedure, and CAPA actions.' },
      deliverable: { fr: 'Rapport synthétique CAPA conforme aux exigences hospitalières.', ar: 'تقرير إجراءات تصحيحية ووقائية (CAPA).', en: 'Formal CAPA report and preventive fleet advisory.' },
    },
  },
  {
    id: 'm2-quality',
    code: 'M2-QAS-09',
    level: 'M2',
    keyConcept: 'ISO 14971 · IEC 62304 · MDR 2017/745',
    title: {
      fr: 'Qualité & Sécurité des Technologies Médicales',
      ar: 'جودة وسلامة التكنولوجيا الطبية',
      en: 'Medical Technology Quality & Safety',
    },
    summary: {
      fr: 'Systèmes qualité ISO 13485, cybersécurité réglementaire, cycle logiciel médical IEC 62304 et audits de conformité.',
      ar: 'أنظمة الجودة ISO 13485، معيار البرمجيات الطبية IEC 62304، والتدقيق التنظيمي.',
      en: 'ISO 13485 QMS, IEC 62304 software lifecycle classes (A/B/C), risk files, and compliance audits.',
    },
    objectives: [
      { fr: 'Classer un logiciel médical selon IEC 62304 (classe A, B ou C).', ar: 'تصنيف البرمجيات الطبية حسب درجة الخطورة في IEC 62304.', en: 'Assign IEC 62304 safety classes (A/B/C) accurately.' },
      { fr: 'Évaluer l’acceptabilité du risque résiduel (ISO 14971).', ar: 'تقييم قبول المخاطر المتبقية وفق ISO 14971.', en: 'Evaluate residual risk acceptability and benefit-risk ratios.' },
    ],
    caseStudy: {
      title: { fr: 'Audit d’un logiciel SaMD d’aide au diagnostic', ar: 'تدقيق جودة لبرمجية طبية مساعدة للتشخيص', en: 'SaMD Regulatory Audit Simulation' },
      scenario: { fr: 'Déterminer la classe MDR et les tests requis avant déploiement.', ar: 'تحديد تصنيف البرمجية ومتطلبات التحقق قبل الاعتماد.', en: 'Classify Software-as-a-Medical-Device (SaMD) and list evidence artifacts.' },
      deliverable: { fr: 'Plan qualité, gestion des anomalies et contrôle des versions.', ar: 'خطة الجودة وإدارة التغييرات والأخطاء البرمجية.', en: 'Quality plan, SOUP register, and release verification checklist.' },
    },
  },
  {
    id: 'm2-thesis',
    code: 'M2-PUB-10',
    level: 'M2',
    keyConcept: 'IMRaD · Peer Review · Reproducibility',
    title: {
      fr: 'Projets de Recherche & Publications Scientifiques',
      ar: 'مشاريع البحث والنشر العلمي',
      en: 'Research Projects & Scientific Publications',
    },
    summary: {
      fr: 'Rédaction scientifique IMRaD, gestion bibliographique, reproductibilité du code/données, présentation de mémoire et revue par les pairs.',
      ar: 'الكتابة العلمية بنمط IMRaD، التوثيق المرجعي، القابلية لإعادة الإنتاج وتحضير مذكرة الماستر.',
      en: 'IMRaD scientific writing, citation integrity, open reproducibility, thesis defense, and peer review.',
    },
    objectives: [
      { fr: 'Structurer un article technique complet (Abstract, Methods, Results, Discussion).', ar: 'هيكلة ورقة بحثية كاملة من الملخص حتى المناقشة.', en: 'Structure a peer-reviewable IMRaD manuscript.' },
      { fr: 'Répondre de manière rigoureuse aux commentaires des relecteurs.', ar: 'الرد المنهجي والاحترافي على ملاحظات المحكمين.', en: 'Compose evidence-backed peer-review rebuttal letters.' },
    ],
    caseStudy: {
      title: { fr: 'Préparation de soutenance de Master (M2)', ar: 'التحضير لمناقشة رسالة الماستر (M2)', en: 'M2 Capstone Defense Package' },
      scenario: { fr: 'Synthétiser 6 mois de recherche biomédicale en un exposé clair de 15 minutes.', ar: 'تلخيص مشروع بحث طبي في عرض علمي دقيق ومقنع.', en: 'Distill a biomedical thesis into a reproducible defense deck and abstract.' },
      deliverable: { fr: 'Résumé structuré de 300 mots, figures haute résolution et limites.', ar: 'ملخص علمي منظم، رسوم بيانية واضحة، وقسم للحدود.', en: '300-word structured abstract, publication figures, and limitations.' },
    },
  },
];

export const ALL_MASTER_MODULES: MasterModuleItem[] = [...M1_MODULES, ...M2_MODULES];
