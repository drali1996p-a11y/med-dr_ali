// drugs-4.js — الدفعة الرابعة الموسعة لجميع أقسام الدليل الدوائي الشامل

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "موميتازون بخاخ أنفي (نازونكس)",
      nameEn: "Mometasone Nasal Spray",
      category: "ent",
      scientificClass: "كورتيكوستيرويد أنفي موضعي",
      dosage: "بختان في كل فتحة أنف مرة واحدة يومياً.",
      notes: "لحساسية الأنف واللحميات الأنفية؛ يبدأ تأثيره الكامل خلال عدة أيام من الانتظام.",
      organs: ["ent", "immune"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "حساسية انف لحمية جيوب بخاخ نازونكس"
    },
    {
      nameAr: "ديسلوراتادين (إيريوس)",
      nameEn: "Desloratadine",
      category: "ent",
      scientificClass: "مضاد هيستامين غير مسبب للنعاس (الجيل الثاني)",
      dosage: "5 ملغ مرة واحدة يومياً.",
      notes: "فعال لحساسية الأنف والشرى الجلدي المزمن دون أن يسبب نعاساً في العادة.",
      organs: ["ent", "skin", "immune"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: [],
      keywords: "حساسية عطاس رشح حكة شرى ايريوس"
    },
    {
      nameAr: "سيفادروكسيل (ديوريسيف)",
      nameEn: "Cefadroxil",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الأول)",
      dosage: "500 ملغ كل 12 ساعة أو 1 غرام يومياً لمدة 7-10 أيام.",
      notes: "لالتهاب اللوزتين والبلعوم والتهابات الجلد والمسالك البسيطة.",
      organs: ["ent", "skin", "urology"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: ["cephalosporin"],
      keywords: "لوز بلعوم التهاب جلد مسالك ديوريسيف"
    },
    {
      nameAr: "بنزيدامين بخاخ وغرغرة (تانتوم فيردي)",
      nameEn: "Benzydamine",
      category: "ent",
      scientificClass: "مضاد التهاب ومسكن موضعي للحلق والفم",
      dosage: "4-8 بخات أو غرغرة 15 مل كل 1.5 إلى 3 ساعات عند اللزوم.",
      notes: "يخفف ألم التهاب الحلق وتقرحات الفم سريعاً؛ يُبصق بعد الغرغرة ولا يُبلع.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "حنجرة حلق تقرحات فم لثة غرغرة تانتوم"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "لاموتريجين (لاميكتال)",
      nameEn: "Lamotrigine",
      category: "neuro",
      scientificClass: "مضاد صرع ومثبت مزاج",
      dosage: "25 ملغ يومياً وتزاد ببطء شديد على مدى أسابيع حتى 100-200 ملغ/يوم.",
      notes: "يجب التدرج البطيء جداً في الجرعة لتجنب الطفح الجلدي الخطير (متلازمة ستيفنز جونسون).",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic"],
      keywords: "صرع تشنج مزاج ثنائي القطب لاميكتال"
    },
    {
      nameAr: "دولوكستين (سيمبالتا)",
      nameEn: "Duloxetine",
      category: "neuro",
      scientificClass: "مثبط استرداد السيروتونين والنورأدرينالين (SNRI)",
      dosage: "30-60 ملغ مرة واحدة يومياً.",
      notes: "يعالج آلام الأعصاب السكرية والفيبروميالجيا والاكتئاب؛ لا يُوقف فجأة.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["snri", "serotonergic"],
      keywords: "اعصاب سكري فيبروميالجيا اكتئاب سيمبالتا"
    },
    {
      nameAr: "زولميتريبتان (زوميج)",
      nameEn: "Zolmitriptan",
      category: "neuro",
      scientificClass: "تريبتان لعلاج نوبة الشقيقة الحادة",
      dosage: "2.5 ملغ عند بداية النوبة، يمكن تكرارها بعد ساعتين (الحد الأقصى 10 ملغ/يوم).",
      notes: "ممنوع لمرضى الذبحة الصدرية والشرايين التاجية والضغط غير المنضبط.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["triptan", "serotonergic"],
      keywords: "شقيقة صداع نصفي زوميج"
    },
    {
      nameAr: "ميمانتين (إيبكسا)",
      nameEn: "Memantine",
      category: "neuro",
      scientificClass: "مناهض مستقبلات NMDA للزهايمر والخرف",
      dosage: "5 ملغ يومياً وتزاد أسبوعياً بمقدار 5 ملغ حتى 20 ملغ يومياً.",
      notes: "يستخدم في مرض ألزهايمر المتوسط إلى الشديد لدعم الذاكرة والإدراك.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "زهايمر ذاكرة خرف شيخوخة ايبكسا"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "فاموتيدين (فامودار)",
      nameEn: "Famotidine",
      category: "internal",
      scientificClass: "حاصر مستقبلات الهيستامين H2",
      dosage: "20-40 ملغ مرة واحدة مساءً أو مرتين يومياً.",
      notes: "للحموضة وقرحة المعدة؛ لا يتداخل مع كلوبيدوغريل ومفعوله أسرع من PPIs.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "معدة حموضة حرقة قرحة فامودار"
    },
    {
      nameAr: "لوبيراميد (إيموديوم)",
      nameEn: "Loperamide",
      category: "internal",
      scientificClass: "مضاد إسهال مبطئ لحركة الأمعاء",
      dosage: "4 ملغ مبدئياً ثم 2 ملغ بعد كل إخراج سائل (بحد أقصى 16 ملغ/يوم).",
      notes: "ممنوع في الإسهال الدموي أو المصحوب بحمى شديدة.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "اسهال امعاء بطن ايموديوم"
    },
    {
      nameAr: "هيوسين بيوتيل بروميد (بسكوبان)",
      nameEn: "Hyoscine Butylbromide",
      category: "internal",
      scientificClass: "مضاد تشنج ومغص (مضاد كولين)",
      dosage: "10-20 ملغ 3-4 مرات يومياً فموياً، أو 20 ملغ حقناً عند المغص الشديد.",
      notes: "لتقلصات البطن والقولون والمغص الكلوي والصفراوي؛ الحذر في الزرق وتضخم البروستات.",
      organs: ["gi", "urology"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "مغص تقلصات قولون بطن بسكوبان"
    },
    {
      nameAr: "ألبيندازول (زنتيل)",
      nameEn: "Albendazole",
      category: "internal",
      scientificClass: "مضاد للديدان والطفيليات المعوية",
      dosage: "400 ملغ جرعة واحدة (وتكرر بعد أسبوعين للدبوسية)، أو حسب نوع الطفيلي.",
      notes: "يفضل تناوله مع وجبة دهنية في الإصابات النسيجية؛ ممنوع أثناء الحمل.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "ديدان طفيليات امعاء زنتيل"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "كارفيديلول (ديلاتريند / كوريج)",
      nameEn: "Carvedilol",
      category: "cardio",
      scientificClass: "حاصر بيتا وألفا غير انتقائي",
      dosage: "3.125 ملغ مرتين يومياً مع الطعام وتزاد تدريجياً حتى 25 ملغ مرتين.",
      notes: "يحسّن البقاء لدى مرضى فشل القلب ويخفض الضغط؛ الحذر لدى مرضى الربو.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["beta_blocker"],
      keywords: "فشل قلب عجز قلب ضغط ديلاتريند"
    },
    {
      nameAr: "أميودارون (كوردارون)",
      nameEn: "Amiodarone",
      category: "cardio",
      scientificClass: "مضاد لاضطراب نظم القلب (Class III)",
      dosage: "جرعة تحميلية 200 ملغ 3 مرات يومياً، ثم صيانة 100-200 ملغ يومياً.",
      notes: "يرفع مستوى الوارفارين والديجوكسين؛ يتطلب متابعة الغدة الدرقية والكبد والرئة دورياً.",
      organs: ["heart", "endocrine", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["qt_prolonging", "cyp_inhibitor"],
      keywords: "نبض خفقان رجفان نظم قلب كوردارون"
    },
    {
      nameAr: "إيزوسوربيد مونونيترات (أيمدور)",
      nameEn: "Isosorbide Mononitrate",
      category: "cardio",
      scientificClass: "نترات طويلة المفعول موسعة للشرايين التاجية",
      dosage: "30-60 ملغ مرة واحدة صباحاً (ممتد المفعول).",
      notes: "للوقاية من نوبات الذبحة الصدرية؛ ممنوع تماماً مع فياجرا أو سياليس، ويحتاج فترة خالية ليلاً.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["nitrate"],
      keywords: "ذبحة صدرية شرايين تاجية ايمدور"
    },
    {
      nameAr: "إيزيتيميب (إيزيترول)",
      nameEn: "Ezetimibe",
      category: "cardio",
      scientificClass: "مثبط امتصاص الكوليسترول المعوي",
      dosage: "10 ملغ مرة واحدة يومياً.",
      notes: "يُضاف للستاتين عند عدم كفاية خفض LDL أو عند عدم تحمل الستاتين.",
      organs: ["heart", "endocrine"],
      bestForOrgans: ["endocrine", "heart"],
      interactionTags: [],
      keywords: "كوليسترول دهون شرايين ايزيترول"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "داباغليفلوزين (فورسيجا)",
      nameEn: "Dapagliflozin",
      category: "diabetes",
      scientificClass: "مثبط SGLT2 للسكري وفشل القلب والكلى",
      dosage: "10 ملغ مرة واحدة صباحاً.",
      notes: "يُستخدم أيضاً لفشل القلب والقصور الكلوي المزمن؛ يجب الإكثار من شرب الماء.",
      organs: ["endocrine", "heart", "urology"],
      bestForOrgans: ["endocrine", "heart", "urology"],
      interactionTags: ["sglt2"],
      keywords: "سكري قلب كلى فورسيجا"
    },
    {
      nameAr: "غليميبرايد (أماريل)",
      nameEn: "Glimepiride",
      category: "diabetes",
      scientificClass: "سلفونيل يوريا (الجيل الثالث)",
      dosage: "1-4 ملغ مرة واحدة يومياً قبل أو مع وجبة الإفطار مباشرة.",
      notes: "يحفز إفراز الأنسولين؛ يجب عدم تفويت وجبة الإفطار لتجنب هبوط السكر.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sulfonylurea"],
      keywords: "سكري بنكرياس انسولين اماريل"
    },
    {
      nameAr: "بيوغليتازون (أكتوس)",
      nameEn: "Pioglitazone",
      category: "diabetes",
      scientificClass: "ثيازوليدين ديون محسن لحساسية الأنسولين",
      dosage: "15-30 ملغ مرة واحدة يومياً (حتى 45 ملغ).",
      notes: "مفيد للكبد الدهني ومقاومة الأنسولين؛ ممنوع تماماً في فشل القلب الاحتقاني لاحتباس السوائل.",
      organs: ["endocrine", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري مقاومة انسولين كبد دهني اكتوس"
    },
    {
      nameAr: "أنسولين غلارجين (لانتوس / توجيو)",
      nameEn: "Insulin Glargine",
      category: "diabetes",
      scientificClass: "أنسولين قاعدي طويل المفعول (24 ساعة)",
      dosage: "تبدأ عادة بـ 10 وحدات تحت الجلد يومياً في نفس الموعد وتُعاير حسب سكر الصيام.",
      notes: "لا يُرجّ القلم ولا يُخلط مع أنواع أنسولين أخرى؛ يراقب هبوط السكر الليلي.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين سكري قلم ابرة لانتوس توجيو"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "لوسارتان (كوزار)",
      nameEn: "Losartan",
      category: "pressure",
      scientificClass: "حاصر مستقبلات الأنجيوتنسين (ARB)",
      dosage: "50-100 ملغ مرة واحدة يومياً.",
      notes: "يخفض الضغط وحمض اليوريك قليلاً ويحمي الكلى؛ ممنوع أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["arb"],
      keywords: "ضغط كلى قلب كوزار"
    },
    {
      nameAr: "سبيرونولاكتون (ألداكتون)",
      nameEn: "Spironolactone",
      category: "pressure",
      scientificClass: "مدر بول حافظ للبوتاسيوم (مضاد الألدوستيرون)",
      dosage: "25-50 ملغ يومياً للضغط وفشل القلب (أو 50-100 ملغ لاستسقاء الكبد).",
      notes: "يرفع البوتاسيوم بالدم (خطر مع ACEi/ARB)؛ قد يسبب تثدياً لدى الرجال.",
      organs: ["heart", "urology", "gi"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: ["diuretic", "potassium_sparing"],
      keywords: "ضغط مدر بول قلب كبد الداكتون"
    },
    {
      nameAr: "فيوروسيميد (لازيكس)",
      nameEn: "Furosemide",
      category: "pressure",
      scientificClass: "مدر بول عروي سريع وقوي (Loop Diuretic)",
      dosage: "20-80 ملغ صباحاً فموياً أو وريدياً حسب درجة الوذمة واحتباس السوائل.",
      notes: "مدر قوي لوذمات فشل القلب والكلى وارتفاع الضغط؛ يسبب نقص البوتاسيوم والصوديوم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: ["diuretic"],
      keywords: "مدر بول وذمة سوائل قلب ضغط لازيكس"
    }
  );
}

  );
}
