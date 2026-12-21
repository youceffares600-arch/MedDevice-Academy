import type { DeviceLesson } from '../../types/academy.ts';

export const IMAGING_DEVICES: DeviceLesson[] = [
  {
    id: 'ultrasound',
    order: 2,
    code: 'BIO-02',
    category: 'imaging',
    deviceType: 'diagnostic',
    difficulty: 'medium',
    durationMinutes: 30,
    standardRef: 'IEC 60601-2-37',
    title: {
      fr: 'Échographe (Ultrasound)',
      ar: 'جهاز الموجات فوق الصوتية (الإيكوغراف)',
      en: 'Ultrasound Machine',
    },
    shortTagline: {
      fr: 'Imagerie ultrasonore temps réel sans radiation ionisante, mode B et Doppler.',
      ar: 'تصوير فوري بالموجات فوق الصوتية بدون إشعاع مؤين مع وضع دوبلر.',
      en: 'Real-time non-ionizing acoustic imaging with B-mode and Doppler flow.',
    },
    imageUrl: '/src/assets/images/device_ultrasound_system_1797856613167.jpg',
    diagramKind: 'ultrasound',
    definition: {
      fr: 'L’échographe est un appareil d’imagerie médicale utilisant des ondes acoustiques haute fréquence (2 à 18 MHz), inaudibles et non ionisantes, pour visualiser en temps réel les organes mous, les tissus vasculaires et les flux sanguins.',
      ar: 'جهاز الإيكوغراف هو نظام تصوير طبي يعتمد على موجات صوتية عالية التردد (2 إلى 18 ميغاهرتز) غير مؤينة لرؤية الأنسجة الرخوة والأعضاء الداخلية وتدفق الدم في الوقت الحقيقي.',
      en: 'An ultrasound machine is a non-ionizing medical imaging system that uses high-frequency sound waves (2–18 MHz) to visualize soft tissues, internal organs, and blood flow in real time.',
    },
    operatingPrinciple: {
      fr: 'La sonde contient des cristaux piézoélectriques (PZT) qui transforment une impulsion électrique en onde ultrasonore. À chaque interface entre deux tissus d’impédances acoustiques différentes (Z₁ ≠ Z₂), une partie de l’onde est réfléchie vers la sonde. Le délai aller-retour (t) fournit la profondeur (d = c·t / 2, avec c ≈ 1 540 m/s dans les tissus mous). En mode Doppler, le décalage de fréquence mesure la vitesse du flux sanguin.',
      ar: 'يحتوي المسبار على بلورات كهروضغطية (PZT) تحول النبضة الكهربائية إلى موجة فوق صوتية. عند كل حد فاصل بين نسيجين مختلفي المعاوقة الصوتية ينعكس جزء من الموجة نحو المسبار. يحدد زمن الذهاب والعودة عمق النسيج، بينما يقيس تأثير دوبلر سرعة تدفق الدم.',
      en: 'The transducer houses piezoelectric (PZT) crystals that convert electrical pulses into ultrasound waves. At each interface between tissues with different acoustic impedances (Z₁ ≠ Z₂), an echo reflects back. Round-trip time gives depth (d = c·t / 2, c ≈ 1,540 m/s in soft tissue), while Doppler shift quantifies blood flow velocity.',
    },
    formula: {
      expression: 'd = (c · t) / 2   ·   R = ((Z₂ − Z₁) / (Z₂ + Z₁))²',
      caption: {
        fr: 'Calcul de profondeur par temps de vol et coefficient de réflexion à l’interface acoustique.',
        ar: 'حساب العمق من زمن الصدى ومعامل الانعكاس عند الحد الفاصل بين نسيجين.',
        en: 'Time-of-flight depth calculation and acoustic interface reflection coefficient.',
      },
    },
    components: [
      {
        id: 'transducer',
        name: { fr: 'Sonde piézoélectrique (convexe, linéaire, sectorielle)', ar: 'المسبار الكهروضغطي (محدب، خطي، قلبي)', en: 'Piezoelectric transducer (convex, linear, phased)' },
        role: {
          fr: 'Émet les impulsions ultrasonores et reçoit les échos réfléchis grâce aux éléments PZT.',
          ar: 'يرسل النبضات فوق الصوتية ويستقبل الأصداء المنعكسة عبر عناصر PZT.',
          en: 'Emits ultrasound pulses and receives reflected echoes via PZT crystal elements.',
        },
        spec: { fr: 'Linéaire 7–15 MHz · Convexe 2–5 MHz', ar: 'خطي 7–15 ميغاهرتز · محدب 2–5 ميغاهرتز', en: 'Linear 7–15 MHz · Convex 2–5 MHz' },
        hotspotX: 16,
        hotspotY: 50,
      },
      {
        id: 'pulser-rx',
        name: { fr: 'Émetteur-récepteur & commutateur T/R', ar: 'المرسل والمستقبل ومفتاح التبديل T/R', en: 'Pulser / Receiver & T/R switch' },
        role: {
          fr: 'Génère les impulsions haute tension et protège l’amplificateur faible bruit lors de l’émission.',
          ar: 'يولد نبضات الإرسال ويحمي مكبر الاستقبال منخفض الضوضاء.',
          en: 'Generates transmit pulses and shields the low-noise receiver amplifier during emission.',
        },
        hotspotX: 36,
        hotspotY: 42,
      },
      {
        id: 'beamformer',
        name: { fr: 'Formateur de faisceau (Beamformer)', ar: 'مشكّل الحزمة (Beamformer)', en: 'Electronic beamformer' },
        role: {
          fr: 'Applique des retards électroniques à chaque élément pour focaliser et orienter le faisceau acoustique.',
          ar: 'يطبق تأخيرات زمنية دقيقة لتركيز وتوجيه الحزمة الصوتية إلكترونياً.',
          en: 'Applies precision time delays to each array element to steer and focus the acoustic beam.',
        },
        hotspotX: 56,
        hotspotY: 42,
      },
      {
        id: 'tgc-dsp',
        name: { fr: 'Compensation TGC & traitement Doppler', ar: 'تعويض الكسب بالعمق TGC ومعالجة دوبلر', en: 'TGC compensation & Doppler DSP' },
        role: {
          fr: 'Compense l’atténuation acoustique en profondeur et extrait le signal Doppler couleur ou pulsé.',
          ar: 'يعوض توهين الصوت مع العمق ويستخرج إشارات دوبلر الملون والنبضي.',
          en: 'Compensates depth-dependent attenuation and extracts color/pulsed Doppler spectra.',
        },
        hotspotX: 74,
        hotspotY: 58,
      },
      {
        id: 'screen',
        name: { fr: 'Convertisseur de balayage & moniteur', ar: 'محول المسح وشاشة العرض', en: 'Scan converter & diagnostic monitor' },
        role: {
          fr: 'Reconstruit l’image en niveaux de gris (mode B) et superpose les vitesses vasculaires en temps réel.',
          ar: 'يعيد بناء الصورة بالرمادي (الوضع B) مع إظهار سرعات الدم في الوقت الفعلي.',
          en: 'Reconstructs grayscale B-mode images and overlays real-time vascular flow maps.',
        },
        hotspotX: 88,
        hotspotY: 36,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Application du gel de couplage acoustique', ar: 'وضع جل التوصيل الصوتي', en: 'Acoustic coupling gel application' },
        description: {
          fr: 'Élimine la lame d’air entre la sonde et la peau (l’air réfléchit plus de 99,9 % de l’onde).',
          ar: 'يزيل طبقة الهواء بين المسبار والجلد لأن الهواء يعكس أكثر من 99.9% من الموجات.',
          en: 'Eliminates air gaps between probe and skin (air reflects over 99.9% of ultrasound energy).',
        },
      },
      {
        step: 2,
        title: { fr: 'Émission focalisée de l’impulsion', ar: 'إصدار النبضة المركّزة', en: 'Focused pulse emission' },
        description: {
          fr: 'Le beamformer excite les cristaux PZT avec des retards calculés pour cibler une profondeur précise.',
          ar: 'يُثير مشكل الحزمة البلورات بتأخيرات محددة للتركيز عند عمق معين.',
          en: 'The beamformer excites PZT elements with staggered delays to focus at target depth.',
        },
      },
      {
        step: 3,
        title: { fr: 'Réception des échos et amplification TGC', ar: 'استقبال الأصداء وتعويض العمق', en: 'Echo reception & TGC amplification' },
        description: {
          fr: 'Les échos profonds, plus atténués, reçoivent un gain plus élevé afin d’homogénéiser l’image.',
          ar: 'تُضخم الأصداء العميقة بنسبة أكبر لموازنة سطوع الصورة عبر كامل العمق.',
          en: 'Deeper, weaker echoes receive progressively higher gain to keep brightness uniform.',
        },
      },
      {
        step: 4,
        title: { fr: 'Reconstruction temps réel et mode Doppler', ar: 'إعادة البناء الفوري وتحليل دوبلر', en: 'Real-time reconstruction & Doppler processing' },
        description: {
          fr: 'L’enveloppe des échos forme l’image mode B tandis que la FFT calcule le spectre des vitesses.',
          ar: 'تشكل سعة الأصداء صورة الوضع B بينما يحسب تحليل فورييه طيف سرعة الدم.',
          en: 'Echo amplitude forms the B-mode image while FFT extracts flow velocity spectra.',
        },
      },
    ],
    applications: [
      { fr: 'Obstétrique et suivi fœtal sans risque radiologique.', ar: 'طب التوليد ومتابعة الجنين بدون أي خطر إشعاعي.', en: 'Obstetrics and fetal monitoring with zero ionizing radiation.' },
      { fr: 'Échocardiographie et étude hémodynamique Doppler.', ar: 'تخطيط صدى القلب ودراسة تدفق الدم بدوبلر.', en: 'Echocardiography and hemodynamic Doppler assessment.' },
      { fr: 'Exploration abdominale, thyroïdienne, vasculaire et musculo-squelettique.', ar: 'فحص البطن والغدة الدرقية والأوعية الدموية والعضلات.', en: 'Abdominal, thyroid, vascular, and musculoskeletal exams.' },
      { fr: 'Guidage en temps réel de biopsies et ponctions.', ar: 'توجيه الخزعات والحقن في الوقت الحقيقي.', en: 'Real-time guidance for biopsies and vascular access.' },
    ],
    advantages: [
      { fr: 'Aucun rayonnement ionisant, totalement sûr et répétable.', ar: 'خالي من الإشعاع المؤين وآمن تماماً وقابل للتكرار.', en: 'Zero ionizing radiation; safe and repeatable.' },
      { fr: 'Visualisation dynamique temps réel et disponibilité au lit du patient.', ar: 'صورة ديناميكية فورية وإمكانية استخدامه بجانب سرير المريض.', en: 'Dynamic real-time imaging and bedside portability.' },
    ],
    limitations: [
      { fr: 'Gêné par l’os dense et les gaz digestifs qui bloquent ou réfléchissent l’onde.', ar: 'تُعاق الموجات بالعظام الكثيفة والغازات الهضمية.', en: 'Obstructed by dense bone and bowel gas.' },
      { fr: 'Qualité d’image dépendante de l’opérateur et de l’échogénicité du patient.', ar: 'تعتمد جودة الصورة على مهارة المشغّل وبنية جسم المريض.', en: 'Image quality is operator- and body-habitus dependent.' },
    ],
    safetyPrecautions: [
      { fr: 'Surveiller les indices thermique (TI) et mécanique (MI) en obstétrique et Doppler pulsé.', ar: 'مراقبة المؤشرين الحراري (TI) والميكانيكي (MI) خاصة في التصوير الجنيني.', en: 'Monitor Thermal Index (TI) and Mechanical Index (MI), especially in obstetrics.' },
      { fr: 'Utiliser uniquement des désinfectants compatibles avec la lentille acoustique des sondes.', ar: 'استخدام معقمات معتمدة لا تتلف العدسة الصوتية للمسبار.', en: 'Use only approved disinfectants compatible with transducer acoustic lenses.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle visuel hebdomadaire des sondes · Test fantôme annuel', ar: 'فحص أسبوعي للمسابر · اختبار بفانتوم سنوياً', en: 'Weekly probe check · Annual tissue-phantom QA' },
      preventive: [
        { fr: 'Inspecter les câbles, connecteurs et membranes acoustiques (fissures, bulles, délaminage).', ar: 'فحص الكابلات والموصلات وغشاء المسبار بحثاً عن تشققات أو فقاعات.', en: 'Inspect cables, connectors, and acoustic membranes for cracks or delamination.' },
        { fr: 'Réaliser un contrôle de résolution axiale/latérale et d’éléments morts sur fantôme tissulaire.', ar: 'اختبار الدقة وكشف العناصر التالفة باستخدام فانتوم نسيجي.', en: 'Verify axial/lateral resolution and detect dead elements on a tissue phantom.' },
        { fr: 'Nettoyer les filtres à poussière de la console et tester la sécurité électrique.', ar: 'تنظيف فلاتر الغبار واختبار السلامة الكهربائية.', en: 'Clean console dust filters and verify electrical safety.' },
      ],
      corrective: [
        { fr: 'Bandes noires verticales sur l’image : vérifier les éléments PZT fissurés ou le connecteur sonde.', ar: 'خطوط سوداء عمودية: التحقق من تلف بلورات المسبار أو الموصل.', en: 'Vertical black dropouts: inspect for cracked PZT elements or connector faults.' },
        { fr: 'Artefacts de bruit fixe : contrôler le blindage du câble et la masse interne.', ar: 'تشويش ثابت: فحص درع الكابل والتأريض الداخلي.', en: 'Fixed noise artifacts: check cable shielding and internal grounding.' },
      ],
    },
    summary: {
      fr: 'L’échographe exploite l’effet piézoélectrique et l’impédance acoustique pour produire une imagerie dynamique sûre. Les sondes représentent le composant le plus fragile et le plus critique.',
      ar: 'يعتمد الإيكوغراف على التأثير الكهروضغطي والمعاوقة الصوتية لتقديم تصوير آمن ومباشر. وتُعد المسابر الجزء الأكثر حساسية وتكلفة في الصيانة.',
      en: 'Ultrasound combines piezoelectric transduction and acoustic impedance physics for safe real-time imaging. Transducers are the most delicate and critical component to maintain.',
    },
  },
  {
    id: 'mri',
    order: 3,
    code: 'BIO-03',
    category: 'imaging',
    deviceType: 'diagnostic',
    difficulty: 'hard',
    durationMinutes: 35,
    standardRef: 'IEC 60601-2-33',
    title: {
      fr: 'IRM (Imagerie par Résonance Magnétique)',
      ar: 'جهاز التصوير بالرنين المغناطيسي (MRI)',
      en: 'MRI Scanner',
    },
    shortTagline: {
      fr: 'Champ magnétique supraconducteur, résonance des protons et contraste exceptionnel des tissus mous.',
      ar: 'مجال مغناطيسي فائق التوصيل ورنين البروتونات لتباين فائق للأنسجة الرخوة.',
      en: 'Superconducting magnetic field, proton resonance, and superior soft-tissue contrast.',
    },
    imageUrl: '/src/assets/images/device_mri_scanner_1797856613604.jpg',
    diagramKind: 'mri',
    definition: {
      fr: 'L’IRM est une modalité d’imagerie médicale non ionisante utilisant un champ magnétique statique intense (1,5 T ou 3 T), des gradients magnétiques et des impulsions radiofréquence (RF) pour cartographier la densité et les temps de relaxation (T1, T2) des protons d’hydrogène dans l’organisme.',
      ar: 'تقنية تصوير طبي غير مؤينة تستخدم مجالاً مغناطيسياً ساكناً قوياً (1.5 أو 3 تسلا) وملفات تدرج ونبضات راديوية لإنتاج خرائط عالية التباين لتوزع وارتخاء بروتونات الهيدروجين (T1 وT2) في الجسم.',
      en: 'MRI is a non-ionizing imaging modality that uses a strong static magnetic field (1.5 T or 3 T), gradient fields, and radiofrequency (RF) pulses to map the density and relaxation times (T1, T2) of hydrogen protons in the body.',
    },
    operatingPrinciple: {
      fr: 'Dans le champ B₀, les spins des protons d’hydrogène s’alignent et précessent à la fréquence de Larmor (ω₀ = γ·B₀). Une impulsion RF à cette fréquence fait basculer l’aimantation. À l’arrêt de l’impulsion, les protons relaxent (T1 longitudinal, T2 transversal) en émettant un faible signal RF capté par les antennes locales. Les bobines de gradient codent spatialement l’origine du signal pour remplir l’espace k reconstruit par transformée de Fourier 2D/3D.',
      ar: 'داخل المجال B₀ تصطف بروتونات الهيدروجين وتدور بتردد لارمور. تقوم نبضة راديوية بإمالة المغنطة، وعند إيقافها يعود البروتون إلى حالته (ارتخاء T1 وT2) مطلقاً إشارة ضعيفة تلتقطها الملفات المحلية. تشفّر ملفات التدرج الموقع ثلاثي الأبعاد لإعادة بناء الصورة بتحويل فورييه.',
      en: 'Inside B₀, hydrogen proton spins align and precess at the Larmor frequency (ω₀ = γ·B₀). A matched RF pulse tips magnetization; as protons relax (T1, T2), they emit weak RF echoes captured by local coils. Gradient coils encode 3D position into k-space for Fourier image reconstruction.',
    },
    formula: {
      expression: 'f₀ = (γ / 2π) · B₀   (42,58 MHz/T → 63,87 MHz à 1,5 T)',
      caption: {
        fr: 'Relation de Larmor reliant la fréquence de résonance du proton à l’intensité du champ magnétique B₀.',
        ar: 'معادلة لارمور التي تربط تردد رنين البروتون بشدة المجال المغناطيسي.',
        en: 'Larmor equation linking proton resonance frequency to static field strength B₀.',
      },
    },
    components: [
      {
        id: 'magnet',
        name: { fr: 'Aimant supraconducteur & cryostat hélium', ar: 'المغناطيس فائق التوصيل وخزان الهيليوم', en: 'Superconducting magnet & helium cryostat' },
        role: {
          fr: 'Produit le champ B₀ très homogène grâce à des bobines maintenues à 4,2 K dans l’hélium liquide.',
          ar: 'يولد مجالاً مغناطيسياً متجانساً جداً عبر ملفات مبردة إلى 4.2 كلفن بالهيليوم السائل.',
          en: 'Maintains a uniform B₀ field using coils cooled to 4.2 K in liquid helium.',
        },
        spec: { fr: '1,5 T ou 3,0 T · Homogénéité < 1 ppm', ar: '1.5 أو 3.0 تسلا · تجانس عالٍ جداً', en: '1.5 T or 3.0 T · Homogeneity < 1 ppm' },
        hotspotX: 50,
        hotspotY: 28,
      },
      {
        id: 'gradients',
        name: { fr: 'Bobines de gradient (X, Y, Z)', ar: 'ملفات التدرج المغناطيسي (X, Y, Z)', en: 'Gradient coils (X, Y, Z)' },
        role: {
          fr: 'Assurent le codage spatial (sélection de coupe, phase, fréquence) et produisent le bruit acoustique caractéristique.',
          ar: 'تقوم بالتشفير المكاني للشرائح وتسبب الصوت الإيقاعي المميز للجهاز.',
          en: 'Encode slice, phase, and frequency positions while generating MRI’s characteristic acoustic knocks.',
        },
        hotspotX: 28,
        hotspotY: 48,
      },
      {
        id: 'rf-coils',
        name: { fr: 'Antennes radiofréquence (corps & locales)', ar: 'ملفات التردد الراديوي (RF)', en: 'RF transmit/receive coils' },
        role: {
          fr: 'Émettent l’impulsion d’excitation B₁ et reçoivent le signal de relaxation des tissus.',
          ar: 'تبث نبضة الإثارة وتستقبل إشارات الارتخاء الدقيقة من الأنسجة.',
          en: 'Transmit B₁ excitation pulses and capture delicate tissue relaxation echoes.',
        },
        hotspotX: 50,
        hotspotY: 56,
      },
      {
        id: 'faraday',
        name: { fr: 'Cage de Faraday (blindage RF)', ar: 'قفص فاراداي للعزل الراديوي', en: 'Faraday cage (RF shielding)' },
        role: {
          fr: 'Isole la salle d’examen des ondes radio externes qui dégraderaient le signal très faible.',
          ar: 'يعزل غرفة الفحص عن أي تشويش راديوي خارجي للحفاظ على نقاء الإشارة.',
          en: 'Shields the scan room from external radio interference that would corrupt weak MRI signals.',
        },
        hotspotX: 80,
        hotspotY: 32,
      },
      {
        id: 'recon',
        name: { fr: 'Console & reconstruction espace k (FFT)', ar: 'وحدة التحكم وإعادة بناء الصورة (FFT)', en: 'Console & k-space reconstruction (FFT)' },
        role: {
          fr: 'Pilote les séquences (SE, GRE, FLAIR, Diffusion) et convertit l’espace k en coupes multiplanaires.',
          ar: 'تشغّل تسلسلات التصوير وتحول بيانات الفضاء k إلى صور مقطعية متعددة الاتجاهات.',
          en: 'Controls pulse sequences (SE, GRE, FLAIR, DWI) and converts k-space into multiplanar slices.',
        },
        hotspotX: 82,
        hotspotY: 68,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Alignement des spins dans B₀', ar: 'اصطفاف البروتونات داخل المجال B₀', en: 'Spin alignment in B₀' },
        description: {
          fr: 'Le patient est introduit dans le tunnel ; les protons s’orientent parallèlement ou antiparallèlement au champ.',
          ar: 'يدخل المريض داخل التجويف فتصطف بروتونات الهيدروجين مع اتجاه المجال.',
          en: 'Inside the bore, protons align parallel or antiparallel to the main field.',
        },
      },
      {
        step: 2,
        title: { fr: 'Excitation RF sélective de la coupe', ar: 'الإثارة الراديوية الانتقائية للشريحة', en: 'Selective RF slice excitation' },
        description: {
          fr: 'Le gradient de coupe et l’impulsion RF à la fréquence de Larmor excitent uniquement le plan choisi.',
          ar: 'يعمل التدرج المغناطيسي والنبضة الراديوية على إثارة الشريحة المحددة فقط.',
          en: 'Slice-select gradient plus Larmor RF pulse excite only the target anatomical plane.',
        },
      },
      {
        step: 3,
        title: { fr: 'Codage en phase et en fréquence', ar: 'التشفير بالطور والتردد', en: 'Phase & frequency encoding' },
        description: {
          fr: 'Les gradients Y et X attribuent une signature unique à chaque voxel de la matrice.',
          ar: 'يمنح تدرجا المحورين Y وX بصمة فريدة لكل نقطة حجمية (فوكسل).',
          en: 'Y and X gradients give every voxel a unique phase and frequency signature.',
        },
      },
      {
        step: 4,
        title: { fr: 'Relaxation T1/T2 et transformation de Fourier', ar: 'الارتخاء وتحويل فورييه', en: 'T1/T2 relaxation & Fourier transform' },
        description: {
          fr: 'Le signal d’écho est numérisé dans l’espace k puis transformé en image anatomique contrastée.',
          ar: 'تُجمع إشارات الصدى في الفضاء k وتُحول رياضياً إلى صورة تشريحية دقيقة.',
          en: 'Digitized echoes populate k-space and are reconstructed into high-contrast slices.',
        },
      },
    ],
    applications: [
      { fr: 'Neurologie : AVC précoce, tumeurs cérébrales, sclérose en plaques, moelle épinière.', ar: 'الأعصاب: الجلطات المبكرة، الأورام، التصلب اللويحي، والنخاع الشوكي.', en: 'Neurology: acute stroke, brain tumors, multiple sclerosis, spinal cord.' },
      { fr: 'Ostéo-articulaire : ligaments, ménisques, cartilages et moelle osseuse.', ar: 'العظام والمفاصل: الأربطة، الغضاريف ونخاع العظم.', en: 'Musculoskeletal: ligaments, menisci, cartilage, bone marrow.' },
      { fr: 'IRM cardiaque, hépatique, pelvienne et angiographie sans produit iodé.', ar: 'تصوير القلب والكبد والحوض والأوعية الدموية دون يود.', en: 'Cardiac, liver, pelvic MRI and iodine-free MR angiography.' },
    ],
    advantages: [
      { fr: 'Contraste incomparable des tissus mous et imagerie multiplan directe.', ar: 'تباين استثنائي للأنسجة الرخوة وتصوير مباشر في جميع المستويات.', en: 'Unmatched soft-tissue contrast and direct multiplanar imaging.' },
      { fr: 'Absence totale de rayons X ionisants.', ar: 'خلو تام من الأشعة السينية المؤينة.', en: 'Zero ionizing radiation.' },
    ],
    limitations: [
      { fr: 'Coût d’acquisition, d’hélium et de maintenance très élevé.', ar: 'تكلفة شراء وتشغيل وصيانة مرتفعة جداً.', en: 'Very high acquisition, helium, and maintenance costs.' },
      { fr: 'Temps d’examen long (15–45 min), bruit élevé et contre-indications ferromagnétiques.', ar: 'زمن فحص طويل، ضوضاء عالية وموانع للأجسام المعدنية المغناطيسية.', en: 'Long scan times (15–45 min), loud noise, and ferromagnetic implant restrictions.' },
    ],
    safetyPrecautions: [
      { fr: 'Respect strict des 4 zones IRM (dépistage des pacemakers, implants, éclats métalliques).', ar: 'الالتزام الصارم بمناطق الأمان وفحص المرضى من منظمات القلب والشظايا المعدنية.', en: 'Enforce strict 4-zone MRI safety screening (pacemakers, implants, metallic fragments).' },
      { fr: 'Interdiction absolue d’introduire tout objet ferromagnétique (effet projectile mortel).', ar: 'منع إدخال أي جسم معدني قابل للمغنطة لمنع خطر الانجذاب القاتل.', en: 'Zero ferromagnetic objects permitted near the magnet (lethal projectile hazard).' },
      { fr: 'Protection auditive systématique et surveillance du SAR (échauffement tissulaire RF).', ar: 'حماية السمع ومراقبة معدل الامتصاص النوعي للحرارة (SAR).', en: 'Hearing protection and SAR (RF tissue heating) monitoring.' },
    ],
    maintenance: {
      interval: { fr: 'Suivi quotidien niveau hélium & tête froide · Contrôle mensuel SNR', ar: 'مراقبة يومية للهيليوم والمبرد · فحص جودة شهري', en: 'Daily helium & coldhead checks · Monthly SNR QA' },
      preventive: [
        { fr: 'Surveiller le niveau d’hélium liquide, la pression du cryostat et le fonctionnement du compresseur coldhead.', ar: 'متابعة مستوى الهيليوم وضغط الخزان وكفاءة وحدة التبريد.', en: 'Log liquid helium level, cryostat pressure, and coldhead compressor health.' },
        { fr: 'Contrôler le rapport signal/bruit (SNR), l’homogénéité B₀ et le blindage de la cage de Faraday.', ar: 'فحص نسبة الإشارة للضوضاء وتجانس المجال وسلامة قفص فاراداي.', en: 'Check SNR, B₀ homogeneity, and Faraday cage RF door integrity.' },
        { fr: 'Tester le bouton d’arrêt d’urgence de quench et la sonde d’oxygène ambiant (O₂).', ar: 'اختبار زر الإخماد الطارئ وحساس نسبة الأكسجين في الغرفة.', en: 'Test the emergency quench button and room oxygen monitor.' },
      ],
      corrective: [
        { fr: 'Artefacts en fermeture éclair (zipper) : inspecter les joints RF de la porte de la cage de Faraday.', ar: 'تشوهات خطية في الصورة: فحص موانع تسرب التردد الراديوي بباب الغرفة.', en: 'Zipper artifacts: inspect Faraday cage door RF gasket fingers.' },
        { fr: 'Baisse soudaine du SNR : tester l’antenne locale défectueuse ou le préamplificateur associé.', ar: 'انخفاض جودة الصورة: اختبار الملف المحلي أو مكبره المبدئي.', en: 'Sudden SNR drop: isolate defective local coil element or preamp.' },
      ],
    },
    summary: {
      fr: 'L’IRM exploite la résonance magnétique des protons sans rayonnement ionisant pour offrir un contraste inégalé des tissus mous. La gestion du champ permanent B₀ et du système cryogénique constitue le cœur de sa sécurité.',
      ar: 'يعتمد الرنين المغناطيسي على رنين البروتونات لتوفير أوضح تباين للأنسجة الرخوة دون إشعاع. وتمثل سلامة المجال المغناطيسي الدائم ونظام التبريد محور الصيانة الأساسي.',
      en: 'MRI leverages proton magnetic resonance without ionizing radiation to achieve unmatched soft-tissue contrast. Permanent B₀ field safety and cryogenics are central to engineering management.',
    },
  },
  {
    id: 'ct',
    order: 4,
    code: 'BIO-04',
    category: 'imaging',
    deviceType: 'diagnostic',
    difficulty: 'hard',
    durationMinutes: 30,
    standardRef: 'IEC 60601-2-44',
    title: {
      fr: 'Scanner TDM (CT Scanner)',
      ar: 'جهاز التصوير المقطعي المحوسب (CT)',
      en: 'CT Scanner',
    },
    shortTagline: {
      fr: 'Tomodensitométrie hélicoïdale multi-barrettes et échelle quantitative Hounsfield.',
      ar: 'تصوير مقطعي حلزوني متعدد الصفوف ومقياس هاونسفيلد الكمي.',
      en: 'Multi-slice helical computed tomography and quantitative Hounsfield scale.',
    },
    diagramKind: 'ct',
    definition: {
      fr: 'Le scanner tomodensitométrique (TDM / CT) combine la rotation rapide d’un tube à rayons X et d’une rangée de détecteurs autour du patient pour reconstruire mathématiquement des coupes axiales et des volumes 3D haute résolution.',
      ar: 'يجمع جهاز التصوير المقطعي المحوسب بين دوران سريع لأنبوب أشعة سينية وصف من الكواشف حول المريض لإعادة بناء مقاطع عرضية وصور ثلاثية الأبعاد عالية الدقة.',
      en: 'A CT scanner combines rapid rotation of an X-ray tube and detector array around the patient to mathematically reconstruct high-resolution axial slices and 3D volumes.',
    },
    operatingPrinciple: {
      fr: 'Pendant la translation continue de la table (acquisition hélicoïdale), l’ensemble tube-détecteurs tourne grâce à une bague collectrice (slip ring). L’atténuation des rayons X suit la loi de Beer-Lambert. Un algorithme (rétroprojection filtrée ou reconstruction itérative) convertit les sinogrammes en coefficients µ normalisés en Unités Hounsfield (UH).',
      ar: 'أثناء حركة الطاولة المستمرة، يدور الأنبوب والكواشف عبر حلقة انزلاق كهربائية. يُعالج توهين الأشعة رياضياً (الإسقاط العكسي المرشح أو التكراري) لإنتاج قيم كثافة مقاسة بوحدة هاونسفيلد (HU).',
      en: 'As the table translates continuously (helical mode), a slip ring allows uninterrupted gantry rotation. Filtered back-projection or iterative reconstruction converts X-ray sinograms into normalized Hounsfield Units (HU).',
    },
    formula: {
      expression: 'UH = 1000 · (µ_tissu − µ_eau) / µ_eau   (Eau = 0, Air = −1000)',
      caption: {
        fr: 'Définition quantitative des Unités Hounsfield à partir du coefficient d’atténuation linéaire.',
        ar: 'التعريف الكمي لوحدة هاونسفيلد اعتماداً على معامل التوهين الخطي للأنسجة.',
        en: 'Quantitative Hounsfield Unit definition from linear attenuation coefficient.',
      },
    },
    components: [
      {
        id: 'xray-tube',
        name: { fr: 'Tube à rayons X haute capacité thermique', ar: 'أنبوب الأشعة السينية عالي التحمل الحراري', en: 'High-heat-capacity X-ray tube' },
        role: {
          fr: 'Produit un faisceau en éventail puissant (80–140 kV) avec refroidissement huile/air.',
          ar: 'يولد حزمة أشعة سينية قوية مع نظام تبريد متطور.',
          en: 'Produces a powerful fan beam (80–140 kV) with oil/air cooling.',
        },
        hotspotX: 50,
        hotspotY: 20,
      },
      {
        id: 'collimator',
        name: { fr: 'Collimateur primaire & filtre papillon', ar: 'المسدد والفلتر الموازن للحزمة', en: 'Collimator & bowtie filter' },
        role: {
          fr: 'Limite l’épaisseur du faisceau à la zone utile et homogénéise la dose entre centre et périphérie.',
          ar: 'يحدد عرض الحزمة لتقليل الجرعة ويوحد شدتها عبر مقطع الجسم.',
          en: 'Shapes beam width and balances intensity across central and peripheral body regions.',
        },
        hotspotX: 50,
        hotspotY: 34,
      },
      {
        id: 'slip-ring',
        name: { fr: 'Statif rotatif & bague collectrice (Slip Ring)', ar: 'الحامل الدوار وحلقة الانزلاق (Slip Ring)', en: 'Rotating gantry & slip ring' },
        role: {
          fr: 'Transmet l’énergie haute tension et les données optiques en rotation continue (< 0,3 s/tour).',
          ar: 'تنقل الطاقة والبيانات أثناء الدوران المستمر السريع دون تشابك كابلات.',
          en: 'Transfers HV power and high-speed data continuously during rotation (< 0.3 s/rev).',
        },
        hotspotX: 22,
        hotspotY: 50,
      },
      {
        id: 'detectors',
        name: { fr: 'Couronne de détecteurs scintillateurs', ar: 'مصفوفة الكواشف الوميضية', en: 'Scintillator detector array' },
        role: {
          fr: 'Convertit les photons X résiduels en lumière puis en signal électrique numérique (64 à 320 barrettes).',
          ar: 'تحول الأشعة النافذة إلى ضوء ثم إلى إشارة كهربائية رقمية.',
          en: 'Converts transmitted X-rays into visible light and digital signals (64–320 rows).',
        },
        hotspotX: 50,
        hotspotY: 80,
      },
      {
        id: 'recon-console',
        name: { fr: 'Station de reconstruction & dosimétrie', ar: 'محطة إعادة البناء وحساب الجرعة', en: 'Reconstruction workstation & dosimetry' },
        role: {
          fr: 'Calcule les coupes 3D (MPR/MIP) et affiche les indicateurs CTDIvol et PDL.',
          ar: 'تنشئ المقاطع ثلاثية الأبعاد وتعرض مؤشرات الجرعة الإشعاعية.',
          en: 'Builds 3D MPR/MIP volumes and displays CTDIvol and DLP dose metrics.',
        },
        hotspotX: 83,
        hotspotY: 54,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Mode topogramme (Scout View)', ar: 'صورة المسح الأولي (Scout)', en: 'Scout / topogram scan' },
        description: {
          fr: 'Le tube reste fixe pendant que la table avance pour planifier les limites d’acquisition et moduler le courant (mA).',
          ar: 'يبقى الأنبوب ثابتاً لتخطيط مجال الفحص وضبط تيار الأشعة تلقائياً.',
          en: 'Stationary-tube preview defines scan boundaries and enables automatic mA modulation.',
        },
      },
      {
        step: 2,
        title: { fr: 'Rotation hélicoïdale synchronisée', ar: 'الدوران الحلزوني المتزامن', en: 'Synchronized helical rotation' },
        description: {
          fr: 'Acquisition continue sur des centaines d’angles selon le pas d’hélice (pitch) choisi.',
          ar: 'التقاط مستمر من مئات الزوايا وفق خطوة اللولب المختارة.',
          en: 'Continuous multi-angle projection acquisition controlled by selected pitch.',
        },
      },
      {
        step: 3,
        title: { fr: 'Calibration air et formation du sinogramme', ar: 'معايرة الهواء وتكوين السينوغرام', en: 'Air calibration & sinogram formation' },
        description: {
          fr: 'Les données brutes d’atténuation sont corrigées pour les variations de détecteurs.',
          ar: 'تُصحح بيانات التوهين الخام لإزالة فروقات حساسية الكواشف.',
          en: 'Raw attenuation profiles are normalized across detector channels.',
        },
      },
      {
        step: 4,
        title: { fr: 'Reconstruction en Unités Hounsfield et fenêtrage', ar: 'إعادة البناء بوحدات هاونسفيلد', en: 'HU reconstruction & windowing' },
        description: {
          fr: 'Ajustement du niveau (WL) et de la largeur de fenêtre (WW) selon le tissu (poumon, médiastin, os).',
          ar: 'تعديل نافذة العرض حسب نوع النسيج (رئة، دماغ، عظام).',
          en: 'Adjust window level/width (WL/WW) for lung, soft tissue, or bone visualization.',
        },
      },
    ],
    applications: [
      { fr: 'Urgences traumatologiques (crâne, rachis, polytraumatisme en quelques secondes).', ar: 'طوارئ الإصابات والكسور والنزيف الدماغي خلال ثوانٍ.', en: 'Emergency trauma (head, spine, whole-body scan in seconds).' },
      { fr: 'Oncologie : bilan d’extension, suivi de réponse tumorale.', ar: 'الأورام: تحديد المرحلة ومتابعة الاستجابة للعلاج.', en: 'Oncology staging and treatment response tracking.' },
      { fr: 'Angioscanner pulmonaire, aortique et coroscanner.', ar: 'تصوير الشرايين الرئوية والأبهر والشرايين التاجية.', en: 'CT pulmonary, aortic, and coronary angiography.' },
    ],
    advantages: [
      { fr: 'Vitesse d’acquisition remarquable limitant les artefacts respiratoires.', ar: 'سرعة فائقة تقلل من تشوهات حركة المريض أو التنفس.', en: 'Extremely fast acquisition minimizes breathing and motion blur.' },
      { fr: 'Excellente résolution spatiale pour les os, poumons et vaisseaux.', ar: 'دقة مكانية ممتازة للعظام والرئتين والأوعية.', en: 'Superior spatial detail for bone, lung, and vessels.' },
    ],
    limitations: [
      { fr: 'Exposition significative aux rayonnements ionisants.', ar: 'تعرض ملحوظ للإشعاع المؤين مقارنة بالإيكو أو الرنين.', en: 'Higher ionizing radiation dose than conventional X-ray.' },
      { fr: 'Moins performant que l’IRM pour les tissus mous fins et la fosse postérieure.', ar: 'أقل تبايناً من الرنين المغناطيسي للأنسجة الرخوة الدقيقة.', en: 'Lower soft-tissue contrast than MRI for brain/ligaments.' },
    ],
    safetyPrecautions: [
      { fr: 'Appliquer strictement le principe ALARA et vérifier la justification clinique (grossesse, pédiatrie).', ar: 'تطبيق مبدأ ALARA والتحقق من عدم وجود حمل خاصة في الفحوصات البطنية.', en: 'Apply ALARA principles and verify clinical justification (pregnancy, pediatrics).' },
      { fr: 'Surveiller la fonction rénale et les allergies avant toute injection de produit de contraste iodé.', ar: 'التحقق من وظائف الكلى والحساسية قبل حقن الصبغة اليودية.', en: 'Review renal function and allergy history prior to iodinated contrast.' },
    ],
    maintenance: {
      interval: { fr: 'Calibration air quotidienne · Contrôle qualité trimestriel/annuel', ar: 'معايرة هواء يومية · فحص جودة دوري سنوي', en: 'Daily air calibration · Quarterly/annual QA phantom checks' },
      preventive: [
        { fr: 'Réaliser le préchauffage tube (warm-up) et la calibration air quotidienne avant les examens.', ar: 'تشغيل تسخين الأنبوب ومعايرة الهواء اليومية قبل استقبال المرضى.', en: 'Run daily tube warm-up and air calibration before patient scanning.' },
        { fr: 'Contrôler la justesse des Unités Hounsfield sur fantôme eau (0 ± 4 UH) et la dosimétrie CTDIvol.', ar: 'فحص دقة وحدات هاونسفيلد على فانتوم ماء ومراقبة الجرعة الإشعاعية.', en: 'Verify water HU accuracy (0 ± 4 HU) and CTDIvol dosimetry.' },
        { fr: 'Nettoyer les pistes et balais en carbone de la bague collectrice (slip ring).', ar: 'تنظيف مسارات وفحمات حلقة الانزلاق الدوارة.', en: 'Clean slip-ring tracks and carbon brushes.' },
      ],
      corrective: [
        { fr: 'Artefacts en anneau (ring artifact) : recalibrer ou remplacer la barrette de détecteur défaillante.', ar: 'تشوهات حلقية: إعادة معايرة أو استبدال وحدة الكاشف المتعطلة.', en: 'Ring artifacts: recalibrate or replace the faulty detector channel/row.' },
        { fr: 'Arc électrique tube (arcing) : contrôler l’huile diélectrique et l’état de l’anode tournante.', ar: 'تفريغ كهربائي بالأنبوب: فحص الزيت العازل والأنود الدوار.', en: 'Tube arcing: inspect dielectric oil and rotating anode condition.' },
      ],
    },
    summary: {
      fr: 'Le scanner TDM fournit une cartographie quantitative 3D (Unités Hounsfield) en quelques secondes grâce à la rotation hélicoïdale continue. La calibration quotidienne des détecteurs et la maîtrise des doses (CTDIvol) sont primordiales.',
      ar: 'يوفر التصوير المقطعي المحوسب خرائط ثلاثية الأبعاد سريعة بوحدات هاونسفيلد عبر الدوران الحلزوني المستمر، مع أولوية قصوى للمعايرة اليومية وضبط الجرعة الإشعاعية.',
      en: 'CT delivers rapid quantitative 3D attenuation maps (Hounsfield Units) using continuous helical rotation. Daily air calibration and CTDIvol dose tracking are essential.',
    },
  },
  {
    id: 'xray',
    order: 5,
    code: 'BIO-05',
    category: 'imaging',
    deviceType: 'diagnostic',
    difficulty: 'easy',
    durationMinutes: 25,
    standardRef: 'IEC 60601-2-54',
    title: {
      fr: 'Appareil de radiographie (Rayons X)',
      ar: 'جهاز الأشعة السينية (الراديوغرافيا)',
      en: 'X-Ray Machine (Radiography)',
    },
    shortTagline: {
      fr: 'Production de rayons X par freinage et capture numérique plane (détecteur DR).',
      ar: 'توليد الأشعة السينية بالإيقاف الكابح والتقاطها بكواشف رقمية مسطحة.',
      en: 'Bremsstrahlung X-ray generation and flat-panel digital capture (DR).',
    },
    diagramKind: 'xray',
    definition: {
      fr: 'L’appareil de radiographie conventionnelle (ou numérique DR) produit des rayonnements X traversant une région anatomique pour former une image de projection en niveaux de gris basée sur les différences d’atténuation des tissus.',
      ar: 'جهاز التصوير بالأشعة السينية ينتج حزمة أشعة تخترق جسم المريض لتكوين صورة إسقاطية تعكس اختلاف امتصاص الأنسجة (العظام، الرئتين، الأنسجة الرخوة).',
      en: 'A radiography (DR) system emits X-rays through anatomy to create a 2D grayscale projection image driven by differential tissue attenuation.',
    },
    operatingPrinciple: {
      fr: 'Dans le tube sous vide, un filament chauffé (cathode) émet des électrons par effet thermoïonique. Accélérés par une haute tension (40–150 kV) vers une anode tournante en tungstène, ils sont brutalement freinés (rayonnement de freinage / Bremsstrahlung) : ~99 % de l’énergie devient chaleur et ~1 % des photons X. Un capteur plan (DR) au silicium amorphe convertit les rayons transmis en image numérique.',
      ar: 'داخل الأنبوب المفرغ تنطلق إلكترونات من المهبط الساخن وتتسارع بجهد عالٍ (40–150 كيلوفولت) لتصطدم بالمصعد الدوار من التنجستن. يتحول 99% من الطاقة إلى حرارة و1% إلى أشعة سينية. يلتقطها كاشف رقمي مسطح ويحولها إلى صورة.',
      en: 'Inside a vacuum tube, electrons boil off the heated cathode and accelerate across 40–150 kV into a rotating tungsten anode. ~99% of energy becomes heat and ~1% yields X-ray photons (Bremsstrahlung), captured by a flat-panel DR detector.',
    },
    formula: {
      expression: 'I = I₀ · e^(−µ · x)   (Loi d’atténuation exponentielle)',
      caption: {
        fr: 'Atténuation du faisceau X en fonction de l’épaisseur (x) et du coefficient du tissu (µ).',
        ar: 'توهين حزمة الأشعة السينية بدلالة سماكة النسيج ومعامل الامتصاص.',
        en: 'Exponential X-ray attenuation by tissue thickness (x) and linear coefficient (µ).',
      },
    },
    components: [
      {
        id: 'hv-gen',
        name: { fr: 'Générateur haute tension (kV / mAs)', ar: 'مولد الجهد العالي (kV / mAs)', en: 'High-voltage generator (kV / mAs)' },
        role: {
          fr: 'Délivre une haute tension stabilisée réglant la pénétration (kV) et le flux de photons (mAs).',
          ar: 'يوفر الجهد العالي لضبط قدرة الاختراق (kV) وعدد الفوتونات (mAs).',
          en: 'Supplies stabilized HV controlling beam penetration (kV) and photon count (mAs).',
        },
        hotspotX: 16,
        hotspotY: 36,
      },
      {
        id: 'tube',
        name: { fr: 'Tube à rayons X (cathode & anode tournante)', ar: 'أنبوب الأشعة السينية (المهبط والمصعد)', en: 'X-ray tube (cathode & rotating anode)' },
        role: {
          fr: 'Convertit l’énergie cinétique des électrons en faisceau X au foyer optique (0,6 / 1,2 mm).',
          ar: 'يحول طاقة الإلكترونات الحركية إلى أشعة سينية عند البؤرة البصرية.',
          en: 'Converts electron kinetic energy into X-rays at the focal spot (0.6 / 1.2 mm).',
        },
        hotspotX: 38,
        hotspotY: 30,
      },
      {
        id: 'collimator-xr',
        name: { fr: 'Collimateur lumineux & filtration Al', ar: 'المسدد الضوئي وفلتر الألمنيوم', en: 'Light collimator & aluminum filter' },
        role: {
          fr: 'Délimite précisément le champ irradié et élimine les photons mous inutiles pour le patient.',
          ar: 'يحدد حقل الأشعة بدقة ويمتص الفوتونات الضعيفة غير المفيدة تشخيصياً.',
          en: 'Limits beam area and filters out low-energy photons that only add skin dose.',
        },
        hotspotX: 38,
        hotspotY: 54,
      },
      {
        id: 'grid-aec',
        name: { fr: 'Grille anti-diffusante & cellule AEC', ar: 'الشبكة المضادة للتشتت وحساس AEC', en: 'Anti-scatter grid & AEC chamber' },
        role: {
          fr: 'Absorbe le rayonnement diffusé améliorant le contraste et coupe l’exposition à dose optimale.',
          ar: 'تمتص الأشعة المشتتة لتحسين التباين وتوقف التعريض تلقائياً عند الجرعة المثلى.',
          en: 'Absorbs scattered photons to sharpen contrast and ends exposure at target dose.',
        },
        hotspotX: 66,
        hotspotY: 54,
      },
      {
        id: 'dr-panel',
        name: { fr: 'Détecteur plan numérique (DR)', ar: 'الكاشف الرقمي المسطح (DR)', en: 'Digital radiography flat panel (DR)' },
        role: {
          fr: 'Convertit les rayons X (indirect CsI ou direct a-Se) en matrice de pixels DICOM instantanée.',
          ar: 'يحول الأشعة النافذة فوراً إلى صورة رقمية عالية الدقة بمعيار DICOM.',
          en: 'Converts transmitted X-rays (CsI or a-Se) into instant DICOM digital images.',
        },
        hotspotX: 84,
        hotspotY: 54,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Positionnement et collimation', ar: 'ضبط الوضعية وتحديد الحقل', en: 'Positioning & collimation' },
        description: {
          fr: 'Centrer le faisceau lumineux uniquement sur la zone anatomique requise.',
          ar: 'تركيز الحقل الضوئي بدقة على المنطقة المطلوب تصويرها فقط.',
          en: 'Align the light field tightly around the target region.',
        },
      },
      {
        step: 2,
        title: { fr: 'Réglage kV, mAs et sélection du foyer', ar: 'ضبط قيم kV وmAs وحجم البؤرة', en: 'Select kV, mAs & focal spot' },
        description: {
          fr: 'Le kV détermine la pénétration ; le mAs ajuste la quantité de photons et la dose.',
          ar: 'يتحكم kV بقدرة الاختراق بينما يتحكم mAs بكمية الفوتونات والجرعة.',
          en: 'kV sets beam penetration; mAs adjusts photon quantity and exposure.',
        },
      },
      {
        step: 3,
        title: { fr: 'Préparation puis exposition brève', ar: 'التحضير ثم التعريض القصير', en: 'Prep & brief exposure' },
        description: {
          fr: 'Premier cran : chauffage du filament et rotation de l’anode. Second cran : émission X (quelques ms).',
          ar: 'الضغطة الأولى لتسخين الفتيل وتدوير المصعد، والثانية لإطلاق الأشعة لثوانٍ قصيرة.',
          en: 'Half-press heats the filament and spins the anode; full press triggers the X-ray burst.',
        },
      },
      {
        step: 4,
        title: { fr: 'Lecture DR et traitement DICOM', ar: 'قراءة الكاشف ومعالجة الصورة', en: 'DR readout & DICOM export' },
        description: {
          fr: 'Le panneau numérique corrige les pixels (offset/gain) et envoie l’image vers le PACS.',
          ar: 'يعالج الكاشف الصورة ويُرسلها إلى نظام الأرشفة الطبي PACS.',
          en: 'Flat-panel applies offset/gain correction and transmits DICOM images to PACS.',
        },
      },
    ],
    applications: [
      { fr: 'Radiographie thoracique (dépistage pulmonaire et cardiaque).', ar: 'تصوير الصدر لتقييم الرئتين وحجم القلب.', en: 'Chest radiography for lung and cardiac silhouette assessment.' },
      { fr: 'Traumatologie osseuse (fractures, luxations, contrôles post-opératoires).', ar: 'تشخيص الكسور والخلوع ومراقبة الجراحات العظمية.', en: 'Orthopedic trauma (fractures, dislocations, post-op checks).' },
      { fr: 'Radiographie mobile au lit en réanimation.', ar: 'التصوير المتنقل بجانب السرير في العناية المركزة.', en: 'Bedside mobile radiography in ICUs.' },
    ],
    advantages: [
      { fr: 'Très rapide, faible dose par cliché et coût réduit.', ar: 'سريع جداً، جرعة إشعاعية منخفضة وتكلفة اقتصادية.', en: 'Very fast, low dose per view, and affordable.' },
      { fr: 'Haute résolution spatiale pour les structures osseuses fines.', ar: 'دقة مكانية عالية لإظهار التفاصيل العظمية الدقيقة.', en: 'High spatial resolution for fine bone structures.' },
    ],
    limitations: [
      { fr: 'Image 2D avec superposition anatomique des structures.', ar: 'صورة ثنائية الأبعاد تتداخل فيها الأعضاء.', en: '2D projection with overlapping anatomical structures.' },
      { fr: 'Utilise des rayonnements ionisants nécessitant une radioprotection.', ar: 'يستخدم إشعاعات مؤينة تتطلب إجراءات وقاية صارمة.', en: 'Uses ionizing radiation requiring strict radiation protection.' },
    ],
    safetyPrecautions: [
      { fr: 'Respecter les 3 règles : Temps minimal, Distance maximale, Écrans plombés.', ar: 'قواعد الوقاية الثلاث: أقل زمن، أبعد مسافة، واستخدام الحواجز الرصاصية.', en: 'Follow Time, Distance, and Lead Shielding protection rules.' },
      { fr: 'Porter un dosimètre individuel et vérifier le plombage de la salle.', ar: 'ارتداء مقياس الجرعة الشخصي والتأكد من عزل الغرفة بالرصاص.', en: 'Wear personal dosimeters and verify lead-lined room shielding.' },
    ],
    maintenance: {
      interval: { fr: 'Vérification hebdomadaire du collimateur · Contrôle annuel dosimétrie', ar: 'فحص أسبوعي للمسدد · معايرة سنوية للجرعة', en: 'Weekly collimator check · Annual dosimetry QA' },
      preventive: [
        { fr: 'Vérifier la concordance champ lumineux / champ X (< 2 % de la distance foyer-film).', ar: 'التحقق من تطابق الحقل الضوئي مع حقل الأشعة السينية.', en: 'Verify light-field to X-ray-field congruence (< 2% of SID).' },
        { fr: 'Mesurer la reproductibilité des kV, du temps d’exposition et du produit dose-surface (PDS/DAP).', ar: 'قياس استقرار الجهد وزمن التعريض والجرعة الإشعاعية.', en: 'Verify kV accuracy, exposure timer, and DAP dosimetry.' },
        { fr: 'Réaliser la calibration de champ plat (flat-field) du détecteur DR.', ar: 'إجراء معايرة التجانس للكاشف الرقمي المسطح.', en: 'Run flat-field calibration on the DR detector.' },
      ],
      corrective: [
        { fr: 'Image sous-exposée ou trop bruitée : contrôler la cellule AEC, le générateur ou la grille.', ar: 'صورة باهتة أو ذات تشويش: فحص حساس التعريض التلقائي أو المولد أو الشبكة.', en: 'Underexposed/noisy image: inspect AEC cell, generator output, or grid.' },
        { fr: 'Pixels morts persistants : relancer la cartographie de pixels défectueux du détecteur DR.', ar: 'بكسلات ميتة: تحديث خريطة تصحيح البكسلات في الكاشف.', en: 'Dead pixels: update the DR detector bad-pixel map.' },
      ],
    },
    summary: {
      fr: 'La radiographie numérique convertit l’atténuation différentielle des rayons X en image instantanée. L’équilibre kV/mAs, la collimation et le principe ALARA garantissent qualité diagnostique et sécurité.',
      ar: 'تحوّل الأشعة السينية الرقمية اختلاف امتصاص الأنسجة إلى صورة تشخيصية فورية. ويضمن ضبط kV/mAs والتسديد ومبدأ ALARA أعلى جودة بأقل جرعة.',
      en: 'Digital radiography converts differential X-ray attenuation into instant diagnostic images. Proper kV/mAs selection, collimation, and ALARA ensure safety and clarity.',
    },
  },
];
