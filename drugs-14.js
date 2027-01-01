// drugs-16.js — الدفعة السادسة عشرة (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "تريامسينولون معجون فموي (كينالوغ أورال بيز)",
      nameEn: "Triamcinolone Dental Paste",
      category: "ent",
      scientificClass: "كورتيكوستيرويد موضعي لاصق لتقرحات الفم",
      dosage: "توضع كمية صغيرة على القرحة الفموية 2-3 مرات يومياً بعد الأكل وعند النوم (دون فرك).",
      notes: "يشكل طبقة عازلة فوق تقرحات الفم (القلاع) المؤلمة؛ لا يُستخدم للقرح الفيروسية أو الفطرية.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "تقرحات فم لسان لثة معجون كينالوغ"
    },
    {
      nameAr: "ديمينهيدرينات (درامامين)",
      nameEn: "Dimenhydrinate",
      category: "neuro",
      scientificClass: "مضاد هيستامين لدوار الحركة والغثيان",
      dosage: "50-100 ملغ كل 4-6 ساعات (قبل السفر بـ 30-60 دقيقة، بحد أقصى 400 ملغ/يوم).",
      notes: "لدوار البحر والسيارة والدوار الحاد؛ يسبب نعاساً واضحاً وجفاف فم.",
      organs: ["brain", "ent", "gi"],
      bestForOrgans: ["brain", "ent"],
      interactionTags: ["cns_depressant"],
      keywords: "دوار سفر دوخة غثيان قيء درامامين"
    },
    {
      nameAr: "ميثيمازول / ثيامازول (تابازول)",
      nameEn: "Methimazole (Thiamazole)",
      category: "internal",
      scientificClass: "مثبط تصنيع هرمون الغدة الدرقية",
      dosage: "10-40 ملغ مرة واحدة يومياً مبدئياً ثم صيانة 5-15 ملغ يومياً.",
      notes: "الخط الأول لفرط نشاط الدرقية خارج الثلث الأول من الحمل؛ يراجع الطبيب فوراً عند الحمى أو التهاب الحلق.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "غدة درقية فرط نشاط درقية تابازول"
    },
    {
      nameAr: "أدينوزين حقن وريدية (أدينوكور — طوارئ)",
      nameEn: "Adenosine",
      category: "cardio",
      scientificClass: "مضاد اضطراب النظم (إيقاف تسارع القلب فوق البطيني SVT)",
      dosage: "6 ملغ حقنة وريدية سريعة جداً (Bolus) متبوعة بدفعة محلول ملحي، تليها 12 ملغ عند عدم الاستجابة.",
      notes: "يُحدث توقفاً كهربائياً عابراً لثوانٍ لإعادة النظم؛ ممنوع في الربو وإحصار القلب، ويعاكسه الثيوفيلين والكافيين.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "طوارئ تسارع قلب نبض عناية مركزة ادينوزين"
    },
    {
      nameAr: "ديازوكسايد (بروغليسيم)",
      nameEn: "Diazoxide",
      category: "diabetes",
      scientificClass: "مثبط إفراز الأنسولين (لعلاج هبوط السكر المستعصي)",
      dosage: "3-8 ملغ/كغ/يوم فموياً مقسمة على 2-3 جرعات حسب استجابة سكر الدم.",
      notes: "يُستخدم في فرط الأنسولين الخلقي وأورام البنكرياس المفرزة للأنسولين؛ يسبب احتباس سوائل وزيادة شعر الجسم.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "هبوط سكر انسولين بنكرياس بروغليسيم"
    },
    {
      nameAr: "إيسمولول حقن وريدية (بريفيبلوك — طوارئ)",
      nameEn: "Esmolol",
      category: "pressure",
      scientificClass: "حاصر بيتا 1 فائق القصر (عناية مركزة)",
      dosage: "جرعة تحميلية 500 ميكروغرام/كغ خلال دقيقة، ثم تسريب مستمر 50-200 ميكروغرام/كغ/دقيقة.",
      notes: "مثالي لطوارئ تسلخ الأبهر والضغط أثناء الجراحة لأنه يزول تأثيره خلال دقائق من إيقاف التسريب.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["beta_blocker"],
      keywords: "طوارئ ضغط تسلخ ابهر نبض عناية مركزة ايسمولول"
    },
    {
      nameAr: "إيميبرامين (توفرانيل)",
      nameEn: "Imipramine",
      category: "psych",
      scientificClass: "مضاد اكتئاب ثلاثي الحلقات (TCA)",
      dosage: "25-150 ملغ مساءً للاكتئاب والهلع، أو 25-50 ملغ مساءً لسلس البول الليلي (>6 سنوات).",
      notes: "يُحذر من التسمم القلبي بالجرعات الزائدة وتداخله السيروتونيني؛ يسبب جفاف فم وإمساكاً ونعاساً.",
      organs: ["brain", "urology"],
      bestForOrgans: ["brain"],
      interactionTags: ["serotonergic", "cns_depressant", "qt_prolonging"],
      keywords: "اكتئاب هلع تبول ليلي اطفال توفرانيل"
    },
    {
      nameAr: "فلوربيبروفين (فروبيد / ستربسيلز المكثف)",
      nameEn: "Flurbiprofen",
      category: "joints",
      scientificClass: "مضاد التهاب غير ستيرويدي (NSAID)",
      dosage: "50-100 ملغ كل 8-12 ساعة لالتهاب المفاصل، أو أقراص مص/بخاخ 8.75 ملغ لالتهاب الحلق الحاد.",
      notes: "فعال لآلام المفاصل والتهاب الحلق الشديد؛ تنطبق عليه احتياطات المسكنات للمعدة والكلى والضغط.",
      organs: ["joints", "ent"],
      bestForOrgans: ["joints", "ent"],
      interactionTags: ["nsaid"],
      keywords: "مفاصل التهاب حلق مسكن فروبيد ستربسيلز"
    },
    {
      nameAr: "ميتينامين هيبورات (هيبركس)",
      nameEn: "Methenamine Hippurate",
      category: "urology",
      scientificClass: "مطهر بولي غير مضاد حيوي للوقاية",
      dosage: "1 غرام مرتين يومياً مع كوب ماء (يفضل وسط بولي حمضي).",
      notes: "يمنع التهابات المسالك البولية المتكررة دون تكوين مقاومة بكتيرية؛ ممنوع في القصور الكلوي الشديد ومع السلفوناميد.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مسالك بولية مثانة وقاية التهاب هيبركس"
    },
    {
      nameAr: "إنزيم اللاكتاز (لاكتايد)",
      nameEn: "Lactase Enzyme",
      category: "nutrition",
      scientificClass: "إنزيم هاضم لسكر الحليب (اللاكتوز)",
      dosage: "قرص إلى قرصين عند بداية تناول أي منتجات ألبان أو حليب.",
      notes: "يمنع الانتفاخ والغازات والإسهال لدى المصابين بعدم تحمل اللاكتوز دون آثار جانبية.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "حليب البان لاكتوز غازات انتفاخ هضم"
    },
    {
      nameAr: "أوكسيد الزنك كريم ومرهم (سودوكريم)",
      nameEn: "Zinc Oxide Cream",
      category: "derma",
      scientificClass: "حاجز جلد واقٍ ومهدئ موضعي",
      dosage: "يدهن عند كل تغيير حفاض أو 2-3 مرات يومياً على المناطق المتهيجة.",
      notes: "العلاج والوقاية الأساسية لتسلخات الحفاض لدى الأطفال وتقرحات الاحتكاك؛ آمن تماماً.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "تسلخات حفاض اطفال احمرار جلد سودوكريم"
    },
    {
      nameAr: "سيكلوفوسفاميد (إندوكسان — مستشفيات)",
      nameEn: "Cyclophosphamide",
      category: "immune",
      scientificClass: "مثبط مناعي وألكلة قوي (للذئبة والتهاب الأوعية)",
      dosage: "حسب البروتوكول الوريدي النبضي أو الفموي بإشراف طبيب الروماتيزم/الأورام.",
      notes: "للحالات الشديدة المهددة للأعضاء (كالتهاب الكلى الذئبي)؛ يتطلب إرواءً جيداً ومراقبة المثانة والدم والخصوبة.",
      organs: ["immune", "urology", "lung"],
      bestForOrgans: ["immune", "urology"],
      interactionTags: ["immunosuppressant"],
      keywords: "ذئبة كلى التهاب اوعية مناعة مستشفى اندوكسان"
    },
    {
      nameAr: "إردوستين (إردوتين)",
      nameEn: "Erdosteine",
      category: "respiratory",
      scientificClass: "مذيب للبلغم ومضاد أكسدة للقصبات",
      dosage: "300 ملغ مرتين يومياً لمدة تصل إلى 10 أيام في التفاقم الحاد.",
      notes: "يقلل لزوجة المخاط ويمنع التصاق البكتيريا بجدار القصبات في التهاب الشعب المزمن وCOPD.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "بلغم سعال قصبات انسداد رئوي اردوتين"
    },
    {
      nameAr: "كابسيسين كريم ولصقات (زوستريكس)",
      nameEn: "Capsaicin Topical",
      category: "pain",
      scientificClass: "مسكن ألم موضعي مستنزف للمادة P",
      dosage: "يدهن 3-4 مرات يومياً بانتظام لعدة أسابيع (أو لصقة 8% في العيادة).",
      notes: "لآلام الأعصاب السكرية وما بعد الحزام الناري وخشونة المفاصل؛ تُغسل اليدان جيداً بعد الدهن وتُجنب العين.",
      organs: ["skin", "joints", "brain"],
      bestForOrgans: ["joints", "skin"],
      interactionTags: [],
      keywords: "اعصاب سكري حزام ناري مفاصل دهان كابسيسين"
    }
  );
}