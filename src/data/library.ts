import type { LibraryCategory, LibraryDocument, LocalizedText } from '../types/academy.ts';

export const LIBRARY_CATEGORY_LABELS: Record<LibraryCategory, LocalizedText> = {
  summary: { fr: 'Résumés de cours', ar: 'ملخصات الدروس', en: 'Course Summaries' },
  standards: { fr: 'Normes & réglementation', ar: 'المعايير والأنظمة', en: 'Standards References' },
  'diagram-guide': { fr: 'Guides schématiques', ar: 'أدلة المخططات', en: 'Diagram Guides' },
  formulas: { fr: 'Formulaire biomédical', ar: 'القوانين والمعادلات', en: 'Engineering Formulas' },
  'study-guide': { fr: 'Fiches de révision', ar: 'بطاقات المراجعة', en: 'Revision Guides' },
  safety: { fr: 'Sécurité hospitalière', ar: 'السلامة الاستشفائية', en: 'Safety Sheets' },
};

export const BUNDLED_LIBRARY_DOCS: LibraryDocument[] = [
  {
    id: 'lib-iec-60601',
    category: 'standards',
    code: 'STD-60601',
    level: 'L1',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-09-15',
    tags: ['IEC 60601', 'safety', 'CF', 'BF'],
    title: {
      fr: 'Guide de synthèse : Sécurité électrique IEC 60601-1',
      ar: 'ملخص مرجعي: السلامة الكهربائية IEC 60601-1',
      en: 'Reference Guide: IEC 60601-1 Electrical Safety',
    },
    description: {
      fr: 'Classification des parties appliquées (B, BF, CF), courants de fuite et protection contre les chocs électriques.',
      ar: 'تصنيف الأجزاء المطبقة (B, BF, CF) وحدود تيارات التسرب والحماية الكهربائية.',
      en: 'Applied part classifications (B, BF, CF), leakage current thresholds, and shock protection.',
    },
    sections: [
      {
        heading: { fr: 'Classification des parties appliquées', ar: 'تصنيف الأجزاء المطبقة', en: 'Applied Part Classes' },
        bullets: [
          { fr: 'Type B : protection de base (non destinée au contact cardiaque direct).', ar: 'النوع B: حماية أساسية دون ملامسة قلبية مباشرة.', en: 'Type B: basic protection, not for direct cardiac contact.' },
          { fr: 'Type BF : partie flottante isolée (échographie, oxymétrie, PNI).', ar: 'النوع BF: جزء عائم معزول (الإيكو، الأكسجين، الضغط).', en: 'Type BF: floating isolated applied part (ultrasound, SpO₂, NIBP).' },
          { fr: 'Type CF : norme la plus stricte pour contact cardiaque (ECG, cathéters).', ar: 'النوع CF: أعلى مستوى حماية للملامسة القلبية (ECG).', en: 'Type CF: strictest leakage limit for direct cardiac connection (ECG).' },
        ],
      },
      {
        heading: { fr: 'Contrôles périodiques (IEC 62353)', ar: 'الفحوصات الدورية (IEC 62353)', en: 'Recurrent Testing (IEC 62353)' },
        bullets: [
          { fr: 'Inspection visuelle de la fiche, du câble secteur et des boîtiers.', ar: 'فحص بصري للقابس والكابل والهيكل الخارجي.', en: 'Visual inspection of plug, mains cord, and enclosure integrity.' },
          { fr: 'Résistance de terre de protection (généralement ≤ 0,3 Ω avec cordon).', ar: 'مقاومة التأريض الوقائي (عادة ≤ 0.3 أوم).', en: 'Protective earth resistance check (typically ≤ 0.3 Ω with cord).' },
          { fr: 'Courants de fuite équipement et partie appliquée.', ar: 'قياس تيارات التسرب للجهاز والجزء المطبق.', en: 'Equipment and applied-part leakage current measurements.' },
        ],
      },
    ],
  },
  {
    id: 'lib-formulas-core',
    category: 'formulas',
    code: 'FRM-BIO-01',
    level: 'L2',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-10-01',
    tags: ['Larmor', 'Doppler', 'CMRR', 'Beer-Lambert', 'Nyquist'],
    title: {
      fr: 'Formulaire essentiel d’ingénierie biomédicale',
      ar: 'مجموعة القوانين الأساسية للهندسة الطبية الحيوية',
      en: 'Essential Biomedical Engineering Formula Sheet',
    },
    description: {
      fr: 'Regroupement des formules clés en imagerie, instrumentation, physiologie et traitement du signal.',
      ar: 'تجميع لأهم المعادلات في التصوير الطبي والأجهزة ومعالجة الإشارات.',
      en: 'Concise sheet of core equations across imaging, instrumentation, physiology, and DSP.',
    },
    sections: [
      {
        heading: { fr: 'Imagerie médicale', ar: 'التصوير الطبي', en: 'Medical Imaging' },
        bullets: [
          { fr: 'Profondeur ultrasonore : d = (c × t) / 2   (c ≈ 1540 m/s)', ar: 'عمق الصدى الصوتي: d = (c × t) / 2', en: 'Ultrasound depth: d = (c × t) / 2   (c ≈ 1540 m/s)' },
          { fr: 'Équation Doppler : Δf = (2 × f₀ × v × cosθ) / c', ar: 'معادلة دوبلر: Δf = (2 × f₀ × v × cosθ) / c', en: 'Doppler shift: Δf = (2 × f₀ × v × cosθ) / c' },
          { fr: 'Fréquence de Larmor (IRM) : f₀ = (γ / 2π) × B₀   (42,58 MHz/T)', ar: 'تردد لارمور (IRM): f₀ = 42.58 × B₀ ميغاهرتز', en: 'Larmor frequency (MRI): f₀ = (γ / 2π) × B₀   (42.58 MHz/T)' },
        ],
      },
      {
        heading: { fr: 'Instrumentation & Traitement du signal', ar: 'الأجهزة ومعالجة الإشارة', en: 'Instrumentation & Signal' },
        bullets: [
          { fr: 'TRMC (dB) : CMRR = 20 × log10(Ad / Acm)', ar: 'معامل الرفض: CMRR = 20 × log10(Ad / Acm)', en: 'CMRR (dB): 20 × log10(Ad / Acm)' },
          { fr: 'Nyquist : fs ≥ 2 × fmax', ar: 'نايكويست: fs ≥ 2 × fmax', en: 'Nyquist criterion: fs ≥ 2 × fmax' },
          { fr: 'Beer-Lambert : A = ε × l × C', ar: 'بير-لامبرت: A = ε × l × C', en: 'Beer-Lambert law: A = ε × l × C' },
          { fr: 'Énergie condensateur (défibrillateur) : E = ½ × C × V²', ar: 'طاقة المكثف: E = ½ × C × V²', en: 'Capacitor energy: E = ½ × C × V²' },
        ],
      },
    ],
  },
  {
    id: 'lib-ecg-guide',
    category: 'summary',
    deviceId: 'ecg',
    code: 'SUM-ECG-01',
    level: 'L1',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-09-22',
    tags: ['ECG', 'P-QRS-T', 'leads', 'filters'],
    title: {
      fr: 'Fiche synthèse : Électrocardiographe (ECG) 12 dérivations',
      ar: 'ملخص: جهاز تخطيط القلب الكهربائي (ECG)',
      en: 'Course Summary: 12-Lead Electrocardiograph (ECG)',
    },
    description: {
      fr: 'Triangle d’Einthoven, morphologie P-QRS-T, réglages papier standards et chaîne d’amplification.',
      ar: 'مثلث أيندهوفن، موجات P-QRS-T، قياسات الورق، وسلسلة التكبير.',
      en: 'Einthoven triangle, P-QRS-T morphology, standard paper speed/gain, and front-end chain.',
    },
    sections: [
      {
        heading: { fr: 'Repères standards du tracé', ar: 'القياسات القياسية للتخطيط', en: 'Standard Calibration' },
        bullets: [
          { fr: 'Vitesse standard : 25 mm/s → 1 petit carré (1 mm) = 0,04 s.', ar: 'السرعة القياسية 25 مم/ث ← المربع الصغير = 0.04 ثانية.', en: 'Speed: 25 mm/s → 1 small box (1 mm) = 0.04 s.' },
          { fr: 'Amplitude standard : 10 mm/mV → 1 grand carré (5 mm) = 0,5 mV.', ar: 'السعة القياسية 10 مم/ميلي فولت ← المربع الكبير = 0.5 ميلي فولت.', en: 'Gain: 10 mm/mV → 1 large box (5 mm) = 0.5 mV.' },
          { fr: 'Onde P (auricules), QRS (ventricules), Onde T (repolarisation ventriculaire).', ar: 'P (الأذينين)، QRS (البطينين)، T (إعادة الاستقطاب).', en: 'P wave (atria), QRS (ventricles), T wave (ventricular repolarization).' },
        ],
      },
    ],
  },
  {
    id: 'lib-iso-14971',
    category: 'standards',
    code: 'STD-14971',
    level: 'L3',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-10-10',
    tags: ['ISO 14971', 'risk', 'ISO 15189', 'ISO 13485'],
    title: {
      fr: 'Cartographie des normes biomédicales ISO clés',
      ar: 'دليل أبرز معايير ISO في الهندسة الطبية',
      en: 'Overview of Core Biomedical ISO Standards',
    },
    description: {
      fr: 'Synthèse pédagogique des normes ISO 13485, ISO 14971, ISO 15189 et IEC 60601-1-8.',
      ar: 'نظرة شاملة على معايير الجودة وإدارة المخاطر والمختبرات الطبية.',
      en: 'Educational map of ISO 13485, ISO 14971, ISO 15189, and IEC 60601-1-8.',
    },
    sections: [
      {
        heading: { fr: 'Normes incontournables', ar: 'المعايير الأساسية', en: 'Key Standards' },
        bullets: [
          { fr: 'ISO 13485 : système de management de la qualité pour les fabricants DM.', ar: 'ISO 13485: نظام إدارة الجودة لتصنيع الأجهزة الطبية.', en: 'ISO 13485: quality management system for medical device manufacturers.' },
          { fr: 'ISO 14971 : gestion des risques sur tout le cycle de vie.', ar: 'ISO 14971: إدارة المخاطر طوال دورة حياة الجهاز.', en: 'ISO 14971: risk management across product lifecycle.' },
          { fr: 'ISO 15189 : qualité et compétence des laboratoires médicaux.', ar: 'ISO 15189: جودة وكفاءة مختبرات التحاليل الطبية.', en: 'ISO 15189: quality and competence for clinical laboratories.' },
          { fr: 'IEC 60601-1-8 : systèmes d’alarme sonores et visuels.', ar: 'IEC 60601-1-8: أنظمة الإنذار الصوتية والضوئية.', en: 'IEC 60601-1-8: audible and visual alarm priorities.' },
        ],
      },
    ],
  },
  {
    id: 'lib-mri-safety',
    category: 'safety',
    deviceId: 'mri',
    code: 'SAF-MRI-01',
    level: 'L2',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-10-18',
    tags: ['MRI', '5 Gauss', 'zones', 'quench'],
    title: {
      fr: 'Sécurité IRM : Zones I à IV & ligne des 5 Gauss',
      ar: 'سلامة الرنين المغناطيسي: المناطق I إلى IV وخط 5 غاوس',
      en: 'MRI Safety: Zones I–IV & the 5-Gauss Line',
    },
    description: {
      fr: 'Comprendre l’effet projectile, le zonage réglementaire ACR et la gestion de la ligne 5 Gauss (0,5 mT).',
      ar: 'مبادئ الأمان المغناطيسي، وتقسيم الغرف، وخطر القذائف المعدنية.',
      en: 'Understanding projectile hazards, ACR safety zoning, and the 5-Gauss (0.5 mT) perimeter.',
    },
    sections: [
      {
        heading: { fr: 'Les 4 zones de sécurité', ar: 'مناطق الأمان الأربع', en: 'Four ACR Safety Zones' },
        bullets: [
          { fr: 'Zone I : accès public libre hors champ significatif.', ar: 'المنطقة I: وصول عام آمن.', en: 'Zone I: unrestricted public access.' },
          { fr: 'Zone II : accueil, questionnaire de dépistage ferromagnétique.', ar: 'المنطقة II: الاستقبال وفحص موانع الفحص.', en: 'Zone II: screening interface between public and controlled area.' },
          { fr: 'Zone III : accès strictement contrôlé (console opérateur).', ar: 'المنطقة III: وصول مقيد (غرفة التحكم).', en: 'Zone III: physically restricted operator area.' },
          { fr: 'Zone IV : salle de l’aimant — aucun objet ferromagnétique non vérifié.', ar: 'المنطقة IV: غرفة المغناطيس — يمنع دخول أي معدن مغناطيسي.', en: 'Zone IV: magnet room — strictly screened MR-Safe/Conditional items.' },
        ],
      },
    ],
  },
  {
    id: 'lib-us-artifacts',
    category: 'diagram-guide',
    deviceId: 'ultrasound',
    code: 'DGM-US-01',
    level: 'L2',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-11-02',
    tags: ['ultrasound', 'artifacts', 'B-mode', 'TGC'],
    title: {
      fr: 'Guide des artéfacts échographiques courants',
      ar: 'دليل أبرز تشوهات الصورة في الإيكو',
      en: 'Common Ultrasound Imaging Artifacts Guide',
    },
    description: {
      fr: 'Identifier cône d’ombre acoustique, renforcement postérieur, réverbération et cristal défectueux.',
      ar: 'تمييز الظل الصوتي والتعزيز الخلفي والانعكاس المتعدد.',
      en: 'Distinguishing acoustic shadowing, posterior enhancement, reverberation, and dropout.',
    },
    sections: [
      {
        heading: { fr: 'Reconnaître pour comprendre', ar: 'التعرف على التشوهات التعليمية', en: 'Educational Recognition' },
        bullets: [
          { fr: 'Ombre acoustique : bande sombre derrière une structure très atténuante/réfléchissante.', ar: 'الظل الصوتي: منطقة داكنة خلف جسم عالي الامتصاص.', en: 'Shadowing: dark zone behind strongly attenuating/reflective interfaces.' },
          { fr: 'Renforcement postérieur : zone plus claire derrière un milieu liquide peu atténuant.', ar: 'التعزيز الخلفي: سطوع أعلى خلف وسط سائل.', en: 'Enhancement: brighter deep echoes behind low-attenuation fluid.' },
          { fr: 'Dropout vertical : panne matérielle d’un élément PZT de la sonde.', ar: 'الخط العمودي الثابت: تلف عنصر كهروضغطي في المجس.', en: 'Vertical dropout: failed PZT array element in transducer.' },
        ],
      },
    ],
  },
  {
    id: 'lib-ct-hu',
    category: 'diagram-guide',
    deviceId: 'ct',
    code: 'DGM-CT-01',
    level: 'L2',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-11-08',
    tags: ['CT', 'Hounsfield', 'windowing', 'pitch'],
    title: {
      fr: 'Échelle Hounsfield & Fenêtrage TDM (CT)',
      ar: 'مقياس هونسفيلد وضبط النوافذ في التصوير المقطعي',
      en: 'Hounsfield Scale & CT Windowing Reference',
    },
    description: {
      fr: 'Valeurs typiques en unités UH et principes pédagogiques largeur/niveau de fenêtre (WW / WL).',
      ar: 'القيم المرجعية بوحدات هونسفيلد ومفهوم عرض ومستوى النافذة.',
      en: 'Typical HU tissue values and educational Window Width / Level (WW/WL) mapping.',
    },
    sections: [
      {
        heading: { fr: 'Repères UH fréquents', ar: 'قيم هونسفيلد المرجعية', en: 'Common HU Benchmarks' },
        bullets: [
          { fr: 'Air : −1000 HU · Poumon : −700 à −500 HU', ar: 'الهواء: -1000 · الرئة: -700 إلى -500', en: 'Air: −1000 HU · Lung: −700 to −500 HU' },
          { fr: 'Graisse : −120 à −50 HU · Eau : 0 HU', ar: 'الدهون: -120 إلى -50 · الماء: 0', en: 'Fat: −120 to −50 HU · Water: 0 HU' },
          { fr: 'Tissus mous : +20 à +80 HU · Os cortical : +700 à +2000 HU', ar: 'الأنسجة الرخوة: +20 إلى +80 · العظم: +700 إلى +2000', en: 'Soft tissue: +20 to +80 HU · Bone: +700 to +2000 HU' },
        ],
      },
    ],
  },
  {
    id: 'lib-vent-modes',
    category: 'study-guide',
    deviceId: 'ventilator',
    code: 'REV-VEN-01',
    level: 'L2',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-11-12',
    tags: ['ventilator', 'PEEP', 'FiO2', 'VCV', 'PCV'],
    title: {
      fr: 'Fiche de révision : Modes et courbes de ventilation',
      ar: 'بطاقة مراجعة: أنماط ومنحنيات التنفس الصناعي',
      en: 'Revision Sheet: Ventilation Modes & Loops',
    },
    description: {
      fr: 'Comparaison entre mode contrôlé en volume (VCV) et en pression (PCV), notion de PEEP et rapport I:E.',
      ar: 'مقارنة بين التحكم بالحجم (VCV) والتحكم بالضغط (PCV) ومفهوم PEEP.',
      en: 'Comparing volume-controlled (VCV) vs pressure-controlled (PCV) breaths, PEEP, and I:E ratio.',
    },
    sections: [
      {
        heading: { fr: 'Variables clés', ar: 'المتغيرات الأساسية', en: 'Key Variables' },
        bullets: [
          { fr: 'VCV : volume courant garanti, débit constant, pression variable selon compliance.', ar: 'VCV: حجم ثابت وضغط متغير حسب مطاوعة الرئة.', en: 'VCV: constant tidal volume/flow; pressure varies with compliance.' },
          { fr: 'PCV : pression limitée garantie, débit décélérant, volume variable.', ar: 'PCV: ضغط محدد وتدفق متناقص وحجم متغير.', en: 'PCV: set inspiratory pressure; decelerating flow and variable volume.' },
          { fr: 'PEEP : pression positive de fin d’expiration évitant le collapsus alvéolaire.', ar: 'PEEP: ضغط إيجابي بنهاية الزفير يمنع انخماص الحويصلات.', en: 'PEEP: positive end-expiratory pressure maintaining alveolar recruitment.' },
        ],
      },
    ],
  },
  {
    id: 'lib-defib-study',
    category: 'study-guide',
    deviceId: 'defibrillator',
    code: 'REV-DEF-01',
    level: 'L3',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-11-20',
    tags: ['defibrillator', 'biphasic', 'impedance', 'IEC 60601-2-4'],
    title: {
      fr: 'Révision : Défibrillation biphasique & sécurité test',
      ar: 'مراجعة: إزالة الرجفان ثنائي الطور وفحص الأمان',
      en: 'Study Guide: Biphasic Defibrillation & Safety Check',
    },
    description: {
      fr: 'Avantage des ondes biphasiques tronquées exponentielles, calcul d’énergie capacitif et vérifications préventives.',
      ar: 'مميزات الموجة ثنائية الطور وحساب طاقة المكثف والصيانة الوقائية.',
      en: 'Advantages of biphasic truncated exponential waveforms, capacitor energy math, and preventive checks.',
    },
    sections: [
      {
        heading: { fr: 'Concepts d’ingénierie', ar: 'مفاهيم هندسية', en: 'Engineering Concepts' },
        bullets: [
          { fr: 'Énergie biphasique efficace à des niveaux plus faibles (120–200 J vs 360 J monophasique).', ar: 'كفاءة أعلى بطاقة أقل مقارنة بأحادي الطور.', en: 'Higher efficacy at lower energy (120–200 J vs 360 J monophasic).' },
          { fr: 'Vérification périodique : énergie délivrée sur analyseur 50 Ω (±15 %).', ar: 'اختبار دوري للطاقة على حمل 50 أوم بدقة ±15%.', en: 'Periodic QA test: delivered energy across 50 Ω load (±15%).' },
        ],
      },
    ],
  },
  {
    id: 'lib-hemo-summary',
    category: 'summary',
    deviceId: 'hemodialysis',
    code: 'SUM-HEM-01',
    level: 'L2',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-11-26',
    tags: ['hemodialysis', 'diffusion', 'ultrafiltration', 'osmosis'],
    title: {
      fr: 'Résumé : Hémodialyse & traitement d’eau osmosée',
      ar: 'ملخص: جهاز غسيل الكلى ومعالجة المياه',
      en: 'Summary: Hemodialysis & RO Water Treatment',
    },
    description: {
      fr: 'Architecture double circuit sang / dialysat, détection d’air veineux, conductivité et osmose inverse.',
      ar: 'الدائرة المزدوجة للدم ومحلول الغسيل ومراقبة التوصيلية والتناضح العكسي.',
      en: 'Dual blood/dialysate architecture, venous air trapping, conductivity monitoring, and RO water.',
    },
    sections: [
      {
        heading: { fr: 'Points essentiels', ar: 'نقاط رئيسية', en: 'Core Points' },
        bullets: [
          { fr: 'Circuit sang (pompe péristaltique, détecteur bulles) isolé du circuit dialysat.', ar: 'فصل كامل بين دائرة الدم ومحلول الغسيل.', en: 'Blood circuit isolated from dialysate path across semi-permeable fibers.' },
          { fr: 'Conductivité et température surveillées en permanence avant le dialyseur.', ar: 'مراقبة مستمرة للتوصيلية والحرارة.', en: 'Continuous conductivity and temperature safety loops.' },
        ],
      },
    ],
  },
  {
    id: 'lib-biomed-qa',
    category: 'safety',
    code: 'SAF-QA-01',
    level: 'L3',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-12-01',
    tags: ['GMAO', 'CMMS', 'MTBF', 'MTTR', 'calibration'],
    title: {
      fr: 'Méthodologie de maintenance biomédicale & GMAO',
      ar: 'منهجية الصيانة الطبية ونظام إدارة الصيانة (CMMS)',
      en: 'Biomedical Maintenance & CMMS Methodology',
    },
    description: {
      fr: 'Indicateurs clés MTBF / MTTR / disponibilité, inventaire criticité et traçabilité métrologique.',
      ar: 'مؤشرات الأداء MTBF و MTTR وجدولة المعايرة والتوثيق.',
      en: 'Key reliability KPIs (MTBF, MTTR, availability), risk-based PM scheduling, and traceability.',
    },
    sections: [
      {
        heading: { fr: 'Indicateurs GMAO', ar: 'مؤشرات الصيانة', en: 'CMMS KPIs' },
        bullets: [
          { fr: 'Disponibilité = MTBF / (MTBF + MTTR)', ar: 'الجاهزية = MTBF / (MTBF + MTTR)', en: 'Availability = MTBF / (MTBF + MTTR)' },
          { fr: 'Priorisation selon criticité clinique (supports de vie en tête).', ar: 'ترتيب الأولويات حسب الخطورة السريرية.', en: 'Risk-based prioritization placing life-support equipment first.' },
        ],
      },
    ],
  },
  {
    id: 'lib-xray-guide',
    category: 'summary',
    deviceId: 'xray',
    code: 'SUM-XRY-01',
    level: 'L1',
    author: 'MedDevice Academy Editorial',
    updatedAt: '2026-12-05',
    tags: ['X-ray', 'ALARA', 'Bremsstrahlung', 'kVp'],
    title: {
      fr: 'Radioprotection & principe ALARA en radiographie',
      ar: 'الوقاية من الإشعاع ومبدأ ALARA في التصوير الشعاعي',
      en: 'Radiation Protection & ALARA Principle',
    },
    description: {
      fr: 'Temps, distance (loi en 1/d²) et écrans de protection plombés appliqués aux salles X et CT.',
      ar: 'الزمن والمسافة (قانون التربيع العكسي) والدروع الواقية من الرصاص.',
      en: 'Time, distance (inverse square law), and lead shielding fundamentals for X-ray and CT rooms.',
    },
    sections: [
      {
        heading: { fr: 'Les 3 piliers ALARA', ar: 'ركائز الوقاية الثلاث', en: 'Three ALARA Pillars' },
        bullets: [
          { fr: 'Temps : réduire au strict minimum la durée d’exposition.', ar: 'الزمن: تقليل مدة التعرض قدر الإمكان.', en: 'Time: minimize exposure duration.' },
          { fr: 'Distance : doubler la distance divise la dose par 4 (I ∝ 1/d²).', ar: 'المسافة: مضاعفة المسافة تقلل الجرعة إلى الربع.', en: 'Distance: doubling distance cuts intensity by 4× (1/d²).' },
          { fr: 'Écran : tabliers plombés, paravents et murs barytés.', ar: 'الحواجز: المآزر الرصاصية والجدران الواقية.', en: 'Shielding: lead aprons, mobile barriers, and shielded walls.' },
        ],
      },
    ],
  },
];
