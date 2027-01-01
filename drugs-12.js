// drugs-18.js — الدفعة الثامنة عشرة (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "أزيلاستين + فلوتيكازون بخاخ أنفي (دايمستا)",
      nameEn: "Azelastine / Fluticasone Nasal Spray",
      category: "ent",
      scientificClass: "بخاخ مركب (مضاد هيستامين + كورتيزون أنفي)",
      dosage: "بخة واحدة في كل فتحة أنف مرتين يومياً.",
      notes: "أكثر فعالية من استخدام كل دواء منفرداً في حساسية الأنف المتوسطة والشديدة ويبدأ مفعوله سريعاً.",
      organs: ["ent", "immune"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "حساسية انف بخاخ جيوب عطاس دايمستا"
    },
    {
      nameAr: "سيليجيلين (يوميكس / إلديبريل)",
      nameEn: "Selegiline",
      category: "neuro",
      scientificClass: "مثبط انتقائي لإنزيم MAO-B لباركنسون",
      dosage: "5 ملغ مع الإفطار والغداء (لا يُؤخذ ليلاً لتجنب الأرق).",
      notes: "يطيل مفعول الدوبامين في باركنسون؛ يُحذر من تداخله مع مضادات الاكتئاب (SSRIs/SNRIs) والترامادول.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["maoi", "serotonergic"],
      keywords: "باركنسون رعاش اعصاب يوميكس"
    },
    {
      nameAr: "سينا غليكوسيدات (سينوكوت / سينا لاكس)",
      nameEn: "Senna (Sennosides)",
      category: "internal",
      scientificClass: "ملين منبه نباتي للأمعاء",
      dosage: "15-30 ملغ عند النوم (يعمل خلال 6-12 ساعة).",
      notes: "للإمساك العرضي ويفيد في الإمساك الناتج عن الأفيونات؛ الاستعمال المطول قد يسبب كسل الأمعاء.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "امساك ملين امعاء سينوكوت سينا"
    },
    {
      nameAr: "بيتافاستاتين (ليفازو)",
      nameEn: "Pitavastatin",
      category: "cardio",
      scientificClass: "ستاتين حديث خافض للكوليسترول",
      dosage: "1-4 ملغ مرة واحدة يومياً في أي وقت.",
      notes: "يتميز بتأثير حيادي على سكر الدم (أقل خطر لرفع التراكمي) وتداخلاته الكبدية عبر CYP محدودة جداً.",
      organs: ["heart", "endocrine"],
      bestForOrgans: ["endocrine", "heart"],
      interactionTags: ["statin"],
      keywords: "كوليسترول دهون سكري شرايين ليفازو"
    },
    {
      nameAr: "أنسولين أسبارت فائق السرعة (فياسب)",
      nameEn: "Faster-Acting Insulin Aspart (Fiasp)",
      category: "diabetes",
      scientificClass: "أنسولين وجبات فائق السرعة بالنياسيناميد",
      dosage: "يُحقن تحت الجلد عند بدء الوجبة مباشرة (أو خلال 20 دقيقة من بدئها) حسب الوحدات.",
      notes: "يمتص أسرع من نوفورابيد ليحاكي إفراز البنكرياس الفوري؛ مثالي لضبط قمة السكر بعد الأكل.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين سريع قلم سكري فياسب"
    },
    {
      nameAr: "نيكارديبين حقن وريدية (كاردين — طوارئ)",
      nameEn: "Nicardipine IV",
      category: "pressure",
      scientificClass: "حاصر قنوات كالسيوم وريدي (طوارئ الضغط والسكتة)",
      dosage: "تسريب وريدي مستمر 5-15 ملغ/ساعة مضبوط بالمضخة في الطوارئ والعناية المركزة.",
      notes: "من الخيارات الأساسية الآمنة لخفض الضغط بدقة في السكتات الدماغية ونزف الدماغ وتسمم الحمل.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart", "brain"],
      interactionTags: ["ccb"],
      keywords: "طوارئ ضغط جلطة دماغ نزيف عناية مركزة نيكارديبين"
    },
    {
      nameAr: "زيبراسيدون (زيلدوكس)",
      nameEn: "Ziprasidone",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي",
      dosage: "20-80 ملغ مرتين يومياً مع وجبة طعام لا تقل عن 500 سعرة حرارية.",
      notes: "يجب أخذه مع الطعام ليُمتص؛ لا يسبب زيادة وزن ملحوظة، لكنه يطيل فترة QT القلبية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "فصام ذهان ثنائي القطب زيلدوكس"
    },
    {
      nameAr: "كاريسوبرودول (سوما)",
      nameEn: "Carisoprodol",
      category: "joints",
      scientificClass: "مرخي عضلات هيكلي مركزي",
      dosage: "250-350 ملغ 3 مرات يومياً وعند النوم لمدة أقصاها 2-3 أسابيع.",
      notes: "لآلام العضلات الحادة؛ يسبب نعاساً وقد يؤدي للاعتماد والتعود إذا استُخدم لفترات طويلة.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant"],
      keywords: "شد عضلي تشنج ظهر الم سوما"
    },
    {
      nameAr: "سيناكالسيت (ميمبارا)",
      nameEn: "Cinacalcet",
      category: "urology",
      scientificClass: "محاكي الكالسيوم لفرط نشاط جارات الدرقية في مرضى الكلى",
      dosage: "30 ملغ مرة واحدة يومياً مع الطعام وتُعاير حتى 180 ملغ حسب الكالسيوم وPTH.",
      notes: "يخفض هرمون جارات الدرقية والكالسيوم في الغسيل الكلوي وأورام جارات الدرقية؛ يُراقب نقص الكالسيوم.",
      organs: ["urology", "endocrine", "joints"],
      bestForOrgans: ["urology", "endocrine"],
      interactionTags: ["cyp_inhibitor"],
      keywords: "غسيل كلى جارات درقية كالسيوم ميمبارا"
    },
    {
      nameAr: "كالسيوم أسيتات (فوسلو)",
      nameEn: "Calcium Acetate",
      category: "nutrition",
      scientificClass: "رابط فوسفات فموي لمرضى الفشل الكلوي",
      dosage: "1334 ملغ (قرصان) 3 مرات يومياً مع كل وجبة طعام مباشرة.",
      notes: "يرتبط بفوسفات الطعام داخل الأمعاء ويمنع امتصاصه في القصور الكلوي؛ يراقب الكالسيوم بالدم.",
      organs: ["urology", "gi"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "فشل كلوي غسيل كلى فوسفات كالسيوم فوسلو"
    },
    {
      nameAr: "بنزيل بنزوات لوشن 25%",
      nameEn: "Benzyl Benzoate 25% Lotion",
      category: "derma",
      scientificClass: "مبيد طفيليات جلدي للجرب والقمل",
      dosage: "يدهن كامل الجسم من الرقبة للقدمين مساءً لـ 24 ساعة (يُخفف للرضع والأطفال) ويُكرر حسب الإرشاد.",
      notes: "بديل اقتصادي وفعال لبرميثرين في علاج الجرب؛ يسبب لسعة خفيفة عابرة بالجلد.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "جرب حكة طفيليات قمل جلد لوشن"
    },
    {
      nameAr: "إيكسيكيزوماب (تالتز)",
      nameEn: "Ixekizumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مثبط IL-17A)",
      dosage: "160 ملغ جرعة بدئية ثم 80 ملغ كل 2-4 أسابيع تحت الجلد.",
      notes: "استجابة سريعة وعالية جداً في الصدفية الشديدة والتهاب المفاصل الصدفي والفقار اللاصق.",
      organs: ["immune", "skin", "joints"],
      bestForOrgans: ["skin", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي صدفية مفاصل فقار تالتز"
    },
    {
      nameAr: "أكليدينيوم بروميد (إكليريا / بريتاريس)",
      nameEn: "Aclidinium Bromide",
      category: "respiratory",
      scientificClass: "موسع قصبات طويل المفعول (LAMA)",
      dosage: "322 ميكروغرام استنشاقاً مرتين يومياً.",
      notes: "علاج صيانة لتحسين التنفس في الانسداد الرئوي المزمن (COPD)؛ لا يُستخدم للنوبة الحادة.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "انسداد رئوي قصبات مدخنين بخاخ بريتاريس"
    },
    {
      nameAr: "نابوميتون (ريلافين)",
      nameEn: "Nabumetone",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (دواء أولي غير حمضي)",
      dosage: "1000 ملغ مرة واحدة يومياً مساءً (حتى 1500-2000 ملغ مقسمة).",
      notes: "أقل تسبباً بتقرحات المعدة نسبياً من بعض المسكنات التقليدية لكونه طليعة دوائية غير حمضية.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مفاصل خشونة ظهر مسكن ريلافين"
    }
  );
}