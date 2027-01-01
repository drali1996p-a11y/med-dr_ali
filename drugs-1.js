const APP_CONFIG = {
  appName: "الدليل الدوائي الشامل",
  ownerName: "علي صادق خليل عبدالله",
  signature: "د. علي صادق خليل عبدالله — تقنيات المختبرات الطبية",
  year: "2026",
  donationMethods: [
    { title: "ماستركارد (Mastercard)", value: "4458686567" },
    { title: "البريد الإلكتروني للتواصل والدعم", value: "drali1996p@gmail.com" }
  ]
};

const CATEGORIES = [
  { id: "all", name: "جميع الأقسام", icon: "📋" },
  { id: "ent", name: "الأنف والأذن والحنجرة", icon: "👂" },
  { id: "neuro", name: "الجملة العصبية", icon: "🧠" },
  { id: "internal", name: "الباطنية", icon: "🩺" },
  { id: "cardio", name: "القلب والأوردة والأوعية", icon: "❤️" },
  { id: "diabetes", name: "السكري", icon: "🩸" },
  { id: "pressure", name: "الضغط", icon: "💓" },
  { id: "psych", name: "النفسية والاكتئاب", icon: "🧘" },
  { id: "joints", name: "المفاصل والعمود الفقري", icon: "🦴" },
  { id: "urology", name: "التناسلية والجهاز البولي", icon: "🚻" },
  { id: "nutrition", name: "التغذية والحميات", icon: "🥗" },
  { id: "derma", name: "الأدوية الجلدية بأنواعها", icon: "🧴" },
  { id: "immune", name: "الأدوية المناعية كلها", icon: "🛡️" },
  { id: "respiratory", name: "الجهاز التنفسي", icon: "🫁" },
  { id: "pain", name: "المسكنات ومضادات الالتهاب", icon: "💊" }
];

const ORGANS = [
  { id: "brain", name: "الدماغ والأعصاب والنفسية" },
  { id: "ent", name: "الأنف والأذن والحنجرة" },
  { id: "lung", name: "الرئة والجهاز التنفسي" },
  { id: "heart", name: "القلب والأوعية والضغط" },
  { id: "gi", name: "المعدة والكبد والباطنية" },
  { id: "endocrine", name: "البنكرياس والسكري والدهنيات" },
  { id: "urology", name: "الكلى والمسالك والتناسلية" },
  { id: "joints", name: "المفاصل والعمود الفقري" },
  { id: "skin", name: "الجلد والأنسجة الرخوة" },
  { id: "immune", name: "الجهاز المناعي والالتهابات" }
];

const DRUGS_DB = [
  { nameAr: "أموكسيسيلين + كلافولانيك أسيد (أوغمنتين)", nameEn: "Amoxicillin / Clavulanate", category: "ent", scientificClass: "مضاد حيوي واسع الطيف (بنسلين محمي)", dosage: "625 ملغ كل 8 ساعات، أو 1000 ملغ كل 12 ساعة لمدة 7-10 أيام.", notes: "الخط الأول لالتهاب الجيوب الأنفية والأذن الوسطى واللوزتين.", organs: ["ent","lung","urology","skin"], bestForOrgans: ["ent"], interactionTags: ["penicillin"], keywords: "حنجرة لوز اذن جيوب اوغمنتين" },
  { nameAr: "بخاخ فلوتيكازون أنفي (أفاميس)", nameEn: "Fluticasone Nasal Spray", category: "ent", scientificClass: "كورتيزون أنفي موضعي للتحسس", dosage: "بختان في كل فتحة أنف مرة يومياً.", notes: "الأنسب لحساسية الأنف المزمنة والجيوب التحسسية.", organs: ["ent","immune"], bestForOrgans: ["ent"], interactionTags: [], keywords: "حساسية انف جيوب بخاخ افاميس" },
  { nameAr: "بيتاهيستين (بيتاسيرك)", nameEn: "Betahistine", category: "ent", scientificClass: "محسن تروية الأذن الداخلية", dosage: "16 ملغ 3 مرات يومياً أو 24 ملغ مرتين.", notes: "الأنسب للدوار الدهليزي وطنين الأذن.", organs: ["ent","brain"], bestForOrgans: ["ent"], interactionTags: [], keywords: "دوار دوخة اذن طنين بيتاسيرك" },
  { nameAr: "قطرة سيبروفلوكساسين + ديكساميثازون للأذن", nameEn: "Ciprofloxacin / Dexamethasone", category: "ent", scientificClass: "مضاد حيوي وكورتيزون للأذن", dosage: "4 نقاط مرتين يومياً لمدة 7 أيام.", notes: "للالتهاب البكتيري للأذن الخارجية والوسطى.", organs: ["ent"], bestForOrgans: ["ent"], interactionTags: [], keywords: "اذن قطرة التهاب" },
  { nameAr: "كلاريثروميسين (كلاسيد)", nameEn: "Clarithromycin", category: "ent", scientificClass: "مضاد حيوي ماكرولايد", dosage: "500 ملغ كل 12 ساعة لـ 7-14 يوماً.", notes: "بديل لحساسية البنسلين ولجرثومة المعدة.", organs: ["ent","lung","gi"], bestForOrgans: ["ent"], interactionTags: ["macrolide","qt_prolonging"], keywords: "لوز جيوب جرثومة معدة" },
  { nameAr: "ليفيتيراسيتام (كيبرا)", nameEn: "Levetiracetam", category: "neuro", scientificClass: "مضاد صرع واختلاجات", dosage: "500 ملغ مرتين يومياً وتزاد تدريجياً.", notes: "قليل التداخلات الدوائية ولا يوقف فجأة.", organs: ["brain"], bestForOrgans: ["brain"], interactionTags: ["antiepileptic"], keywords: "صرع تشنج نوبات كيبرا" },
  { nameAr: "كاربامازيبين (تيجريتول)", nameEn: "Carbamazepine", category: "neuro", scientificClass: "مضاد صرع وألم العصب الخامس", dosage: "100-200 ملغ مرتين وتزاد تدريجياً.", notes: "الأنسب لألم العصب الخامس والصرع.", organs: ["brain"], bestForOrgans: ["brain"], interactionTags: ["cyp_inducer"], keywords: "عصب خامس صرع تيجريتول" },
  { nameAr: "بريغابالين (ليريكا)", nameEn: "Pregabalin", category: "neuro", scientificClass: "مسكن آلام الأعصاب المحيطية", dosage: "75 ملغ مرتين يومياً.", notes: "لاعتلال الأعصاب السكري وعرق النسا؛ يسبب نعاساً.", organs: ["brain","joints"], bestForOrgans: ["brain"], interactionTags: ["cns_depressant"], keywords: "اعصاب تنميل سكري ليريكا" },
  { nameAr: "سوماتريبتان (إيميجران)", nameEn: "Sumatriptan", category: "neuro", scientificClass: "تريبتان للشقيقة الحادة", dosage: "50-100 ملغ عند بداية النوبة.", notes: "يُمنع لمرضى الشرايين التاجية والضغط غير المنضبط.", organs: ["brain"], bestForOrgans: ["brain"], interactionTags: ["triptan","serotonergic"], keywords: "شقيقة صداع نصفي" },
  { nameAr: "ليفودوبا + كاربيدوبا (سينيميت)", nameEn: "Levodopa / Carbidopa", category: "neuro", scientificClass: "علاج مرض باركنسون", dosage: "25/100 ملغ 3 مرات يومياً مبدئياً.", notes: "يفصل عن الوجبات عالية البروتين.", organs: ["brain"], bestForOrgans: ["brain"], interactionTags: [], keywords: "باركنسون رعاش اعصاب" },
  { nameAr: "أوميبرازول (لوسيك)", nameEn: "Omeprazole", category: "internal", scientificClass: "مثبط مضخة البروتون (PPI)", dosage: "20-40 ملغ قبل الإفطار بـ 30 دقيقة.", notes: "لقرحة المعدة والارتجاع؛ يتداخل مع كلوبيدوغريل.", organs: ["gi"], bestForOrgans: ["gi"], interactionTags: ["omeprazole"], keywords: "معدة حموضة قرحة ارتجاع" },
  { nameAr: "بانتوبرازول (كونترولوك)", nameEn: "Pantoprazole", category: "internal", scientificClass: "مثبط مضخة البروتون قليل التداخل", dosage: "40 ملغ قبل الإفطار بـ 30 دقيقة.", notes: "البديل الآمن مع كلوبيدوغريل.", organs: ["gi"], bestForOrgans: ["gi"], interactionTags: [], keywords: "معدة حموضة كونترولوك" },
  { nameAr: "ميبيفيرين (دوسباتالين)", nameEn: "Mebeverine", category: "internal", scientificClass: "مضاد تشنج للقولون العصبي", dosage: "135 ملغ 3 مرات قبل الأكل.", notes: "الأنسب لمغص القولون العصبي والانتفاخ.", organs: ["gi"], bestForOrgans: ["gi"], interactionTags: [], keywords: "قولون عصبي مغص انتفاخ" },
  { nameAr: "دومبيريدون (موتيليوم)", nameEn: "Domperidone", category: "internal", scientificClass: "منظم حركة المعدة ومضاد غثيان", dosage: "10 ملغ قبل الأكل حتى 3 مرات يومياً.", notes: "الحذر لمرضى القلب (إطالة QT).", organs: ["gi"], bestForOrgans: [], interactionTags: ["qt_prolonging"], keywords: "غثيان تقيؤ عسر هضم" },
  { nameAr: "لاكتولوز (دوفالاك)", nameEn: "Lactulose", category: "internal", scientificClass: "ملين أسموزي وآمن للكبد", dosage: "15-30 مل يومياً.", notes: "يعالج الإمساك ويخفض أمونيا الدم في تليف الكبد.", organs: ["gi"], bestForOrgans: ["gi"], interactionTags: [], keywords: "امساك كبد ملين دوفالاك" },
  { nameAr: "سيبروفلوكساسين", nameEn: "Ciprofloxacin", category: "internal", scientificClass: "فلوروكوينولون — مضاد بكتيري", dosage: "500 ملغ كل 12 ساعة لـ 5-10 أيام.", notes: "لالتهاب الأمعاء والمسالك المعقدة؛ يفصل عن الحديد ساعتين.", organs: ["gi","urology"], bestForOrgans: ["gi","urology"], interactionTags: ["fluoroquinolone","qt_prolonging","ciprofloxacin"], keywords: "اسهال مسالك تيفوئيد" },
  { nameAr: "ميترونيدازول (فلاجيل)", nameEn: "Metronidazole", category: "internal", scientificClass: "مضاد للبكتيريا اللاهوائية والطفيليات", dosage: "500 ملغ كل 8 ساعات لـ 5-7 أيام.", notes: "للأميبا والجيارديا والتهابات اللثة والبطن.", organs: ["gi","ent"], bestForOrgans: ["gi"], interactionTags: [], keywords: "اميبا فلاجيل اسهال لثة" },
  { nameAr: "بيسوبرولول (كونكور)", nameEn: "Bisoprolol", category: "cardio", scientificClass: "حاصر بيتا الانتقائي", dosage: "1.25 - 10 ملغ صباحاً.", notes: "ينظم نبض القلب ويعالج الضغط؛ لا يوقف فجأة.", organs: ["heart"], bestForOrgans: ["heart"], interactionTags: [], keywords: "قلب خفقان ذبحة ضغط كونكور" },
  { nameAr: "أسبرين قلبي", nameEn: "Aspirin 81-100 mg", category: "cardio", scientificClass: "مضاد صفائح دموية", dosage: "75-100 ملغ يومياً بعد الطعام.", notes: "للوقاية من الجلطات القلبية والدماغية.", organs: ["heart","brain"], bestForOrgans: ["heart"], interactionTags: ["antiplatelet","nsaid"], keywords: "مميع جلطة قلب اسبرين" },
  { nameAr: "كلوبيدوغريل (بلافيكس)", nameEn: "Clopidogrel", category: "cardio", scientificClass: "مضاد تجمع الصفائح", dosage: "75 ملغ مرة يومياً.", notes: "أساسي بعد القسطرة القلبية والدعامات.", organs: ["heart"], bestForOrgans: ["heart"], interactionTags: ["antiplatelet","clopidogrel"], keywords: "قسطرة دعامة مميع بلافيكس" },
  { nameAr: "وارفارين (كومادين)", nameEn: "Warfarin", category: "cardio", scientificClass: "مضاد تخثر (VKA)", dosage: "حسب تحليل INR (عادة 2-10 ملغ/يوم).", notes: "لجلطات الأوردة والصمامات؛ تداخلاته كثيرة.", organs: ["heart"], bestForOrgans: ["heart"], interactionTags: ["anticoagulant","warfarin"], keywords: "مميع وارفارين جلطة اوردة" },
  { nameAr: "ريفاروكسابان (زاريلتو)", nameEn: "Rivaroxaban", category: "cardio", scientificClass: "مضاد تخثر فموي مباشر", dosage: "15-20 ملغ يومياً مع الطعام.", notes: "لجلطة الساق الوريدية والرجفان الأذيني.", organs: ["heart","lung"], bestForOrgans: ["heart"], interactionTags: ["anticoagulant"], keywords: "اوردة تخثر جلطة زاريلتو" },
  { nameAr: "ديوسمين + هيسبيريدين (دافلون 500)", nameEn: "Diosmin / Hesperidin", category: "cardio", scientificClass: "مقوي للأوردة والشعيرات", dosage: "قرصان يومياً للدوالي.", notes: "الأنسب لدوالي الساقين والبواسير.", organs: ["heart","gi"], bestForOrgans: ["heart"], interactionTags: [], keywords: "اوردة دوالي بواسير دافلون" },
  { nameAr: "نيتروجليسرين تحت اللسان", nameEn: "Nitroglycerin Sublingual", category: "cardio", scientificClass: "موسع أوعية تاجية (Nitrate)", dosage: "0.5 ملغ تحت اللسان عند ألم الصدر.", notes: "ممنوع مع أدوية الضعف الجنسي (فياجرا).", organs: ["heart"], bestForOrgans: ["heart"], interactionTags: ["nitrate"], keywords: "ذبحة صدرية اوعية" },
  { nameAr: "أتورفاستاتين (ليبيتور)", nameEn: "Atorvastatin", category: "cardio", scientificClass: "ستاتين خافض للكوليسترول", dosage: "10-80 ملغ مرة يومياً.", notes: "يخفض LDL ويحمي الشرايين.", organs: ["heart","endocrine"], bestForOrgans: ["endocrine"], interactionTags: ["statin"], keywords: "دهون كوليسترول شرايين ليبيتور" }
];
