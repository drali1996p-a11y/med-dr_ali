// drugs-5.js — الدفعة الخامسة الموسعة لجميع أقسام الدليل الدوائي الشامل

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "ليفوفلوكساسين (تافانيك)",
      nameEn: "Levofloxacin",
      category: "ent",
      scientificClass: "مضاد حيوي فلوروكوينولون تنفسي",
      dosage: "500-750 ملغ مرة واحدة يومياً لمدة 5-10 أيام.",
      notes: "لالتهاب الجيوب الأنفية الحاد والالتهاب الرئوي؛ يراقب ألم الأوتار ويفصل عن الكالسيوم والحديد.",
      organs: ["ent", "lung", "urology"],
      bestForOrgans: ["ent", "lung"],
      interactionTags: ["fluoroquinolone", "qt_prolonging"],
      keywords: "جيوب التهاب رئة مسالك تافانيك مضاد"
    },
    {
      nameAr: "لوراتادين + سودوإيفيدرين (كلارينيز)",
      nameEn: "Loratadine / Pseudoephedrine",
      category: "ent",
      scientificClass: "مضاد هيستامين مع مزيل احتقان فموي",
      dosage: "قرص واحد كل 12 ساعة.",
      notes: "يخفف احتقان الأنف والجيوب والرشح؛ يُحذر منه لمرضى ارتفاع الضغط والقلب والغدة الدرقية.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "احتقان رشح حساسية زكام كلارينيز"
    },
    {
      nameAr: "كلوتريمازول نقط أذنية",
      nameEn: "Clotrimazole Ear Drops",
      category: "ent",
      scientificClass: "مضاد فطريات موضعي للأذن",
      dosage: "3-4 نقاط في الأذن المصابة 2-3 مرات يومياً لمدة 10-14 يوماً.",
      notes: "مخصص لفطريات الأذن الخارجية؛ تُجفف الأذن جيداً قبل التقطير.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "فطريات اذن حكة قطرة"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "أوكسكاربازيبين (تريليبتال)",
      nameEn: "Oxcarbazepine",
      category: "neuro",
      scientificClass: "مضاد صرع وألم العصب الخامس",
      dosage: "300 ملغ مرتين يومياً وتزاد تدريجياً حتى 600-1200 ملغ/يوم.",
      notes: "مشابه لكاربامازيبين لكن بتداخلات دوائية أقل؛ قد يسبب انخفاض الصوديوم بالدم.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic"],
      keywords: "صرع عصب خامس تشنج تريليبتال"
    },
    {
      nameAr: "دونيبيزيل (أريسبت)",
      nameEn: "Donepezil",
      category: "neuro",
      scientificClass: "مثبط أستيل كولين إستيراز للزهايمر",
      dosage: "5 ملغ مرة واحدة مساءً، وترفع إلى 10 ملغ بعد 4-6 أسابيع.",
      notes: "يحسن التركيز والذاكرة في الخرف الخفيف إلى المتوسط؛ قد يبطئ ضربات القلب.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "زهايمر ذاكرة خرف اريسبت"
    },
    {
      nameAr: "سيتيكولين (سومازينا)",
      nameEn: "Citicoline",
      category: "neuro",
      scientificClass: "داعم عصبي ومحسن لتروية ووظائف الدماغ",
      dosage: "500-1000 ملغ يومياً فموياً أو حقناً حسب الحالة.",
      notes: "يستخدم كعامل مساعد بعد الجلطات الدماغية وإصابات الرأس واضطرابات الذاكرة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "جلطة دماغ ذاكرة اعصاب سومازينا"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "رابيبرازول (باريت)",
      nameEn: "Rabeprazole",
      category: "internal",
      scientificClass: "مثبط مضخة البروتون (PPI)",
      dosage: "20 ملغ مرة واحدة صباحاً قبل الأكل بـ 30 دقيقة.",
      notes: "سريع المفعول لحموضة المعدة والارتجاع المريئي وقرحة الاثني عشر.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "معدة حموضة ارتجاع قرحة باريت"
    },
    {
      nameAr: "ميسالازين (بنتاسا / أساكول)",
      nameEn: "Mesalazine (5-ASA)",
      category: "internal",
      scientificClass: "مضاد التهاب معوي موضعي",
      dosage: "2-4 غرام يومياً مقسمة أو مرة واحدة حسب الشكل الصيدلاني.",
      notes: "العلاج الأساسي لالتهاب القولون التقرحي؛ تتوفر منه أقراص وتحاميل وحقن شرجية.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "قولون تقرحي كرون امعاء بنتاسا"
    },
    {
      nameAr: "ميتوكلوبراميد (بريمبران / بلاسيل)",
      nameEn: "Metoclopramide",
      category: "internal",
      scientificClass: "منظم حركة المعدة ومضاد غثيان وتقيؤ",
      dosage: "10 ملغ قبل الأكل بـ 30 دقيقة حتى 3 مرات يومياً (بحد أقصى 5 أيام).",
      notes: "لتفريغ المعدة والغثيان؛ الاستخدام المطول قد يسبب تشنجات عضلية لا إرادية.",
      organs: ["gi", "brain"],
      bestForOrgans: ["gi"],
      interactionTags: ["cns_depressant", "serotonergic"],
      keywords: "غثيان تقيؤ ترجيع معدة بلاسيل بريمبران"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "دابيغاتران (براداكسا)",
      nameEn: "Dabigatran",
      category: "cardio",
      scientificClass: "مضاد تخثر فموي مباشر (مثبط الثرومبين)",
      dosage: "150 ملغ مرتين يومياً (أو 110 ملغ مرتين لكبار السن).",
      notes: "للوقاية من جلطات الرجفان الأذيني؛ لا تُفتح الكبسولة أبداً وتُحفظ في عبوتها الأصلية.",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "مميع جلطة تخثر رجفان براداكسا"
    },
    {
      nameAr: "تيكاجريلور (بريلينتا)",
      nameEn: "Ticagrelor",
      category: "cardio",
      scientificClass: "مضاد صفائح دموية قوي (P2Y12)",
      dosage: "90 ملغ مرتين يومياً مع جرعة أسبرين 75-100 ملغ يومياً.",
      notes: "بعد القسطرة والجلطة القلبية الحادة؛ قد يسبب ضيق نفس عابر.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["antiplatelet"],
      keywords: "قسطرة دعامة جلطة قلب بريلينتا"
    },
    {
      nameAr: "تريميتازيدين (فاستاريل MR)",
      nameEn: "Trimetazidine",
      category: "cardio",
      scientificClass: "محسن استقلاب عضلة القلب ضد نقص التروية",
      dosage: "35 ملغ مرتين يومياً مع الوجبات (أو 80 ملغ مرة واحدة).",
      notes: "علاج داعم للذبحة الصدرية المستقرة؛ ممنوع تماماً لمرضى باركنسون والرعاش.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "ذبحة قلب تروية فاستاريل"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "فيلداغليبتين (غالفس)",
      nameEn: "Vildagliptin",
      category: "diabetes",
      scientificClass: "مثبط DPP-4 خافض للسكر",
      dosage: "50 ملغ مرتين يومياً (أو مرة واحدة عند مشاركته مع السلفونيل يوريا).",
      notes: "يضبط السكر دون زيادة وزن؛ يُفحص إنزيم الكبد قبل البدء وخلال السنة الأولى.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري بنكرياس غالفس"
    },
    {
      nameAr: "ليراغلوتايد (فيكتوزا / ساكسيندا)",
      nameEn: "Liraglutide",
      category: "diabetes",
      scientificClass: "ناهض مستقبلات GLP-1 يومي",
      dosage: "0.6 ملغ تحت الجلد يومياً وتزاد أسبوعياً إلى 1.2-1.8 ملغ (أو 3 ملغ للوزن).",
      notes: "يحمي القلب ويساعد في إنقاص الوزن مع ضبط السكري؛ قد يسبب غثياناً بالبداية.",
      organs: ["endocrine", "heart", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري تنحيف وزن فيكتوزا ساكسيندا"
    },
    {
      nameAr: "أنسولين أسبارت (نوفورابيد)",
      nameEn: "Insulin Aspart",
      category: "diabetes",
      scientificClass: "أنسولين فائق السرعة مع الوجبات",
      dosage: "يُحقن تحت الجلد قبل الوجبة مباشرة بـ 5-10 دقائق حسب الوحدات المقررة.",
      notes: "يغطي ارتفاع السكر بعد الطعام؛ لا يُؤخذ عند تفويت الوجبة لتجنب هبوط السكر.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين سكري سريع قلم نوفورابيد"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "تيلميسارتان (ميكارديس)",
      nameEn: "Telmisartan",
      category: "pressure",
      scientificClass: "حاصر مستقبلات الأنجيوتنسين (ARB) طويل المفعول",
      dosage: "40-80 ملغ مرة واحدة يومياً.",
      notes: "يغطي ضغط الدم 24 ساعة كاملة ويحمي القلب والأوعية؛ ممنوع في الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["arb"],
      keywords: "ضغط قلب اوعية ميكارديس"
    },
    {
      nameAr: "نيبيفولول (نيبيلت)",
      nameEn: "Nebivolol",
      category: "pressure",
      scientificClass: "حاصر بيتا انتقائي موسع للأوعية",
      dosage: "5 ملغ مرة واحدة يومياً (2.5 ملغ لكبار السن).",
      notes: "يخفض الضغط والنبض بآثار جانبية أقل على القدرة الجنسية والتمثيل الغذائي.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["beta_blocker"],
      keywords: "ضغط قلب نبض خفقان نيبيلت"
    },
    {
      nameAr: "دوكسازوسين (كاردورا)",
      nameEn: "Doxazosin",
      category: "pressure",
      scientificClass: "حاصر مستقبلات ألفا 1 خافض للضغط",
      dosage: "1 ملغ قبل النوم مبدئياً وتزاد تدريجياً حتى 4-8 ملغ/يوم.",
      notes: "مفيد جداً لمرضى الضغط المصابين بتضخم البروستات الحميد؛ يؤخذ مساءً لتجنب الدوخة.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: [],
      keywords: "ضغط بروستات تبول كاردورا"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "فلوكستين (بروزاك)",
      nameEn: "Fluoxetine",
      category: "psych",
      scientificClass: "مثبط استرداد السيروتونين الانتقائي (SSRI)",
      dosage: "20 ملغ صباحاً يومياً (وقد ترفع إلى 40-60 ملغ للوسواس القهري).",
      notes: "منشط نسبياً لذا يؤخذ صباحاً؛ عمره النصفي طويل وله تداخلات عبر إنزيمات الكبد.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["ssri", "serotonergic"],
      keywords: "اكتئاب وسواس قلق بروزاك"
    },
    {
      nameAr: "كويتيابين (سيروكويل)",
      nameEn: "Quetiapine",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي ومثبت مزاج",
      dosage: "25-100 ملغ مساءً للقلق والأرق، و300-800 ملغ للذهان وثنائي القطب.",
      notes: "يسبب نعاساً وهبوط ضغط انتصابي وزيادة وزن؛ يُراقب السكر والدهون.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "ذهان ثنائي القطب ارق قلق سيروكويل"
    },
    {
      nameAr: "ألبرازولام (زاناكس)",
      nameEn: "Alprazolam",
      category: "psych",
      scientificClass: "بنزوديازيبين مضاد قلق ونوبات هلع",
      dosage: "0.25 - 0.5 ملغ 2-3 مرات يومياً لأقصر فترة ممكنة.",
      notes: "سريع المفعول لنوبات الهلع الحادة؛ يسبب تعوداً واعتماداً ولا يُصرف إلا بوصفة مقيدة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "هلع قلق توتر نوم زاناكس"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "كولشيسين (كولشيسين)",
      nameEn: "Colchicine",
      category: "joints",
      scientificClass: "مضاد التهاب خاص بنوبات النقرس الحادة",
      dosage: "1 ملغ ثم 0.5 ملغ بعد ساعة في النوبة الحادة، أو 0.5 ملغ يومياً للوقاية.",
      notes: "فعال أيضاً لحمى البحر المتوسط والتهاب التامور؛ الإسهال أول علامة لزيادة الجرعة.",
      organs: ["joints", "immune", "heart"],
      bestForOrgans: ["joints"],
      interactionTags: ["qt_prolonging"],
      keywords: "نقرس مفاصل حرارة بحر متوسط كولشيسين"
    },
    {
      nameAr: "فيبوكسوستات (أدينوريك / فيبوريك)",
      nameEn: "Febuxostat",
      category: "joints",
      scientificClass: "مثبط أكسيداز الزانثين لخفض حمض اليوريك",
      dosage: "40-80 ملغ مرة واحدة يومياً.",
      notes: "بديل قوي لألوبيورينول عند التحسس أو القصور الكلوي؛ الحذر لمرضى القلب والأوعية.",
      organs: ["joints", "urology"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "نقرس يوريك مفاصل ادينوريك فيبوريك"
    },
    {
      nameAr: "باكلوفين (ليوريسال)",
      nameEn: "Baclofen",
      category: "joints",
      scientificClass: "مرخي عضلات مركزي (ناهض GABA-B)",
      dosage: "5 ملغ 3 مرات يومياً وتزاد تدريجياً حتى 10-20 ملغ 3 مرات.",
      notes: "لتشنجات العضلات العصبية وإصابات العمود الفقري؛ لا يوقف فجأة أبداً.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant"],
      keywords: "تشنج عضلات عمود فقري شد ليوريسال"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "فيناستيرايد (بروسكار)",
      nameEn: "Finasteride",
      category: "urology",
      scientificClass: "مثبط إنزيم 5-ألفا ريدكتاز للبروستات",
      dosage: "5 ملغ مرة واحدة يومياً للبروستات (و1 ملغ للصلع الوراثي).",
      notes: "يقلص حجم البروستات خلال 3-6 أشهر؛ ممنوع لمس الأقراص المكسورة من قبل الحوامل.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "بروستات تضخم تبول بروسكار"
    },
    {
      nameAr: "ميرابيغرون (بيتميغا)",
      nameEn: "Mirabegron",
      category: "urology",
      scientificClass: "ناهض مستقبلات بيتا 3 لفرط نشاط المثانة",
      dosage: "25-50 ملغ مرة واحدة يومياً.",
      notes: "يرخي عضلة المثانة دون التسبب بجفاف الفم أو الإمساك؛ يراقب ضغط الدم المرتفع.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مثانة تبول الحاح سلس بيتميغا"
    },
    {
      nameAr: "فوسفوميسين (مونوريل)",
      nameEn: "Fosfomycin",
      category: "urology",
      scientificClass: "مضاد حيوي أحادي الجرعة لالتهاب المثانة",
      dosage: "كيس واحد (3 غرام) مذاب في نصف كوب ماء، جرعة واحدة قبل النوم بعد تفريغ المثانة.",
      notes: "ممتاز للالتهابات البولية البسيطة لدى النساء وآمن نسبياً في الحمل.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "التهاب بول مثانة حرقة مونوريل"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "حمض الفوليك (فوليك أسيد)",
      nameEn: "Folic Acid",
      category: "nutrition",
      scientificClass: "فيتامين B9 لتكوين الدم والحمل",
      dosage: "400-800 ميكروغرام للحمل، أو 5 ملغ يومياً لفقر الدم ومع ميثوتريكسات.",
      notes: "يقي الجنين من تشوهات الأنبوب العصبي؛ يجب فحص B12 حتى لا يخفي نقصه.",
      organs: ["gi", "brain", "immune"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "حمل دم انيميا فوليك فيتامين"
    },
    {
      nameAr: "أوميغا 3 (أومكور)",
      nameEn: "Omega-3 Fatty Acids",
      category: "nutrition",
      scientificClass: "أحماض دهنية أساسية خافضة للثلاثي غليسريد",
      dosage: "1000-4000 ملغ يومياً مع الوجبات.",
      notes: "يخفض الدهون الثلاثية ويدعم صحة القلب والمفاصل؛ الحذر بجرعات عالية مع المميعات.",
      organs: ["heart", "endocrine", "joints"],
      bestForOrgans: ["heart", "endocrine"],
      interactionTags: [],
      keywords: "دهون ثلاثية قلب مفاصل اوميغا3"
    },
    {
      nameAr: "زنك (سلفات / غلوكونات الزنك)",
      nameEn: "Zinc",
      category: "nutrition",
      scientificClass: "معدن أساسي للمناعة والجلد والالتئام",
      dosage: "15-50 ملغ يومياً بعد الأكل (أو 20 ملغ للأطفال في الإسهال لـ 10-14 يوماً).",
      notes: "يؤخذ بعد الأكل لتجنب الغثيان؛ يفصل عن المضادات الحيوية مثل سيبروفلوكساسين بساعتين.",
      organs: ["immune", "skin", "gi"],
      bestForOrgans: ["immune", "skin"],
      interactionTags: [],
      keywords: "مناعة شعر جلد اسهال زنك"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "تريتينوين كريم (أكرتين)",
      nameEn: "Tretinoin Cream",
      category: "derma",
      scientificClass: "ريتينويد موضعي لحب الشباب وتجديد البشرة",
      dosage: "كمية بحجم حبة البازلاء تُدهن مساءً على جلد جاف تماماً.",
      notes: "يُستخدم ليلاً مع واقي شمس نهاراً؛ ممنوع أثناء الحمل ويجنب محيط العين والفم.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حب شباب تقشير بشرة اكرتين"
    },
    {
      nameAr: "كالسيبوتريول + بيتاميثازون (دايفوبيت)",
      nameEn: "Calcipotriol / Betamethasone",
      category: "derma",
      scientificClass: "مشتق فيتامين D مع كورتيزون موضعي للصدفية",
      dosage: "يدهن مرة واحدة يومياً على لويحات الصدفية لمدة 4 أسابيع.",
      notes: "العلاج الموضعي الأشهر للصدفية؛ يُتجنب وضعه على الوجه أو ثنايا الجلد.",
      organs: ["skin", "immune"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "صدفية قشور جلد دايفوبيت"
    },
    {
      nameAr: "بيرميثرين كريم 5% (إيليميت)",
      nameEn: "Permethrin 5% Cream",
      category: "derma",
      scientificClass: "مبيد طفيليات جلدي للجرب",
      dosage: "يدهن كامل الجسم من الرقبة للقدمين ليلاً ويُغسل بعد 8-14 ساعة (ويُعاد بعد أسبوع).",
      notes: "الخط الأول لعلاج الجرب؛ يجب معالجة المخالطين وغسل المفروشات بالماء الساخن.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "جرب حكة طفيليات جلد كريم"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "ميكوفينولات موفيتيل (سيلسيبت)",
      nameEn: "Mycophenolate Mofetil",
      category: "immune",
      scientificClass: "مثبط مناعي انتقائي للخلايا اللمفاوية",
      dosage: "500-1500 ملغ مرتين يومياً حسب الحالة (الذئبة أو زراعة الأعضاء).",
      notes: "ممنوع تماماً أثناء الحمل لتسببه بتشوهات خطيرة؛ يراقب تعداد الدم ويفصل عن مضادات الحموضة.",
      organs: ["immune", "urology"],
      bestForOrgans: ["immune"],
      interactionTags: ["immunosuppressant"],
      keywords: "ذئبة مناعة زراعة كلى سيلسيبت"
    },
    {
      nameAr: "سلفاسالازين (سالازوبيرين)",
      nameEn: "Sulfasalazine",
      category: "immune",
      scientificClass: "مضاد التهاب ومعدّل مناعي (DMARD)",
      dosage: "500 ملغ يومياً وتزاد تدريجياً إلى 1000 ملغ مرتين يومياً بعد الأكل.",
      notes: "للتهاب المفاصل الروماتويدي والقولون التقرحي؛ يصبغ البول والعدسات اللاصقة باللون البرتقالي.",
      organs: ["immune", "joints", "gi"],
      bestForOrgans: ["joints", "gi"],
      interactionTags: [],
      keywords: "روماتويد قولون تقرحي مفاصل سالازوبيرين"
    },
    {
      nameAr: "تاكروليمس (بروغراف / بروتوبيك)",
      nameEn: "Tacrolimus",
      category: "immune",
      scientificClass: "مثبط الكالسينيورين (منظم ومثبط مناعي)",
      dosage: "فموياً حسب تركيز الدم للزراعة، أو مرهم موضعي مرتين يومياً للإكزيما.",
      notes: "المرهم آمن للوجه وثنايا الجلد في الإكزيما؛ الفموي يتطلب مراقبة الكلى والضغط ومستواه بالدم.",
      organs: ["immune", "skin", "urology"],
      bestForOrgans: ["immune", "skin"],
      interactionTags: ["immunosuppressant"],
      keywords: "اكزيما زراعة اعضاء مناعة بروتوبيك بروغراف"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "تيوتروبيوم بخاخ (سبيريفا)",
      nameEn: "Tiotropium",
      category: "respiratory",
      scientificClass: "موسع قصبات طويل المفعول (LAMA)",
      dosage: "استنشاق واحد مرة واحدة يومياً في نفس الموعد.",
      notes: "أساسي لمرضى الانسداد الرئوي المزمن (COPD) والربو؛ كبسولته للاستنشاق فقط لا للبلع.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "انسداد رئوي ربو قصبات بخاخ سبيريفا"
    },
    {
      nameAr: "برومهيكسين (بيسولفون)",
      nameEn: "Bromhexine",
      category: "respiratory",
      scientificClass: "مذيب ومقشع للبلغم",
      dosage: "8 ملغ 3 مرات يومياً بعد الأكل.",
      notes: "يرقق المخاط السميك ويسهل طرده في التهاب القصبات؛ ينصح بشرب الماء جيداً.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "بلغم كحة سعال قصبات بيسولفون"
    },
    {
      nameAr: "ديكستروميثورفان",
      nameEn: "Dextromethorphan",
      category: "respiratory",
      scientificClass: "مثبط مركزي للسعال الجاف",
      dosage: "10-20 ملغ كل 4-6 ساعات (بحد أقصى 120 ملغ/يوم).",
      notes: "للسعال الجاف غير المصحوب ببلغم فقط؛ يتداخل مع مضادات الاكتئاب (خطر السيروتونين).",
      organs: ["lung", "brain"],
      bestForOrgans: ["lung"],
      interactionTags: ["serotonergic", "cns_depressant"],
      keywords: "سعال جاف كحة ناشفة شراب"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "ميلوكسيكام (موبيك)",
      nameEn: "Meloxicam",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (انتقائي نسبياً COX-2)",
      dosage: "7.5 - 15 ملغ مرة واحدة يومياً بعد الطعام.",
      notes: "مناسب لكبار السن وآلام المفاصل المزمنة بجرعة يومية واحدة؛ يراقب الضغط والكلى.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن مفاصل ظهر التهاب موبيك"
    },
    {
      nameAr: "لورنوكسيكام (زيفو)",
      nameEn: "Lornoxicam",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي سريع المفعول",
      dosage: "4-8 ملغ مرتين يومياً قبل الأكل (الحد الأقصى 16 ملغ/يوم).",
      notes: "سريع الامتصاص لتسكين آلام الأسنان والظهر والمفاصل الحادة.",
      organs: ["joints", "ent"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن الم اسنان ظهر مفاصل زيفو"
    },
    {
      nameAr: "باراسيتامول + أورفينادرين (ميوجيسيك / نورجيسيك)",
      nameEn: "Paracetamol / Orphenadrine",
      category: "pain",
      scientificClass: "مسكن ألم مع مرخي عضلات",
      dosage: "قرص إلى قرصين 3 مرات يومياً بعد الطعام.",
      notes: "لتشنجات الرقبة والظهر والشد العضلي؛ قد يسبب نعاساً وجفافاً في الفم.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant"],
      keywords: "شد عضلي تشنج رقبة ظهر مسكن ميوجيسيك نورجيسيك"
    }
  );
}
