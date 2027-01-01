// drugs-21.js — الدفعة الحادية والعشرون (28 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "كلورفينيرامين ماليات (أليرفين / هيستوب)",
      nameEn: "Chlorpheniramine Maleate",
      category: "ent",
      scientificClass: "مضاد هيستامين الجيل الأول",
      dosage: "4 ملغ كل 4-6 ساعات (بحد أقصى 24 ملغ/يوم؛ 1-2 ملغ للأطفال).",
      notes: "سريع المفعول للتحسس الحاد والرشح والحكة؛ يسبب نعاساً واضحاً وآمن نسبياً أثناء الحمل عند الحاجة.",
      organs: ["ent", "skin", "immune"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: ["cns_depressant"],
      keywords: "حساسية رشح حكة عطاس نعاس اليرفين"
    },
    {
      nameAr: "بيكلوميتازون بخاخ أنفي (بيكونيز)",
      nameEn: "Beclometasone Nasal Spray",
      category: "ent",
      scientificClass: "كورتيكوستيرويد أنفي موضعي",
      dosage: "بخة إلى بختين في كل فتحة أنف مرتين يومياً.",
      notes: "يعالج حساسية الأنف والجيوب واللحميات؛ يظهر تأثيره الكامل خلال عدة أيام من الانتظام.",
      organs: ["ent", "immune"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "حساسية انف جيوب بخاخ بيكونيز"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "بيرامبانيل (فايكومبا)",
      nameEn: "Perampanel",
      category: "neuro",
      scientificClass: "مضاد صرع حديث (مناهض مستقبلات AMPA)",
      dosage: "2 ملغ قبل النوم وتزاد تدريجياً حتى 4-8 ملغ (بحد أقصى 12 ملغ) مرة واحدة ليلاً.",
      notes: "للنوبات الجزئية والتشنجات المعممة؛ قد يسبب دوخة أو تغيرات مزاجية وسلوكية عند رفع الجرعة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic", "cns_depressant"],
      keywords: "صرع تشنج نوبات اعصاب فايكومبا"
    },
    {
      nameAr: "أوكريليزوماب (أوكريفوس)",
      nameEn: "Ocrelizumab",
      category: "neuro",
      scientificClass: "جسم مضاد بيولوجي (Anti-CD20) للتصلب اللويحي",
      dosage: "300 ملغ تسريب وريدي ثم 300 ملغ بعد أسبوعين، ثم 600 ملغ كل 6 أشهر.",
      notes: "يُعالج التصلب اللويحي الانتكاسي والابتدائي المترقي؛ يتطلب فحص التهاب الكبد B والسل قبل البدء.",
      organs: ["brain", "immune"],
      bestForOrgans: ["brain", "immune"],
      interactionTags: ["immunosuppressant"],
      keywords: "تصلب لويحي بيولوجي اعصاب مناعة اوكريفوس"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "تيرليبريسين حقن (غلايبريسين — طوارئ)",
      nameEn: "Terlipressin",
      category: "internal",
      scientificClass: "نظير الفازوبريسين لقابضية الأوعية الحشوية",
      dosage: "1-2 ملغ وريدياً كل 4-6 ساعات في طوارئ نزيف دوالي المريء والمتلازمة الكبدية الكلوية.",
      notes: "يُخفض ضغط الوريد البابي في نزيف الدوالي؛ يُراقب الصوديوم والضغط وتروية الأطراف والقلب.",
      organs: ["gi", "urology", "heart"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "طوارئ نزيف دوالي مريء تليف كبد مستشفى غلايبريسين"
    },
    {
      nameAr: "سيفوتاكسيم فيال (كلافوران — مستشفيات)",
      nameEn: "Cefotaxime",
      category: "internal",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الثالث — وريدي/عضلي)",
      dosage: "1-2 غرام كل 8 ساعات (أو كل 4-6 ساعات في التهاب السحايا).",
      notes: "الخيار الأساسي لالتهاب الصفاق الجرثومي العفوي في تليف الكبد والتهابات حديثي الولادة (آمن مع الكالسيوم مقارنة بسيفترياكسون).",
      organs: ["gi", "lung", "brain", "urology"],
      bestForOrgans: ["gi", "lung"],
      interactionTags: ["cephalosporin"],
      keywords: "ابرة فيال تليف كبد سحايا حديثي الولادة كلافوران"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "تيروفيبان تسريب وريدي (أغراستات — طوارئ)",
      nameEn: "Tirofiban",
      category: "cardio",
      scientificClass: "مضاد صفائح دموية وريدي (مثبط GP IIb/IIIa)",
      dosage: "جرعة تحميلية ثم تسريب وريدي مستمر في العناية القلبية أثناء القسطرة والذبحة غير المستقرة.",
      notes: "يمنع تجلط الدعامات خلال القسطرة القلبية الحرجة؛ يراقب النزف وتعداد الصفائح الدموية.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["antiplatelet"],
      keywords: "طوارئ قسطرة قلب دعامة جلطة قلب اغراستات"
    },
    {
      nameAr: "ليفوسيميندان (سيمداكس — عناية مركزة)",
      nameEn: "Levosimendan",
      category: "cardio",
      scientificClass: "محسّن حساسية الكالسيوم مقوٍ لعضلة القلب",
      dosage: "تسريب وريدي لمدة 24 ساعة في العناية المركزة القلبية (دون إطالة استهلاك الأكسجين القلبي).",
      notes: "لفشل القلب الحاد اللا معاوض؛ يمتد تأثير مستقلبه النشط لأيام بعد إيقاف التسريب.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "عناية مركزة فشل قلب حاد صدمة قلبية سيمداكس"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "سيتاغليبتين + ميتفورمين (جانوميت)",
      nameEn: "Sitagliptin / Metformin",
      category: "diabetes",
      scientificClass: "تركيبة ثنائية (DPP-4 + Biguanide)",
      dosage: "قرص واحد (50/500 أو 50/1000 ملغ) مرتين يومياً مع الوجبات (أو مرة للممتد XR).",
      notes: "أشهر دواء مركب للسكري النوع الثاني؛ لا يسبب زيادة وزن أو هبوط سكر بمفرده، ويُمنع في القصور الكلوي الشديد.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري حبوب مزدوج جانوميت"
    },
    {
      nameAr: "داباغليفلوزين + ميتفورمين (زيغدو XR)",
      nameEn: "Dapagliflozin / Metformin",
      category: "diabetes",
      scientificClass: "تركيبة ثنائية (SGLT2 + Biguanide)",
      dosage: "قرص واحد (10/1000 أو 5/1000 ملغ) مرة واحدة صباحاً مع الطعام.",
      notes: "يضبط السكر ويحمي القلب والكلى ويساعد في خفض الوزن؛ يشرب الماء جيداً.",
      organs: ["endocrine", "heart", "urology"],
      bestForOrgans: ["endocrine", "heart"],
      interactionTags: ["sglt2"],
      keywords: "سكري قلب كلى مزدوج زيغدو"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "أملوديبين + فالسارتان (إكسفورج)",
      nameEn: "Amlodipine / Valsartan",
      category: "pressure",
      scientificClass: "تركيبة ثنائية للضغط (CCB + ARB)",
      dosage: "قرص واحد (5/80 أو 5/160 أو 10/160 ملغ) مرة واحدة يومياً.",
      notes: "تآزر ممتاز يقلل تورم الكاحلين الناتج عن أملوديبين بفضل فالسارتان؛ ممنوع أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["ccb", "arb"],
      keywords: "ضغط قلب شرايين اكسفورج"
    },
    {
      nameAr: "أميلوريد (ميدامور)",
      nameEn: "Amiloride",
      category: "pressure",
      scientificClass: "مدر بول حافظ للبوتاسيوم (حاصر قنوات الصوديوم ENaC)",
      dosage: "5-10 ملغ مرة واحدة يومياً (غالباً مشاركاً مع هيدروكلوروثيازيد).",
      notes: "يحفظ البوتاسيوم دون التسبب بتثدي مثل سبيرونولاكتون، ومفيد لمتلازمة ليدل والسمية الكلوية بالليثيوم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: ["diuretic", "potassium_sparing"],
      keywords: "ضغط مدر بول بوتاسيوم اميلوريد"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "لوراسيدون (لاتودا)",
      nameEn: "Lurasidone",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي (لاكتئاب ثنائي القطب والفصام)",
      dosage: "20-120 ملغ مرة واحدة يومياً مع وجبة طعام (≥350 سعرة حرارية).",
      notes: "ممتاز لنوبات الاكتئاب في ثنائي القطب بأقل زيادة وزن وأثر استقلابي؛ يجب تناوله مع الأكل ليُمتص.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "ثنائي القطب اكتئاب فصام لاتودا"
    },
    {
      nameAr: "مودافينيل (بروفيجيل)",
      nameEn: "Modafinil",
      category: "psych",
      scientificClass: "معزز لليقظة (لعلاج النوم القهري)",
      dosage: "100-200 ملغ مرة واحدة صباحاً.",
      notes: "يعالج النعاس المفرط في النوم القهري وانقطاع النفس النومي؛ محفز إنزيمي يقلل فعالية حبوب منع الحمل.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cyp_inducer"],
      keywords: "نوم قهري يقظة تركيز تعب بروفيجيل"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "ديكلوفيناك جل موضعي 1% - 2.32% (فولتارين إيملجل)",
      nameEn: "Diclofenac Topical Gel",
      category: "joints",
      scientificClass: "مضاد التهاب ومسكن موضعي للمفاصل والعضلات",
      dosage: "يدهن على المفصل أو المنطقة المؤلمة 2-4 مرات يومياً (حسب التركيز).",
      notes: "فعال جداً لخشونة الركبة والالتواءات الرياضية بأقل امتصاص جهازي وحماية أكبر للمعدة والكلى.",
      organs: ["joints", "skin"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "جل دهان مفاصل ركبة التواء فولتارين ايملجل"
    },
    {
      nameAr: "سترات الكالسيوم (سيتراكال)",
      nameEn: "Calcium Citrate",
      category: "joints",
      scientificClass: "مكمل كالسيوم عالي الامتصاص لا يعتمد على حمض المعدة",
      dosage: "500-1000 ملغ كالسيوم عنصري يومياً مع الطعام أو بدونه.",
      notes: "الأنسب لكبار السن ولمرضى جراحات السمنة ومستخدمي أدوية حموضة المعدة (PPIs) وأقل تسبباً بالإمساك وحصى الكلى.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "كالسيوم هشاشة عظام تكميم معدة سيتراكال"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "ميترونيدازول جل وتحاميل مهبلية (فلاجيل مهبلي)",
      nameEn: "Metronidazole Vaginal Gel / Ovules",
      category: "urology",
      scientificClass: "مضاد بكتيريا لاهوائية وطفيليات موضعي مهبلي",
      dosage: "تحميلة 500 ملغ أو مطباق جل 0.75% مهبلياً عند النوم لمدة 5-7 ليالٍ.",
      notes: "يعالج التهاب المهبل الجرثومي؛ يُمنع الكحول أثناء العلاج وقد يضعف الواقي الذكري مع التحاميل الزيتية.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "التهاب مهبل افرازات نسائية تحاميل فلاجيل"
    },
    {
      nameAr: "بروبيفيرين (ميكتونورم)",
      nameEn: "Propiverine",
      category: "urology",
      scientificClass: "مضاد مسكارين ومثبط كالسيوم لفرط نشاط المثانة",
      dosage: "15 ملغ 2-3 مرات يومياً (أو 30-45 ملغ ممتد المفعول مرة واحدة يومياً).",
      notes: "يعالج سلس البول الإلحاحي وتكرار التبول لدى البالغين والأطفال؛ قد يسبب جفاف فم.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مثانة سلس تبول اطفال ميكتونورم"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "نياسين — فيتامين B3 (نيكوتينيك أسيد)",
      nameEn: "Niacin (Vitamin B3)",
      category: "nutrition",
      scientificClass: "فيتامين B3 لعلاج البلاغرا وتعديل الدهون",
      dosage: "15-50 ملغ يومياً للتعويض الغذائي (أو جرعات أعلى بإشراف طبي للدهون).",
      notes: "يُسبب احمراراً وسخونة بالجلد بالجرعات العالية (يخففها تناوله مع الطعام أو أسبرين قبلها)؛ يراقب الكبد والسكر.",
      organs: ["skin", "gi", "heart"],
      bestForOrgans: ["skin", "heart"],
      interactionTags: [],
      keywords: "فيتامين ب3 دهون جلد بلاغرا نياسين"
    },
    {
      nameAr: "ريبوفلافين — فيتامين B2",
      nameEn: "Riboflavin (Vitamin B2)",
      category: "nutrition",
      scientificClass: "فيتامين B2 للوقاية من الشقيقة واستقلاب الطاقة",
      dosage: "10-25 ملغ يومياً للنقص، أو 400 ملغ يومياً للوقاية من نوبات الشقيقة.",
      notes: "يلوّن البول باللون الأصفر الفسفوري الفاقع بشكل طبيعي وغير ضار تماماً؛ آمن وفعال للشقيقة.",
      organs: ["brain", "skin"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "فيتامين ب2 شقيقة صداع نصفي تشقق شفاه"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "حمض الفيوسيديك + هيدروكورتيزون (فيوسيدين H)",
      nameEn: "Fusidic Acid / Hydrocortisone",
      category: "derma",
      scientificClass: "مضاد حيوي موضعي مع كورتيزون خفيف",
      dosage: "يدهن مرتين يومياً لمدة 7-10 أيام على المناطق المصابة.",
      notes: "للإكزيما المتلوثة بكتيرياً لدى الأطفال أو على الوجه والمناطق الحساسة بأمان أكبر من الكورتيزونات القوية.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "اكزيما اطفال وجه التهاب جلد فيوسيدين اتش"
    },
    {
      nameAr: "نيومايسين + باسيتراسين مرهم (بانوسين)",
      nameEn: "Neomycin / Bacitracin Ointment",
      category: "derma",
      scientificClass: "مرهم مضاد حيوي مزدوج للجروح السطحية",
      dosage: "يدهن 1-3 مرات يومياً على الجروح والخدوش والحروق البسيطة.",
      notes: "يقي الجروح السطحية من التلوث البكتيري؛ نيومايسين قد يسبب تحسساً جلدياً تماسياً عند البعض.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "جروح خدوش بكتيريا جلد مرهم بانوسين"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "بازيليكسيماب وريدي (سيمولكت — مستشفيات)",
      nameEn: "Basiliximab",
      category: "immune",
      scientificClass: "جسم مضاد وحيد النسيلة (مثبط مستقبل IL-2) لزراعة الأعضاء",
      dosage: "20 ملغ وريدياً قبل جراحة زراعة الكلى بساعتين، ثم 20 ملغ بعد الجراحة بـ 4 أيام.",
      notes: "يمنع الرفض المناعي الحاد في زراعة الكلى بمرحلة التحريض دون زيادة كبيرة في العدوى مقارنة بمضادات التيموسيت.",
      organs: ["immune", "urology"],
      bestForOrgans: ["immune", "urology"],
      interactionTags: ["immunosuppressant"],
      keywords: "زراعة كلى مناعة مستشفى سيمولكت"
    },
    {
      nameAr: "أنيفرولوماب (سافنيلو)",
      nameEn: "Anifrolumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي للذئبة الحمراء (مثبط مستقبل الإنترفيرون I)",
      dosage: "300 ملغ تسريب وريدي خلال 30 دقيقة كل 4 أسابيع.",
      notes: "علاج حديث للذئبة الحمراء الجهازية المتوسطة إلى الشديدة خاصة مع الإصابات الجلدية والمفصلية؛ يراقب الهربس النطاقي.",
      organs: ["immune", "skin", "joints"],
      bestForOrgans: ["immune", "skin"],
      interactionTags: ["immunosuppressant"],
      keywords: "ذئبة حمراء بيولوجي مناعة جلد سافنيلو"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "بينراليزوماب (فاسينرا)",
      nameEn: "Benralizumab",
      category: "respiratory",
      scientificClass: "جسم مضاد بيولوجي للربو اليوزيني (مضاد مستقبل IL-5)",
      dosage: "30 ملغ حقنة تحت الجلد كل 4 أسابيع لأول 3 جرعات، ثم كل 8 أسابيع.",
      notes: "يستنزف الخلايا الحمضية (Eosinophils) في الربو الحاد الشديد ويقلل الحاجة للكورتيزون الفموي بجرعة كل شهرين.",
      organs: ["lung", "immune"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو شديد يوزيني بيولوجي فاسينرا"
    },
    {
      nameAr: "تيزيبيلوماب (تيزسباير)",
      nameEn: "Tezepelumab",
      category: "respiratory",
      scientificClass: "جسم مضاد بيولوجي حديث للربو الشديد (مثبط TSLP)",
      dosage: "210 ملغ حقنة تحت الجلد مرة واحدة كل 4 أسابيع.",
      notes: "أول علاج بيولوجي يعمل في قمة شلال الالتهاب الربوي لذا يفيد جميع أنماط الربو الشديد (اليوزيني وغير اليوزيني).",
      organs: ["lung", "immune"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو شديد حساسية بيولوجي تيزسباير"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "سوفينتانيل وريدي/فوق الجافية (تخدير وعناية مركزة)",
      nameEn: "Sufentanil",
      category: "pain",
      scientificClass: "مسكن أفيوني فائق القوة للتخدير والولادة والعناية المركزة",
      dosage: "يُعاير وريدياً أو فوق الجافية في المستشفيات فقط حسب الوزن ونوع الجراحة.",
      notes: "أقوى من فنتانيل بنحو 5-10 أضعاف؛ يُحصر استخدامه في أطباء التخدير والعناية المركزة مع دعم التنفس.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["opioid", "cns_depressant"],
      keywords: "تخدير عمليات ولادة عناية مركزة مسكن قوي سوفينتانيل"
    },
    {
      nameAr: "ديكسميديتوميدين (بريسيديكس — عناية مركزة)",
      nameEn: "Dexmedetomidine",
      category: "pain",
      scientificClass: "ناهض ألفا 2 انتقائي مهدئ ومسكن بالوريد",
      dosage: "تسريب وريدي مستمر في العناية المركزة أو غرف العمليات حسب المعايرة السريرية.",
      notes: "يُحدث تهدئة وتسكيناً مع بقاء المريض قابلاً للإيقاظ دون تثبيط تنفسي كبير؛ يراقب تباطؤ النبض وهبوط الضغط.",
      organs: ["brain", "heart"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "عناية مركزة تهدئة تخدير مسكن بريسيديكس"
    }
  );
}