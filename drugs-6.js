// drugs-6.js — الدفعة السادسة الموسعة لجميع أقسام الدليل الدوائي الشامل

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "سيفوروكسيم أكسيتيل (زينات)",
      nameEn: "Cefuroxime Axetil",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الثاني)",
      dosage: "250-500 ملغ كل 12 ساعة بعد الأكل لمدة 7-10 أيام.",
      notes: "فعال في التهاب الأذن الوسطى والجيوب الأنفية واللوزتين؛ يمتص بشكل أفضل مع الطعام.",
      organs: ["ent", "lung", "urology"],
      bestForOrgans: ["ent", "lung"],
      interactionTags: ["cephalosporin"],
      keywords: "اذن جيوب لوز التهاب زينات مضاد"
    },
    {
      nameAr: "فيكسوفينادين (تلفاست)",
      nameEn: "Fexofenadine",
      category: "ent",
      scientificClass: "مضاد هيستامين غير مسبب للنعاس",
      dosage: "120 ملغ مرة يومياً لحساسية الأنف، أو 180 ملغ للشرى المزمن.",
      notes: "لا يسبب نعاساً؛ يُفصل عن عصير الفواكه ومضادات الحموضة بساعتين لعدم تقليل امتصاصه.",
      organs: ["ent", "skin", "immune"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: [],
      keywords: "حساسية رشح عطاس شرى حكة تلفاست"
    },
    {
      nameAr: "كلورهيكسيدين غسول فم (كورزوديل)",
      nameEn: "Chlorhexidine Mouthwash",
      category: "ent",
      scientificClass: "مطهر فموي مضاد للبكتيريا والالتهاب",
      dosage: "مضمضة بـ 10-15 مل لمدة 30 ثانية مرتين يومياً بعد التفريش.",
      notes: "لالتهاب اللثة وتقرحات الفم وبعد قلع الأسنان؛ قد يصبغ الأسنان مؤقتاً مع الاستخدام الطويل.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "لثة فم قلع اسنان تقرحات مضمضة كورزوديل"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "فينيتوين (إيبانوتين)",
      nameEn: "Phenytoin",
      category: "neuro",
      scientificClass: "مضاد صرع واختلاجات",
      dosage: "100 ملغ 3 مرات يومياً (أو 300 ملغ ليلاً) حسب تركيز الدم.",
      notes: "يسبب تضخم اللثة وفرط نمو الشعر؛ تداخلاته الدوائية كثيرة لكونه محفزاً قوياً للإنزيمات.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic", "cyp_inducer"],
      keywords: "صرع تشنج نوبات ايبانوتين"
    },
    {
      nameAr: "أمانتادين (بيك-ميرز)",
      nameEn: "Amantadine",
      category: "neuro",
      scientificClass: "داعم للدوبامين في باركنسون ومضاد خلل الحركة",
      dosage: "100 ملغ مرة أو مرتين يومياً (يفضل قبل المساء لتجنب الأرق).",
      notes: "يقلل الحركات اللاإرادية الناتجة عن ليفودوبا في باركنسون؛ تُعدل الجرعة في القصور الكلوي.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "باركنسون رعاش حركات لاارادية بيك ميرز"
    },
    {
      nameAr: "فلوناريزين (سيبيليوم)",
      nameEn: "Flunarizine",
      category: "neuro",
      scientificClass: "حاصر قنوات كالسيوم للوقاية من الشقيقة والدوار",
      dosage: "5-10 ملغ مرة واحدة مساءً.",
      notes: "للوقاية من الصداع النصفي والدوار الدهليزي؛ قد يسبب زيادة وزن واكتئاباً مع الإطالة.",
      organs: ["brain", "ent"],
      bestForOrgans: ["brain", "ent"],
      interactionTags: ["cns_depressant"],
      keywords: "شقيقة صداع نصفي دوار دوخة سيبيليوم"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "لانسوبرازول (لانزور)",
      nameEn: "Lansoprazole",
      category: "internal",
      scientificClass: "مثبط مضخة البروتون (PPI)",
      dosage: "15-30 ملغ مرة واحدة صباحاً قبل الإفطار بـ 30 دقيقة.",
      notes: "لقرحة المعدة والارتجاع المريئي؛ قليل التداخل نسبياً مع كلوبيدوغريل مقارنة بأوميبرازول.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "معدة حموضة قرحة ارتجاع لانزور"
    },
    {
      nameAr: "بيساكوديل (دولكولاكس)",
      nameEn: "Bisacodyl",
      category: "internal",
      scientificClass: "ملين منبه لحركة الأمعاء",
      dosage: "5-10 ملغ فموياً قبل النوم، أو تحميلة 10 ملغ عند اللزوم.",
      notes: "يعمل خلال 6-12 ساعة فموياً و15-60 دقيقة بالتحاميل؛ لا يُؤخذ مع الحليب أو مضادات الحموضة.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "امساك ملين تحميلة حبوب دولكولاكس"
    },
    {
      nameAr: "سيليمارين (ليغالون)",
      nameEn: "Silymarin",
      category: "internal",
      scientificClass: "مستخلص نباتي داعم لخلايا الكبد",
      dosage: "140 ملغ مرتين إلى 3 مرات يومياً.",
      notes: "علاج مساند في الكبد الدهني والالتهابات الكبدية؛ آمن عموماً مع متابعة وظائف الكبد.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "كبد دهني انزيمات كبد ليغالون"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "إينوكسابارين (كلكسان)",
      nameEn: "Enoxaparin",
      category: "cardio",
      scientificClass: "هيبارين منخفض الوزن الجزيئي (LMWH)",
      dosage: "40 ملغ تحت الجلد يومياً للوقاية، أو 1 ملغ/كغ كل 12 ساعة للعلاج.",
      notes: "حقن تحت الجلد في البطن لعلاج والوقاية من الجلطات؛ لا يُفرغ الهواء الصغير داخل الحقنة.",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "مميع جلطة تخثر ابرة حمل كلكسان"
    },
    {
      nameAr: "ميتوبرولول سكسينات (بيتالوك زوك)",
      nameEn: "Metoprolol Succinate",
      category: "cardio",
      scientificClass: "حاصر بيتا 1 انتقائي ممتد المفعول",
      dosage: "25-200 ملغ مرة واحدة يومياً.",
      notes: "أساسي بعد الجلطات القلبية وفشل القلب واضطراب النبض؛ لا يُوقف فجأة أبداً.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["beta_blocker"],
      keywords: "قلب نبض خفقان جلطة ضغط بيتالوك"
    },
    {
      nameAr: "فينوفيبرات (ليبانثيل)",
      nameEn: "Fenofibrate",
      category: "cardio",
      scientificClass: "فيبرات خافض للدهون الثلاثية",
      dosage: "145-160 ملغ (أو 200 ملغ) مرة واحدة يومياً مع الطعام.",
      notes: "الخيار الأول لارتفاع الدهون الثلاثية الشديد؛ الحذر عند دمجه مع الستاتين لمراقبة العضلات.",
      organs: ["heart", "endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "دهون ثلاثية كوليسترول بنكرياس ليبانثيل"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "ليناغليبتين (تراجينتا)",
      nameEn: "Linagliptin",
      category: "diabetes",
      scientificClass: "مثبط DPP-4 آمن لمرضى الكلى",
      dosage: "5 ملغ مرة واحدة يومياً.",
      notes: "يُطرح عن طريق الصفراء وليس الكلى، لذا لا يحتاج تعديل جرعة في القصور الكلوي.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري كلى قصور كلوي تراجينتا"
    },
    {
      nameAr: "ريباغلينيد (نوفونورم)",
      nameEn: "Repaglinide",
      category: "diabetes",
      scientificClass: "ميغليتينايد محفز سريع للأنسولين مع الوجبات",
      dosage: "0.5 - 2 ملغ قبل كل وجبة رئيسية بـ 15-30 دقيقة.",
      notes: "مناسب لكبار السن أو غير منتظمي الوجبات؛ تُحذف الجرعة إذا حُذفت الوجبة.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sulfonylurea"],
      keywords: "سكري وجبات انسولين نوفونورم"
    },
    {
      nameAr: "أنسولين ديجلوديك (تريسيبا)",
      nameEn: "Insulin Degludec",
      category: "diabetes",
      scientificClass: "أنسولين قاعدي فائق الطول (أكثر من 42 ساعة)",
      dosage: "يُحقن تحت الجلد مرة واحدة يومياً بالوحدات المقررة.",
      notes: "ثبات عالٍ وخطورة أقل لهبوط السكر الليلي مع مرونة في توقيت الجرعة.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين سكري قاعدي قلم تريسيبا"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "كانديسارتان (أتكاند)",
      nameEn: "Candesartan",
      category: "pressure",
      scientificClass: "حاصر مستقبلات الأنجيوتنسين (ARB)",
      dosage: "8-32 ملغ مرة واحدة يومياً.",
      notes: "فعال جداً للضغط وفشل القلب والوقاية من الشقيقة؛ ممنوع أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["arb"],
      keywords: "ضغط قلب شقيقة اتكاند"
    },
    {
      nameAr: "راميبريل (ترايتيس)",
      nameEn: "Ramipril",
      category: "pressure",
      scientificClass: "مثبط الإنزيم المحول للأنجيوتنسين (ACEi)",
      dosage: "2.5 - 10 ملغ مرة واحدة يومياً.",
      notes: "يحمي القلب والكلى بعد الجلطات وفي السكري؛ قد يسبب سعالاً جافاً وممنوع في الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["ace_inhibitor"],
      keywords: "ضغط كلى قلب جلطة ترايتيس"
    },
    {
      nameAr: "هيدروكلوروثيازيد (إيسيدريكس)",
      nameEn: "Hydrochlorothiazide",
      category: "pressure",
      scientificClass: "مدر بول ثيازيدي خافض للضغط",
      dosage: "12.5 - 25 ملغ صباحاً يومياً.",
      notes: "يرفع حمض اليوريك والسكر قليلاً ويخفض البوتاسيوم؛ غالباً ما يشارك مع ARB أو ACEi.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["diuretic"],
      keywords: "ضغط مدر بول ايسيدريكس"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "باروكسيتين (سيروكسات)",
      nameEn: "Paroxetine",
      category: "psych",
      scientificClass: "مثبط استرداد السيروتونين الانتقائي (SSRI)",
      dosage: "20 ملغ صباحاً يومياً (حتى 40-50 ملغ).",
      notes: "فعال للهلع والوسواس والرهاب الاجتماعي؛ يسبب أعراض انسحاب قوية إذا أُوقف فجأة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["ssri", "serotonergic"],
      keywords: "اكتئاب هلع وسواس رهاب سيروكسات"
    },
    {
      nameAr: "ريسبيريدون (ريسبردال)",
      nameEn: "Risperidone",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي",
      dosage: "1-4 ملغ يومياً مقسمة أو مرة واحدة.",
      notes: "للفصام والهوس واضطرابات السلوك؛ يرفع هرمون الحليب وقد يسبب تيبساً عضلياً.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "ذهان فصام هوس سلوك ريسبردال"
    },
    {
      nameAr: "بوسبيرون (بوسبار)",
      nameEn: "Buspirone",
      category: "psych",
      scientificClass: "مضاد قلق عام غير مسبب للإدمان",
      dosage: "5-10 ملغ مرتين إلى 3 مرات يومياً (الحد الأقصى 60 ملغ/يوم).",
      notes: "لا يسبب تعوداً ولا نعاساً شديداً، لكنه يحتاج 2-4 أسابيع ليظهر مفعوله الكامل.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["serotonergic"],
      keywords: "قلق توتر نفسي بوسبار"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "جلوكوزامين + كوندرويتين (دوروفين)",
      nameEn: "Glucosamine / Chondroitin",
      category: "joints",
      scientificClass: "مكمل داعم لغضاريف المفاصل",
      dosage: "1500 ملغ جلوكوزامين يومياً مع الطعام.",
      notes: "يساعد في تخفيف آلام خشونة الركبة المزمنة؛ الحذر لمرضى حساسية المحار والوارفارين.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "خشونة ركبة غضروف مفاصل دوروفين"
    },
    {
      nameAr: "تولبيريسون (ميدوكالم)",
      nameEn: "Tolperisone",
      category: "joints",
      scientificClass: "مرخي عضلات مركزي قليل التسبب بالنعاس",
      dosage: "150 ملغ مرتين إلى 3 مرات يومياً بعد الأكل.",
      notes: "مفضل لتشنجات العضلات النهارية لقلة تسببه بالنعاس مقارنة بباقي مرخيات العضلات.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "تشنج عضلات شد ظهر رقبة ميدوكالم"
    },
    {
      nameAr: "دينوسوماب (بروليا)",
      nameEn: "Denosumab",
      category: "joints",
      scientificClass: "جسم مضاد وحيد النسيلة لهشاشة العظام",
      dosage: "60 ملغ حقنة تحت الجلد كل 6 أشهر.",
      notes: "آمن لمرضى القصور الكلوي؛ يجب تصحيح الكالسيوم وفيتامين D قبل البدء به.",
      organs: ["joints", "immune"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام حقنة بروليا"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "ألفوزوسين (زاترال)",
      nameEn: "Alfuzosin",
      category: "urology",
      scientificClass: "حاصر مستقبلات ألفا للبروستات",
      dosage: "10 ملغ ممتد المفعول مرة واحدة يومياً بعد العشاء مباشرة.",
      notes: "يسهل التبول في تضخم البروستات الحميد ولا يسبب القذف الارتجاعي غالباً.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: ["qt_prolonging"],
      keywords: "بروستات تبول تضخم زاترال"
    },
    {
      nameAr: "دوتاستيرايد + تامسولوسين (ديودارت)",
      nameEn: "Dutasteride / Tamsulosin",
      category: "urology",
      scientificClass: "تركيبة مزدوجة لتضخم البروستات المتوسط والشديد",
      dosage: "كبسولة واحدة يومياً بعد نفس الوجبة بـ 30 دقيقة.",
      notes: "يجمع بين الإرخاء السريع وتقليص حجم البروستات؛ ممنوع لمسه من قبل النساء الحوامل.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "بروستات تبول تضخم ديودارت"
    },
    {
      nameAr: "أوكسي بوتينين (ديتروبان)",
      nameEn: "Oxybutynin",
      category: "urology",
      scientificClass: "مضاد كولين لفرط نشاط المثانة وسلس البول",
      dosage: "5 ملغ 2-3 مرات يومياً (أو 5-10 ملغ ممتد المفعول يومياً).",
      notes: "يخفف تقلصات المثانة؛ يسبب جفاف الفم والإمساك ويُحذر منه لكبار السن والزرق.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مثانة سلس تبول ديتروبان"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "كالسيوم مع فيتامين D (أوستيوكير)",
      nameEn: "Calcium + Vitamin D",
      category: "nutrition",
      scientificClass: "مكمل معادن لصحة العظام والأسنان",
      dosage: "500-1000 ملغ كالسيوم عنصري يومياً (كربونات الكالسيوم مع الأكل).",
      notes: "يفصل عن الحديد وثيروكسين وسيبروفلوكساسين بـ 2-4 ساعات.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "كالسيوم عظام هشاشة اسنان اوستيوكير"
    },
    {
      nameAr: "مغنيسيوم سترات / غليسينات",
      nameEn: "Magnesium",
      category: "nutrition",
      scientificClass: "مكمل معادن للأعصاب والعضلات والنوم",
      dosage: "200-400 ملغ يومياً (يفضل مساءً).",
      notes: "يساعد في تشنجات الساق الليلية والصداع النصفي والإمساك.",
      organs: ["joints", "brain", "gi"],
      bestForOrgans: ["joints", "brain"],
      interactionTags: [],
      keywords: "مغنيسيوم تشنج عضلات ارق شقيقة"
    },
    {
      nameAr: "فيتامين C (حمض الأسكوربيك)",
      nameEn: "Ascorbic Acid (Vitamin C)",
      category: "nutrition",
      scientificClass: "فيتامين مضاد للأكسدة وداعم للمناعة وامتصاص الحديد",
      dosage: "500-1000 ملغ يومياً.",
      notes: "يحسّن امتصاص مكملات الحديد؛ الجرعات العالية جداً قد تزيد خطر حصى الكلى.",
      organs: ["immune", "skin", "gi"],
      bestForOrgans: ["immune"],
      interactionTags: [],
      keywords: "فيتامين سي مناعة برد حديد"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "أدابالين جل (ديفرين)",
      nameEn: "Adapalene Gel 0.1%",
      category: "derma",
      scientificClass: "ريتينويد موضعي من الجيل الثالث لحب الشباب",
      dosage: "يدهن بطبقة رقيقة مساءً يومياً على بشرة جافة.",
      notes: "ألطف على البشرة من تريتينوين؛ يُمنع في الحمل ويُستخدم معه مرطب وواقي شمس.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حب شباب مسام بشرة ديفرين"
    },
    {
      nameAr: "بنزويل بيروكسايد جل (بنزاك AC)",
      nameEn: "Benzoyl Peroxide Gel",
      category: "derma",
      scientificClass: "مضاد بكتيريا ومقشر موضعي لحب الشباب",
      dosage: "يدهن مرة واحدة يومياً على الحبوب (بتركيز 2.5% أو 5%).",
      notes: "يقتل بكتيريا حب الشباب دون تكوين مقاومة؛ قد يبيّض الملابس والمفروشات الملونة.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حب شباب بكتيريا جلد بنزاك"
    },
    {
      nameAr: "كيتوكونازول شامبو وكريم (نيزورال)",
      nameEn: "Ketoconazole 2%",
      category: "derma",
      scientificClass: "مضاد فطريات موضعي للقشرة والتينيا",
      dosage: "الشامبو مرتين أسبوعياً مع تركه 5 دقائق على الفروة، أو الكريم مرتين يومياً.",
      notes: "ممتاز لقشرة الرأس والتهاب الجلد الدهني والتينيا المبرقشة.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "قشرة فطريات شعر تينيا نيزورال"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "سيكلوسبورين (نيورال / سانديمون)",
      nameEn: "Cyclosporine",
      category: "immune",
      scientificClass: "مثبط الكالسينيورين (مثبط مناعي)",
      dosage: "2.5 - 5 ملغ/كغ يومياً مقسمة على جرعتين حسب المرض.",
      notes: "للصدفية الشديدة والإكزيما وزراعة الأعضاء؛ يرفع الضغط ويؤثر على الكلى وتداخلاته كثيرة.",
      organs: ["immune", "skin", "urology"],
      bestForOrgans: ["immune", "skin"],
      interactionTags: ["immunosuppressant", "cyp_inhibitor"],
      keywords: "صدفية زراعة اعضاء مناعة نيورال"
    },
    {
      nameAr: "ليفونوميد (أرافا)",
      nameEn: "Leflunomide",
      category: "immune",
      scientificClass: "معدّل مناعي (DMARD) لالتهاب المفاصل الروماتويدي",
      dosage: "10-20 ملغ مرة واحدة يومياً.",
      notes: "بديل لميثوتريكسات في الروماتويد؛ ممنوع تماماً في الحمل ويبقى في الجسم طويلاً.",
      organs: ["immune", "joints"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "روماتويد مفاصل مناعة ارافا"
    },
    {
      nameAr: "ديكساميثازون (ديكادرون)",
      nameEn: "Dexamethasone",
      category: "immune",
      scientificClass: "كورتيكوستيرويد قوي طويل المفعول",
      dosage: "0.5 - 8 ملغ يومياً حسب الحالة (فموياً أو حقناً).",
      notes: "لوذمة الدماغ والحساسية الشديدة والتهابات التنفس؛ يرفع السكر والضغط ولا يوقف فجأة.",
      organs: ["immune", "lung", "brain", "joints"],
      bestForOrgans: ["immune", "brain"],
      interactionTags: ["corticosteroid"],
      keywords: "كورتيزون حساسية التهاب وذمة ديكادرون"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "فلوتيكازون + سالميتيرول (سيريتايد)",
      nameEn: "Fluticasone / Salmeterol",
      category: "respiratory",
      scientificClass: "بخاخ كورتيزون وموسع قصبات طويل المفعول",
      dosage: "بخة أو استنشاق واحد مرتين يومياً بانتظام.",
      notes: "للسيطرة اليومية على الربو والانسداد الرئوي وليس للنوبة الطارئة؛ تجب المضمضة بعده.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: ["corticosteroid"],
      keywords: "ربو قصبات بخاخ ضيق نفس سيريتايد"
    },
    {
      nameAr: "ثيوفيلين ممتد المفعول (ثيودور)",
      nameEn: "Theophylline SR",
      category: "respiratory",
      scientificClass: "موسع قصبات من عائلة الميثيل زانثين",
      dosage: "200-400 ملغ كل 12 ساعة (يُعاير حسب العمر والحالة).",
      notes: "هامشه العلاجي ضيق وتداخلاته كثيرة (يرتفع مع سيبروفلوكساسين وكلاريثروميسين) ويسبب خفقاناً.",
      organs: ["lung", "heart"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو قصبات ضيق تنفس ثيودور"
    },
    {
      nameAr: "أمبروكسول (ميوكوسولفان)",
      nameEn: "Ambroxol",
      category: "respiratory",
      scientificClass: "مذيب ومقشع للبلغم",
      dosage: "30 ملغ 3 مرات يومياً (أو 75 ملغ كبسولة ممتدة مرة واحدة).",
      notes: "يسهل طرد البلغم ويخفف احتقان القصبات؛ يؤخذ مع كمية كافية من الماء.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "بلغم سعال كحة شراب ميوكوسولفان"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "إندوميثاسين (إندوسيد)",
      nameEn: "Indomethacin",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي قوي (NSAID)",
      dosage: "25-50 ملغ مرتين إلى 3 مرات يومياً مع الأكل (أو تحميلة 100 ملغ ليلاً).",
      notes: "فعال جداً لنوبة النقرس الحادة والتهاب الفقار؛ آثاره على المعدة والجهاز العصبي أعلى من غيره.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "نقرس مفاصل فقرات مسكن التهاب اندوسيد"
    },
    {
      nameAr: "بيروكسيكام (فيلدين)",
      nameEn: "Piroxicam",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي طويل المفعول",
      dosage: "20 ملغ مرة واحدة يومياً بعد الأكل (لأقصر مدة ممكنة).",
      notes: "لآلام المفاصل المزمنة؛ يرتبط باحتمال أعلى لتقرح المعدة مقارنة بغيره.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مفاصل الم مسكن التهاب فيلدين"
    },
    {
      nameAr: "باراسيتامول + كافيين (بانادول إكسترا)",
      nameEn: "Paracetamol / Caffeine",
      category: "pain",
      scientificClass: "مسكن ألم وخافض حرارة معزز بالكافيين",
      dosage: "قرص إلى قرصين كل 6 ساعات عند اللزوم (الحد الأقصى 8 أقراص/يوم).",
      notes: "ممتاز للصداع والتعب؛ يراعى تجنب الإفراط في القهوة معه والحذر لمرضى القلق والضغط.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "صداع راس الم حرارة مسكن بانادول اكسترا"
    }
  );
}
