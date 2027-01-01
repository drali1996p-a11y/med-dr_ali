// drugs-10.js — الدفعة العاشرة (42 دواءً جديداً لجميع أقسام الدليل الدوائي الشامل بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "سيفاليكسين (كيفلكس)",
      nameEn: "Cephalexin",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الأول)",
      dosage: "500 ملغ كل 6-12 ساعة لمدة 7-10 أيام.",
      notes: "فعال لالتهاب اللوزتين والبلعوم والأذن والجلد والمسالك البسيطة؛ آمن نسبياً في الحمل.",
      organs: ["ent", "skin", "urology"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: ["cephalosporin"],
      keywords: "لوز بلعوم التهاب جلد مسالك كيفلكس"
    },
    {
      nameAr: "إيريثرومايسين (إيريثروسين)",
      nameEn: "Erythromycin",
      category: "ent",
      scientificClass: "مضاد حيوي ماكرولايد",
      dosage: "250-500 ملغ كل 6 ساعات (أو 500 ملغ كل 12 ساعة).",
      notes: "بديل كلاسيكي آمن للحوامل عند حساسية البنسلين؛ يسبب مغصاً معوياً وتداخلاته الدوائية كثيرة.",
      organs: ["ent", "lung", "skin"],
      bestForOrgans: ["ent", "lung"],
      interactionTags: ["macrolide", "qt_prolonging", "cyp_inhibitor"],
      keywords: "لوز حلق التهاب حامل حساسية بنسلين ايريثرومايسين"
    },
    {
      nameAr: "روباتادين (روبافين)",
      nameEn: "Rupatadine",
      category: "ent",
      scientificClass: "مضاد هيستامين ومضاد PAF غير مسبب للنعاس",
      dosage: "10 ملغ مرة واحدة يومياً.",
      notes: "قوي لحساسية الأنف والشرى المزمن؛ يُتجنب عصير الجريب فروت ومثبطات CYP3A4 معه.",
      organs: ["ent", "skin", "immune"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: [],
      keywords: "حساسية انف عطاس شرى حكة روبافين"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "بروبرانولول (إنديرال)",
      nameEn: "Propranolol",
      category: "neuro",
      scientificClass: "حاصر بيتا غير انتقائي (للشقيقة والرعاش والقلب)",
      dosage: "10-40 ملغ 2-3 مرات يومياً للرعاش والقلق، أو 40-160 ملغ يومياً للوقاية من الشقيقة.",
      notes: "الخط الأول للوقاية من الشقيقة والرعاش الأساسي والقلق الجسدي؛ ممنوع تماماً لمرضى الربو.",
      organs: ["brain", "heart"],
      bestForOrgans: ["brain", "heart"],
      interactionTags: ["beta_blocker"],
      keywords: "شقيقة صداع نصفي رعاش خفقان قلق انديرال"
    },
    {
      nameAr: "فينوباربيتال (لومينال)",
      nameEn: "Phenobarbital",
      category: "neuro",
      scientificClass: "باربيتيورات مضاد صرع واختلاجات",
      dosage: "60-180 ملغ يومياً للبالغين، أو جرعات طوارئ وريدية لحديثي الولادة حسب الوزن.",
      notes: "الخط الأول في تشنجات حديثي الولادة؛ محفز قوي جداً لإنزيمات الكبد ويسبب نعاساً.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic", "cyp_inducer", "cns_depressant"],
      keywords: "صرع تشنج حديثي الولادة طوارئ لومينال"
    },
    {
      nameAr: "راساجيلين (أزيليكت)",
      nameEn: "Rasagiline",
      category: "neuro",
      scientificClass: "مثبط انتقائي لإنزيم MAO-B لباركنسون",
      dosage: "1 ملغ مرة واحدة يومياً (أو 0.5 ملغ مع بعض التداخلات).",
      notes: "يحسن أعراض باركنسون بمفرده أو مع ليفودوبا؛ يُحذر من جمعه مع مضادات الاكتئاب والترامادول.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["maoi", "serotonergic"],
      keywords: "باركنسون رعاش اعصاب ازيليكت"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "إنزيمات البنكرياس (كريون)",
      nameEn: "Pancreatin (Pancrelipase)",
      category: "internal",
      scientificClass: "بديل إنزيمات هاضمة بنكرياسية",
      dosage: "تُؤخذ الكبسولات مع كل وجبة رئيسية أو خفيفة حسب حجم الوجبة ونقص الإنزيمات.",
      notes: "تُبلع مع الطعام مباشرة ولا تُسحق الحبيبات داخلها؛ أساسية لقصور البنكرياس والتليف الكيسي.",
      organs: ["gi", "endocrine"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "بنكرياس سوء امتصاص هضم اسهال دهني كريون"
    },
    {
      nameAr: "إينتيكافير (باراكلود)",
      nameEn: "Entecavir",
      category: "internal",
      scientificClass: "مضاد فيروسات لالتهاب الكبد المزمن B",
      dosage: "0.5 ملغ مرة واحدة يومياً (أو 1 ملغ للمقاومين للاميفودين) على معدة فارغة.",
      notes: "يُؤخذ قبل الأكل بساعتين أو بعده بساعتين؛ يُوقف فقط بإشراف طبيب الكبد لتجنب انتكاسة حادة.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "كبد فيروس ب التهاب كبد باراكلود"
    },
    {
      nameAr: "أوكتريوتيد حقن (ساندوستاتين — طوارئ ومستشفيات)",
      nameEn: "Octreotide",
      category: "internal",
      scientificClass: "نظير السوماتوستاتين",
      dosage: "50 ميكروغرام حقنة وريدية ثم 25-50 ميكروغرام/ساعة لنزيف دوالي المريء، أو تحت الجلد للأكروميغالي.",
      notes: "منقذ في طوارئ نزف دوالي المريء عند مرضى تليف الكبد ويُعالج الإسهال الشديد المفرز.",
      organs: ["gi", "endocrine"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "طوارئ نزيف دوالي مريء تليف كبد مستشفى ساندوستاتين"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "نورإبينفرين / نورأدرينالين حقن (ليفوفيد — طوارئ)",
      nameEn: "Norepinephrine",
      category: "cardio",
      scientificClass: "قابض وعائي قوي للعناية المركزة",
      dosage: "تسريب وريدي مستمر مضبوط بالمضخة في العناية المركزة حسب ضغط الدم الشرياني.",
      notes: "الخيار الأول لرفع الضغط في الصدمة الإنتانية (Septic Shock) وهبوط الضغط الحاد؛ يُراقب موضع الوريد.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "طوارئ عناية مركزة صدمة هبوط ضغط ليفوفيد"
    },
    {
      nameAr: "ألتيبلاز مذيب جلطات (أكتيليز tPA — طوارئ)",
      nameEn: "Alteplase (tPA)",
      category: "cardio",
      scientificClass: "منشط البلازمينوجين النسيجي (حالّ للخثرات)",
      dosage: "حسب الوزن والبروتوكول خلال الساعات الذهبية الأولى للجلطة الدماغية أو الرئوية أو القلبية.",
      notes: "دواء مستشفيات طارئ يتطلب استبعاد النزيف الدماغي بالتصوير المقطعي قبل إعطائه.",
      organs: ["heart", "brain", "lung"],
      bestForOrgans: ["heart", "brain"],
      interactionTags: ["anticoagulant"],
      keywords: "طوارئ جلطة دماغية رئوية قلبية مذيب خثرات اكتيليز"
    },
    {
      nameAr: "سيمفاستاتين (زوكور)",
      nameEn: "Simvastatin",
      category: "cardio",
      scientificClass: "ستاتين خافض للكوليسترول",
      dosage: "10-40 ملغ مرة واحدة مساءً.",
      notes: "يُؤخذ مساءً لزيادة تصنيع الكوليسترول ليلاً؛ يجب ألا تتجاوز الجرعة 20 ملغ مع أملوديبين أو أميودارون.",
      organs: ["heart", "endocrine"],
      bestForOrgans: ["endocrine", "heart"],
      interactionTags: ["statin"],
      keywords: "كوليسترول دهون شرايين قلب زوكور"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "أنسولين NPH العكر (إنسولاتارد / هيومولين N)",
      nameEn: "Insulin Isophane (NPH)",
      category: "diabetes",
      scientificClass: "أنسولين متوسط المفعول (12-18 ساعة)",
      dosage: "يُحقن تحت الجلد مرة أو مرتين يومياً حسب خطة الطبيب.",
      notes: "معلق عكر يجب دحرجته برفق قبل الحقن ولا يُعطى وريدياً أبداً؛ شائع في سكري الحمل.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين عكر سكري حمل انسولاتارد"
    },
    {
      nameAr: "أنسولين ديتيمير (ليفيمير)",
      nameEn: "Insulin Detemir",
      category: "diabetes",
      scientificClass: "أنسولين قاعدي طويل المفعول",
      dosage: "يُحقن تحت الجلد مرة أو مرتين يومياً بالوحدات المقررة.",
      notes: "ثباته جيد وآمن نسبياً في سكري الحمل والنوع الأول والثاني؛ يُحفظ مبرداً قبل الفتح.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين سكري حمل قلم ليفيمير"
    },
    {
      nameAr: "غلوكاجون حقن طوارئ (غلوكاجين)",
      nameEn: "Glucagon",
      category: "diabetes",
      scientificClass: "هرمون رافع للسكر (طوارئ هبوط السكر الشديد)",
      dosage: "1 ملغ عضلياً أو تحت الجلد للبالغين والأطفال >25 كغ (0.5 ملغ لمن وزنهم <25 كغ).",
      notes: "منقذ للحياة عند فقدان مريض السكري للوعي بسبب هبوط السكر الحاد ولا يستطيع البلع.",
      organs: ["endocrine", "brain"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "طوارئ هبوط سكر غيبوبة سكري غلوكاجون"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "هيدرالازين (أبريسولين)",
      nameEn: "Hydralazine",
      category: "pressure",
      scientificClass: "موسع شرايين مباشر",
      dosage: "25-50 ملغ فموياً 2-4 مرات يومياً، أو 5-10 ملغ وريدياً ببطء في طوارئ تسمم الحمل.",
      notes: "أساسي في طوارئ ارتفاع الضغط الشديد أثناء الحمل ومع إيزوسوربيد في فشل القلب؛ يسبب تسارع نبض.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "ضغط حمل تسمم حمل طوارئ قلب ابريسولين"
    },
    {
      nameAr: "إيبليرينون (إنسبرا)",
      nameEn: "Eplerenone",
      category: "pressure",
      scientificClass: "مضاد ألدوستيرون انتقائي حافظ للبوتاسيوم",
      dosage: "25-50 ملغ مرة واحدة يومياً.",
      notes: "بديل ممتاز لسبيرونولاكتون في فشل القلب والضغط لأنه لا يسبب تثدياً؛ يراقب البوتاسيوم بالدم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["diuretic", "potassium_sparing"],
      keywords: "ضغط فشل قلب بوتاسيوم انسبرا"
    },
    {
      nameAr: "كلونيدين (كاتابريس)",
      nameEn: "Clonidine",
      category: "pressure",
      scientificClass: "ناهض مستقبلات ألفا 2 المركزي",
      dosage: "0.1 - 0.3 ملغ مرتين يومياً.",
      notes: "يُمنع إيقافه فجأة نهائياً لأنه يسبب ارتفاعاً ارتدادياً خطيراً في ضغط الدم.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: ["cns_depressant"],
      keywords: "ضغط مرتفع انسحاب كاتابريس"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "كلوزابين (ليبونيكس)",
      nameEn: "Clozapine",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي (للفصام المعند)",
      dosage: "12.5 ملغ وتزاد تدريجياً جداً حتى 200-450 ملغ يومياً.",
      notes: "الأكثر فعالية للفصام المقاوم للعلاج؛ يتطلب فحص تعداد كريات الدم البيضاء دورياً لخطر ندرة المحببات.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "فصام ذهان مقاوم ليبونيكس"
    },
    {
      nameAr: "كلوميبرامين (أنافرانيل)",
      nameEn: "Clomipramine",
      category: "psych",
      scientificClass: "مضاد اكتئاب ثلاثي الحلقات (TCA) للوسواس القهري",
      dosage: "25 ملغ مساءً وتزاد تدريجياً إلى 100-250 ملغ يومياً.",
      notes: "من أقوى الأدوية للوسواس القهري الشديد؛ يسبب جفاف فم وإمساكاً ونعاساً وتداخلاً سيروتونينياً.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["serotonergic", "cns_depressant", "qt_prolonging"],
      keywords: "وسواس قهري اكتئاب هلع انافرانيل"
    },
    {
      nameAr: "فورتيوكسيتين (برينتليكس)",
      nameEn: "Vortioxetine",
      category: "psych",
      scientificClass: "معدّل ومثبط استرداد السيروتونين الحديث",
      dosage: "10-20 ملغ مرة واحدة يومياً.",
      notes: "يحسن التركيز والوظائف الإدراكية في الاكتئاب مع آثار جانبية جنسية ووزنية أقل؛ قد يسبب غثياناً بالبداية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["serotonergic"],
      keywords: "اكتئاب تركيز قلق برينتليكس"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "حمض الهيالورونيك حقن مفصلية (سينفيسك / هياغان)",
      nameEn: "Hyaluronic Acid Intra-articular",
      category: "joints",
      scientificClass: "مادة لزجة مرممة لسائل المفصل",
      dosage: "حقنة داخل مفصل الركبة أسبوعياً لـ 3-5 أسابيع (أو حقنة واحدة عالية التركيز كل 6 أشهر).",
      notes: "تقلل الاحتكاك والألم في خشونة الركبة المبكرة والمتوسطة عندما لا تكفي المسكنات.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "خشونة ركبة حقنة مفصل زيتية سينفيسك هياغان"
    },
    {
      nameAr: "دانترولين (دانتروم)",
      nameEn: "Dantrolene",
      category: "joints",
      scientificClass: "مرخي عضلات هيكلي مباشر (طوارئ وتشنج مزمن)",
      dosage: "25 ملغ يومياً وتزاد تدريجياً للتشنج المزمن، أو 2.5 ملغ/كغ وريدياً فوراً لفرط الحرارة الخبيث.",
      notes: "الترياق المنقذ لفرط الحرارة الخبيث في غرف العمليات؛ تُراقب إنزيمات الكبد عند الاستعمال الفموي.",
      organs: ["joints", "gi"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant"],
      keywords: "تشنج عضلات طوارئ تخدير فرط حرارة خبيث دانتروم"
    },
    {
      nameAr: "رالوكسيفين (إفيستا)",
      nameEn: "Raloxifene",
      category: "joints",
      scientificClass: "معدّل انتقائي لمستقبلات الإستروجين (SERM)",
      dosage: "60 ملغ مرة واحدة يومياً في أي وقت.",
      notes: "يعالج هشاشة العظام بعد انقطاع الطمث ويقي من سرطان الثدي؛ يزيد خطر الجلطات الوريدية والهبات الساخنة.",
      organs: ["joints", "endocrine"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام سن يأس نساء افيستا"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "أفانافيل (سبيدرا)",
      nameEn: "Avanafil",
      category: "urology",
      scientificClass: "مثبط PDE5 فائق السرعة لضعف الانتصاب",
      dosage: "100 ملغ (50-200 ملغ) قبل العلاقة بـ 15-30 دقيقة.",
      notes: "أسرع مثبطات PDE5 بدءاً للمفعول؛ ممنوع تماماً مع أدوية النيترات القلبية.",
      organs: ["urology", "heart"],
      bestForOrgans: ["urology"],
      interactionTags: ["pde5"],
      keywords: "انتصاب جنسية سريع سبيدرا"
    },
    {
      nameAr: "بيثانيكول (يوروكولين)",
      nameEn: "Bethanechol",
      category: "urology",
      scientificClass: "منبه كوليني لارتخاء المثانة",
      dosage: "10-50 ملغ 3-4 مرات يومياً قبل الأكل بساعة أو بعده بساعتين.",
      notes: "يحفز انقباض المثانة لعلاج احتباس البول غير الانسدادي بعد العمليات أو الولادة؛ ممنوع في الانسداد والربو.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "احتباس بول مثانة مرتخية تبول يوروكولين"
    },
    {
      nameAr: "كلوميفين سيترات (كلوميد)",
      nameEn: "Clomiphene Citrate",
      category: "urology",
      scientificClass: "محفز تبويض وخصوبة (SERM)",
      dosage: "50 ملغ يومياً لمدة 5 أيام تبدأ من اليوم 2-5 من الدورة الشهرية (بإشراف طبي).",
      notes: "لتنشيط التبويض وعلاج بعض حالات ضعف الخصوبة لدى الرجال والنساء؛ يراقب تعدد الأجنة بالسونار.",
      organs: ["urology", "endocrine"],
      bestForOrgans: ["urology", "endocrine"],
      interactionTags: [],
      keywords: "خصوبة تبويض حمل عقم تكيس مبايض كلوميد"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "ألبومين بشري وريدي 20% / 5% (مستشفيات)",
      nameEn: "Human Albumin",
      category: "nutrition",
      scientificClass: "بروتين بلازما منظم للضغط التناضحي",
      dosage: "حسب مستوى الألبومين والحالة السريرية بالتسريب الوريدي في المستشفى.",
      notes: "يُستخدم بعد بزل استسقاء تليف الكبد الكبير، وفي المتلازمة الكلوية الشديدة والصدمات.",
      organs: ["gi", "urology", "heart"],
      bestForOrgans: ["gi", "urology"],
      interactionTags: [],
      keywords: "استسقاء تليف كبد كلى وذمة مستشفى مغذي البومين"
    },
    {
      nameAr: "فيتامين E (توكوفيرول)",
      nameEn: "Vitamin E (Tocopherol)",
      category: "nutrition",
      scientificClass: "فيتامين مضاد أكسدة ذائب في الدهون",
      dosage: "400-800 وحدة دولية يومياً مع وجبة دهنية.",
      notes: "يُستعمل لدعم الكبد الدهني غير الكحولي وصحة الجلد والخصوبة؛ الجرعات العالية قد تزيد خطر النزف مع المميعات.",
      organs: ["gi", "skin", "urology"],
      bestForOrgans: ["gi", "skin"],
      interactionTags: [],
      keywords: "فيتامين هـ كبد دهني بشرة خصوبة مضاد اكسدة"
    },
    {
      nameAr: "ميو-إينوزيتول (أوفاسيتول / إينوفوليك)",
      nameEn: "Myo-Inositol",
      category: "nutrition",
      scientificClass: "مركب شبيه بالفيتامينات محسن لحساسية الأنسولين",
      dosage: "2000-4000 ملغ يومياً مقسمة على جرعتين (غالباً مع حمض الفوليك).",
      notes: "مفيد جداً لمتلازمة تكيس المبايض (PCOS) لتنظيم الدورة وتحسين التبويض ومقاومة الأنسولين.",
      organs: ["endocrine", "urology"],
      bestForOrgans: ["endocrine", "urology"],
      interactionTags: [],
      keywords: "تكيس مبايض مقاومة انسولين حمل تبويض اينوزيتول"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "بيميكروليموس كريم 1% (إيليديل)",
      nameEn: "Pimecrolimus 1% Cream",
      category: "derma",
      scientificClass: "معدّل مناعي موضعي خالٍ من الكورتيزون",
      dosage: "يدهن بطبقة رقيقة مرتين يومياً حتى زوال الأعراض.",
      notes: "مناسب جداً لإكزيما الوجه والرقبة والجفون وللأطفال دون أن يسبب ترقق الجلد.",
      organs: ["skin", "immune"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "اكزيما وجه اطفال بدون كورتيزون ايليديل"
    },
    {
      nameAr: "سلفاديازين الفضة كريم 1% (فلامازين)",
      nameEn: "Silver Sulfadiazine 1% Cream",
      category: "derma",
      scientificClass: "مضاد بكتيري موضعي لعلاج الحروق",
      dosage: "يدهن بطبقة 1-2 مم مرة إلى مرتين يومياً بعد تنظيف الحرق.",
      notes: "المرهم الأساسي لحروق الدرجة الثانية والثالثة؛ يُمنع على الوجه، وللمصابين بالتفوّل (G6PD) والحوامل.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: ["sulfonamide"],
      keywords: "حروق جلد بكتيريا التهاب فلامازين"
    },
    {
      nameAr: "فالاسيكلوفير (فالتريكس)",
      nameEn: "Valacyclovir",
      category: "derma",
      scientificClass: "مضاد فيروسات (طليعة الأسيكلوفير عالي الامتصاص)",
      dosage: "1000 ملغ 3 مرات يومياً لـ 7 أيام للحزام الناري، أو 500-2000 ملغ للهربس.",
      notes: "أسهل في الالتزام من أسيكلوفير لقلة عدد الجرعات؛ يجب الإكثار من شرب الماء لحماية الكلى.",
      organs: ["skin", "brain"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حزام ناري هربس فيروس جلد فالتريكس"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "أوستيكينوماب (ستيلارا)",
      nameEn: "Ustekinumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مثبط IL-12 و IL-23)",
      dosage: "45-90 ملغ تحت الجلد في الأسبوع 0 و4 ثم كل 12 أسبوعاً للصدفية، وكل 8 أسابيع لكرون.",
      notes: "يمتاز بتباعد جرعاته (كل شهرين أو ثلاثة) لعلاج الصدفية ومرض كرون والقولون التقرحي.",
      organs: ["immune", "skin", "gi"],
      bestForOrgans: ["skin", "gi"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي صدفية كرون قولون تقرحي ستيلارا"
    },
    {
      nameAr: "باريسيتينيب (أولوميانت)",
      nameEn: "Baricitinib",
      category: "immune",
      scientificClass: "مثبط إنزيمات JAK فموي",
      dosage: "2-4 ملغ قرص واحد مرة واحدة يومياً.",
      notes: "للتهاب المفاصل الروماتويدي والثعلبة البقعية الشديدة والإكزيما التأتبية؛ يفحص السل والدهون والجلطات.",
      organs: ["immune", "joints", "skin"],
      bestForOrgans: ["immune", "joints", "skin"],
      interactionTags: ["immunosuppressant"],
      keywords: "روماتويد ثعلبة اكزيما مناعة اولوميانت"
    },
    {
      nameAr: "فلودروكورتيزون (فلورينيف)",
      nameEn: "Fludrocortisone",
      category: "immune",
      scientificClass: "قشراني معدني (Mineralocorticoid)",
      dosage: "0.05 - 0.2 ملغ مرة واحدة يومياً.",
      notes: "أساسي في قصور الغدة الكظرية (مرض أديسون) وهبوط الضغط الانتصابي العصبي؛ يراقب البوتاسيوم والضغط.",
      organs: ["endocrine", "heart", "immune"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["corticosteroid"],
      keywords: "اديسون كظرية هبوط ضغط انتصابي فلورينيف"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "دوكسوفيلين (أنسومار)",
      nameEn: "Doxofylline",
      category: "respiratory",
      scientificClass: "موسع قصبات مشتق من الميثيل زانثين",
      dosage: "400 ملغ مرتين يومياً (أو مرة واحدة مساءً للحالات الخفيفة).",
      notes: "فعال في الربو وCOPD بأمان أعلى وتداخلات دوائية وآثار قلبية ومعدية أقل بكثير من ثيوفيلين.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو قصبات ضيق تنفس انسومار"
    },
    {
      nameAr: "أوميكليدينيوم + فيلانتيرول (أنورو إليبتا)",
      nameEn: "Umeclidinium / Vilanterol",
      category: "respiratory",
      scientificClass: "موسع قصبات مزدوج طويل المفعول (LAMA + LABA)",
      dosage: "استنشاق واحد مرة واحدة يومياً في نفس الموعد.",
      notes: "علاج صيانة يومي لمرض الانسداد الرئوي المزمن (COPD)؛ لا يُستخدم لنوبات ضيق النفس الطارئة.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "انسداد رئوي مدخنين قصبات بخاخ انورو"
    },
    {
      nameAr: "سلفات المغنيسيوم الوريدي (طوارئ)",
      nameEn: "Magnesium Sulfate IV",
      category: "respiratory",
      scientificClass: "موسع قصبات طوارئ ومثبت أغشية عصبية وقلبية",
      dosage: "2 غرام بالتسريب الوريدي خلال 20 دقيقة لطوارئ الربو الحاد المستعصي.",
      notes: "يُستخدم في المستشفيات لنوبات الربو المهددة للحياة، وتسمم الحمل (الإرجاج)، واضطراب النظم Torsades.",
      organs: ["lung", "heart", "brain"],
      bestForOrgans: ["lung", "heart"],
      interactionTags: [],
      keywords: "طوارئ ربو حاد تسمم حمل مستشفى مغنيسيوم"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "باراسيتامول + كوديين (سولبادين)",
      nameEn: "Paracetamol / Codeine",
      category: "pain",
      scientificClass: "مسكن مركب (خافض حرارة مع أفيوني خفيف)",
      dosage: "قرص إلى قرصين كل 6 ساعات عند اللزوم (لأقصر مدة ممكنة، بحد أقصى 8 أقراص/يوم).",
      notes: "لآلام الأسنان والصداع الشديد؛ يسبب إمساكاً ونعاساً، ويُمنع للأطفال دون 12 عاماً والمرضعات.",
      organs: ["brain", "ent", "joints"],
      bestForOrgans: ["brain", "ent"],
      interactionTags: ["opioid", "cns_depressant"],
      keywords: "مسكن اسنان صداع قوي سولبادين"
    },
    {
      nameAr: "أوكسيكودون (أوكسيكونتين)",
      nameEn: "Oxycodone",
      category: "pain",
      scientificClass: "مسكن أفيوني قوي (فوري وممتد المفعول)",
      dosage: "5-10 ملغ كل 4-6 ساعات للفوري، أو كل 12 ساعة للممتد حسب شدة الألم والتحمل.",
      notes: "لآلام ما بعد الجراحات الكبرى والكسور والأورام؛ يخضع للرقابة الدوائية ويُحذر من تثبيط التنفس.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["opioid", "cns_depressant"],
      keywords: "مسكن قوي اورام جراحة الم شديد اوكسيكونتين"
    },
    {
      nameAr: "تابينتادول (باليكسيا)",
      nameEn: "Tapentadol",
      category: "pain",
      scientificClass: "مسكن ألم مركزي مزدوج الآلية (أفيوني + نورأدرينالين)",
      dosage: "50-100 ملغ كل 4-6 ساعات للألم الحاد، أو 50-250 ملغ مرتين للممتد.",
      notes: "فعال لآلام الأعصاب الشديدة والظهر بأعراض هضمية أخف من ترامادول ومورفين؛ يتداخل سيروتونينياً.",
      organs: ["brain", "joints"],
      bestForOrgans: ["joints", "brain"],
      interactionTags: ["opioid", "serotonergic", "cns_depressant"],
      keywords: "مسكن اعصاب ظهر قوي باليكسيا"
    }
  );
}