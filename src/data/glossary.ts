import type { GlossaryEntry } from '../types/academy.ts';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'cmrr',
    acronym: 'CMRR',
    category: 'cardiology',
    term: {
      fr: 'Taux de réjection du mode commun',
      ar: 'نسبة رفض الوضع المشترك',
    },
    definition: {
      fr: 'Capacité d’un amplificateur d’instrumentation (ECG, EEG) à éliminer les signaux parasites identiques sur les deux entrées (comme le 50/60 Hz du secteur) tout en amplifiant le signal différentiel biologique.',
      ar: 'قدرة مكبر القياس (في ECG وEEG) على رفض الإشارات المتشابهة المتداخلة على كلا المدخلين (مثل ضجيج 50/60 هرتز) مع تكبير الإشارة الحيوية التفاضلية فقط.',
    },
  },
  {
    id: 'iec60601',
    acronym: 'IEC 60601-1',
    category: 'general',
    term: {
      fr: 'Norme internationale de sécurité électrique médicale',
      ar: 'المعيار الدولي للسلامة الكهربائية الطبية',
    },
    definition: {
      fr: 'Référentiel mondial définissant les exigences de sécurité de base et de performance essentielle des appareils électromédicaux, incluant les classes d’isolation et les parties appliquées (B, BF, CF).',
      ar: 'مرجع عالمي يحدد متطلبات السلامة الأساسية والأداء الجوهري للأجهزة الكهربائية الطبية، بما في ذلك فئات العزل والأجزاء المطبقة على المريض (B وBF وCF).',
    },
  },
  {
    id: 'cf-applied',
    acronym: 'Type CF',
    category: 'cardiology',
    term: {
      fr: 'Partie appliquée de type CF (Cardiac Floating)',
      ar: 'الجزء المطبق من الفئة CF (عائم قلبي)',
    },
    definition: {
      fr: 'Niveau d’isolation électrique le plus élevé, obligatoire pour tout équipement pouvant entrer en contact direct avec le cœur (ECG, défibrillateur, moniteur invasif), limitant le courant de fuite patient à quelques microampères (< 10 µA en condition normale).',
      ar: 'أعلى مستوى من العزل الكهربائي، وهو إلزامي للأجهزة التي قد تتصل مباشرة بالقلب (ECG، مزيل الرجفان)، ويحد من تيار التسرب للمريض إلى أقل من 10 ميكروأمبير في الحالة الطبيعية.',
    },
  },
  {
    id: 'piezoelectric',
    category: 'imaging',
    term: {
      fr: 'Effet piézoélectrique',
      ar: 'التأثير الكهروضغطي',
    },
    definition: {
      fr: 'Propriété réversible de certains cristaux (PZT) de se déformer sous une tension électrique pour émettre des ultrasons, et de générer une tension électrique lorsqu’ils reçoivent un écho mécanique.',
      ar: 'خاصية عكسية لبعض البلورات (PZT) تجعلها تتشوه عند تطبيق جهد كهربائي لإصدار موجات فوق صوتية، وتولد جهداً كهربائياً عند استقبالها صدى ميكانيكياً.',
    },
  },
  {
    id: 'acoustic-impedance',
    acronym: 'Z = ρ·c',
    category: 'imaging',
    term: {
      fr: 'Impédance acoustique',
      ar: 'المعاوقة الصوتية',
    },
    definition: {
      fr: 'Produit de la masse volumique d’un tissu par la célérité des ultrasons. La différence d’impédance entre deux tissus détermine la proportion d’onde réfléchie à leur interface.',
      ar: 'حاصل ضرب كثافة النسيج في سرعة الموجات فوق الصوتية. يحدد الفرق في المعاوقة بين نسيجين نسبة الموجة المنعكسة عند الحد الفاصل بينهما.',
    },
  },
  {
    id: 'larmor',
    acronym: 'ω₀ = γ·B₀',
    category: 'imaging',
    term: {
      fr: 'Fréquence de Larmor',
      ar: 'تردد لارمور',
    },
    definition: {
      fr: 'Fréquence de précession des protons d’hydrogène placés dans un champ magnétique statique B₀ en IRM. À 1,5 Tesla, elle vaut environ 63,87 MHz.',
      ar: 'تردد بدارية بروتونات الهيدروجين داخل المجال المغناطيسي الساكن B₀ في التصوير بالرنين المغناطيسي. وعند 1.5 تسلا يبلغ حوالي 63.87 ميغاهرتز.',
    },
  },
  {
    id: 'quench',
    category: 'imaging',
    term: {
      fr: 'Quench magnétique (IRM)',
      ar: 'إخماد المغناطيس (Quench)',
    },
    definition: {
      fr: 'Perte brutale de la supraconductivité de l’aimant principal entraînant une évaporation rapide de l’hélium liquide et l’effondrement du champ magnétique. Le tube d’évacuation (quench pipe) protège le personnel contre l’asphyxie.',
      ar: 'فقدان مفاجئ للموصلية الفائقة في المغناطيس الرئيسي يؤدي إلى تبخر سريع للهيليوم السائل وانهيار المجال المغناطيسي. يقوم أنبوب التفريغ بحماية الفريق من الاختناق.',
    },
  },
  {
    id: 'hounsfield',
    acronym: 'UH / HU',
    category: 'imaging',
    term: {
      fr: 'Unité Hounsfield',
      ar: 'وحدة هاونسفيلد',
    },
    definition: {
      fr: 'Échelle quantitative de radiodensité en scanner TDM : l’eau pure vaut 0 UH, l’air vaut -1000 UH et l’os cortical dense dépasse +1000 UH.',
      ar: 'مقياس كمي لكثافة الأنسجة في التصوير المقطعي المحوسب: الماء النقي يساوي 0 HU، الهواء -1000 HU، والعظم الكثيف يتجاوز +1000 HU.',
    },
  },
  {
    id: 'alara',
    acronym: 'ALARA',
    category: 'imaging',
    term: {
      fr: 'Principe ALARA (As Low As Reasonably Achievable)',
      ar: 'مبدأ ALARA (أدنى حد ممكن عملياً)',
    },
    definition: {
      fr: 'Principe fondamental de radioprotection imposant de maintenir l’exposition aux rayonnements ionisants au niveau le plus bas raisonnablement possible tout en conservant la qualité diagnostique.',
      ar: 'مبدأ أساسي في الوقاية من الإشعاع يفرض تقليل التعرض للإشعاع المؤين إلى أدنى مستوى ممكن عملياً مع الحفاظ على جودة الصورة التشخيصية.',
    },
  },
  {
    id: 'biphasic',
    category: 'cardiology',
    term: {
      fr: 'Onde biphasique (Défibrillation)',
      ar: 'الموجة ثنائية الطور (إزالة الرجفان)',
    },
    definition: {
      fr: 'Impulsion électrique traversant le myocarde d’abord dans un sens puis dans le sens inverse. Elle permet une défibrillation efficace avec une énergie réduite (120–200 J) par rapport à l’onde monophasique (360 J).',
      ar: 'نبضة كهربائية تمر عبر عضلة القلب في اتجاه أول ثم تعكس اتجاهها، مما يحقق إزالة رجفان فعالة بطاقة أقل (120–200 جول) مقارنة بالموجة أحادية الطور (360 جول).',
    },
  },
  {
    id: 'peep',
    acronym: 'PEEP',
    category: 'life-support',
    term: {
      fr: 'Pression expiratoire positive',
      ar: 'الضغط الإيجابي في نهاية الزفير',
    },
    definition: {
      fr: 'Pression résiduelle maintenue dans les voies aériennes en fin d’expiration par un ventilateur mécanique afin d’éviter le collapsus alvéolaire et d’améliorer l’oxygénation.',
      ar: 'ضغط متبقٍ يُحافظ عليه داخل المجاري التنفسية في نهاية الزفير بواسطة جهاز التنفس الصناعي لمنع انخماص الحويصلات الهوائية وتحسين الأكسجة.',
    },
  },
  {
    id: 'beer-lambert',
    acronym: 'A = ε·c·l',
    category: 'diagnostics',
    term: {
      fr: 'Loi de Beer-Lambert',
      ar: 'قانون بير-لامبرت',
    },
    definition: {
      fr: 'Loi optique reliant l’absorption lumineuse à la concentration d’une substance et à la longueur du trajet optique. Elle est utilisée en oxymétrie de pouls (SpO2) et en spectrophotométrie de laboratoire.',
      ar: 'قانون بصري يربط امتصاص الضوء بتركيز المادة وطول المسار الضوئي. يُستخدم في مقياس التأكسج النبضي (SpO2) وفي أجهزة قياس الطيف الضوئي بالمختبر.',
    },
  },
  {
    id: 'oscillometry',
    acronym: 'NIBP',
    category: 'diagnostics',
    term: {
      fr: 'Méthode oscillométrique',
      ar: 'طريقة القياس التذبذبي',
    },
    definition: {
      fr: 'Technique automatique de mesure non invasive de la pression artérielle analysant les micro-oscillations de pression dans le brassard : l’amplitude maximale correspond à la pression artérielle moyenne (PAM).',
      ar: 'تقنية آلية لقياس ضغط الدم غير الباضع عبر تحليل التذبذبات الدقيقة للضغط داخل الكفة؛ إذ يوافق أقصى اتساع لها الضغط الشرياني المتوسط (MAP).',
    },
  },
  {
    id: 'ultrafiltration',
    acronym: 'UF / TMP',
    category: 'life-support',
    term: {
      fr: 'Ultrafiltration et pression transmembranaire',
      ar: 'الترشيح الفائق والضغط عبر الغشاء',
    },
    definition: {
      fr: 'En hémodialyse, retrait contrôlé de l’excès d’eau plasmatique à travers la membrane semi-perméable du dialyseur grâce au gradient de pression transmembranaire (TMP).',
      ar: 'في الغسيل الكلوي الدموي، سحب مضبوط للماء الزائد من الدم عبر الغشاء شبه المنفذ في المرشح بفضل فرق الضغط عبر الغشاء (TMP).',
    },
  },
  {
    id: 'autoclave',
    category: 'laboratory-surgery',
    term: {
      fr: 'Stérilisation par autoclave vapeur',
      ar: 'التعقيم بجهاز الأوتوكلاف البخاري',
    },
    definition: {
      fr: 'Procédé de stérilisation de référence des instruments chirurgicaux utilisant de la vapeur d’eau saturée sous pression (généralement 134 °C pendant 18 minutes ou 121 °C pendant 15–20 minutes).',
      ar: 'طريقة التعقيم المرجعية للأدوات الجراحية باستخدام بخار ماء مشبع تحت الضغط (عادة 134 مئوية لمدة 18 دقيقة أو 121 مئوية لمدة 15–20 دقيقة).',
    },
  },
  {
    id: 'preventive-maint',
    acronym: 'MP / PM',
    category: 'general',
    term: {
      fr: 'Maintenance préventive',
      ar: 'الصيانة الوقائية',
    },
    definition: {
      fr: 'Interventions planifiées (contrôles de sécurité électrique, calibration, remplacement des pièces d’usure, vérifications de performance) visant à réduire le risque de panne et garantir la précision clinique.',
      ar: 'تدخلات مجدولة مسبقاً (فحوصات السلامة الكهربائية، المعايرة، استبدال قطع الاستهلاك، التحقق من الأداء) تهدف إلى تقليل الأعطال وضمان الدقة السريرية.',
    },
  },
];
