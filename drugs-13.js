// drugs-17.js — الدفعة السابعة عشرة (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "سيفبروزيل (سيفزيل)",
      nameEn: "Cefprozil",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الثاني)",
      dosage: "250-500 ملغ كل 12 ساعة لمدة 7-10 أيام.",
      notes: "فعال لالتهاب الأذن الوسطى والجيوب واللوزتين والتهابات الجلد غير المعقدة.",
      organs: ["ent", "lung", "skin"],
      bestForOrgans: ["ent"],
      interactionTags: ["cephalosporin"],
      keywords: "اذن لوز جيوب التهاب سيفزيل"
    },
    {
      nameAr: "زونيسميد (زونيغران)",
      nameEn: "Zonisamide",
      category: "neuro",
      scientificClass: "مضاد صرع واختلاجات (مشتق سلفوناميد)",
      dosage: "100 ملغ يومياً وتزاد تدريجياً حتى 300-500 ملغ/يوم.",
      notes: "يُمنع في حساسية السلفا؛ يجب شرب كميات كافية من الماء للوقاية من حصى الكلى وتقليل التعرق.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic", "sulfonamide"],
      keywords: "صرع تشنج نوبات سلفا زونيغران"
    },
    {
      nameAr: "فونوبرازون (تاكياب / فوسينتي)",
      nameEn: "Vonoprazan",
      category: "internal",
      scientificClass: "حاصر حمض المعدة التنافسي بالبوتاسيوم (P-CAB)",
      dosage: "10-20 ملغ مرة واحدة يومياً (أو مرتين في بروتوكول جرثومة المعدة) دون التقيد بالأكل.",
      notes: "أسرع وأقوى من مثبطات مضخة البروتون (PPIs) ولا يحتاج تنشيطاً بحمض المعدة؛ ممتاز للارتجاع والجرثومة.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "معدة حموضة ارتجاع قرحة جرثومة تاكياب فوسينتي"
    },
    {
      nameAr: "بروبافينون (ريتمونورم)",
      nameEn: "Propafenone",
      category: "cardio",
      scientificClass: "مضاد اضطراب نظم القلب (Class IC)",
      dosage: "150-300 ملغ كل 8 ساعات بعد الأكل بإشراف طبيب القلب.",
      notes: "لإعادة نظم القلب الطبيعي في الرجفان الأذيني؛ يُمنع في ضعف عضلة القلب والجلطات القلبية السابقة.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["qt_prolonging"],
      keywords: "نبض خفقان رجفان نظم قلب ريتمونورم"
    },
    {
      nameAr: "أنسولين ليسبرو مخلوط 25/75 (هيومالوغ ميكس 25)",
      nameEn: "Biphasic Insulin Lispro 25/75",
      category: "diabetes",
      scientificClass: "أنسولين ثنائي الطور (25% فائق السرعة + 75% متوسط)",
      dosage: "يُحقن تحت الجلد مرتين يومياً قبل الإفطار والعشاء بـ 0-15 دقيقة.",
      notes: "يُدحرج القلم برفق 10 مرات قبل الحقن ليصبح عكراً متجانساً؛ يُؤخذ مع الوجبة مباشرة.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين مخلوط قلم سكري هيومالوغ ميكس"
    },
    {
      nameAr: "أليسكيرين (راسيليز)",
      nameEn: "Aliskiren",
      category: "pressure",
      scientificClass: "مثبط الرينين المباشر لخفض ضغط الدم",
      dosage: "150-300 ملغ مرة واحدة يومياً.",
      notes: "ممنوع تماماً أثناء الحمل، وممنوع دمجه مع أدوية ACEi أو ARB لمرضى السكري والقصور الكلوي.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "ضغط رينين كلى راسيليز"
    },
    {
      nameAr: "ميلاتونين (سركادين)",
      nameEn: "Melatonin",
      category: "psych",
      scientificClass: "هرمون منظم لدورة النوم والساعة البيولوجية",
      dosage: "2-5 ملغ قبل النوم بـ 30-60 دقيقة.",
      notes: "يعالج الأرق واضطراب الرحلات الجوية (Jet Lag) دون تعود أو خمول صباحي.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "ارق نوم سفر ساعة بيولوجية ميلاتونين"
    },
    {
      nameAr: "ميثيل سلفونيل ميثان (MSM)",
      nameEn: "Methylsulfonylmethane (MSM)",
      category: "joints",
      scientificClass: "مكمل كبريت عضوي داعم للمفاصل",
      dosage: "1000-3000 ملغ يومياً مقسمة مع الطعام.",
      notes: "يساعد في تخفيف آلام وتيبس المفاصل والالتهابات الرياضية؛ يُشارك كثيراً مع جلوكوزامين.",
      organs: ["joints", "skin"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "مفاصل خشونة ركبة غضروف تيبس"
    },
    {
      nameAr: "ليتروزول (فيمارا)",
      nameEn: "Letrozole",
      category: "urology",
      scientificClass: "مثبط إنزيم الأروماتاز (لتنشيط التبويض والخصوبة)",
      dosage: "2.5 - 5 ملغ يومياً لمدة 5 أيام (الأيام 3-7 من الدورة) لتحفيز التبويض بإشراف طبي.",
      notes: "خيار حديث وفعال جداً لتنشيط المبايض في متلازمة تكيس المبايض؛ يُمنع تماماً بعد حدوث الحمل.",
      organs: ["endocrine", "urology"],
      bestForOrgans: ["endocrine", "urology"],
      interactionTags: [],
      keywords: "تبويض خصوبة تكيس مبايض حمل فيمارا"
    },
    {
      nameAr: "إل-أرجينين (L-Arginine)",
      nameEn: "L-Arginine",
      category: "nutrition",
      scientificClass: "حمض أميني محفز لأكسيد النيتريك (NO)",
      dosage: "1000-3000 ملغ يومياً.",
      notes: "يدعم التروية الدموية وخصوبة الرجال، ويُستعمل في بعض بروتوكولات ضعف النمو الجنيني تحت إشراف طبي.",
      organs: ["heart", "urology"],
      bestForOrgans: ["urology", "heart"],
      interactionTags: [],
      keywords: "تروية خصوبة دورة دموية ارجينين"
    },
    {
      nameAr: "فلوتيكازون بروبيونات كريم 0.05% (كيوتيفيت)",
      nameEn: "Fluticasone Propionate Cream",
      category: "derma",
      scientificClass: "كورتيزون موضعي متوسط القوة",
      dosage: "يدهن مرة إلى مرتين يومياً لمدة قصيرة (7-14 يوماً).",
      notes: "للإكزيما والصدفية والحساسية الجلدية بأمان نسبي أفضل من الكورتيزونات فائقة القوة.",
      organs: ["skin", "immune"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "اكزيما حساسية جلد صدفية كيوتيفيت"
    },
    {
      nameAr: "كاناكينوماب (إيلاريس)",
      nameEn: "Canakinumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مثبط IL-1β)",
      dosage: "150 ملغ حقنة تحت الجلد كل 4-8 أسابيع حسب المرض.",
      notes: "لحمى البحر المتوسط المقاومة للكولشيسين والنقرس المستعصي ومتلازمات الالتهاب الذاتي الدورية.",
      organs: ["immune", "joints"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي حمى بحر متوسط نقرس مناعة ايلاريس"
    },
    {
      nameAr: "أدرينالين / إبينفرين تبخير (طوارئ الخانوق)",
      nameEn: "Nebulized Epinephrine",
      category: "respiratory",
      scientificClass: "قابض وعائي وموسع مجرى تنفس علوي عبر التبخير",
      dosage: "3-5 مل من تركيز 1:1000 عبر جهاز التبخير في الطوارئ تحت المراقبة.",
      notes: "دواء طوارئ يقلل تورم الحنجرة والقصبات سريعاً في الخانوق الشديد (Croup)؛ يراقب المريض 3-4 ساعات بعده.",
      organs: ["lung", "ent"],
      bestForOrgans: ["ent", "lung"],
      interactionTags: [],
      keywords: "طوارئ خانوق اطفال تبخير حنجرة ضيق نفس"
    },
    {
      nameAr: "أسيميتاسين (رانتوديل)",
      nameEn: "Acemetacin",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (طليعة إندوميثاسين)",
      dosage: "60 ملغ 1-3 مرات يومياً بعد الأكل (أو 90 ملغ ممتد مرة أو مرتين).",
      notes: "يعطي فعالية إندوميثاسين للمفاصل والنقرس والعمود الفقري بتهيج معدي أقل نسبياً.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مفاصل نقرس ظهر مسكن رانتوديل"
    }
  );
}