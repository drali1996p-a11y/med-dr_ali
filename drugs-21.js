// drugs-9.js — الدفعة التاسعة (42 دواءً جديداً لجميع أقسام الدليل الدوائي الشامل بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "ليفوسيتيريزين (زيزال)",
      nameEn: "Levocetirizine",
      category: "ent",
      scientificClass: "مضاد هيستامين حديث (المتماكب النشط لسيتيريزين)",
      dosage: "5 ملغ مرة واحدة مساءً للبالغين (2.5 ملغ للأطفال).",
      notes: "فعال لحساسية الأنف المزمنة والشرى؛ أقل تسبباً بالنعاس من سيتيريزين وتُعدل جرعته في القصور الكلوي.",
      organs: ["ent", "skin", "immune"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: [],
      keywords: "حساسية انف عطاس رشح شرى زيزال"
    },
    {
      nameAr: "سيفبودوكسيم بروكسيتيل (أوريليوكس / فانتين)",
      nameEn: "Cefpodoxime Proxetil",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين فموي (الجيل الثالث)",
      dosage: "100-200 ملغ كل 12 ساعة مع الطعام لمدة 5-10 أيام.",
      notes: "ممتاز لالتهاب اللوزتين والجيوب الأنفية والأذن الوسطى والتهابات الصدر؛ يتحسن امتصاصه مع الطعام.",
      organs: ["ent", "lung", "urology"],
      bestForOrgans: ["ent", "lung"],
      interactionTags: ["cephalosporin"],
      keywords: "لوز جيوب اذن رئة مضاد اوريليوكس فانتين"
    },
    {
      nameAr: "تريامسينولون بخاخ أنفي (نازاكورت)",
      nameEn: "Triamcinolone Nasal Spray",
      category: "ent",
      scientificClass: "كورتيكوستيرويد أنفي موضعي",
      dosage: "بختان في كل فتحة أنف مرة واحدة يومياً (تُخفف لبخة واحدة عند التحسن).",
      notes: "يعالج احتقان وعطاس حساسية الأنف الموسمية والدائمة؛ لا يسبب ارتداد الاحتقان.",
      organs: ["ent", "immune"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "حساسية انف جيوب بخاخ نازاكورت"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "لاكوساميد (فيمبات)",
      nameEn: "Lacosamide",
      category: "neuro",
      scientificClass: "مضاد صرع واختلاجات حديث",
      dosage: "50 ملغ مرتين يومياً وتزاد أسبوعياً إلى 100-200 ملغ مرتين يومياً.",
      notes: "للنوبات الصرعية الجزئية؛ تداخلاته قليلة ولكن يُراقب تخطيط القلب لاحتمال إطالة PR.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic"],
      keywords: "صرع تشنج نوبات اعصاب فيمبات"
    },
    {
      nameAr: "ريزاتريبتان (ماكسالت)",
      nameEn: "Rizatriptan",
      category: "neuro",
      scientificClass: "تريبتان سريع المفعول لنوبات الشقيقة",
      dosage: "10 ملغ عند بداية النوبة (5 ملغ لمن يتناول بروبرانولول)، بحد أقصى 30 ملغ/يوم.",
      notes: "يُمنع لمرضى الذبحة الصدرية والشرايين التاجية والضغط غير المنضبط.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["triptan", "serotonergic"],
      keywords: "شقيقة صداع نصفي ماكسالت"
    },
    {
      nameAr: "بيريدوستيغمين (ميستينون)",
      nameEn: "Pyridostigmine",
      category: "neuro",
      scientificClass: "مثبط أستيل كولين إستيراز للوهن العضلي الوبيل",
      dosage: "60 ملغ 3-4 مرات يومياً (تُضبط الجرعة والمواعيد حسب قوة العضلات).",
      notes: "العلاج الأساسي لتحسين قوة العضلات والبلع في الوهن العضلي الوبيل (Myasthenia Gravis).",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "وهن عضلي وبيل اعصاب بلع جفن ميستينون"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "بروبيل ثيوراسيل (PTU)",
      nameEn: "Propylthiouracil",
      category: "internal",
      scientificClass: "مثبط تصنيع هرمون الغدة الدرقية",
      dosage: "100-150 ملغ كل 8 ساعات مبدئياً ثم تُخفض لصيانة 50-150 ملغ/يوم.",
      notes: "الخيار المفضل لفرط نشاط الدرقية خلال الثلث الأول من الحمل وفي عاصفة الدرقية؛ تُراقب وظائف الكبد.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "غدة درقية فرط نشاط حمل عاصفة درقية"
    },
    {
      nameAr: "كليدينيوم + كلورديازيبوكسيد (ليبراكس)",
      nameEn: "Clidinium / Chlordiazepoxide",
      category: "internal",
      scientificClass: "مضاد تشنج ومهدئ معوي للقولون العصبي",
      dosage: "قرص واحد 3-4 مرات يومياً قبل الأكل بـ 30 دقيقة وعند النوم.",
      notes: "لتقلصات القولون العصبي المرتبطة بالتوتر؛ يُتجنب لكبار السن والزرق وتضخم البروستات.",
      organs: ["gi", "brain"],
      bestForOrgans: ["gi"],
      interactionTags: ["cns_depressant"],
      keywords: "قولون عصبي مغص توتر معدة ليبراكس"
    },
    {
      nameAr: "ألجينات الصوديوم + بيكربونات الصوديوم (جافيسكون)",
      nameEn: "Sodium Alginate / Sodium Bicarbonate",
      category: "internal",
      scientificClass: "مكوّن حاجز طافٍ مضاد للارتجاع والحرقة",
      dosage: "10-20 مل شراب أو قرصان مضغ بعد الوجبات وعند النوم.",
      notes: "يشكل طبقة عازلة فوق محتويات المعدة تمنع ارتجاع الحمض؛ آمن جداً أثناء الحمل.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "حموضة ارتجاع حرقة معدة حامل جافيسكون"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "ساكوبيتريل + فالسارتان (إنتريستو)",
      nameEn: "Sacubitril / Valsartan",
      category: "cardio",
      scientificClass: "مثبط النيبريلايسين ومستقبلات الأنجيوتنسين (ARNI)",
      dosage: "24/26 ملغ أو 49/51 ملغ مرتين يومياً وتُرفع تدريجياً إلى 97/103 ملغ مرتين.",
      notes: "طفرة علاجية لفشل القلب الانقباضي؛ يُمنع تماماً خلال 36 ساعة من إيقاف أدوية ACEi لخطر الوذمة الوعائية.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["arb"],
      keywords: "فشل قلب عجز قلب عضلة قلب انتريستو"
    },
    {
      nameAr: "رانولازين (رانييكسا)",
      nameEn: "Ranolazine",
      category: "cardio",
      scientificClass: "مضاد ذبحة صدرية (مثبط تيار الصوديوم المتأخر)",
      dosage: "375-500 ملغ مرتين يومياً (حتى 750-1000 ملغ مرتين).",
      notes: "يعالج الذبحة الصدرية المزمنة دون أن يخفض ضغط الدم أو يبطئ النبض؛ يُراعى تداخله مع إطالة QT.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["qt_prolonging"],
      keywords: "ذبحة صدرية قلب شرايين رانييكسا"
    },
    {
      nameAr: "هيبارين صوديوم غير مجزأ (طوارئ ومستشفيات)",
      nameEn: "Unfractionated Heparin",
      category: "cardio",
      scientificClass: "مضاد تخثر وريدي/تحت الجلد سريع المفعول",
      dosage: "جرعة تحميلية 80 وحدة/كغ وريدياً ثم تسريب مستمر حسب تحليل aPTT (أو 5000 وحدة تحت الجلد للوقاية).",
      notes: "مفضل في الطوارئ والفشل الكلوي الشديد لقصر نصف عمره وإمكانية عكسه فوراً بالبروتامين سلفات.",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "مميع طوارئ جلطة مستشفى تخثر هيبارين"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "أنسولين أسبارت مخلوط 30/70 (نوفوميكس 30)",
      nameEn: "Biphasic Insulin Aspart 30/70",
      category: "diabetes",
      scientificClass: "أنسولين ثنائي الطور (سريع 30% + متوسط 70%)",
      dosage: "يُحقن تحت الجلد مرتين يومياً قبل الإفطار والعشاء مباشرة بالوحدات المقررة.",
      notes: "يُحرّك القلم بلطف (دحرجة 10 مرات) قبل الحقن ليمتزج جيداً؛ يُؤخذ مع الوجبة مباشرة.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين مخلوط قلم سكري نوفوميكس"
    },
    {
      nameAr: "أنسولين غلوليزين (أبيدرا)",
      nameEn: "Insulin Glulisine",
      category: "diabetes",
      scientificClass: "أنسولين فائق السرعة للوجبات",
      dosage: "يُحقن تحت الجلد قبل الوجبة بـ 0-15 دقيقة (أو بعدها مباشرة عند الضرورة).",
      notes: "يبدأ مفعوله خلال 10-15 دقيقة لتغطية سكر الطعام؛ يتطلب وجود وجبة لتجنب هبوط السكر.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين سريع قلم سكري ابيدرا"
    },
    {
      nameAr: "غليبنكلاميد (داونيل)",
      nameEn: "Glibenclamide (Glyburide)",
      category: "diabetes",
      scientificClass: "سلفونيل يوريا (الجيل الثاني)",
      dosage: "2.5 - 5 ملغ مع الإفطار (الحد الأقصى 15-20 ملغ مقسمة).",
      notes: "خافض قوي للسكر لكنه يسبب هبوط سكر ممتداً خاصة لدى كبار السن ومرضى الكلى.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sulfonylurea"],
      keywords: "سكري بنكرياس انسولين داونيل"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "نيفيديبين ممتد المفعول (أدالات أوروس)",
      nameEn: "Nifedipine SR / XL",
      category: "pressure",
      scientificClass: "حاصر قنوات كالسيوم ثنائي هيدروبيريدين",
      dosage: "30-60 ملغ مرة واحدة يومياً (تُبلع كاملة دون كسر أو مضغ).",
      notes: "فعال للضغط وارتفاع ضغط الحمل وتهدئة تقلصات الولادة المبكرة؛ قد يسبب تورم الكاحلين وصداعاً.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["ccb"],
      keywords: "ضغط حمل شرايين ادالات"
    },
    {
      nameAr: "إينالابريل (رينيتيك)",
      nameEn: "Enalapril",
      category: "pressure",
      scientificClass: "مثبط الإنزيم المحول للأنجيوتنسين (ACEi)",
      dosage: "5-20 ملغ مرة أو مرتين يومياً.",
      notes: "يعالج الضغط وفشل القلب ويحمي الكلى؛ قد يسبب سعالاً جافاً وممنوع تماماً أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["ace_inhibitor"],
      keywords: "ضغط قلب كلى رينيتيك"
    },
    {
      nameAr: "فيراباميل (إيزوبتين)",
      nameEn: "Verapamil",
      category: "pressure",
      scientificClass: "حاصر قنوات كالسيوم مبطئ للنبض",
      dosage: "80 ملغ 3 مرات يومياً أو 120-240 ملغ ممتد المفعول مرة أو مرتين.",
      notes: "للضغط وتسارع النبض والصداع العنقودي؛ يسبب إمساكاً ويُمنع جمعه مع حاصرات بيتا.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: ["ccb", "cyp_inhibitor"],
      keywords: "ضغط نبض تسارع شقيقة عنقودي ايزوبتين"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "سيتالوبرام (سيبرام)",
      nameEn: "Citalopram",
      category: "psych",
      scientificClass: "مثبط استرداد سيروتونين انتقائي (SSRI)",
      dosage: "20 ملغ مرة واحدة يومياً (بحد أقصى 40 ملغ للبالغين و20 ملغ لمن فوق 60 سنة).",
      notes: "للاكتئاب والهلع؛ يُراعى سقف الجرعة لارتباط الجرعات العالية بإطالة فترة QT.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["ssri", "serotonergic", "qt_prolonging"],
      keywords: "اكتئاب قلق هلع سيبرام"
    },
    {
      nameAr: "أميتريبتيلين (تريبتيزول)",
      nameEn: "Amitriptyline",
      category: "psych",
      scientificClass: "مضاد اكتئاب ثلاثي الحلقات (TCA)",
      dosage: "10-25 ملغ مساءً للشقيقة وآلام الأعصاب والقولون، و50-150 ملغ للاكتئاب.",
      notes: "واسع الفائدة في الصداع التوتري والشقيقة والألم العصبي؛ يسبب نعاساً وجفاف فم وإمساكاً.",
      organs: ["brain", "gi", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["serotonergic", "cns_depressant", "qt_prolonging"],
      keywords: "اكتئاب شقيقة اعصاب قولون نوم تريبتيزول"
    },
    {
      nameAr: "لورازيبام (أتيفان)",
      nameEn: "Lorazepam",
      category: "psych",
      scientificClass: "بنزوديازيبين متوسط المفعول",
      dosage: "0.5 - 2 ملغ عند اللزوم للقلق الحاد، أو 4 ملغ وريدياً في طوارئ الصرع المستمر.",
      notes: "لا يعتمد استقلابه على أكسدة الكبد لذا هو الأنسب لمرضى الكبد؛ دواء مقيد يسبب اعتماداً.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "قلق هلع طوارئ صرع كبد اتيفان"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "تيريبراتيد (فورتيو)",
      nameEn: "Teriparatide",
      category: "joints",
      scientificClass: "هرمون جارات الدرقية الصناعي الباني للعظم",
      dosage: "20 ميكروغرام حقنة تحت الجلد يومياً لمدة لا تتجاوز 24 شهراً.",
      notes: "يبني كثافة عظمية جديدة في حالات الهشاشة الشديدة والكسور المتكررة؛ يُحفظ مبرداً.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام كسور عمود فقري قلم فورتيو"
    },
    {
      nameAr: "إيبيريزون (مايونال)",
      nameEn: "Eperisone",
      category: "joints",
      scientificClass: "مرخي عضلات مركزي وموسع أوعية محيطي",
      dosage: "50 ملغ 3 مرات يومياً بعد الأكل.",
      notes: "يخفف شد عضلات الرقبة والظهر والتشنجات بأقل قدر ممكن من النعاس مقارنة بغيره.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "شد عضلي رقبة ظهر تشنج مايونال"
    },
    {
      nameAr: "مستخلص الأفوكادو وفول الصويا (بياسكليدين 300)",
      nameEn: "Avocado / Soybean Unsaponifiables (ASU)",
      category: "joints",
      scientificClass: "داعم طبيعي لغضاريف المفاصل",
      dosage: "كبسولة واحدة (300 ملغ) يومياً مع وجبة الطعام لمدة 3-6 أشهر.",
      notes: "يقلل الحاجة للمسكنات في خشونة الركبة والورك وآلام اللثة؛ يظهر أثره بعد عدة أسابيع.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "خشونة ركبة غضروف مفاصل بياسكليدين"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "تريميثوبريم + سلفاميثوكسازول (باكتريم / سيبتريم)",
      nameEn: "Trimethoprim / Sulfamethoxazole",
      category: "urology",
      scientificClass: "مضاد حيوي مركب (كوتريموكسازول)",
      dosage: "960 ملغ (قرص مضاعف) كل 12 ساعة لمدة 3-14 يوماً حسب العدوى.",
      notes: "فعال لالتهابات المسالك البولية والبروستات؛ يرفع مستوى الوارفارين والميثوتريكسات ويُمنع في التفوّل (G6PD).",
      organs: ["urology", "lung", "gi"],
      bestForOrgans: ["urology"],
      interactionTags: ["sulfonamide"],
      keywords: "مسالك بولية بروستات التهاب باكتريم سيبتريم"
    },
    {
      nameAr: "ديسموبريسين (مينيرين)",
      nameEn: "Desmopressin",
      category: "urology",
      scientificClass: "نظير الهرمون المضاد لإدرار البول (ADH)",
      dosage: "0.1 - 0.4 ملغ فموياً (أو 60-240 ميكروغرام تحت اللسان) قبل النوم بساعة.",
      notes: "للتبول الليلي اللاإرادي لدى الأطفال والبوال التفه؛ يجب تقليل شرب السوائل مساءً لتجنب نقص الصوديوم.",
      organs: ["urology", "endocrine"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "تبول ليلي اطفال سلس بوال تفه مينيرين"
    },
    {
      nameAr: "تروسبوم كلوريد (سبازميكس)",
      nameEn: "Trospium Chloride",
      category: "urology",
      scientificClass: "مضاد كولين لفرط نشاط المثانة (أمين رباعي)",
      dosage: "20 ملغ مرتين يومياً على معدة فارغة (قبل الأكل بساعة).",
      notes: "لا يعبر الحاجز الدموي الدماغي بسهولة لذا هو خيار مفضل لكبار السن لتقليل التشوش الذهني.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مثانة سلس تبول كبار سن سبازميكس"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "إل-كارنيتين (كارنيفيتا)",
      nameEn: "L-Carnitine",
      category: "nutrition",
      scientificClass: "حمض أميني داعم لاستقلاب الدهون والطاقة",
      dosage: "1000-2000 ملغ يومياً مقسمة مع الوجبات.",
      notes: "يُستخدم لدعم خصوبة الرجال وتحسين الطاقة وتقليل الإجهاد العضلي وفي نقص الكارنيتين لدى مرضى الكلى.",
      organs: ["endocrine", "heart", "urology"],
      bestForOrgans: ["endocrine", "urology"],
      interactionTags: [],
      keywords: "طاقة خصوبة رجال تمثيل غذائي كارنيفيتا"
    },
    {
      nameAr: "مساعد الإنزيم Q10 (كيو-10)",
      nameEn: "Coenzyme Q10 (Ubiquinone)",
      category: "nutrition",
      scientificClass: "مضاد أكسدة وداعم لطاقة الخلايا والقلب",
      dosage: "100-200 ملغ يومياً مع وجبة تحتوي على دهون.",
      notes: "يساعد في تخفيف آلام العضلات المرتبطة بأدوية الكوليسترول (الستاتين) ودعم عضلة القلب والخصوبة.",
      organs: ["heart", "joints", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "قلب عضلات ستاتين خصوبة شقيقة كيو10"
    },
    {
      nameAr: "البروبيوتيك (إنتروجيرمينا / لاكتيول فورت)",
      nameEn: "Probiotics",
      category: "nutrition",
      scientificClass: "بكتيريا نافعة منظمة لفلورا الأمعاء",
      dosage: "أمبولة شرب أو كبسولة 1-3 مرات يومياً (تُفصل بساعتين عن المضاد الحيوي).",
      notes: "يعيد توازن البكتيريا المعوية بعد المضادات الحيوية ويعالج الإسهال والانتفاخ للكبار والأطفال.",
      organs: ["gi", "immune"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "اسهال امعاء بكتيريا نافعة اطفال انتروجيرمينا"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "كلوبيتاسول بروبيونات 0.05% (ديرموفيت)",
      nameEn: "Clobetasol Propionate",
      category: "derma",
      scientificClass: "كورتيزون موضعي فائق القوة",
      dosage: "يدهن مرة إلى مرتين يومياً على الآفات السميكة لمدة لا تتجاوز أسبوعين.",
      notes: "للصدفية اللويحية والثعلبة والإكزيما المزمنة؛ ممنوع على الوجه والإبط والمناطق الحساسة.",
      organs: ["skin", "immune"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "صدفية ثعلبة اكزيما جلد ديرموفيت"
    },
    {
      nameAr: "ديكسبانثينول كريم ومرهم (بيبانثين)",
      nameEn: "Dexpanthenol",
      category: "derma",
      scientificClass: "بروفيتامين B5 مرطب ومجدد للجلد",
      dosage: "يدهن 1-3 مرات يومياً أو عند كل تغيير حفاض.",
      notes: "آمن تماماً للرضع والحوامل؛ يعالج جفاف البشرة وتسلخات الحفاض وتشققات الحلمات والحروق البسيطة.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "ترطيب حفاض اطفال تشققات جلد بيبانثين"
    },
    {
      nameAr: "إيتراكونازول (سبورانوكس)",
      nameEn: "Itraconazole",
      category: "derma",
      scientificClass: "مضاد فطريات جهازي (Triazole)",
      dosage: "100-200 ملغ يومياً مع الطعام (أو نظام نبضي لفطريات الأظافر: 200 ملغ مرتين لـ 7 أيام شهرياً).",
      notes: "تحتاج الكبسولات لوسط حامضي (مع الأكل) لتمتص؛ مثبط قوي للإنزيمات وممنوع مع فشل القلب.",
      organs: ["skin", "lung", "urology"],
      bestForOrgans: ["skin"],
      interactionTags: ["azole", "cyp_inhibitor", "qt_prolonging"],
      keywords: "فطريات اظافر جلد تينيا سبورانوكس"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "توسيليزوماب (أكتيمرا)",
      nameEn: "Tocilizumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مثبط مستقبل IL-6)",
      dosage: "162 ملغ تحت الجلد أسبوعياً أو كل أسبوعين، أو تسريب وريدي كل 4 أسابيع.",
      notes: "للروماتويد والتهاب الشرايين الصدغي وحالات العناية المركزة المناعية؛ يخفض CRP بشكل حاد ويراقب الكبد والدهون.",
      organs: ["immune", "joints", "lung"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي روماتويد مناعة التهاب اكتيمرا"
    },
    {
      nameAr: "سيكيوكينيوماب (كوسينتيكس)",
      nameEn: "Secukinumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مثبط IL-17A)",
      dosage: "150-300 ملغ تحت الجلد أسبوعياً للأسابيع 0-4 ثم شهرياً.",
      notes: "فعال جداً للصدفية الشديدة والتهاب المفاصل الصدفي والفقار اللاصق؛ قد ينشط التهاب الأمعاء الالتهابي نادراً.",
      organs: ["immune", "skin", "joints"],
      bestForOrgans: ["skin", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي صدفية فقار لاصق مفاصل كوسينتيكس"
    },
    {
      nameAr: "أوماليزوماب (زولير)",
      nameEn: "Omalizumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مضاد IgE)",
      dosage: "150-300 ملغ تحت الجلد كل 4 أسابيع للشرى المزمن (أو حسب الوزن وIgE للربو).",
      notes: "مخصص للشرى المزمن التلقائي المعند وللربو التحسسي الشديد؛ يُراقب المريض بعد الحقن لندرة حدوث تحسس.",
      organs: ["immune", "skin", "lung"],
      bestForOrgans: ["skin", "lung"],
      interactionTags: [],
      keywords: "شرى مزمن حساسية ربو بيولوجي زولير"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "بوتاميرات سيترات (سينيكود)",
      nameEn: "Butamirate Citrate",
      category: "respiratory",
      scientificClass: "مهدئ مركزي للسعال الجاف (غير أفيوني)",
      dosage: "قرص 50 ملغ كل 8-12 ساعة للبالغين (أو شراب/نقط حسب العمر للأطفال).",
      notes: "يوقف السعال الجاف المزعج دون تثبيط التنفس أو التسبب بالإدمان؛ لا يُستخدم مع السعال المصحوب ببلغم.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "كحة ناشفة سعال جاف شراب اطفال سينيكود"
    },
    {
      nameAr: "فلوتيكازون فوروات + فيلانتيرول (ريلفار إليبتا)",
      nameEn: "Fluticasone Furoate / Vilanterol",
      category: "respiratory",
      scientificClass: "بخاخ كورتيزون وموسع قصبات فائق الطول (مرة يومياً)",
      dosage: "استنشاق واحد فقط كل 24 ساعة في نفس التوقيت يومياً.",
      notes: "يمتاز بجرعته الوحيدة يومياً للربو وCOPD؛ يجب المضمضة بالماء وبصقه بعد الاستنشاق.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو انسداد رئوي قصبات بخاخ ريلفار"
    },
    {
      nameAr: "أمينوفيلين حقن وريدية (طوارئ)",
      nameEn: "Aminophylline",
      category: "respiratory",
      scientificClass: "موسع قصبات وريدي (طوارئ الربو الحاد)",
      dosage: "تسريب وريدي بطيء في المستشفى حسب الوزن ومراقبة القلب.",
      notes: "يُعطى ببطء شديد عبر المحلول الوريدي وتحت المراقبة القلبية لتجنب اضطراب النظم والتشنجات.",
      organs: ["lung", "heart"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "طوارئ ربو قصبات ضيق نفس مستشفى امينوفيلين"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "ديكسكيتوبروفين (ديكساك / إينانتيوم)",
      nameEn: "Dexketoprofen",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي سريع المفعول (NSAID)",
      dosage: "25 ملغ فموياً كل 8 ساعات، أو 50 ملغ عضلياً/وريدياً كل 8-12 ساعة لمدة قصيرة.",
      notes: "يمتاز ببداية مفعول سريعة جداً لآلام الأسنان والمغص الكلوي وألم الظهر الحاد.",
      organs: ["joints", "ent", "urology"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن سريع اسنان مغص ظهر ابرة ديكساك"
    },
    {
      nameAr: "فنتانيل لصقات جلدية (دوروجيسيك)",
      nameEn: "Fentanyl Transdermal Patch",
      category: "pain",
      scientificClass: "مسكن أفيوني قوي ممتد المفعول عبر الجلد",
      dosage: "لصقة واحدة (12-100 ميكروغرام/ساعة) تُبدّل كل 72 ساعة لمتحمّلي الأفيونات فقط.",
      notes: "للآلام المزمنة الشديدة والأورام؛ يُمنع قص اللصقة أو تعريضها لمصدر حرارة لتجنب جرعة مميتة.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["opioid", "cns_depressant", "serotonergic"],
      keywords: "مسكن قوي لصقة اورام الم مزمن دوروجيسيك"
    },
    {
      nameAr: "ليدوكائين جل ولصقات موضعية (فيرساتيس / زيلوكائين)",
      nameEn: "Lidocaine Topical / Patch",
      category: "pain",
      scientificClass: "مخدر ومسكن ألم عصبي موضعي",
      dosage: "لصقة 5% تُوضع حتى 12 ساعة يومياً على الجلد السليم، أو جل موضعي عند اللزوم.",
      notes: "ممتاز لألم الأعصاب بعد الحزام الناري والآلام الموضعية السطحية دون تأثيرات جهازية تُذكر.",
      organs: ["skin", "brain", "joints"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "مخدر موضعي اعصاب حزام ناري جل لصقة زيلوكائين"
    }
  );
}