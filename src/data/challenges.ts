import type { ChallengeId, LocalizedText } from '../types/academy.ts';

export interface ChallengeItem {
  id: string;
  points: number;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface EngineeringChallenge {
  id: ChallengeId;
  maxPoints: number;
  difficulty: 'easy' | 'medium' | 'hard';
  title: LocalizedText;
  summary: LocalizedText;
  badgeCode: string;
  items: ChallengeItem[];
}

export const CHALLENGES: EngineeringChallenge[] = [
  {
    id: 'ecg-components',
    maxPoints: 100,
    difficulty: 'easy',
    badgeCode: 'CH-01',
    title: {
      fr: 'Identification de la chaîne ECG',
      ar: 'التعرف على مكونات سلسلة ECG',
      en: 'ECG Signal Chain Identification',
    },
    summary: {
      fr: 'Associez chaque onde et étage électronique de l’électrocardiographe à son rôle exact.',
      ar: 'حدد دور كل موجة ومرحلة إلكترونية في جهاز تخطيط القلب.',
      en: 'Identify each ECG wave and front-end electronic stage by its exact biomedical function.',
    },
    items: [
      {
        id: 'ecgc-1',
        points: 25,
        prompt: {
          fr: 'Quelle onde reflète la dépolarisation des oreillettes ?',
          ar: 'أي موجة تمثل إزالة استقطاب الأذينين؟',
          en: 'Which wave reflects atrial depolarization?',
        },
        options: [
          { fr: 'Onde P', ar: 'موجة P', en: 'P wave' },
          { fr: 'Complexe QRS', ar: 'مركب QRS', en: 'QRS complex' },
          { fr: 'Onde T', ar: 'موجة T', en: 'T wave' },
          { fr: 'Ligne isoélectrique', ar: 'خط الأساس', en: 'Isoelectric line' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’onde P précède toujours le complexe QRS et traduit l’excitation initiale des oreillettes.',
          ar: 'تسبق موجة P مركب QRS وتعبر عن بدء التنشيط الأذيني.',
          en: 'The P wave precedes the QRS complex and tracks atrial electrical activation.',
        },
      },
      {
        id: 'ecgc-2',
        points: 25,
        prompt: {
          fr: 'Quel étage électronique rejette activement le bruit secteur 50/60 Hz via l’électrode N ?',
          ar: 'أي مرحلة إلكترونية تقلل تشويش 50/60 هرتز عبر القطب N؟',
          en: 'Which circuit actively cancels 50/60 Hz mains hum via the right-leg electrode (N)?',
        },
        options: [
          { fr: 'Circuit DRL (Right Leg Drive)', ar: 'دارة قيادة الساق اليمنى (DRL)', en: 'Right Leg Drive (DRL)' },
          { fr: 'Tête thermique', ar: 'رأس الطباعة الحرارية', en: 'Thermal printhead' },
          { fr: 'Générateur haute tension', ar: 'مولد الجهد العالي', en: 'High-voltage converter' },
          { fr: 'Pompe péristaltique', ar: 'مضخة تمعجية', en: 'Peristaltic motor' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le DRL inverse la tension de mode commun et améliore fortement le CMRR de l’acquisition.',
          ar: 'يعكس DRL إشارة التشويش المشترك لإلغائها ورفع CMRR.',
          en: 'DRL drives an inverted common-mode signal back to cancel mains pickup and boost CMRR.',
        },
      },
      {
        id: 'ecgc-3',
        points: 25,
        prompt: {
          fr: 'Quelle classe de sécurité patient protège le cœur contre les microchocs (< 10 µA) ?',
          ar: 'أي فئة حماية تمنع الصدمات الدقيقة للقلب (< 10 ميكروأمبير)؟',
          en: 'Which IEC 60601-1 applied-part class limits cardiac microshock leakage (< 10 µA)?',
        },
        options: [
          { fr: 'Type CF (Cardiac Floating)', ar: 'الفئة CF', en: 'Type CF (Cardiac Floating)' },
          { fr: 'Type B mis à la terre', ar: 'الفئة B المؤرضة', en: 'Earthed Type B' },
          { fr: 'IP65', ar: 'IP65', en: 'IP65' },
          { fr: 'Classe II domestique', ar: 'الفئة المنزلية II', en: 'Domestic Class II' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Type CF isole galvaniquement les câbles patient afin d’éviter tout courant dangereux traversant le myocarde.',
          ar: 'توفر الفئة CF أعلى عزل كهربائي للأجزاء الملامسة للقلب أو الموصلة له.',
          en: 'Type CF guarantees floating isolation for the highest protection against myocardial microshock.',
        },
      },
      {
        id: 'ecgc-4',
        points: 25,
        prompt: {
          fr: 'Quelle borne basse fréquence préserve le segment ST contre toute distorsion ?',
          ar: 'أي حد تردد منخفض يحافظ على دقة مقطع ST دون تشويه؟',
          en: 'Which low-frequency cutoff preserves the ST segment without baseline distortion?',
        },
        options: [
          { fr: '0,05 Hz', ar: '0.05 هرتز', en: '0.05 Hz' },
          { fr: '5 Hz', ar: '5 هرتز', en: '5 Hz' },
          { fr: '50 Hz', ar: '50 هرتز', en: '50 Hz' },
          { fr: '150 Hz', ar: '150 هرتز', en: '150 Hz' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Un filtre passe-haut à 0,05 Hz laisse passer les composantes très lentes du segment ST essentielles au diagnostic.',
          ar: 'يسمح الحد 0.05 هرتز بمرور التغيرات البطيئة المهمة لتحليل مقطع ST.',
          en: 'The 0.05 Hz diagnostic high-pass corner avoids distorting slow ST-segment shifts.',
        },
      },
    ],
  },
  {
    id: 'device-matching',
    maxPoints: 120,
    difficulty: 'easy',
    badgeCode: 'CH-02',
    title: {
      fr: 'Association appareil ↔ fonction clinique',
      ar: 'مطابقة الجهاز مع وظيفته السريرية',
      en: 'Device-to-Function Matching',
    },
    summary: {
      fr: 'Reliez 6 équipements hospitaliers essentiels à leur fonction biomédicale principale.',
      ar: 'طابق 6 أجهزة استشفائية أساسية مع وظيفتها الطبية الحيوية الرئيسية.',
      en: 'Match 6 essential hospital devices with their primary clinical engineering function.',
    },
    items: [
      {
        id: 'dm-1',
        points: 20,
        prompt: {
          fr: 'Quel dispositif délivre des coupes anatomiques 3D en mesurant les Unités Hounsfield (UH) ?',
          ar: 'أي جهاز ينتج صوراً مقطعية ثلاثية الأبعاد باستخدام وحدات هاونسفيلد (HU)؟',
          en: 'Which device generates 3D cross-sectional images calibrated in Hounsfield Units (HU)?',
        },
        options: [
          { fr: 'Scanner TDM (CT)', ar: 'التصوير المقطعي المحوسب (CT)', en: 'CT Scanner' },
          { fr: 'IRM', ar: 'الرنين المغناطيسي', en: 'MRI Scanner' },
          { fr: 'Échographe', ar: 'الإيكوغراف', en: 'Ultrasound' },
          { fr: 'Oxymètre de pouls', ar: 'مقياس التأكسج', en: 'Pulse oximeter' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le scanner TDM mesure l’atténuation des rayons X autour du patient et l’exprime en UH (eau = 0 UH).',
          ar: 'يحسب التصوير المقطعي معامل توهين الأشعة السينية ويعرضه بوحدات HU.',
          en: 'CT reconstructs X-ray attenuation relative to water (0 HU) and air (-1000 HU).',
        },
      },
      {
        id: 'dm-2',
        points: 20,
        prompt: {
          fr: 'Quel appareil supplée la fonction rénale par diffusion et ultrafiltration à contre-courant ?',
          ar: 'أي جهاز يعوض وظيفة الكلى عبر الانتشار والترشيح الفائق بالتدفق المتعاكس؟',
          en: 'Which unit replaces kidney clearance via counter-current diffusion and ultrafiltration?',
        },
        options: [
          { fr: 'Générateur d’hémodialyse', ar: 'جهاز الغسيل الكلوي', en: 'Hemodialysis machine' },
          { fr: 'Pompe à perfusion', ar: 'مضخة التسريب', en: 'Infusion pump' },
          { fr: 'Ventilateur mécanique', ar: 'جهاز التنفس الصناعي', en: 'Mechanical ventilator' },
          { fr: 'Bistouri électrique', ar: 'المشرط الكهربائي', en: 'Electrosurgical unit' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’hémodialyseur épure le sang des toxines urémiques et retire l’excès hydrique grâce à la TMP.',
          ar: 'ينقي الغسيل الكلوي الدم من اليوريا والماء الزائد عبر غشاء نصف نفاذ.',
          en: 'Dialysis clears uremic solutes by diffusion and excess fluid via transmembrane pressure.',
        },
      },
      {
        id: 'dm-3',
        points: 20,
        prompt: {
          fr: 'Quel appareil maintient l’ouverture alvéolaire en fin d’expiration via la PEEP ?',
          ar: 'أي جهاز يحافظ على انفتاح الحويصلات الرئوية في نهاية الزفير باستخدام PEEP؟',
          en: 'Which system sustains alveolar patency at end-expiration using PEEP?',
        },
        options: [
          { fr: 'Ventilateur mécanique', ar: 'جهاز التنفس الصناعي', en: 'Mechanical ventilator' },
          { fr: 'Tensiomètre NIBP', ar: 'جهاز قياس الضغط', en: 'NIBP monitor' },
          { fr: 'Autoclave vapeur', ar: 'الأوتوكلاف', en: 'Steam autoclave' },
          { fr: 'Défibrillateur', ar: 'مزيل الرجفان', en: 'Defibrillator' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le respirateur régule FiO₂, volume courant, débit et PEEP pour suppléer la respiration.',
          ar: 'يتحكم جهاز التنفس الصناعي بنسبة الأكسجين والحجم الجاري والضغط الإيجابي.',
          en: 'Mechanical ventilators regulate FiO₂, tidal volume, flow, and PEEP.',
        },
      },
      {
        id: 'dm-4',
        points: 20,
        prompt: {
          fr: 'Quel équipement stérilise les instruments métalliques à 134 °C sous vapeur saturée ?',
          ar: 'أي جهاز يعقم الأدوات الجراحية بالبخار المشبع عند 134 مئوية؟',
          en: 'Which unit sterilizes surgical stainless instruments using 134 °C saturated steam?',
        },
        options: [
          { fr: 'Autoclave vapeur', ar: 'جهاز الأوتوكلاف', en: 'Steam autoclave' },
          { fr: 'Spectrophotomètre', ar: 'مقياس الطيف الضوئي', en: 'Spectrophotometer' },
          { fr: 'Centrifugeuse', ar: 'الطارد المركزي', en: 'Centrifuge' },
          { fr: 'Échographe Doppler', ar: 'إيكوغراف دوبلر', en: 'Doppler ultrasound' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La vapeur saturée sous pression détruit bactéries, virus et spores (validée par Bowie-Dick et spores).',
          ar: 'يقضي البخار المضغوط على الميكروبات والأبواغ المقاومة للحرارة.',
          en: 'Pressurized saturated steam destroys vegetative microbes and bacterial spores.',
        },
      },
      {
        id: 'dm-5',
        points: 20,
        prompt: {
          fr: 'Quel dispositif administre un soluté ou médicament fictif à débit très précis en mL/h ?',
          ar: 'أي جهاز يضخ المحاليل بدقة عالية مقاسة بالملليلتر في الساعة (mL/h)؟',
          en: 'Which device delivers fluids at tightly controlled flow rates measured in mL/h?',
        },
        options: [
          { fr: 'Pompe à perfusion volumétrique', ar: 'مضخة التسريب الوريدي', en: 'Volumetric infusion pump' },
          { fr: 'Moniteur patient', ar: 'شاشة مراقبة المريض', en: 'Patient monitor' },
          { fr: 'Radiographie DR', ar: 'الأشعة الرقمية', en: 'DR X-ray unit' },
          { fr: 'Electrocardiographe', ar: 'جهاز ECG', en: 'Electrocardiograph' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le moteur pas-à-pas et les capteurs ultrasoniques garantissent la précision du débit et détectent l’air.',
          ar: 'يضمن المحرك الخطوي والحساسات دقة الضخ وأمان الخط الوريدي.',
          en: 'Stepper-driven peristaltic fingers and safety sensors maintain accurate delivery rates.',
        },
      },
      {
        id: 'dm-6',
        points: 20,
        prompt: {
          fr: 'Quel appareil utilise la résonance des protons ¹H dans un champ magnétique intense ?',
          ar: 'أي جهاز يعتمد على رنين بروتونات الهيدروجين داخل مجال مغناطيسي قوي؟',
          en: 'Which scanner images hydrogen proton (¹H) resonance inside a strong magnetic field?',
        },
        options: [
          { fr: 'IRM (Imagerie par Résonance Magnétique)', ar: 'الرنين المغناطيسي (MRI)', en: 'MRI scanner' },
          { fr: 'Scanner TDM', ar: 'المقطعي المحوسب (CT)', en: 'CT scanner' },
          { fr: 'Bistouri bipolaire', ar: 'مشرط ثنائي القطب', en: 'Bipolar ESU' },
          { fr: 'Automate d’hématologie', ar: 'جهاز تحليل الدم', en: 'Hematology analyzer' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’IRM produit un contraste exceptionnel des tissus mous sans rayonnement ionisant.',
          ar: 'يتميز الرنين بتباين ممتاز للأنسجة الرخوة دون استخدام إشعاعات مؤينة.',
          en: 'MRI produces high soft-tissue contrast without exposing patients to ionizing radiation.',
        },
      },
    ],
  },
  {
    id: 'sensor-principles',
    maxPoints: 120,
    difficulty: 'medium',
    badgeCode: 'CH-03',
    title: {
      fr: 'Principes physiques des capteurs',
      ar: 'المبادئ الفيزيائية للحساسات الطبية',
      en: 'Biomedical Sensor Operating Principles',
    },
    summary: {
      fr: 'Identifiez la loi ou le phénomène physique au cœur de 6 capteurs biomédicaux clés.',
      ar: 'تعرّف على الظاهرة الفيزيائية الأساسية خلف 6 حساسات طبية مهمة.',
      en: 'Pinpoint the exact physical phenomenon inside 6 core biomedical transducers.',
    },
    items: [
      {
        id: 'sp-1',
        points: 20,
        prompt: { fr: 'Cristaux PZT d’une sonde échographique :', ar: 'بلورات PZT في مسبار الإيكوغراف:', en: 'PZT crystals in an ultrasound probe:' },
        options: [
          { fr: 'Effet piézoélectrique', ar: 'التأثير الكهروضغطي', en: 'Piezoelectric effect' },
          { fr: 'Loi de Beer-Lambert', ar: 'قانون بير-لامبرت', en: 'Beer-Lambert law' },
          { fr: 'Effet Coulter', ar: 'مبدأ كولتر', en: 'Coulter impedance' },
          { fr: 'Effet Joule seul', ar: 'تأثير جول فقط', en: 'Joule heating alone' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Ils convertissent réversiblement tension électrique et vibration mécanique ultrasonore.',
          ar: 'تحوّل الكهرباء إلى موجات فوق صوتية والعكس عند استقبال الصدى.',
          en: 'PZT crystals convert electrical excitation into acoustic waves and back into electrical echoes.',
        },
      },
      {
        id: 'sp-2',
        points: 20,
        prompt: { fr: 'Capteur SpO2 (LED 660 nm & 940 nm + photodiode) :', ar: 'حساس SpO2 (660 و940 نانومتر):', en: 'SpO2 sensor (660 nm & 940 nm LEDs):' },
        options: [
          { fr: 'Loi de Beer-Lambert (absorption optique)', ar: 'قانون بير-لامبرت للامتصاص الضوئي', en: 'Beer-Lambert optical absorption' },
          { fr: 'Précession de Larmor', ar: 'ترنح لارمور', en: 'Larmor precession' },
          { fr: 'Déflexion magnétique', ar: 'الانحراف المغناطيسي', en: 'Magnetic deflection' },
          { fr: 'Capteur piézorésistif', ar: 'حساس ضغط كهرومقاومي', en: 'Piezoresistive strain' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’oxyhémoglobine et la désoxyhémoglobine absorbent différemment le rouge et l’infrarouge.',
          ar: 'يختلف امتصاص الهيموغلوبين المؤكسج وغير المؤكسج للضوء الأحمر وتحت الأحمر.',
          en: 'HbO₂ and deoxygenated Hb absorb red and infrared wavelengths differently.',
        },
      },
      {
        id: 'sp-3',
        points: 20,
        prompt: { fr: 'Capteur de pression interne d’un tensiomètre NIBP :', ar: 'حساس الضغط الداخلي في جهاز قياس ضغط الدم:', en: 'Internal pressure sensor of an NIBP cuff monitor:' },
        options: [
          { fr: 'Pont piézorésistif (jauge de contrainte)', ar: 'حساس ضغط كهرومقاومي', en: 'Piezoresistive strain bridge' },
          { fr: 'Tube photomultiplicateur X', ar: 'أنبوب مضاعف ضوئي', en: 'X-ray photomultiplier' },
          { fr: 'Antenne radiofréquence', ar: 'ملف تردد راديوي', en: 'RF coil' },
          { fr: 'Cellule galvanique O₂', ar: 'خلية أكسجين كيميائية', en: 'Galvanic O₂ cell' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La déformation d’une membrane silicium fait varier sa résistance proportionnellement à la pression.',
          ar: 'يتغير مقدار المقاومة الكهربائية مع تغير ضغط الهواء داخل الكفة.',
          en: 'Membrane deflection shifts bridge resistance in proportion to pneumatic pressure.',
        },
      },
      {
        id: 'sp-4',
        points: 20,
        prompt: { fr: 'Compteur automatique de cellules sanguines en hématologie :', ar: 'عداد خلايا الدم في أجهزة التحليل المخبرية:', en: 'Automated blood cell counter in hematology:' },
        options: [
          { fr: 'Principe Coulter (impédance électrique)', ar: 'مبدأ كولتر (تغير المعاوقة الكهربائية)', en: 'Coulter principle (electrical impedance)' },
          { fr: 'Relaxation T1/T2', ar: 'الارتخاء T1/T2', en: 'T1/T2 relaxation' },
          { fr: 'Bague collectrice Slip Ring', ar: 'حلقة الانزلاق', en: 'Slip ring coupling' },
          { fr: 'Effet de freinage (Bremsstrahlung)', ar: 'الإشعاع الكابح', en: 'Bremsstrahlung' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Chaque globule passant par un micro-orifice crée une impulsion proportionnelle à son volume.',
          ar: 'تحدث كل خلية نبضة كهربائية يتناسب ارتفاعها مع حجمها.',
          en: 'Each cell crossing the micro-aperture triggers a pulse proportional to cell volume.',
        },
      },
      {
        id: 'sp-5',
        points: 20,
        prompt: { fr: 'Détecteur de bulles d’air d’une pompe à perfusion ou dialyse :', ar: 'كاشف فقاعات الهواء في مضخات التسريب أو الغسيل الكلوي:', en: 'Air-in-line bubble detector in infusion or dialysis:' },
        options: [
          { fr: 'Transmission / réflexion ultrasonique', ar: 'انعكاس الموجات فوق الصوتية', en: 'Ultrasonic transmission/reflection' },
          { fr: 'Capteur de champ B₀', ar: 'حساس مجال مغناطيسي', en: 'Static B₀ field sensor' },
          { fr: 'Électrode Ag/AgCl cutanée', ar: 'قطب Ag/AgCl', en: 'Ag/AgCl skin electrode' },
          { fr: 'Filtre en aluminium', ar: 'مرشح ألمنيوم', en: 'Aluminum beam filter' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’air bloque presque totalement la transmission acoustique par rapport au liquide.',
          ar: 'يمنع الهواء مرور الموجات الصوتية مقارنة بالسائل مما يفعّل الإنذار فوراً.',
          en: 'Air sharply attenuates acoustic energy compared to liquid, immediately triggering an alarm.',
        },
      },
      {
        id: 'sp-6',
        points: 20,
        prompt: { fr: 'Capteur FiO₂ interne d’un ventilateur mécanique :', ar: 'حساس قياس نسبة الأكسجين FiO₂ داخل جهاز التنفس:', en: 'Internal FiO₂ sensor inside a mechanical ventilator:' },
        options: [
          { fr: 'Cellule électrochimique galvanique à O₂', ar: 'خلية كيميائية كهربائية للأكسجين', en: 'Galvanic electrochemical oxygen cell' },
          { fr: 'Réseau de diffraction optique', ar: 'شبكة حيود ضوئية', en: 'Optical diffraction grating' },
          { fr: 'Grille de plomb', ar: 'شبكة رصاصية', en: 'Lead anti-scatter grid' },
          { fr: 'Transistor IGBT', ar: 'مفتاح IGBT', en: 'IGBT power switch' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La réaction chimique proportionnelle à la pression partielle d’O₂ génère un courant mesurable.',
          ar: 'تولد الخلية تياراً كهربائياً يتناسب مع تركيز الأكسجين في الهواء.',
          en: 'Electrochemical reduction produces a current proportional to oxygen partial pressure.',
        },
      },
    ],
  },
  {
    id: 'safety-audit',
    maxPoints: 150,
    difficulty: 'medium',
    badgeCode: 'CH-04',
    title: {
      fr: 'Audit d’erreurs de sécurité',
      ar: 'كشف أخطاء السلامة والتجهيز',
      en: 'Safety Setup Error Audit',
    },
    summary: {
      fr: 'Repérez l’erreur critique dans 4 scénarios d’ingénierie et de sécurité hospitalière.',
      ar: 'اكتشف الخطأ الخطير في 4 سيناريوهات للسلامة في البيئة الاستشفائية.',
      en: 'Identify the critical safety mistake in 4 simulated hospital equipment setups.',
    },
    items: [
      {
        id: 'sa-1',
        points: 35,
        prompt: {
          fr: 'Un technicien entre en salle d’aimant IRM 1,5 T avec une bouteille d’oxygène en acier pour dépanner un patient. Quel est le risque majeur ?',
          ar: 'يدخل فني إلى غرفة الرنين المغناطيسي 1.5 تسلا حاملاً أسطوانة أكسجين فولاذية. ما الخطر الرئيسي؟',
          en: 'Someone brings a ferromagnetic steel oxygen cylinder into a 1.5 T MRI room. What is the critical hazard?',
        },
        options: [
          { fr: 'Effet projectile violent vers le centre de l’aimant B₀ toujours actif', ar: 'انجذاب عنيف (تأثير المقذوف) نحو قلب المغناطيس النشط دائماً', en: 'Lethal projectile acceleration toward the always-on B₀ magnet' },
          { fr: 'Usure du papier thermique ECG', ar: 'تلف ورق الطباعة', en: 'Thermal ECG paper wear' },
          { fr: 'Baisse de résolution du microscope', ar: 'ضعف دقة المجهر', en: 'Lower microscope resolution' },
          { fr: 'Aucun risque si la console est éteinte', ar: 'لا خطر إن كانت الشاشة مغلقة', en: 'No risk if the console is off' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le champ B₀ d’une IRM supraconductrice reste actif en permanence 24h/24.',
          ar: 'يبقى المجال المغناطيسي فعالاً طوال الوقت حتى مع إيقاف لوحة التشغيل.',
          en: 'Superconducting MRI magnets stay energized continuously even when the operator console is shut down.',
        },
      },
      {
        id: 'sa-2',
        points: 35,
        prompt: {
          fr: 'Un brassard NIBP adulte est laissé en mode « Adulte » sur un nouveau-né. Que risque-t-on ?',
          ar: 'ترك جهاز قياس الضغط على وضع «البالغين» عند القياس لحديث الولادة. ما الخطر؟',
          en: 'An NIBP monitor is left in Adult mode while measuring a neonate. What hazard arises?',
        },
        options: [
          { fr: 'Surpression dangereuse (jusqu’à 300 mmHg) pouvant léser les vaisseaux du nourrisson', ar: 'ضغط نفخ مفرط قد يضر بأوعية الرضيع الدقيقة', en: 'Excessive cuff inflation (up to 300 mmHg) risking vascular injury' },
          { fr: 'Aucune différence de pression', ar: 'لا يوجد فرق في الضغط', en: 'No pressure difference' },
          { fr: 'Évaporation de l’hélium', ar: 'تبخر الهيليوم', en: 'Helium boil-off' },
          { fr: 'Déclenchement d’un artefact en anneau', ar: 'تشوه حلقي', en: 'CT ring artifact' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le mode néonatal abaisse la pression maximale de sécurité à ~150 mmHg.',
          ar: 'يخفض وضع حديثي الولادة حد الأمان الأقصى للضغط بشكل كبير.',
          en: 'Neonatal mode lowers overpressure protection caps to ~150 mmHg.',
        },
      },
      {
        id: 'sa-3',
        points: 40,
        prompt: {
          fr: 'Au bloc opératoire, un bistouri électrique monopolaire est activé alors que l’antiseptique alcoolique est encore humide sur la peau.',
          ar: 'تم تشغيل المشرط الكهربائي أحادي القطب بينما المعقم الكحولي لا يزال رطباً على الجلد.',
          en: 'A monopolar electrosurgical unit is activated while alcohol-based skin prep is still wet.',
        },
        options: [
          { fr: 'Risque d’incendie chirurgical immédiat par étincelle HF', ar: 'خطر اشتعال حريق جراحي فوري بسبب شرارة التردد العالي', en: 'Immediate operating-room fire from RF spark ignition' },
          { fr: 'Refroidissement automatique du patient', ar: 'تبريد تلقائي للمريض', en: 'Automatic patient cooling' },
          { fr: 'Amélioration du contraste', ar: 'تحسين تباين الصورة', en: 'Improved image contrast' },
          { fr: 'Diminution du temps d’exposition X', ar: 'تقليل زمن الأشعة', en: 'Shorter X-ray exposure' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Les vapeurs alcooliques inflammables doivent impérativement sécher avant toute activation HF.',
          ar: 'يجب انتظار الجفاف التام وتبخر الكحول قبل استعمال أي جهاز يطلق شرارة.',
          en: 'Flammable alcohol vapors must evaporate completely before RF activation.',
        },
      },
      {
        id: 'sa-4',
        points: 40,
        prompt: {
          fr: 'Une centrifugeuse de laboratoire démarre avec un seul tube non équilibré placé dans le rotor.',
          ar: 'بدأ تشغيل جهاز طرد مركزي بأنبوب واحد غير موازَن داخل الدوار.',
          en: 'A laboratory centrifuge is started with a single unbalanced tube in the rotor.',
        },
        options: [
          { fr: 'Vibrations destructrices et risque de rupture mécanique du rotor', ar: 'اهتزازات عنيفة قد تؤدي لتكسر الدوار وتلف الجهاز', en: 'Destructive vibration and potential rotor failure hazard' },
          { fr: 'Séparation plus rapide sans risque', ar: 'فصل أسرع بدون أي خطر', en: 'Faster separation with no hazard' },
          { fr: 'Stérilisation automatique', ar: 'تعقيم تلقائي', en: 'Automatic sterilization' },
          { fr: 'Réduction du courant de fuite', ar: 'انخفاض تيار التسرب', en: 'Lower leakage current' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Les tubes doivent toujours être placés en paires symétriques de masse égale.',
          ar: 'يجب دائماً موازنة الأنابيب بشكل متقابل وبنفس الكتلة قبل التشغيل.',
          en: 'Tubes must always be balanced symmetrically in equal-mass opposing slots.',
        },
      },
    ],
  },
  {
    id: 'biomed-calculations',
    maxPoints: 160,
    difficulty: 'hard',
    badgeCode: 'CH-05',
    title: {
      fr: 'Calculs de génie biomédical',
      ar: 'حسابات الهندسة الطبية الحيوية',
      en: 'Biomedical Engineering Calculations',
    },
    summary: {
      fr: 'Résolvez 4 calculs essentiels : Larmor IRM, vitesse ultrasonore, énergie capaciteur et débit.',
      ar: 'حل 4 مسائل أساسية: تردد لارمور، زمن الصدى، طاقة المكثف ومعدل التسريب.',
      en: 'Solve 4 core biomedical physics calculations: MRI Larmor, echo time, capacitor energy, and infusion duration.',
    },
    items: [
      {
        id: 'bc-1',
        points: 40,
        prompt: {
          fr: 'Fréquence de Larmor des protons ¹H (γ/2π = 42,58 MHz/T) dans une IRM de 3,0 Tesla ?',
          ar: 'كم تبلغ قيمة تردد لارمور لبروتونات الهيدروجين في جهاز رنين شدته 3.0 تسلا؟',
          en: 'What is the Larmor frequency of ¹H protons (γ/2π = 42.58 MHz/T) in a 3.0 Tesla MRI?',
        },
        options: [
          { fr: '127,74 MHz', ar: '127.74 ميغاهرتز', en: '127.74 MHz' },
          { fr: '63,87 MHz', ar: '63.87 ميغاهرتز', en: '63.87 MHz' },
          { fr: '42,58 MHz', ar: '42.58 ميغاهرتز', en: '42.58 MHz' },
          { fr: '255,48 MHz', ar: '255.48 ميغاهرتز', en: '255.48 MHz' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'f₀ = 42,58 × 3,0 = 127,74 MHz.',
          ar: 'f₀ = 42.58 × 3.0 = 127.74 ميغاهرتز.',
          en: 'f₀ = 42.58 MHz/T × 3.0 T = 127.74 MHz.',
        },
      },
      {
        id: 'bc-2',
        points: 40,
        prompt: {
          fr: 'Un écho ultrasonore revient après 100 µs dans les tissus mous (c = 1 540 m/s). Quelle est la profondeur de l’organe (d = c·t/2) ?',
          ar: 'عاد صدى موجات فوق صوتية بعد 100 ميكروثانية في الأنسجة (c = 1540 م/ث). ما عمق العضو؟',
          en: 'An ultrasound echo returns in 100 µs in soft tissue (c = 1,540 m/s). What is the target depth (d = c·t/2)?',
        },
        options: [
          { fr: '7,7 cm', ar: '7.7 سم', en: '7.7 cm' },
          { fr: '15,4 cm', ar: '15.4 سم', en: '15.4 cm' },
          { fr: '3,8 cm', ar: '3.8 سم', en: '3.8 cm' },
          { fr: '1,54 cm', ar: '1.54 سم', en: '1.54 cm' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'd = (1540 × 100×10⁻⁶) / 2 = 0,077 m = 7,7 cm.',
          ar: 'd = (1540 × 0.0001) / 2 = 0.077 م = 7.7 سم.',
          en: 'd = (1540 × 100×10⁻⁶) / 2 = 0.077 m = 7.7 cm.',
        },
      },
      {
        id: 'bc-3',
        points: 40,
        prompt: {
          fr: 'Un condensateur C = 100 µF est chargé à V = 2 000 V. Quelle énergie stocke-t-il (E = ½·C·V²) ?',
          ar: 'مكثف سعته 100 ميكروفاراد شُحن بجهد 2000 فولت. ما الطاقة المخزنة (E = ½·C·V²)؟',
          en: 'A 100 µF capacitor is charged to 2,000 V. How much energy is stored (E = ½·C·V²)?',
        },
        options: [
          { fr: '200 J', ar: '200 جول', en: '200 J' },
          { fr: '100 J', ar: '100 جول', en: '100 J' },
          { fr: '400 J', ar: '400 جول', en: '400 J' },
          { fr: '50 J', ar: '50 جول', en: '50 J' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'E = 0,5 × 100×10⁻⁶ × (2000)² = 0,5 × 10⁻⁴ × 4×10⁶ = 200 Joules.',
          ar: 'E = 0.5 × 10⁻⁴ × 4×10⁶ = 200 جول.',
          en: 'E = 0.5 × 100×10⁻⁶ × 2000² = 200 Joules.',
        },
      },
      {
        id: 'bc-4',
        points: 40,
        prompt: {
          fr: 'Pour une tension artérielle de 120/75 mmHg, quelle est la pression moyenne estimée (MAP ≈ PAD + (PAS−PAD)/3) ?',
          ar: 'لضغط دم 120/75 ملم زئبق، كم يبلغ الضغط الشرياني المتوسط (MAP) تقريباً؟',
          en: 'For a blood pressure of 120/75 mmHg, what is the estimated MAP (MAP ≈ DBP + (SBP−DBP)/3)?',
        },
        options: [
          { fr: '90 mmHg', ar: '90 ملم زئبق', en: '90 mmHg' },
          { fr: '97,5 mmHg', ar: '97.5 ملم زئبق', en: '97.5 mmHg' },
          { fr: '82 mmHg', ar: '82 ملم زئبق', en: '82 mmHg' },
          { fr: '105 mmHg', ar: '105 ملم زئبق', en: '105 mmHg' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'MAP = 75 + (120 − 75) / 3 = 75 + 15 = 90 mmHg.',
          ar: 'MAP = 75 + (120 − 75) / 3 = 75 + 15 = 90 ملم زئبق.',
          en: 'MAP = 75 + (120 − 75) / 3 = 75 + 15 = 90 mmHg.',
        },
      },
    ],
  },
];
