// drugs-11.js — الدفعة الحادية عشرة (42 دواءً جديداً لجميع أقسام الدليل الدوائي الشامل بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "بوديسونيد بخاخ أنفي (رينوكورت)",
      nameEn: "Budesonide Nasal Spray",
      category: "ent",
      scientificClass: "كورتيكوستيرويد أنفي موضعي",
      dosage: "بخة إلى بختين في كل فتحة أنف مرة أو مرتين يومياً.",
      notes: "فعال لحساسية الأنف واللحميات؛ يُعد من أكثر بخاخات الأنف الستيرويدية أماناً أثناء الحمل.",
      organs: ["ent", "immune"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "حساسية انف لحمية حامل بخاخ رينوكورت"
    },
    {
      nameAr: "نيستاتين معلق فموي (مايكوستاتين)",
      nameEn: "Nystatin Oral Suspension",
      category: "ent",
      scientificClass: "مضاد فطريات موضعي للفم والبلعوم",
      dosage: "4-6 مل (400,000-600,000 وحدة) 4 مرات يومياً للبالغين، و1-2 مل للرضع بعد الرضاعة.",
      notes: "العلاج الأول للسلاق الفموي (فطريات اللسان والفم) لدى الرضع ومستخدمي بخاخات الكورتيزون؛ يُبقى بالفم دقائق قبل البلع.",
      organs: ["ent", "gi"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "فطريات فم لسان سلاق رضع قطرة مايكوستاتين"
    },
    {
      nameAr: "إيبلاستين (كيستين / إيفاستين)",
      nameEn: "Ebastine",
      category: "ent",
      scientificClass: "مضاد هيستامين الجيل الثاني (غير مسبب للنعاس)",
      dosage: "10-20 ملغ مرة واحدة يومياً.",
      notes: "يعالج التهاب الأنف التحسسي والشرى الجلدي طوال 24 ساعة؛ يراقب تداخله مع مثبطات CYP3A4.",
      organs: ["ent", "skin", "immune"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: [],
      keywords: "حساسية انف رشح عطاس شرى كيستين"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "سيناريزين (ستوجيرون)",
      nameEn: "Cinnarizine",
      category: "neuro",
      scientificClass: "حاصر قنوات كالسيوم ومضاد هيستامين للدوار والتروية",
      dosage: "25 ملغ 3 مرات يومياً (أو 75 ملغ مرة واحدة)؛ لدوار السفر 25 ملغ قبل السفر بساعتين.",
      notes: "للدوار الدهليزي والطنين ودوار الحركة؛ قد يسبب نعاساً ويُتجنب في مرضى باركنسون.",
      organs: ["brain", "ent"],
      bestForOrgans: ["brain", "ent"],
      interactionTags: ["cns_depressant"],
      keywords: "دوار دوخة طنين سفر اعصاب ستوجيرون"
    },
    {
      nameAr: "ميدازولام حقن (دورميكوم — طوارئ)",
      nameEn: "Midazolam",
      category: "neuro",
      scientificClass: "بنزوديازيبين سريع وقصير المفعول (طوارئ وتخدير)",
      dosage: "5-10 ملغ عضلياً أو عبر الأنف/الوريد في طوارئ الصرع المستمر والهياج والتهدئة الواعية.",
      notes: "دواء طوارئ وعناية مركزة؛ يراقب التنفس وضغط الدم وترياقه فلومازينيل.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "طوارئ تشنج صرع تخدير عناية مركزة دورميكوم"
    },
    {
      nameAr: "نيموديبين (نيموتوب)",
      nameEn: "Nimodipine",
      category: "neuro",
      scientificClass: "حاصر قنوات كالسيوم انتقائي للأوعية الدماغية",
      dosage: "60 ملغ كل 4 ساعات فموياً لمدة 21 يوماً بعد النزف تحت العنكبوتية (تحت المراقبة).",
      notes: "يمنع التشنج الوعائي الدماغي بعد النزيف؛ ممنوع إعطاؤه وريدياً بالخطأ من الأقراص المسحوبة بالإبرة.",
      organs: ["brain", "heart"],
      bestForOrgans: ["brain"],
      interactionTags: ["ccb"],
      keywords: "نزيف دماغ شريان دماغي عناية مركزة نيموتوب"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "دروتافيرين (نو-سبا)",
      nameEn: "Drotaverine",
      category: "internal",
      scientificClass: "مضاد تشنج ومغص مباشر للعضلات الملساء",
      dosage: "40-80 ملغ فموياً أو عضلياً 2-3 مرات يومياً.",
      notes: "لتقلصات القولون والمعدة والمغص الكلوي والمراري وآلام الدورة؛ آمن نسبياً لمرضى الزرق وتضخم البروستات لخلوّه من أثر الكولين.",
      organs: ["gi", "urology"],
      bestForOrgans: ["gi", "urology"],
      interactionTags: [],
      keywords: "مغص تقلصات قولون مرارة كلى دورة نوسبا"
    },
    {
      nameAr: "تينوفوفير ديسوبروكسيل (فيريد)",
      nameEn: "Tenofovir Disoproxil (TDF)",
      category: "internal",
      scientificClass: "مضاد فيروسات نوكليوتيدي (التهاب الكبد B)",
      dosage: "300 ملغ مرة واحدة يومياً مع الطعام أو بدونه.",
      notes: "الخط الأول لالتهاب الكبد الفيروسي B المزمن وآمن في الحمل؛ يُراقب وظائف الكلى وكثافة العظام دورياً.",
      organs: ["gi", "urology"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "كبد فيروس ب التهاب كبد حامل فيريد"
    },
    {
      nameAr: "بروكالوبريد (ريسولور)",
      nameEn: "Prucalopride",
      category: "internal",
      scientificClass: "محفز حركة الأمعاء (ناهض مستقبلات 5-HT4)",
      dosage: "2 ملغ مرة واحدة يومياً (1 ملغ لكبار السن >65 سنة).",
      notes: "للإمساك المزمن المستعصي الذي لم يستجب للملينات التقليدية؛ قد يسبب صداعاً وإسهالاً في اليوم الأول.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "امساك مزمن امعاء حركة قولون ريسولور"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "دوبامين حقن وريدية (طوارئ)",
      nameEn: "Dopamine",
      category: "cardio",
      scientificClass: "منبه وعائي وقلبي (طوارئ وعناية مركزة)",
      dosage: "تسريب وريدي مستمر بالمضخة (2-20 ميكروغرام/كغ/دقيقة) حسب استجابة الضغط والنبض.",
      notes: "يُستخدم في الصدمة وهبوط الضغط المصحوب بتباطؤ النبض؛ يجب تصحيح نقص السوائل قبل البدء.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "طوارئ صدمة هبوط ضغط عناية مركزة دوبامين"
    },
    {
      nameAr: "دوبوتامين حقن وريدية (طوارئ)",
      nameEn: "Dobutamine",
      category: "cardio",
      scientificClass: "منبه بيتا 1 مقوٍ لانقباض عضلة القلب",
      dosage: "تسريب وريدي مستمر (2.5 - 20 ميكروغرام/كغ/دقيقة) في العناية المركزة.",
      notes: "دعامة أساسية في الصدمة القلبية وفشل القلب الحاد منخفض النتاج؛ يراقب تخطيط القلب لاحتمال تسارع النبض.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "طوارئ صدمة قلبية عجز قلب عناية مركزة دوبوتامين"
    },
    {
      nameAr: "بنتوكسيفيلين (ترينتال)",
      nameEn: "Pentoxifylline",
      category: "cardio",
      scientificClass: "محسن تدفق الدم ولزوجته في الأوعية المحيطية",
      dosage: "400 ملغ ممتد المفعول 2-3 مرات يومياً مع الطعام.",
      notes: "يعالج العرج المتقطع وأمراض الشرايين المحيطية وتقرحات الساق الوريدية؛ الحذر مع المميعات وقرحة المعدة.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: ["antiplatelet"],
      keywords: "اوعية شرايين اطراف عرج متقطع تروية ترينتال"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "أنسولين بشري مخلوط 30/70 (ميكستارد 30)",
      nameEn: "Biphasic Human Insulin 30/70",
      category: "diabetes",
      scientificClass: "أنسولين بشري مخلوط (30% صافي + 70% عكر)",
      dosage: "يُحقن تحت الجلد قبل الإفطار والعشاء بـ 30 دقيقة بالوحدات المقررة.",
      notes: "يُدحرج القلم/القنينة بلطف قبل السحب لتجانس المحلول ولا يُعطى وريدياً أبداً.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين مخلوط سكري ابرة ميكستارد"
    },
    {
      nameAr: "إيرتوغليفلوزين (ستيغلاترو)",
      nameEn: "Ertugliflozin",
      category: "diabetes",
      scientificClass: "مثبط SGLT2 خافض للسكر",
      dosage: "5-15 ملغ مرة واحدة صباحاً.",
      notes: "يطرح السكر الفائض عبر البول؛ يُنصح بشرب الماء جيداً والالتزام بالنظافة لتجنب التهابات الفطريات.",
      organs: ["endocrine", "urology", "heart"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sglt2"],
      keywords: "سكري بول تراكمي ستيغلاترو"
    },
    {
      nameAr: "ألوغليبتين (نيسينا / فيبيديا)",
      nameEn: "Alogliptin",
      category: "diabetes",
      scientificClass: "مثبط إنزيم DPP-4 للسكري",
      dosage: "25 ملغ مرة واحدة يومياً (تُخفض إلى 12.5 أو 6.25 ملغ في القصور الكلوي).",
      notes: "لا يسبب زيادة في الوزن ونادراً ما يسبب هبوط سكر بمفرده؛ يُتجنب في قصور القلب الحاد غير المستقر.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري تراكمي بنكرياس نيسينا فيبيديا"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "تورسيميد (ديماديكس)",
      nameEn: "Torsemide",
      category: "pressure",
      scientificClass: "مدر بول عروي طويل المفعول وثابت الامتصاص",
      dosage: "5-20 ملغ صباحاً للضغط وفشل القلب (حتى 100-200 ملغ في الاستسقاء والقصور الكلوي).",
      notes: "يمتص بشكل أفضل وأكثر ثباتاً من فيوروسيميد حتى عند وجود احتقان معوي؛ يراقب البوتاسيوم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: ["diuretic"],
      keywords: "مدر بول وذمة قلب ضغط ديماديكس"
    },
    {
      nameAr: "كابتوبريل (كابوتين)",
      nameEn: "Captopril",
      category: "pressure",
      scientificClass: "مثبط الإنزيم المحول للأنجيوتنسين (ACEi) قصير المفعول",
      dosage: "12.5 - 50 ملغ مرتين إلى 3 مرات يومياً قبل الأكل بساعة.",
      notes: "سريع المفعول في ارتفاعات الضغط الحادة بدون تلف أعضاء؛ يسبب سعالاً جافاً وممنوع في الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["ace_inhibitor"],
      keywords: "ضغط طوارئ قلب كابوتين"
    },
    {
      nameAr: "كلورثاليدون (هايجروتون)",
      nameEn: "Chlorthalidone",
      category: "pressure",
      scientificClass: "مدر بول شبيه بالثيازيد طويل المفعول",
      dosage: "12.5 - 25 ملغ صباحاً مرة واحدة يومياً.",
      notes: "من أقوى المدرات المثبتة لخفض ضغط الدم وحماية القلب؛ يراقب الصوديوم والبوتاسيوم وحمض اليوريك.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["diuretic"],
      keywords: "ضغط مدر بول قلب هايجروتون"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "أتوموكسيتين (ستراتيرا)",
      nameEn: "Atomoxetine",
      category: "psych",
      scientificClass: "مثبط انتقائي لاسترداد النورأدرينالين (لعلاج ADHD)",
      dosage: "تبدأ بـ 40 ملغ يومياً وتزاد إلى 80 ملغ (أو حسب الوزن للأطفال) صباحاً.",
      notes: "علاج غير منشط لاضطراب فرط الحركة وتشتت الانتباه؛ يحتاج 4-6 أسابيع للنتيجة الكاملة ويراقب الضغط والنبض.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "تشتت انتباه فرط حركة اطفال تركيز ستراتيرا"
    },
    {
      nameAr: "ديسفينلافاكسين (بريستيك)",
      nameEn: "Desvenlafaxine",
      category: "psych",
      scientificClass: "مثبط استرداد سيروتونين ونورأدرينالين (SNRI)",
      dosage: "50 ملغ مرة واحدة يومياً (لا يُكسر القرص ممتد المفعول).",
      notes: "المستقلب النشط لفينلافاكسين بتداخلات كبدية أقل؛ لا يُوقف فجأة لتجنب أعراض الانسحاب.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["snri", "serotonergic"],
      keywords: "اكتئاب قلق توتر بريستيك"
    },
    {
      nameAr: "أميسولبرايد (سوليان)",
      nameEn: "Amisulpride",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي انتقائي لمستقبلات D2/D3",
      dosage: "50-300 ملغ للأعراض السلبية والقلق، و400-800 ملغ للذهان الحاد.",
      notes: "يطرح كلوياً بتداخلات كبدية شبه معدومة؛ يرفع هرمون الحليب (البرولاكتين) ويُحذر من إطالة QT.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["qt_prolonging", "cns_depressant"],
      keywords: "ذهان فصام قلق اكتئاب سوليان"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "تريامسينولون أسيتونايد حقن (كيناكورت)",
      nameEn: "Triamcinolone Acetonide Injection",
      category: "joints",
      scientificClass: "كورتيكوستيرويد ممتد المفعول للحقن المفصلي والموضعي",
      dosage: "10-40 ملغ داخل المفصل أو الآفة حسب حجم المفصل (لا يُحقن وريدياً أبداً).",
      notes: "يخفف التهاب المفاصل وتيبس الكتف وآفات الجلد المتندبة؛ يُباعد بين الحقن بأشهر لتجنب تآكل الغضروف.",
      organs: ["joints", "skin", "immune"],
      bestForOrgans: ["joints"],
      interactionTags: ["corticosteroid"],
      keywords: "حقنة مفصل ركبة كتف كورتيزون كيناكورت"
    },
    {
      nameAr: "بيتاميثازون ثنائي التحرر حقن (ديبروفوس)",
      nameEn: "Betamethasone Dipropionate / Sodium Phosphate",
      category: "joints",
      scientificClass: "كورتيزون حقن سريع وطويل المفعول",
      dosage: "أمبولة واحدة (1 مل) عميقاً بالعضل أو حول المفصل بإشراف طبي ولأقصر فترة.",
      notes: "قوي جداً لالتهابات المفاصل والانزلاق الغضروفي الحاد والحساسية؛ الإفراط فيه يسبب هشاشة وارتفاع سكر وضغط.",
      organs: ["joints", "immune", "skin"],
      bestForOrgans: ["joints"],
      interactionTags: ["corticosteroid"],
      keywords: "ابرة مفاصل ظهر ديسك حساسية ديبروفوس"
    },
    {
      nameAr: "أبريميلاست (أوتيزلا)",
      nameEn: "Apremilast",
      category: "joints",
      scientificClass: "مثبط إنزيم PDE4 فموي للصدفية والتهاب المفاصل الصدفي",
      dosage: "يُدرّج خلال أول 5 أيام وصولاً إلى 30 ملغ مرتين يومياً.",
      notes: "يُستخدم للصدفية والتهاب المفاصل الصدفي وتقرحات الفم في مرض بهجت دون الحاجة لفحوصات دم دورية روتينية.",
      organs: ["joints", "skin", "immune"],
      bestForOrgans: ["joints", "skin"],
      interactionTags: [],
      keywords: "مفاصل صدفية بهجت تقرحات اوتيزلا"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "داريفيناسين (إيمسيليكس)",
      nameEn: "Darifenacin",
      category: "urology",
      scientificClass: "مضاد كولين انتقائي لمستقبلات M3 للمثانة",
      dosage: "7.5 - 15 ملغ مرة واحدة يومياً (تُبلع كاملة).",
      notes: "يقلل الإلحاح وسلس البول مع تأثير أقل على الدماغ والقلب؛ قد يسبب إمساكاً وجفاف فم.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مثانة سلس تبول كبار سن ايمسيليكس"
    },
    {
      nameAr: "كابيرغولين (دوستينيكس)",
      nameEn: "Cabergoline",
      category: "urology",
      scientificClass: "ناهض دوبامين طويل المفعول خافض للبرولاكتين",
      dosage: "0.25 - 0.5 ملغ مرتين أسبوعياً لارتفاع هرمون الحليب، أو 1 ملغ جرعة واحدة لتنشيف الحليب.",
      notes: "يعالج أورام النخامية المفرزة للبرولاكتين واضطرابات الخصوبة والدورة المرتبطة بها؛ يُؤخذ مع الطعام ليلاً.",
      organs: ["endocrine", "urology", "brain"],
      bestForOrgans: ["endocrine", "urology"],
      interactionTags: [],
      keywords: "هرمون حليب برولاكتين خصوبة دورة دوستينيكس"
    },
    {
      nameAr: "ميكونازول تحاميل مهبلية (غينو-دكتارين)",
      nameEn: "Miconazole Vaginal Ovules",
      category: "urology",
      scientificClass: "مضاد فطريات مهبلي موضعي",
      dosage: "تحميلة 400 ملغ مساءً لـ 3 ليالٍ، أو تحميلة 1200 ملغ جرعة واحدة ليلاً.",
      notes: "لفطريات المهبل الموضعية؛ يضعف الواقي الذكري المطاطي وقد يتفاعل قليلاً مع الوارفارين إذا امتص.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "فطريات مهبل تحاميل نسائية حكة غينو دكتارين"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "فيتامين K1 (كوناكيون)",
      nameEn: "Phytomenadione (Vitamin K1)",
      category: "nutrition",
      scientificClass: "فيتامين عامل التجلط وترياق الوارفارين",
      dosage: "1 ملغ عضلياً للمواليد عند الولادة، أو 1-10 ملغ فموياً/وريدياً ببطء لمعاكسة الوارفارين.",
      notes: "أساسي لوقف النزف الناتج عن فرط تميع الوارفارين أو نقص فيتامين K لدى حديثي الولادة ومرضى الكبد.",
      organs: ["gi", "heart"],
      bestForOrgans: ["gi", "heart"],
      interactionTags: [],
      keywords: "تخثر نزيف وارفارين مواليد كبد كوناكيون"
    },
    {
      nameAr: "كلوريد البوتاسيوم (سلو-كيه / أمبولات KCl)",
      nameEn: "Potassium Chloride (KCl)",
      category: "nutrition",
      scientificClass: "مكمل ومحلول معوّض للبوتاسيوم",
      dosage: "600-1200 ملغ فموياً مع كوب ماء كبير بعد الأكل، أو مخففاً بالتسريب الوريدي البطيء في المستشفى.",
      notes: "يعوّض نقص البوتاسيوم مع مدرات البول؛ يُمنع حقنه وريدياً مباشراً غير مخفف أبداً (قاتل للقلب) ويُحذر مع ACEi/ARB.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["potassium_sparing"],
      keywords: "بوتاسيوم املاح مدر بول مستشفى قلب سلو كيه"
    },
    {
      nameAr: "قشور الإسباغول / السيلليوم (ميتاميوسيل / أجيولاكس)",
      nameEn: "Psyllium Husk",
      category: "nutrition",
      scientificClass: "ألياف غذائية طبيعية منظمة للأمعاء",
      dosage: "كيس أو ملعقة كبيرة مذابة في كوب ماء كامل 1-3 مرات يومياً مع شرب كوب ماء إضافي.",
      notes: "آمن للإمساك المزمن والبواسير والحمل ويساعد في خفض الكوليسترول؛ يُفصل ساعتين عن بقية الأدوية.",
      organs: ["gi", "endocrine"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "الياف امساك قولون بواسير حامل اسباغول"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "كبريتات السيلينيوم شامبو 2.5% (سيلسن بلو)",
      nameEn: "Selenium Sulfide 2.5%",
      category: "derma",
      scientificClass: "مضاد فطريات ومقشر موضعي لفروة الرأس والجلد",
      dosage: "يُغسل به الشعر مرتين أسبوعياً مع تركه 5-10 دقائق، أو يدهن على بقع التينيا المبرقشة ثم يُغسل.",
      notes: "فعال جداً لقشرة الرأس العنيدة والتينيا الملونة؛ تُزال المجوهرات الفضية قبل الاستخدام لتجنب تغير لونها.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "قشرة شعر تينيا ملونة فطريات شامبو سيلسن"
    },
    {
      nameAr: "إيميكويمود كريم 5% (ألدارا)",
      nameEn: "Imiquimod 5% Cream",
      category: "derma",
      scientificClass: "محفز مناعي موضعي للثآليل",
      dosage: "يدهن ليلاً 3 مرات أسبوعياً (مثلاً: سبت، اثنين، أربعاء) ويُغسل بعد 6-10 ساعات.",
      notes: "يحفز المناعة الموضعية للقضاء على الثآليل التناسلية والتقران السفعي؛ يسبب احمراراً موضعياً متوقعاً.",
      organs: ["skin", "immune", "urology"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "ثآليل تناسلية جلد مناعة كريم الدارا"
    },
    {
      nameAr: "حمض الساليسيليك الموضعي (ديبروساليك / كولوماك)",
      nameEn: "Salicylic Acid Topical",
      category: "derma",
      scientificClass: "مقشر ومذيب للكيراتين الموضعي",
      dosage: "مرهم مرتين للصدفية والأكزيما المتقرنة، أو قطرة ليلية على الثآليل ومسامير اللحم.",
      notes: "يزيل القشور السميكة ويساعد في اختراق الأدوية؛ يُتجنب وضعه على مساحات واسعة لدى الأطفال ومرضى السكري.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "ثآليل مسمار لحم قشور صدفية تقشير كولوماك ديبروساليك"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "أوباداسيتينيب (رينفوك)",
      nameEn: "Upadacitinib",
      category: "immune",
      scientificClass: "مثبط انتقائي لإنزيمات JAK1 فموي",
      dosage: "15 ملغ مرة واحدة يومياً للروماتويد والإكزيما، أو 45 ملغ لبدء القولون التقرحي وكرون.",
      notes: "علاج فموي عالي الفعالية؛ يجب فحص السل والكبد والدم والدهون ومراقبة مخاطر الجلطات والعدوى.",
      organs: ["immune", "joints", "skin", "gi"],
      bestForOrgans: ["immune", "joints", "skin"],
      interactionTags: ["immunosuppressant"],
      keywords: "روماتويد اكزيما قولون تقرحي كرون مناعة رينفوك"
    },
    {
      nameAr: "سيرتوليزوماب بيغول (سيمزيا)",
      nameEn: "Certolizumab Pegol",
      category: "immune",
      scientificClass: "دواء بيولوجي (مثبط TNF) لا يعبر المشيمة",
      dosage: "400 ملغ تحت الجلد في الأسابيع 0، 2، 4 ثم 200 ملغ كل أسبوعين (أو 400 ملغ كل 4 أسابيع).",
      notes: "يُعد الخيار البيولوجي المفضل في الحمل والرضاعة للروماتويد ومرض كرون لعدم عبوره المشيمة تقريباً.",
      organs: ["immune", "joints", "gi"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي روماتويد كرون حمل رضاعة سيمزيا"
    },
    {
      nameAr: "فيدوليزوماب (إنتيفيو)",
      nameEn: "Vedolizumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي انتقائي للأمعاء (Anti-Integrin)",
      dosage: "300 ملغ تسريب وريدي في الأسابيع 0، 2، 6 ثم كل 8 أسابيع (أو حقن تحت الجلد للصيانة).",
      notes: "يستهدف مناعة الأمعاء فقط في التهاب القولون التقرحي وداء كرون دون تثبيط مناعي جهازي واسع.",
      organs: ["immune", "gi"],
      bestForOrgans: ["gi", "immune"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي قولون تقرحي كرون امعاء انتيفيو"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "موكسيفلوكساسين (أفيلوكس)",
      nameEn: "Moxifloxacin",
      category: "respiratory",
      scientificClass: "مضاد حيوي فلوروكوينولون تنفسي",
      dosage: "400 ملغ مرة واحدة يومياً فموياً أو وريدياً لمدة 5-14 يوماً.",
      notes: "قوي جداً للالتهاب الرئوي والجيوب وتفاقم COPD ولا يحتاج تعديل جرعة في القصور الكلوي؛ يطيل QT.",
      organs: ["lung", "ent"],
      bestForOrgans: ["lung"],
      interactionTags: ["fluoroquinolone", "qt_prolonging"],
      keywords: "التهاب رئة قصبات جيوب مضاد افيلوكس"
    },
    {
      nameAr: "بيكلوميتازون + فورموتيرول (فوستر)",
      nameEn: "Beclometasone / Formoterol",
      category: "respiratory",
      scientificClass: "بخاخ كورتيزون وموسع قصبات فائق النعومة",
      dosage: "بخة أو بختان مرتين يومياً (ويمكن استخدامه عند اللزوم كمنقذ في خطة MART).",
      notes: "جزيئاته دقيقة جداً تصل للشعب الهوائية الصغيرة؛ يجب المضمضة بالماء بعد الاستخدام.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو انسداد رئوي قصبات بخاخ فوستر"
    },
    {
      nameAr: "أوسيلتاميفير (تاميفلو)",
      nameEn: "Oseltamivir",
      category: "respiratory",
      scientificClass: "مضاد فيروسات الإنفلونزا (مثبط النورامينيداز)",
      dosage: "75 ملغ مرتين يومياً لمدة 5 أيام للبالغين (تُعدل حسب الوزن للأطفال والقصور الكلوي).",
      notes: "أفضل فعالية عند البدء خلال أول 48 ساعة من أعراض الإنفلونزا لتقليل الشدة والمضاعفات.",
      organs: ["lung", "immune"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "انفلونزا فيروس حمى رشح تاميفلو"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "باريكوكسيب حقن (ديناستات — مستشفيات)",
      nameEn: "Parecoxib",
      category: "pain",
      scientificClass: "مثبط COX-2 حقن وريدية/عضلية لألم ما بعد الجراحة",
      dosage: "40 ملغ وريدياً أو عضلياً مبدئياً، ثم 20-40 ملغ كل 6-12 ساعة (بحد أقصى 80 ملغ/يوم لـ 3 أيام).",
      notes: "مسكن قوي لما بعد العمليات دون التأثير على تجمع الصفائح الدموية؛ ممنوع في حساسية السلفا وأمراض القلب.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid", "sulfonamide"],
      keywords: "مسكن عمليات جراحة ابرة وريد ديناستات"
    },
    {
      nameAr: "بيثيدين / ميبيريدين حقن (طوارئ)",
      nameEn: "Pethidine (Meperidine)",
      category: "pain",
      scientificClass: "مسكن أفيوني طوارئ",
      dosage: "25-100 ملغ عضلياً أو تحت الجلد (أو 25-50 ملغ وريدياً ببطء) كل 4 ساعات عند اللزوم.",
      notes: "يُستخدم للآلام الحادة ورجفة ما بعد التخدير؛ ممنوع في القصور الكلوي (تراكم مستقلبات عصبية) ومع مثبطات MAO وSSRIs.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["opioid", "serotonergic", "cns_depressant"],
      keywords: "طوارئ الم شديد جراحة تخدير بيثيدين"
    },
    {
      nameAr: "بوبرينورفين لصقات وأقراص (ترانزتيك)",
      nameEn: "Buprenorphine",
      category: "pain",
      scientificClass: "ناهض أفيوني جزئي للألم المزمن الشديد",
      dosage: "لصقة جلدية تُبدل كل 3-7 أيام حسب التركيز والنوع.",
      notes: "يمتاز بسقف أمان أعلى لتثبيط التنفس مقارنة بالأفيونات الكاملة وأقل أذىً في القصور الكلوي.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["opioid", "cns_depressant"],
      keywords: "مسكن قوي لصقة الم مزمن ترانزتيك"
    }
  );
}