// drugs-20.js — الدفعة العشرون (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "بخاخ ماء البحر المعقم للأنف (ماريمر / فيزيومير)",
      nameEn: "Isotonic / Hypertonic Sea Water Nasal Spray",
      category: "ent",
      scientificClass: "محلول ملحي معقم غاسل ومزيل لاحتقان الأنف",
      dosage: "بخة إلى بختين في كل فتحة أنف 2-6 مرات يومياً حسب الحاجة.",
      notes: "آمن تماماً للرضع منذ اليوم الأول وللحوامل ومرضى الضغط؛ يرطب الممرات الأنفية ويزيل المخاط ومسببات الحساسية.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "انف رضع زكام احتقان حامل ماء بحر ماريمر"
    },
    {
      nameAr: "ديميثيل فومارات (تيكفيديرا)",
      nameEn: "Dimethyl Fumarate",
      category: "neuro",
      scientificClass: "معدّل مناعي فموي للتصلب اللويحي المتعدد (MS)",
      dosage: "120 ملغ مرتين يومياً لـ 7 أيام، ثم 240 ملغ مرتين يومياً مع الطعام.",
      notes: "يقلل انتكاسات التصلب اللويحي؛ قد يسبب احمراراً وسخونة بالوجه (Flushing) يقلان مع الطعام أو الأسبرين، ويراقب تعداد اللمفاويات.",
      organs: ["brain", "immune"],
      bestForOrgans: ["brain"],
      interactionTags: ["immunosuppressant"],
      keywords: "تصلب لويحي اعصاب دماغ مناعة تيكفيديرا"
    },
    {
      nameAr: "ميروبينيم فيال وريدي (ميرونيم — مستشفيات)",
      nameEn: "Meropenem",
      category: "internal",
      scientificClass: "مضاد حيوي كاربابينيم واسع الطيف جداً",
      dosage: "500 ملغ - 1 غرام وريدياً كل 8 ساعات (أو 2 غرام كل 8 ساعات في التهاب السحايا).",
      notes: "للالتهابات البكتيرية المقاومة والشديدة في البطن والرئة والمسالك والدم؛ يُخفض بشدة مستوى فالبروات الصوديوم (ديباكين)!",
      organs: ["gi", "lung", "urology", "brain"],
      bestForOrgans: ["gi", "lung", "urology"],
      interactionTags: [],
      keywords: "مضاد مستشفى ابرة فيال بكتيريا مقاومة تسمم دم ميرونيم"
    },
    {
      nameAr: "إدوكسابان (ليكسيانا)",
      nameEn: "Edoxaban",
      category: "cardio",
      scientificClass: "مضاد تخثر فموي مباشر (مثبط العامل Xa)",
      dosage: "60 ملغ مرة واحدة يومياً (30 ملغ للوزن ≤60 كغ أو القصور الكلوي المتوسط).",
      notes: "للوقاية من جلطات الرجفان الأذيني والجلطة الوريدية؛ لا يُنصح به إذا كان معدل الترشيح الكلوي مرتفعاً جداً (>95 مل/د).",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "مميع جلطة تخثر رجفان ليكسيانا"
    },
    {
      nameAr: "غليميبرايد + ميتفورمين (أماريل M)",
      nameEn: "Glimepiride / Metformin",
      category: "diabetes",
      scientificClass: "تركيبة ثنائية للسكري (سلفونيل يوريا + بيغوانيد)",
      dosage: "قرص واحد (1/500 أو 2/500 ملغ) مرة إلى مرتين يومياً مع الوجبة مباشرة.",
      notes: "يحسن التزام المريض بتقليل عدد الحبوب؛ يجب عدم تفويت الوجبة بعده لتجنب هبوط السكر.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sulfonylurea"],
      keywords: "سكري حبوب مزدوج اماريل ميتفورمين"
    },
    {
      nameAr: "مينوكسيديل فموي (لونيتين)",
      nameEn: "Minoxidil Oral",
      category: "pressure",
      scientificClass: "موسع شرايين فموي قوي جداً (للضغط المقاوم)",
      dosage: "5-40 ملغ يومياً للضغط المقاوم (أو 0.625-2.5 ملغ بجرعات منخفضة تحت إشراف للشعر).",
      notes: "يُحدث احتباس سوائل وتسارع نبض بجرعات الضغط لذا يجب مشاركته مع مدر بول وحاصر بيتا؛ يسبب نمو شعر كثيف.",
      organs: ["heart", "skin"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "ضغط مقاوم شعر لونيتين مينوكسيديل"
    },
    {
      nameAr: "ميثيل فينيدات (ريتالين / كونسيرتا)",
      nameEn: "Methylphenidate",
      category: "psych",
      scientificClass: "منبه للجهاز العصبي المركزي (لعلاج ADHD والنوم القهري)",
      dosage: "10-60 ملغ يومياً مقسمة أو قرصاً ممتداً صباحاً (حسب العمر والاستجابة).",
      notes: "الخط الأول لاضطراب فرط الحركة وتشتت الانتباه؛ يراقب الضغط والنبض والنمو والشهية ويُصرف بوصفة مقيدة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["maoi"],
      keywords: "تشتت انتباه فرط حركة تركيز نوم قهري ريتالين كونسيرتا"
    },
    {
      nameAr: "أبالوباراتيد (تايملوس)",
      nameEn: "Abaloparatide",
      category: "joints",
      scientificClass: "نظير هرمون جارات الدرقية الباني للعظم",
      dosage: "80 ميكروغرام حقنة تحت الجلد يومياً لمدة تصل إلى 18-24 شهراً.",
      notes: "يزيد كثافة العظام ويمنع الكسور في هشاشة العظام الشديدة؛ يراقب هبوط الضغط الانتصابي بالبداية.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام كسور عمود فقري قلم تايملوس"
    },
    {
      nameAr: "أميكاسين فيال (أميكين — مستشفيات)",
      nameEn: "Amikacin",
      category: "urology",
      scientificClass: "مضاد حيوي أمينوغليكوزيد لعدوى المسالك والدم المعقدة",
      dosage: "15 ملغ/كغ يومياً (جرعة واحدة أو مقسمة) وريدياً أو عضلياً حسب وظائف الكلى.",
      notes: "قوي جداً ضد البكتيريا سالبة الغرام المقاومة في المستشفيات؛ يتطلب مراقبة الكلى والسمع وتعديل الجرعة كلوياً.",
      organs: ["urology", "lung", "gi"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مسالك بولية بكتيريا مقاومة مستشفى ابرة فيال اميكاسين"
    },
    {
      nameAr: "بوليستيرين سلفونات الكالسيوم/الصوديوم (ريزونيوم / كاييكساليت)",
      nameEn: "Polystyrene Sulfonate (Kayexalate / Resonium)",
      category: "nutrition",
      scientificClass: "راتنج رابط للبوتاسيوم في الأمعاء",
      dosage: "15 غرام فموياً 1-4 مرات يومياً مذاباً بالماء (أو حقنة شرجية) لخفض البوتاسيوم المرتفع.",
      notes: "لعلاج ارتفاع بوتاسيوم الدم في القصور الكلوي؛ يفصل 3 ساعات عن الأدوية الفموية ولا يُمزج بالسوربيتول لتجنب نخر الأمعاء.",
      organs: ["urology", "gi", "heart"],
      bestForOrgans: ["urology", "gi"],
      interactionTags: [],
      keywords: "بوتاسيوم كلى فشل كلوي طوارئ ريزونيوم"
    },
    {
      nameAr: "بيريثيون الزنك شامبو (هيد آند شولدرز الطبي / زنكاب)",
      nameEn: "Zinc Pyrithione Shampoo",
      category: "derma",
      scientificClass: "مضاد فطريات وبكتيريا لطيف لفروة الرأس",
      dosage: "يُغسل به الشعر 2-3 مرات أسبوعياً مع ترك الرغوة 3-5 دقائق قبل الشطف.",
      notes: "ممتاز للسيطرة الروتينية المستمرة على قشرة الرأس والتهاب الجلد الدهني البسيط بأمان عالٍ.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "قشرة شعر فروة راس دهنية شامبو"
    },
    {
      nameAr: "ديفلازاكورت (كالكورت)",
      nameEn: "Deflazacort",
      category: "immune",
      scientificClass: "كورتيكوستيرويد جهازي حديث",
      dosage: "6-90 ملغ يومياً صباحاً حسب الحالة (6 ملغ ديفلازاكورت ≈ 5 ملغ بريدنيزولون).",
      notes: "أقل تأثيراً نسبياً على زيادة الوزن وهشاشة العظام؛ معتمد أيضاً لحثل العضلات الدوشيني والأمراض المناعية.",
      organs: ["immune", "joints", "lung"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["corticosteroid"],
      keywords: "كورتيزون مناعة دوشين اطفال التهاب كالكورت"
    },
    {
      nameAr: "نينتيدانيب (أوفييف)",
      nameEn: "Nintedanib",
      category: "respiratory",
      scientificClass: "مثبط تيروزين كيناز مضاد للتليف الرئوي",
      dosage: "150 ملغ مرتين يومياً مع الطعام (تُخفض إلى 100 ملغ مرتين عند عدم التحمل).",
      notes: "يبطئ تدهور الرئة في التليف الرئوي مجهول السبب وتليف الرئة المناعي؛ قد يسبب إسهالاً ويرفع إنزيمات الكبد.",
      organs: ["lung", "immune"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "تليف رئة تنفس رئة اوفييف"
    },
    {
      nameAr: "ريميفنتانيل وريدي (أولتيفا — تخدير وعناية مركزة)",
      nameEn: "Remifentanil",
      category: "pain",
      scientificClass: "مسكن أفيوني فائق القصر للتخدير والعناية المركزة",
      dosage: "تسريب وريدي مستمر مضبوط بالمضخة في غرف العمليات والعناية المركزة فقط.",
      notes: "يستقلب بإنزيمات الدم مباشرة ويزول مفعوله خلال 5-10 دقائق من إيقافه حتى في مرضى الفشل الكلوي والكبدي.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["opioid", "cns_depressant"],
      keywords: "تخدير عمليات عناية مركزة مسكن قوي ريميفنتانيل"
    }
  );
}