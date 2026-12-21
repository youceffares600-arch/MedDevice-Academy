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
    },
    shortTagline: {
      fr: 'Imagerie ultrasonore temps réel sans radiation ionisante, mode B et Doppler.',
      ar: 'تصوير فوري بالموجات فوق الصوتية بدون إشعاع مؤين مع وضع دوبلر.',
    },
    imageUrl: '/src/assets/images/device_ultrasound_system_1797856613167.jpg',
    diagramKind: 'ultrasound',
    definition: {
      fr: 'L’échographe est un appareil d’imagerie médicale utilisant des ondes acoustiques haute fréquence (2 à 18 MHz), inaudibles et non ionisantes, pour visualiser en temps réel les organes mous, les tissus vasculaires et les flux sanguins.',
      ar: 'جهاز الإيكوغراف هو نظام تصوير طبي يعتمد على موجات صوتية عالية التردد (2 إلى 18 ميغاهرتز) غير مؤينة لرؤية الأنسجة الرخوة والأعضاء الداخلية وتدفق الدم في الوقت الحقيقي.',
    },
    operatingPrinciple: {
      fr: 'La sonde contient des cristaux piézoélectriques (PZT) qui transforment une impulsion électrique en onde ultrasonore. À chaque interface entre deux tissus d’impédances acoustiques différentes (Z₁ ≠ Z₂), une partie de l’onde est réfléchie vers la sonde. Le délai aller-retour (t) fournit la profondeur (d = c·t / 2, avec c ≈ 1 540 m/s dans les tissus mous). En mode Doppler, le décalage de fréquence mesure la vitesse du flux sanguin.',
      ar: 'يحتوي المسبار على بلورات كهروضغطية (PZT) تحول النبضة الكهربائية إلى موجة فوق صوتية. عند كل حد فاصل بين نسيجين مختلفي المعاوقة الصوتية ينعكس جزء من الموجة نحو المسبار. يحدد زمن الذهاب والعودة عمق النسيج، بينما يقيس تأثير دوبلر سرعة تدفق الدم.',
    },
    formula: {
      expression: 'd = (c · t) / 2   ·   R = ((Z₂ − Z₁) / (Z₂ + Z₁))²',
      caption: {
        fr: 'Calcul de profondeur par temps de vol et coefficient de réflexion à l’interface acoustique.',
        ar: 'حساب العمق من زمن الصدى ومعامل الانعكاس عند الحد الفاصل بين نسيجين.',
      },
    },
    components: [
      {
        id: 'transducer',
        name: { fr: 'Sonde piézoélectrique (convexe, linéaire, sectorielle)', ar: 'المسبار الكهروضغطي (محدب، خطي، قلبي)' },
        role: {
          fr: 'Émet les impulsions ultrasonores et reçoit les échos réfléchis grâce aux éléments PZT.',
          ar: 'يرسل النبضات فوق الصوتية ويستقبل الأصداء المنعكسة عبر عناصر PZT.',
        },
        spec: { fr: 'Linéaire 7–15 MHz · Convexe 2–5 MHz', ar: 'خطي 7–15 ميغاهرتز · محدب 2–5 ميغاهرتز' },
        hotspotX: 16,
        hotspotY: 50,
      },
      {
        id: 'pulser-rx',
        name: { fr: 'Émetteur-récepteur & commutateur T/R', ar: 'المرسل والمستقبل ومفتاح التبديل T/R' },
        role: {
          fr: 'Génère les impulsions haute tension et protège l’amplificateur faible bruit lors de l’émission.',
          ar: 'يولد نبضات الإرسال ويحمي مكبر الاستقبال منخفض الضوضاء.',
        },
        hotspotX: 36,
        hotspotY: 42,
      },
      {
        id: 'beamformer',
        name: { fr: 'Formateur de faisceau (Beamformer)', ar: 'مشكّل الحزمة (Beamformer)' },
        role: {
          fr: 'Applique des retards électroniques à chaque élément pour focaliser et orienter le faisceau acoustique.',
          ar: 'يطبق تأخيرات زمنية دقيقة لتركيز وتوجيه الحزمة الصوتية إلكترونياً.',
        },
        hotspotX: 56,
        hotspotY: 42,
      },
      {
        id: 'tgc-dsp',
        name: { fr: 'Compensation TGC & traitement Doppler', ar: 'تعويض الكسب بالعمق TGC ومعالجة دوبلر' },
        role: {
          fr: 'Compense l’atténuation acoustique en profondeur et extrait le signal Doppler couleur ou pulsé.',
          ar: 'يعوض توهين الصوت مع العمق ويستخرج إشارات دوبلر الملون والنبضي.',
        },
        hotspotX: 74,
        hotspotY: 58,
      },
      {
        id: 'screen',
        name: { fr: 'Convertisseur de balayage & moniteur', ar: 'محول المسح وشاشة العرض' },
        role: {
          fr: 'Reconstruit l’image en niveaux de gris (mode B) et superpose les vitesses vasculaires en temps réel.',
          ar: 'يعيد بناء الصورة بالرمادي (الوضع B) مع إظهار سرعات الدم في الوقت الفعلي.',
        },
        hotspotX: 88,
        hotspotY: 36,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Application du gel de couplage acoustique', ar: 'وضع جل التوصيل الصوتي' },
        description: {
          fr: 'Élimine la lame d’air entre la sonde et la peau (l’air réfléchit plus de 99,9 % de l’onde).',
          ar: 'يزيل طبقة الهواء بين المسبار والجلد لأن الهواء يعكس أكثر من 99.9% من الموجات.',
        },
      },
      {
        step: 2,
        title: { fr: 'Émission focalisée de l’impulsion', ar: 'إصدار النبضة المركّزة' },
        description: {
          fr: 'Le beamformer excite les cristaux PZT avec des retards calculés pour cibler une profondeur précise.',
          ar: 'يُثير مشكل الحزمة البلورات بتأخيرات محددة للتركيز عند عمق معين.',
        },
      },
      {
        step: 3,
        title: { fr: 'Réception des échos et amplification TGC', ar: 'استقبال الأصداء وتعويض العمق' },
        description: {
          fr: 'Les échos profonds, plus atténués, reçoivent un gain plus élevé afin d’homogénéiser l’image.',
          ar: 'تُضخم الأصداء العميقة بنسبة أكبر لموازنة سطوع الصورة عبر كامل العمق.',
        },
      },
      {
        step: 4,
        title: { fr: 'Reconstruction temps réel et mode Doppler', ar: 'إعادة البناء الفوري وتحليل دوبلر' },
        description: {
          fr: 'L’enveloppe des échos forme l’image mode B tandis que la FFT calcule le spectre des vitesses.',
          ar: 'تشكل سعة الأصداء صورة الوضع B بينما يحسب تحليل فورييه طيف سرعة الدم.',
        },
      },
    ],
    applications: [
      { fr: 'Obstétrique et suivi fœtal sans risque radiologique.', ar: 'طب التوليد ومتابعة الجنين بدون أي خطر إشعاعي.' },
      { fr: 'Échocardiographie et étude hémodynamique Doppler.', ar: 'تخطيط صدى القلب ودراسة تدفق الدم بدوبلر.' },
      { fr: 'Exploration abdominale, thyroïdienne, vasculaire et musculo-squelettique.', ar: 'فحص البطن والغدة الدرقية والأوعية الدموية والعضلات.' },
      { fr: 'Guidage en temps réel de biopsies et ponctions.', ar: 'توجيه الخزعات والحقن في الوقت الحقيقي.' },
    ],
    advantages: [
      { fr: 'Aucun rayonnement ionisant, totalement sûr et répétable.', ar: 'خالي من الإشعاع المؤين وآمن تماماً وقابل للتكرار.' },
      { fr: 'Visualisation dynamique temps réel et disponibilité au lit du patient.', ar: 'صورة ديناميكية فورية وإمكانية استخدامه بجانب سرير المريض.' },
    ],
    limitations: [
      { fr: 'Gêné par l’os dense et les gaz digestifs qui bloquent ou réfléchissent l’onde.', ar: 'تُعاق الموجات بالعظام الكثيفة والغازات الهضمية.' },
      { fr: 'Qualité d’image dépendante de l’opérateur et de l’échogénicité du patient.', ar: 'تعتمد جودة الصورة على مهارة المشغّل وبنية جسم المريض.' },
    ],
    safetyPrecautions: [
      { fr: 'Surveiller les indices thermique (TI) et mécanique (MI) en obstétrique et Doppler pulsé.', ar: 'مراقبة المؤشرين الحراري (TI) والميكانيكي (MI) خاصة في التصوير الجنيني.' },
      { fr: 'Utiliser uniquement des désinfectants compatibles avec la lentille acoustique des sondes.', ar: 'استخدام معقمات معتمدة لا تتلف العدسة الصوتية للمسبار.' },
    ],
    maintenance: {
      interval: { fr: 'Contrôle visuel hebdomadaire des sondes · Test fantôme annuel', ar: 'فحص أسبوعي للمسابر · اختبار بفانتوم سنوياً' },
      preventive: [
        { fr: 'Inspecter les câbles, connecteurs et membranes acoustiques (fissures, bulles, délaminage).', ar: 'فحص الكابلات والموصلات وغشاء المسبار بحثاً عن تشققات أو فقاعات.' },
        { fr: 'Réaliser un contrôle de résolution axiale/latérale et d’éléments morts sur fantôme tissulaire.', ar: 'اختبار الدقة وكشف العناصر التالفة باستخدام فانتوم نسيجي.' },
        { fr: 'Nettoyer les filtres à poussière de la console et tester la sécurité électrique.', ar: 'تنظيف فلاتر الغبار واختبار السلامة الكهربائية.' },
      ],
      corrective: [
        { fr: 'Bandes noires verticales sur l’image : vérifier les éléments PZT fissurés ou le connecteur sonde.', ar: 'خطوط سوداء عمودية: التحقق من تلف بلورات المسبار أو الموصل.' },
        { fr: 'Artefacts de bruit fixe : contrôler le blindage du câble et la masse interne.', ar: 'تشويش ثابت: فحص درع الكابل والتأريض الداخلي.' },
      ],
    },
    summary: {
      fr: 'L’échographe exploite l’effet piézoélectrique et l’impédance acoustique pour produire une imagerie dynamique sûre. Les sondes représentent le composant le plus fragile et le plus critique.',
      ar: 'يعتمد الإيكوغراف على التأثير الكهروضغطي والمعاوقة الصوتية لتقديم تصوير آمن ومباشر. وتُعد المسابر الجزء الأكثر حساسية وتكلفة في الصيانة.',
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
    },
    shortTagline: {
      fr: 'Champ magnétique supraconducteur, résonance des protons et contraste exceptionnel des tissus mous.',
      ar: 'مجال مغناطيسي فائق التوصيل ورنين البروتونات لتباين فائق للأنسجة الرخوة.',
    },
    imageUrl: '/src/assets/images/device_mri_scanner_1797856613604.jpg',
    diagramKind: 'mri',
    definition: {
      fr: 'L’IRM est une modalité d’imagerie médicale non ionisante utilisant un champ magnétique statique intense (1,5 T ou 3 T), des gradients magnétiques et des impulsions radiofréquence (RF) pour cartographier la densité et les temps de relaxation (T1, T2) des protons d’hydrogène dans l’organisme.',
      ar: 'تقنية تصوير طبي غير مؤينة تستخدم مجالاً مغناطيسياً ساكناً قوياً (1.5 أو 3 تسلا) وملفات تدرج ونبضات راديوية لإنتاج خرائط عالية التباين لتوزع وارتخاء بروتونات الهيدروجين (T1 وT2) في الجسم.',
    },
    operatingPrinciple: {
      fr: 'Dans le champ B₀, les spins des protons d’hydrogène s’alignent et précessent à la fréquence de Larmor (ω₀ = γ·B₀). Une impulsion RF à cette fréquence fait basculer l’aimantation. À l’arrêt de l’impulsion, les protons relaxent (T1 longitudinal, T2 transversal) en émettant un faible signal RF capté par les antennes locales. Les bobines de gradient codent spatialement l’origine du signal pour remplir l’espace k reconstruit par transformée de Fourier 2D/3D.',
      ar: 'داخل المجال B₀ تصطف بروتونات الهيدروجين وتدور بتردد لارمور. تقوم نبضة راديوية بإمالة المغنطة، وعند إيقافها يعود البروتون إلى حالته (ارتخاء T1 وT2) مطلقاً إشارة ضعيفة تلتقطها الملفات المحلية. تشفّر ملفات التدرج الموقع ثلاثي الأبعاد لإعادة بناء الصورة بتحويل فورييه.',
    },
    formula: {
      expression: 'f₀ = (γ / 2π) · B₀   (42,58 MHz/T → 63,87 MHz à 1,5 T)',
      caption: {
        fr: 'Relation de Larmor reliant la fréquence de résonance du proton à l’intensité du champ magnétique B₀.',
        ar: 'معادلة لارمور التي تربط تردد رنين البروتون بشدة المجال المغناطيسي.',
      },
    },
    components: [
      {
        id: 'magnet',
        name: { fr: 'Aimant supraconducteur & cryostat hélium', ar: 'المغناطيس فائق التوصيل وخزان الهيليوم' },
        role: {
          fr: 'Produit le champ B₀ très homogène grâce à des bobines maintenues à 4,2 K dans l’hélium liquide.',
          ar: 'يولد مجالاً مغناطيسياً متجانساً جداً عبر ملفات مبردة إلى 4.2 كلفن بالهيليوم السائل.',
        },
        spec: { fr: '1,5 T ou 3,0 T · Homogénéité < 1 ppm', ar: '1.5 أو 3.0 تسلا · تجانس عالٍ جداً' },
        hotspotX: 50,
        hotspotY: 28,
      },
      {
        id: 'gradients',
        name: { fr: 'Bobines de gradient (X, Y, Z)', ar: 'ملفات التدرج المغناطيسي (X, Y, Z)' },
        role: {
          fr: 'Assurent le codage spatial (sélection de coupe, phase, fréquence) et produisent le bruit acoustique caractéristique.',
          ar: 'تقوم بالتشفير المكاني للشرائح وتسبب الصوت الإيقاعي المميز للجهاز.',
        },
        hotspotX: 28,
        hotspotY: 48,
      },
      {
        id: 'rf-coils',
        name: { fr: 'Antennes radiofréquence (corps & locales)', ar: 'ملفات التردد الراديوي (RF)' },
        role: {
          fr: 'Émettent l’impulsion d’excitation B₁ et reçoivent le signal de relaxation des tissus.',
          ar: 'تبث نبضة الإثارة وتستقبل إشارات الارتخاء الدقيقة من الأنسجة.',
        },
        hotspotX: 50,
        hotspotY: 56,
      },
      {
        id: 'faraday',
        name: { fr: 'Cage de Faraday (blindage RF)', ar: 'قفص فاراداي للعزل الراديوي' },
        role: {
          fr: 'Isole la salle d’examen des ondes radio externes qui dégraderaient le signal très faible.',
          ar: 'يعزل غرفة الفحص عن أي تشويش راديوي خارجي للحفاظ على نقاء الإشارة.',
        },
        hotspotX: 80,
        hotspotY: 32,
      },
      {
        id: 'recon',
        name: { fr: 'Console & reconstruction espace k (FFT)', ar: 'وحدة التحكم وإعادة بناء الصورة (FFT)' },
        role: {
          fr: 'Pilote les séquences (SE, GRE, FLAIR, Diffusion) et convertit l’espace k en coupes multiplanaires.',
          ar: 'تشغّل تسلسلات التصوير وتحول بيانات الفضاء k إلى صور مقطعية متعددة الاتجاهات.',
        },
        hotspotX: 82,
        hotspotY: 68,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Alignement des spins dans B₀', ar: 'اصطفاف البروتونات داخل المجال B₀' },
        description: {
          fr: 'Le patient est introduit dans le tunnel ; les protons s’orientent parallèlement ou antiparallèlement au champ.',
          ar: 'يدخل المريض داخل التجويف فتصطف بروتونات الهيدروجين مع اتجاه المجال.',
        },
      },
      {
        step: 2,
        title: { fr: 'Excitation RF sélective de la coupe', ar: 'الإثارة الراديوية الانتقائية للشريحة' },
        description: {
          fr: 'Le gradient de coupe et l’impulsion RF à la fréquence de Larmor excitent uniquement le plan choisi.',
          ar: 'يعمل التدرج المغناطيسي والنبضة الراديوية على إثارة الشريحة المحددة فقط.',
        },
      },
      {
        step: 3,
        title: { fr: 'Codage en phase et en fréquence', ar: 'التشفير بالطور والتردد' },
        description: {
          fr: 'Les gradients Y et X attribuent une signature unique à chaque voxel de la matrice.',
          ar: 'يمنح تدرجا المحورين Y وX بصمة فريدة لكل نقطة حجمية (فوكسل).',
        },
      },
      {
        step: 4,
        title: { fr: 'Relaxation T1/T2 et transformation de Fourier', ar: 'الارتخاء وتحويل فورييه' },
        description: {
          fr: 'Le signal d’écho est numérisé dans l’espace k puis transformé en image anatomique contrastée.',
          ar: 'تُجمع إشارات الصدى في الفضاء k وتُحول رياضياً إلى صورة تشريحية دقيقة.',
        },
      },
    ],
    applications: [
      { fr: 'Neurologie : AVC précoce, tumeurs cérébrales, sclérose en plaques, moelle épinière.', ar: 'الأعصاب: الجلطات المبكرة، الأورام، التصلب اللويحي، والنخاع الشوكي.' },
      { fr: 'Ostéo-articulaire : ligaments, ménisques, cartilages et moelle osseuse.', ar: 'العظام والمفاصل: الأربطة، الغضاريف ونخاع العظم.' },
      { fr: 'IRM cardiaque, hépatique, pelvienne et angiographie sans produit iodé.', ar: 'تصوير القلب والكبد والحوض والأوعية الدموية دون يود.' },
    ],
    advantages: [
      { fr: 'Contraste incomparable des tissus mous et imagerie multiplan directe.', ar: 'تباين استثنائي للأنسجة الرخوة وتصوير مباشر في جميع المستويات.' },
      { fr: 'Absence totale de rayons X ionisants.', ar: 'خلو تام من الأشعة السينية المؤينة.' },
    ],
    limitations: [
      { fr: 'Coût d’acquisition, d’hélium et de maintenance très élevé.', ar: 'تكلفة شراء وتشغيل وصيانة مرتفعة جداً.' },
      { fr: 'Temps d’examen long (15–45 min), bruit élevé et contre-indications ferromagnétiques.', ar: 'زمن فحص طويل، ضوضاء عالية وموانع للأجسام المعدنية المغناطيسية.' },
    ],
    safetyPrecautions: [
      { fr: 'Respect strict des 4 zones IRM (dépistage des pacemakers, implants, éclats métalliques).', ar: 'الالتزام الصارم بمناطق الأمان وفحص المرضى من منظمات القلب والشظايا المعدنية.' },
      { fr: 'Interdiction absolue d’introduire tout objet ferromagnétique (effet projectile mortel).', ar: 'منع إدخال أي جسم معدني قابل للمغنطة لمنع خطر الانجذاب القاتل.' },
      { fr: 'Protection auditive systématique et surveillance du SAR (échauffement tissulaire RF).', ar: 'حماية السمع ومراقبة معدل الامتصاص النوعي للحرارة (SAR).' },
    ],
    maintenance: {
      interval: { fr: 'Suivi quotidien niveau hélium & tête froide · Contrôle mensuel SNR', ar: 'مراقبة يومية للهيليوم والمبرد · فحص جودة شهري' },
      preventive: [
        { fr: 'Surveiller le niveau d’hélium liquide, la pression du cryostat et le fonctionnement du compresseur coldhead.', ar: 'متابعة مستوى الهيليوم وضغط الخزان وكفاءة وحدة التبريد.' },
        { fr: 'Contrôler le rapport signal/bruit (SNR), l’homogénéité B₀ et le blindage de la cage de Faraday.', ar: 'فحص نسبة الإشارة للضوضاء وتجانس المجال وسلامة قفص فاراداي.' },
        { fr: 'Tester le bouton d’arrêt d’urgence de quench et la sonde d’oxygène ambiant (O₂).', ar: 'اختبار زر الإخماد الطارئ وحساس نسبة الأكسجين في الغرفة.' },
      ],
      corrective: [
        { fr: 'Artefacts en fermeture éclair (zipper) : inspecter les joints RF de la porte de la cage de Faraday.', ar: 'تشوهات خطية في الصورة: فحص موانع تسرب التردد الراديوي بباب الغرفة.' },
        { fr: 'Baisse soudaine du SNR : tester l’antenne locale défectueuse ou le préamplificateur associé.', ar: 'انخفاض جودة الصورة: اختبار الملف المحلي أو مكبره المبدئي.' },
      ],
    },
    summary: {
      fr: 'L’IRM exploite la résonance magnétique des protons sans rayonnement ionisant pour offrir un contraste inégalé des tissus mous. La gestion du champ permanent B₀ et du système cryogénique constitue le cœur de sa sécurité.',
      ar: 'يعتمد الرنين المغناطيسي على رنين البروتونات لتوفير أوضح تباين للأنسجة الرخوة دون إشعاع. وتمثل سلامة المجال المغناطيسي الدائم ونظام التبريد محور الصيانة الأساسي.',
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
    },
    shortTagline: {
      fr: 'Tomodensitométrie hélicoïdale multi-barrettes et échelle quantitative Hounsfield.',
      ar: 'تصوير مقطعي حلزوني متعدد الصفوف ومقياس هاونسفيلد الكمي.',
    },
    diagramKind: 'ct',
    definition: {
      fr: 'Le scanner tomodensitométrique (TDM / CT) combine la rotation rapide d’un tube à rayons X et d’une rangée de détecteurs autour du patient pour reconstruire mathématiquement des coupes axiales et des volumes 3D haute résolution.',
      ar: 'يجمع جهاز التصوير المقطعي المحوسب بين دوران سريع لأنبوب أشعة سينية وصف من الكواشف حول المريض لإعادة بناء مقاطع عرضية وصور ثلاثية الأبعاد عالية الدقة.',
    },
    operatingPrinciple: {
      fr: 'Pendant la translation continue de la table (acquisition hélicoïdale), l’ensemble tube-détecteurs tourne grâce à une bague collectrice (slip ring). L’atténuation des rayons X suit la loi de Beer-Lambert. Un algorithme (rétroprojection filtrée ou reconstruction itérative) convertit les sinogrammes en coefficients µ normalisés en Unités Hounsfield (UH).',
      ar: 'أثناء حركة الطاولة المستمرة، يدور الأنبوب والكواشف عبر حلقة انزلاق كهربائية. يُعالج توهين الأشعة رياضياً (الإسقاط العكسي المرشح أو التكراري) لإنتاج قيم كثافة مقاسة بوحدة هاونسفيلد (HU).',
    },
    formula: {
      expression: 'UH = 1000 · (µ_tissu − µ_eau) / µ_eau   (Eau = 0, Air = −1000)',
      caption: {
        fr: 'Définition quantitative des Unités Hounsfield à partir du coefficient d’atténuation linéaire.',
        ar: 'التعريف الكمي لوحدة هاونسفيلد اعتماداً على معامل التوهين الخطي للأنسجة.',
      },
    },
    components: [
      {
        id: 'xray-tube',
        name: { fr: 'Tube à rayons X haute capacité thermique', ar: 'أنبوب الأشعة السينية عالي التحمل الحراري' },
        role: {
          fr: 'Produit un faisceau en éventail puissant (80–140 kV) avec refroidissement huile/air.',
          ar: 'يولد حزمة أشعة سينية قوية مع نظام تبريد متطور.',
        },
        hotspotX: 50,
        hotspotY: 20,
      },
      {
        id: 'collimator',
        name: { fr: 'Collimateur primaire & filtre papillon', ar: 'المسدد والفلتر الموازن للحزمة' },
        role: {
          fr: 'Limite l’épaisseur du faisceau à la zone utile et homogénéise la dose entre centre et périphérie.',
          ar: 'يحدد عرض الحزمة لتقليل الجرعة ويوحد شدتها عبر مقطع الجسم.',
        },
        hotspotX: 50,
        hotspotY: 34,
      },
      {
        id: 'slip-ring',
        name: { fr: 'Statif rotatif & bague collectrice (Slip Ring)', ar: 'الحامل الدوار وحلقة الانزلاق (Slip Ring)' },
        role: {
          fr: 'Transmet l’énergie haute tension et les données optiques en rotation continue (< 0,3 s/tour).',
          ar: 'تنقل الطاقة والبيانات أثناء الدوران المستمر السريع دون تشابك كابلات.',
        },
        hotspotX: 22,
        hotspotY: 50,
      },
      {
        id: 'detectors',
        name: { fr: 'Couronne de détecteurs scintillateurs', ar: 'مصفوفة الكواشف الوميضية' },
        role: {
          fr: 'Convertit les photons X résiduels en lumière puis en signal électrique numérique (64 à 320 barrettes).',
          ar: 'تحول الأشعة النافذة إلى ضوء ثم إلى إشارة كهربائية رقمية.',
        },
        hotspotX: 50,
        hotspotY: 80,
      },
      {
        id: 'recon-console',
        name: { fr: 'Station de reconstruction & dosimétrie', ar: 'محطة إعادة البناء وحساب الجرعة' },
        role: {
          fr: 'Calcule les coupes 3D (MPR/MIP) et affiche les indicateurs CTDIvol et PDL.',
          ar: 'تنشئ المقاطع ثلاثية الأبعاد وتعرض مؤشرات الجرعة الإشعاعية.',
        },
        hotspotX: 83,
        hotspotY: 54,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Mode topogramme (Scout View)', ar: 'صورة المسح الأولي (Scout)' },
        description: {
          fr: 'Le tube reste fixe pendant que la table avance pour planifier les limites d’acquisition et moduler le courant (mA).',
          ar: 'يبقى الأنبوب ثابتاً لتخطيط مجال الفحص وضبط تيار الأشعة تلقائياً.',
        },
      },
      {
        step: 2,
        title: { fr: 'Rotation hélicoïdale synchronisée', ar: 'الدوران الحلزوني المتزامن' },
        description: {
          fr: 'Acquisition continue sur des centaines d’angles selon le pas d’hélice (pitch) choisi.',
          ar: 'التقاط مستمر من مئات الزوايا وفق خطوة اللولب المختارة.',
        },
      },
      {
        step: 3,
        title: { fr: 'Calibration air et formation du sinogramme', ar: 'معايرة الهواء وتكوين السينوغرام' },
        description: {
          fr: 'Les données brutes d’atténuation sont corrigées pour les variations de détecteurs.',
          ar: 'تُصحح بيانات التوهين الخام لإزالة فروقات حساسية الكواشف.',
        },
      },
      {
        step: 4,
        title: { fr: 'Reconstruction en Unités Hounsfield et fenêtrage', ar: 'إعادة البناء بوحدات هاونسفيلد' },
        description: {
          fr: 'Ajustement du niveau (WL) et de la largeur de fenêtre (WW) selon le tissu (poumon, médiastin, os).',
          ar: 'تعديل نافذة العرض حسب نوع النسيج (رئة، دماغ، عظام).',
        },
      },
    ],
    applications: [
      { fr: 'Urgences traumatologiques (crâne, rachis, polytraumatisme en quelques secondes).', ar: 'طوارئ الإصابات والكسور والنزيف الدماغي خلال ثوانٍ.' },
      { fr: 'Oncologie : bilan d’extension, suivi de réponse tumorale.', ar: 'الأورام: تحديد المرحلة ومتابعة الاستجابة للعلاج.' },
      { fr: 'Angioscanner pulmonaire, aortique et coroscanner.', ar: 'تصوير الشرايين الرئوية والأبهر والشرايين التاجية.' },
    ],
    advantages: [
      { fr: 'Vitesse d’acquisition remarquable limitant les artefacts respiratoires.', ar: 'سرعة فائقة تقلل من تشوهات حركة المريض أو التنفس.' },
      { fr: 'Excellente résolution spatiale pour les os, poumons et vaisseaux.', ar: 'دقة مكانية ممتازة للعظام والرئتين والأوعية.' },
    ],
    limitations: [
      { fr: 'Exposition significative aux rayonnements ionisants.', ar: 'تعرض ملحوظ للإشعاع المؤين مقارنة بالإيكو أو الرنين.' },
      { fr: 'Moins performant que l’IRM pour les tissus mous fins et la fosse postérieure.', ar: 'أقل تبايناً من الرنين المغناطيسي للأنسجة الرخوة الدقيقة.' },
    ],
    safetyPrecautions: [
      { fr: 'Appliquer strictement le principe ALARA et vérifier la justification clinique (grossesse, pédiatrie).', ar: 'تطبيق مبدأ ALARA والتحقق من عدم وجود حمل خاصة في الفحوصات البطنية.' },
      { fr: 'Surveiller la fonction rénale et les allergies avant toute injection de produit de contraste iodé.', ar: 'التحقق من وظائف الكلى والحساسية قبل حقن الصبغة اليودية.' },
    ],
    maintenance: {
      interval: { fr: 'Calibration air quotidienne · Contrôle qualité trimestriel/annuel', ar: 'معايرة هواء يومية · فحص جودة دوري سنوي' },
      preventive: [
        { fr: 'Réaliser le préchauffage tube (warm-up) et la calibration air quotidienne avant les examens.', ar: 'تشغيل تسخين الأنبوب ومعايرة الهواء اليومية قبل استقبال المرضى.' },
        { fr: 'Contrôler la justesse des Unités Hounsfield sur fantôme eau (0 ± 4 UH) et la dosimétrie CTDIvol.', ar: 'فحص دقة وحدات هاونسفيلد على فانتوم ماء ومراقبة الجرعة الإشعاعية.' },
        { fr: 'Nettoyer les pistes et balais en carbone de la bague collectrice (slip ring).', ar: 'تنظيف مسارات وفحمات حلقة الانزلاق الدوارة.' },
      ],
      corrective: [
        { fr: 'Artefacts en anneau (ring artifact) : recalibrer ou remplacer la barrette de détecteur défaillante.', ar: 'تشوهات حلقية: إعادة معايرة أو استبدال وحدة الكاشف المتعطلة.' },
        { fr: 'Arc électrique tube (arcing) : contrôler l’huile diélectrique et l’état de l’anode tournante.', ar: 'تفريغ كهربائي بالأنبوب: فحص الزيت العازل والأنود الدوار.' },
      ],
    },
    summary: {
      fr: 'Le scanner TDM fournit une cartographie quantitative 3D (Unités Hounsfield) en quelques secondes grâce à la rotation hélicoïdale continue. La calibration quotidienne des détecteurs et la maîtrise des doses (CTDIvol) sont primordiales.',
      ar: 'يوفر التصوير المقطعي المحوسب خرائط ثلاثية الأبعاد سريعة بوحدات هاونسفيلد عبر الدوران الحلزوني المستمر، مع أولوية قصوى للمعايرة اليومية وضبط الجرعة الإشعاعية.',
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
    },
    shortTagline: {
      fr: 'Production de rayons X par freinage et capture numérique plane (détecteur DR).',
      ar: 'توليد الأشعة السينية بالإيقاف الكابح والتقاطها بكواشف رقمية مسطحة.',
    },
    diagramKind: 'xray',
    definition: {
      fr: 'L’appareil de radiographie conventionnelle (ou numérique DR) produit des rayonnements X traversant une région anatomique pour former une image de projection en niveaux de gris basée sur les différences d’atténuation des tissus.',
      ar: 'جهاز التصوير بالأشعة السينية ينتج حزمة أشعة تخترق جسم المريض لتكوين صورة إسقاطية تعكس اختلاف امتصاص الأنسجة (العظام، الرئتين، الأنسجة الرخوة).',
    },
    operatingPrinciple: {
      fr: 'Dans le tube sous vide, un filament chauffé (cathode) émet des électrons par effet thermoïonique. Accélérés par une haute tension (40–150 kV) vers une anode tournante en tungstène, ils sont brutalement freinés (rayonnement de freinage / Bremsstrahlung) : ~99 % de l’énergie devient chaleur et ~1 % des photons X. Un capteur plan (DR) au silicium amorphe convertit les rayons transmis en image numérique.',
      ar: 'داخل الأنبوب المفرغ تنطلق إلكترونات من المهبط الساخن وتتسارع بجهد عالٍ (40–150 كيلوفولت) لتصطدم بالمصعد الدوار من التنجستن. يتحول 99% من الطاقة إلى حرارة و1% إلى أشعة سينية. يلتقطها كاشف رقمي مسطح ويحولها إلى صورة.',
    },
    formula: {
      expression: 'I = I₀ · e^(−µ · x)   (Loi d’atténuation exponentielle)',
      caption: {
        fr: 'Atténuation du faisceau X en fonction de l’épaisseur (x) et du coefficient du tissu (µ).',
        ar: 'توهين حزمة الأشعة السينية بدلالة سماكة النسيج ومعامل الامتصاص.',
      },
    },
    components: [
      {
        id: 'hv-gen',
        name: { fr: 'Générateur haute tension (kV / mAs)', ar: 'مولد الجهد العالي (kV / mAs)' },
        role: {
          fr: 'Délivre une haute tension stabilisée réglant la pénétration (kV) et le flux de photons (mAs).',
          ar: 'يوفر الجهد العالي لضبط قدرة الاختراق (kV) وعدد الفوتونات (mAs).',
        },
        hotspotX: 16,
        hotspotY: 36,
      },
      {
        id: 'tube',
        name: { fr: 'Tube à rayons X (cathode & anode tournante)', ar: 'أنبوب الأشعة السينية (المهبط والمصعد)' },
        role: {
          fr: 'Convertit l’énergie cinétique des électrons en faisceau X au foyer optique (0,6 / 1,2 mm).',
          ar: 'يحول طاقة الإلكترونات الحركية إلى أشعة سينية عند البؤرة البصرية.',
        },
        hotspotX: 38,
        hotspotY: 30,
      },
      {
        id: 'collimator-xr',
        name: { fr: 'Collimateur lumineux & filtration Al', ar: 'المسدد الضوئي وفلتر الألمنيوم' },
        role: {
          fr: 'Délimite précisément le champ irradié et élimine les photons mous inutiles pour le patient.',
          ar: 'يحدد حقل الأشعة بدقة ويمتص الفوتونات الضعيفة غير المفيدة تشخيصياً.',
        },
        hotspotX: 38,
        hotspotY: 54,
      },
      {
        id: 'grid-aec',
        name: { fr: 'Grille anti-diffusante & cellule AEC', ar: 'الشبكة المضادة للتشتت وحساس AEC' },
        role: {
          fr: 'Absorbe le rayonnement diffusé améliorant le contraste et coupe l’exposition à dose optimale.',
          ar: 'تمتص الأشعة المشتتة لتحسين التباين وتوقف التعريض تلقائياً عند الجرعة المثلى.',
        },
        hotspotX: 66,
        hotspotY: 54,
      },
      {
        id: 'dr-panel',
        name: { fr: 'Détecteur plan numérique (DR)', ar: 'الكاشف الرقمي المسطح (DR)' },
        role: {
          fr: 'Convertit les rayons X (indirect CsI ou direct a-Se) en matrice de pixels DICOM instantanée.',
          ar: 'يحول الأشعة النافذة فوراً إلى صورة رقمية عالية الدقة بمعيار DICOM.',
        },
        hotspotX: 84,
        hotspotY: 54,
      },
    ],
    steps: [
      {
        step: 1,
        title: { fr: 'Positionnement et collimation', ar: 'ضبط الوضعية وتحديد الحقل' },
        description: {
          fr: 'Centrer le faisceau lumineux uniquement sur la zone anatomique requise.',
          ar: 'تركيز الحقل الضوئي بدقة على المنطقة المطلوب تصويرها فقط.',
        },
      },
      {
        step: 2,
        title: { fr: 'Réglage kV, mAs et sélection du foyer', ar: 'ضبط قيم kV وmAs وحجم البؤرة' },
        description: {
          fr: 'Le kV détermine la pénétration ; le mAs ajuste la quantité de photons et la dose.',
          ar: 'يتحكم kV بقدرة الاختراق بينما يتحكم mAs بكمية الفوتونات والجرعة.',
        },
      },
      {
        step: 3,
        title: { fr: 'Préparation puis exposition brève', ar: 'التحضير ثم التعريض القصير' },
        description: {
          fr: 'Premier cran : chauffage du filament et rotation de l’anode. Second cran : émission X (quelques ms).',
          ar: 'الضغطة الأولى لتسخين الفتيل وتدوير المصعد، والثانية لإطلاق الأشعة لثوانٍ قصيرة.',
        },
      },
      {
        step: 4,
        title: { fr: 'Lecture DR et traitement DICOM', ar: 'قراءة الكاشف ومعالجة الصورة' },
        description: {
          fr: 'Le panneau numérique corrige les pixels (offset/gain) et envoie l’image vers le PACS.',
          ar: 'يعالج الكاشف الصورة ويُرسلها إلى نظام الأرشفة الطبي PACS.',
        },
      },
    ],
    applications: [
      { fr: 'Radiographie thoracique (dépistage pulmonaire et cardiaque).', ar: 'تصوير الصدر لتقييم الرئتين وحجم القلب.' },
      { fr: 'Traumatologie osseuse (fractures, luxations, contrôles post-opératoires).', ar: 'تشخيص الكسور والخلوع ومراقبة الجراحات العظمية.' },
      { fr: 'Radiographie mobile au lit en réanimation.', ar: 'التصوير المتنقل بجانب السرير في العناية المركزة.' },
    ],
    advantages: [
      { fr: 'Très rapide, faible dose par cliché et coût réduit.', ar: 'سريع جداً، جرعة إشعاعية منخفضة وتكلفة اقتصادية.' },
      { fr: 'Haute résolution spatiale pour les structures osseuses fines.', ar: 'دقة مكانية عالية لإظهار التفاصيل العظمية الدقيقة.' },
    ],
    limitations: [
      { fr: 'Image 2D avec superposition anatomique des structures.', ar: 'صورة ثنائية الأبعاد تتداخل فيها الأعضاء.' },
      { fr: 'Utilise des rayonnements ionisants nécessitant une radioprotection.', ar: 'يستخدم إشعاعات مؤينة تتطلب إجراءات وقاية صارمة.' },
    ],
    safetyPrecautions: [
      { fr: 'Respecter les 3 règles : Temps minimal, Distance maximale, Écrans plombés.', ar: 'قواعد الوقاية الثلاث: أقل زمن، أبعد مسافة، واستخدام الحواجز الرصاصية.' },
      { fr: 'Porter un dosimètre individuel et vérifier le plombage de la salle.', ar: 'ارتداء مقياس الجرعة الشخصي والتأكد من عزل الغرفة بالرصاص.' },
    ],
    maintenance: {
      interval: { fr: 'Vérification hebdomadaire du collimateur · Contrôle annuel dosimétrie', ar: 'فحص أسبوعي للمسدد · معايرة سنوية للجرعة' },
      preventive: [
        { fr: 'Vérifier la concordance champ lumineux / champ X (< 2 % de la distance foyer-film).', ar: 'التحقق من تطابق الحقل الضوئي مع حقل الأشعة السينية.' },
        { fr: 'Mesurer la reproductibilité des kV, du temps d’exposition et du produit dose-surface (PDS/DAP).', ar: 'قياس استقرار الجهد وزمن التعريض والجرعة الإشعاعية.' },
        { fr: 'Réaliser la calibration de champ plat (flat-field) du détecteur DR.', ar: 'إجراء معايرة التجانس للكاشف الرقمي المسطح.' },
      ],
      corrective: [
        { fr: 'Image sous-exposée ou trop bruitée : contrôler la cellule AEC, le générateur ou la grille.', ar: 'صورة باهتة أو ذات تشويش: فحص حساس التعريض التلقائي أو المولد أو الشبكة.' },
        { fr: 'Pixels morts persistants : relancer la cartographie de pixels défectueux du détecteur DR.', ar: 'بكسلات ميتة: تحديث خريطة تصحيح البكسلات في الكاشف.' },
      ],
    },
    summary: {
      fr: 'La radiographie numérique convertit l’atténuation différentielle des rayons X en image instantanée. L’équilibre kV/mAs, la collimation et le principe ALARA garantissent qualité diagnostique et sécurité.',
      ar: 'تحوّل الأشعة السينية الرقمية اختلاف امتصاص الأنسجة إلى صورة تشخيصية فورية. ويضمن ضبط kV/mAs والتسديد ومبدأ ALARA أعلى جودة بأقل جرعة.',
    },
  },
];
