// drugs-3.js — إضافات موسعة لجميع أقسام الدليل الدوائي الشامل

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "سيفيكسيم (سوبراكس)",
      nameEn: "Cefixime",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الثالث)",
      dosage: "400 ملغ مرة واحدة يومياً، أو 200 ملغ كل 12 ساعة لمدة 7 أيام.",
      notes: "فعال في التهاب اللوزتين والجيوب الأنفية والتهابات المسالك؛ آمن نسبياً في الحمل.",
      organs: ["ent", "lung", "urology"],
      bestForOrgans: ["ent", "urology"],
      interactionTags: ["cephalosporin"],
      keywords: "لوز جيوب اذن حنجرة سوبراكس مضاد التهاب"
    },
    {
      nameAr: "أوكسي ميتازولين بخاخ أنفي (أوتريفين)",
      nameEn: "Oxymetazoline Nasal Spray",
      category: "ent",
      scientificClass: "مزيل احتقان أنفي موضعي",
      dosage: "بخة إلى بختين في كل فتحة أنف كل 12 ساعة لمدة لا تتجاوز 3-5 أيام.",
      notes: "يفتح انسداد الأنف سريعاً؛ الاستعمال لأكثر من 5 أيام يسبب احتقاناً ارتدادياً.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "احتقان انف انسداد زكام بخاخ اوتريفين"
    },
    {
      nameAr: "سيتيريزين (زيرتك)",
      nameEn: "Cetirizine",
      category: "ent",
      scientificClass: "مضاد هيستامين (الجيل الثاني)",
      dosage: "10 ملغ مرة واحدة يومياً (يفضل مساءً).",
      notes: "لحساسية الأنف والجيوب والشرى الجلدي؛ قد يسبب نعاساً خفيفاً لدى البعض.",
      organs: ["ent", "skin", "immune"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: ["cns_depressant"],
      keywords: "حساسية عطاس رشح حكة زيرتك"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "فالبروات الصوديوم (ديباكين)",
      nameEn: "Sodium Valproate",
      category: "neuro",
      scientificClass: "مضاد صرع ومثبت مزاج",
      dosage: "500-1500 ملغ يومياً مقسمة على جرعتين حسب الاستجابة.",
      notes: "ممنوع تماماً أثناء الحمل لتسببه بتشوهات خلقية؛ يتطلب مراقبة وظائف الكبد.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic"],
      keywords: "صرع تشنج ديباكين شقيقة اعصاب"
    },
    {
      nameAr: "غابابنتين (نيورونتين)",
      nameEn: "Gabapentin",
      category: "neuro",
      scientificClass: "مسكن آلام الأعصاب ومضاد اختلاجات",
      dosage: "300 ملغ يومياً وتزاد تدريجياً حتى 300-600 ملغ 3 مرات يومياً.",
      notes: "لآلام الأعصاب المحيطية والهربس النطاقي؛ تُعدّل الجرعة في القصور الكلوي.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "اعصاب تنميل حرقان نيورونتين عرق النسا"
    },
    {
      nameAr: "توبيرامات (توباماكس)",
      nameEn: "Topiramate",
      category: "neuro",
      scientificClass: "مضاد صرع ووقاية من الشقيقة",
      dosage: "25 ملغ مساءً وتزاد تدريجياً إلى 50-100 ملغ يومياً.",
      notes: "للوقاية من الصداع النصفي والصرع؛ يجب الإكثار من شرب الماء لتجنب حصى الكلى.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic"],
      keywords: "شقيقة صداع نصفي صرع توباماكس"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "إيزوميبرازول (نيكسيوم)",
      nameEn: "Esomeprazole",
      category: "internal",
      scientificClass: "مثبط مضخة البروتون (PPI)",
      dosage: "20-40 ملغ مرة واحدة يومياً قبل الإفطار بـ 30 دقيقة.",
      notes: "للارتجاع المريئي وقرحة المعدة وجرثومة المعدة؛ يتداخل مع كلوبيدوغريل.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: ["omeprazole"],
      keywords: "معدة حموضة ارتجاع قرحة نيكسيوم"
    },
    {
      nameAr: "أوندانسيترون (زوفران)",
      nameEn: "Ondansetron",
      category: "internal",
      scientificClass: "مضاد غثيان وتقيؤ (مضاد 5-HT3)",
      dosage: "4-8 ملغ كل 8-12 ساعة عند اللزوم.",
      notes: "قوي جداً للغثيان والتقيؤ؛ يجب الحذر عند مرضى إطالة فترة QT القلبية.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: ["qt_prolonging", "serotonergic"],
      keywords: "غثيان تقيؤ استفراغ زوفران معدة"
    },
    {
      nameAr: "أورسوديوكسيكوليك أسيد (أورسوفالك)",
      nameEn: "Ursodeoxycholic Acid",
      category: "internal",
      scientificClass: "حمض صفراوي واقٍ للكبد ومذيب لحصى المرارة",
      dosage: "250-500 ملغ مرتين يومياً مع الطعام (حسب الوزن).",
      notes: "لأمراض الكبد الركودية وإذابة حصى المرارة الكوليسترولية الصغيرة.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "كبد مرارة حصى صفراء اورسوفالك"
    },
    {
      nameAr: "ريفاكسيمين (زيفاكسان)",
      nameEn: "Rifaximin",
      category: "internal",
      scientificClass: "مضاد حيوي معوي غير ممتص",
      dosage: "550 ملغ مرتين يومياً للكبد، أو 200 ملغ 3 مرات لإسهال المسافرين.",
      notes: "يعمل موضعياً داخل الأمعاء؛ فعال للاعتلال الدماغي الكبدي والقولون الإسهالي.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "امعاء اسهال قولون كبد امونيا"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "أملوديبين (نورفاسك)",
      nameEn: "Amlodipine",
      category: "cardio",
      scientificClass: "حاصر قنوات الكالسيوم (CCB)",
      dosage: "5-10 ملغ مرة واحدة يومياً.",
      notes: "يعالج الذبحة الصدرية وارتفاع الضغط؛ قد يسبب تورماً في الكاحلين.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["ccb"],
      keywords: "قلب شرايين ضغط ذبحة نورفاسك"
    },
    {
      nameAr: "أبيكسابان (إليكويس)",
      nameEn: "Apixaban",
      category: "cardio",
      scientificClass: "مضاد تخثر فموي مباشر (DOAC)",
      dosage: "5 ملغ مرتين يومياً (أو 2.5 ملغ مرتين حسب العمر والوزن والكلى).",
      notes: "للوقاية من الجلطات والرجفان الأذيني؛ لا يحتاج تحليل INR ومخاطر نزيفه المعوي أقل.",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "مميع جلطة تخثر رجفان اليكويس"
    },
    {
      nameAr: "روسوفاستاتين (كريستور)",
      nameEn: "Rosuvastatin",
      category: "cardio",
      scientificClass: "ستاتين عالي الفعالية لخفض الدهون",
      dosage: "5-40 ملغ مرة واحدة يومياً في أي وقت.",
      notes: "يخفض الكوليسترول الضار LDL والدهون الثلاثية؛ يراجع الطبيب عند ألم عضلي شديد.",
      organs: ["heart", "endocrine"],
      bestForOrgans: ["endocrine", "heart"],
      interactionTags: ["statin"],
      keywords: "كوليسترول دهون شرايين قلب كريستور"
    },
    {
      nameAr: "ديجوكسين (لانوكسين)",
      nameEn: "Digoxin",
      category: "cardio",
      scientificClass: "جليكوسيد قلبي مقوٍ لعضلة القلب",
      dosage: "0.125 - 0.25 ملغ مرة واحدة يومياً.",
      notes: "لفشل القلب والرجفان الأذيني؛ هامشه العلاجي ضيق ويتطلب مراقبة البوتاسيوم والكلى.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "عجز قلب نبض رجفان لانوكسين"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "إمباغليفلوزين (جاردينس)",
      nameEn: "Empagliflozin",
      category: "diabetes",
      scientificClass: "مثبط SGLT2 للسكري وحماية القلب والكلى",
      dosage: "10-25 ملغ مرة واحدة صباحاً.",
      notes: "يطرح السكر بالبول ويحمي القلب والكلى؛ يشرب الماء جيداً وقد يزيد الفطريات البولية.",
      organs: ["endocrine", "heart", "urology"],
      bestForOrgans: ["endocrine", "heart"],
      interactionTags: ["sglt2"],
      keywords: "سكري قلب كلى جاردينس"
    },
    {
      nameAr: "سيتاغليبتين (جانوفيا)",
      nameEn: "Sitagliptin",
      category: "diabetes",
      scientificClass: "مثبط DPP-4 خافض للسكر",
      dosage: "100 ملغ مرة واحدة يومياً (تُخفّض في القصور الكلوي).",
      notes: "لا يسبب زيادة في الوزن ونادراً ما يسبب هبوط السكر بمفرده.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري بنكرياس جانوفيا"
    },
    {
      nameAr: "غليكلازيد ممتد المفعول (دياميكرون MR)",
      nameEn: "Gliclazide MR",
      category: "diabetes",
      scientificClass: "سلفونيل يوريا محفز لإفراز الأنسولين",
      dosage: "30-120 ملغ مرة واحدة يومياً مع وجبة الإفطار.",
      notes: "أقل تسبباً بهبوط السكر مقارنة بغليبنكلاميد؛ يجب تناوله مع الأكل.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sulfonylurea"],
      keywords: "سكري انسولين دياميكرون"
    },
    {
      nameAr: "سيماغلوتايد (أوزيمبك)",
      nameEn: "Semaglutide",
      category: "diabetes",
      scientificClass: "ناهض مستقبلات GLP-1",
      dosage: "0.25 ملغ تحت الجلد أسبوعياً لـ 4 أسابيع ثم ترفع إلى 0.5-1 ملغ أسبوعياً.",
      notes: "ينظم السكري ويساعد على إنقاص الوزن؛ قد يسبب غثياناً في البداية.",
      organs: ["endocrine", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري تنحيف وزن اوزيمبك ابرة"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "فالسارتان (ديوفان)",
      nameEn: "Valsartan",
      category: "pressure",
      scientificClass: "حاصر مستقبلات الأنجيوتنسين (ARB)",
      dosage: "80-160 ملغ مرة واحدة يومياً (وحتى 320 ملغ).",
      notes: "يحمي الكلى والقلب ولا يسبب سعالاً جافاً؛ ممنوع في الحمل ويراقب البوتاسيوم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["arb"],
      keywords: "ضغط قلب كلى ديوفان"
    },
    {
      nameAr: "بيريندوبريل (كوفرسيل)",
      nameEn: "Perindopril",
      category: "pressure",
      scientificClass: "مثبط الإنزيم المحول للأنجيوتنسين (ACEi)",
      dosage: "5-10 ملغ مرة واحدة صباحاً.",
      notes: "فعال للضغط وفشل القلب؛ قد يسبب سعالاً جافاً وممنوع تماماً أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["ace_inhibitor"],
      keywords: "ضغط قلب كحة كوفرسيل"
    },
    {
      nameAr: "إنداباميد (ناتريليكس SR)",
      nameEn: "Indapamide",
      category: "pressure",
      scientificClass: "مدر بول شبيه بالثيازيد",
      dosage: "1.5 ملغ (ممتد المفعول) مرة واحدة صباحاً.",
      notes: "خيار ممتاز لمرضى الضغط كبار السن؛ يراقب الصوديوم والبوتاسيوم في الدم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["diuretic"],
      keywords: "ضغط مدر بول ناتريليكس"
    },
    {
      nameAr: "ميثيل دوبا (ألدوميت)",
      nameEn: "Methyldopa",
      category: "pressure",
      scientificClass: "خافض ضغط مركزي (آمن للحامل)",
      dosage: "250 ملغ مرتين إلى 3 مرات يومياً وتعدل حسب القراءات.",
      notes: "الخط الأول الآمن لعلاج ارتفاع ضغط الدم أثناء الحمل.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: ["cns_depressant"],
      keywords: "ضغط حمل تسمم حمل الدوميت"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "سيرترالين (زولوفت)",
      nameEn: "Sertraline",
      category: "psych",
      scientificClass: "مثبط استرداد السيروتونين الانتقائي (SSRI)",
      dosage: "50 ملغ مرة واحدة يومياً وتزاد تدريجياً حتى 200 ملغ.",
      notes: "للاكتئاب والوسواس والهلع؛ آمن نسبياً لمرضى القلب، ويظهر أثره بعد 2-4 أسابيع.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["ssri", "serotonergic"],
      keywords: "اكتئاب قلق وسواس هلع زولوفت"
    },
    {
      nameAr: "فينلافاكسين (إيفكسور XR)",
      nameEn: "Venlafaxine",
      category: "psych",
      scientificClass: "مثبط استرداد السيروتونين والنورأدرينالين (SNRI)",
      dosage: "75 ملغ مرة واحدة يومياً مع الطعام وتزاد حسب الحاجة.",
      notes: "للاكتئاب والقلق العام؛ يراقب ضغط الدم بالجرعات العالية ولا يوقف فجأة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["snri", "serotonergic"],
      keywords: "اكتئاب قلق توتر ايفكسور"
    },
    {
      nameAr: "ميرتازابين (ريميرون)",
      nameEn: "Mirtazapine",
      category: "psych",
      scientificClass: "مضاد اكتئاب رباعي الحلقات",
      dosage: "15-30 ملغ مرة واحدة قبل النوم.",
      notes: "مناسب للاكتئاب المصحوب بأرق وفقدان شهية؛ الجرعات الأقل تسبب نعاساً أكبر.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["serotonergic", "cns_depressant"],
      keywords: "اكتئاب ارق نوم شهية ريميرون"
    },
    {
      nameAr: "أولانزابين (زيبريكسا)",
      nameEn: "Olanzapine",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي",
      dosage: "5-10 ملغ مرة واحدة مساءً (حتى 20 ملغ).",
      notes: "للفصام وثنائي القطب؛ قد يسبب زيادة في الوزن وارتفاع السكر والدهون.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "فصام ذهان ثنائي القطب زيبريكسا"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "سيليكوكسيب (سيليبريكس)",
      nameEn: "Celecoxib",
      category: "joints",
      scientificClass: "مضاد التهاب غير ستيرويدي انتقائي (COX-2)",
      dosage: "200 ملغ مرة واحدة يومياً أو 100 ملغ مرتين.",
      notes: "أقل أذىً للمعدة من المسكنات التقليدية؛ الحذر لدى مرضى القلب والشرايين.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مفاصل ركبة فقرات التهاب سيليبريكس"
    },
    {
      nameAr: "تيزانيدين (سيردالود)",
      nameEn: "Tizanidine",
      category: "joints",
      scientificClass: "مرخي عضلات مركزي",
      dosage: "2-4 ملغ كل 8 ساعات (أو مساءً للتشنج).",
      notes: "لتشنج عضلات الرقبة والظهر؛ ممنوع مع سيبروفلوكساسين لارتفاع مستواه الخطير.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant"],
      keywords: "تشنج عضلات ظهر رقبة سيردالود"
    },
    {
      nameAr: "ألوبيورينول (زيلوريك)",
      nameEn: "Allopurinol",
      category: "joints",
      scientificClass: "خافض حمض اليوريك (للوقاية من النقرس)",
      dosage: "100 ملغ يومياً وتزاد تدريجياً إلى 300 ملغ بعد الطعام.",
      notes: "للوقاية من نوبات النقرس وحصى اليوريك؛ لا يُبدأ أثناء نوبة النقرس الحادة إلا بحذر.",
      organs: ["joints", "urology"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "نقرس يوريك مفاصل اصبع زيلوريك"
    },
    {
      nameAr: "أليندرونات (فوساماكس)",
      nameEn: "Alendronate",
      category: "joints",
      scientificClass: "بيسفوسفونات لعلاج هشاشة العظام",
      dosage: "70 ملغ مرة واحدة أسبوعياً على معدة فارغة تماماً.",
      notes: "يُشرب مع كوب ماء كامل ويبقى المريض منتصباً لـ 30 دقيقة لتجنب تقرح المريء.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام عمود فقري فوساماكس"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "تامسولوسين (أومنيك)",
      nameEn: "Tamsulosin",
      category: "urology",
      scientificClass: "حاصر مستقبلات ألفا 1 للبروستات",
      dosage: "0.4 ملغ مرة واحدة يومياً بعد نفس الوجبة بـ 30 دقيقة.",
      notes: "يرخي عضلات البروستات وعنق المثانة لتسهيل التبول؛ قد يسبب دوخة عند الوقوف.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "بروستات تبول مثانة حصى اومنيك"
    },
    {
      nameAr: "نايتروفورانتوين (ماكروبيد)",
      nameEn: "Nitrofurantoin",
      category: "urology",
      scientificClass: "مضاد حيوي مطهر للمسالك البولية",
      dosage: "100 ملغ كل 12 ساعة لمدة 5-7 أيام مع الطعام.",
      notes: "الخط الأول لالتهاب المثانة غير المعقد؛ يغيّر لون البول ويمنع في القصور الكلوي الشديد.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "التهاب بول مثانة حرقة مسالك"
    },
    {
      nameAr: "سوليفيناسين (فيزيكير)",
      nameEn: "Solifenacin",
      category: "urology",
      scientificClass: "مضاد كولين لفرط نشاط المثانة",
      dosage: "5-10 ملغ مرة واحدة يومياً.",
      notes: "يقلل الإلحاح البولي وتكرار التبول؛ قد يسبب جفاف الفم والإمساك.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مثانة عصبية سلس تبول فيزيكير"
    },
    {
      nameAr: "تادالافيل (سياليس)",
      nameEn: "Tadalafil",
      category: "urology",
      scientificClass: "مثبط PDE5 طويل المفعول",
      dosage: "10-20 ملغ قبل العلاقة، أو 5 ملغ يومياً للبروستات وضعف الانتصاب.",
      notes: "يمتد مفعوله حتى 36 ساعة؛ ممنوع منعاً باتاً مع أدوية النيترات القلبية.",
      organs: ["urology", "heart"],
      bestForOrgans: ["urology"],
      interactionTags: ["pde5"],
      keywords: "انتصاب بروستات جنسية سياليس"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "سلفات الحديدوز (فيروغلوبين / تارديفيرون)",
      nameEn: "Ferrous Sulfate",
      category: "nutrition",
      scientificClass: "مكمل حديد لعلاج فقر الدم",
      dosage: "قرص واحد يومياً قبل الأكل بساعة أو مع فيتامين C.",
      notes: "يفصل عن الشاي والقهوة والكالسيوم وأدوية المعدة بساعتين؛ يسبب برازاً داكن اللون.",
      organs: ["gi", "immune"],
      bestForOrgans: ["gi"],
      interactionTags: ["iron"],
      keywords: "حديد فقر دم انيميا هيموغلوبين"
    },
    {
      nameAr: "كوليكالسيفيرول (فيتامين D3)",
      nameEn: "Cholecalciferol (Vitamin D3)",
      category: "nutrition",
      scientificClass: "فيتامين ذائب في الدهون لصحة العظام والمناعة",
      dosage: "1000-2000 وحدة يومياً للوقاية، أو 50,000 وحدة أسبوعياً لـ 8 أسابيع للنقص.",
      notes: "يفضل تناوله مع الوجبة الرئيسية الدسمة لرفع الامتصاص.",
      organs: ["joints", "immune", "endocrine"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "فيتامين د عظام نقص مناعة"
    },
    {
      nameAr: "ميثيل كوبالامين (فيتامين B12 / ميثيكوبال)",
      nameEn: "Methylcobalamin (Vitamin B12)",
      category: "nutrition",
      scientificClass: "فيتامين داعم للأعصاب وتكوين الدم",
      dosage: "500-1000 ميكروغرام يومياً فموياً أو حقناً عضلياً حسب درجة النقص.",
      notes: "أساسي لمرضى السكري مستخدمي ميتفورمين وللنباتيين ولالتهاب الأعصاب.",
      organs: ["brain", "gi"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "فيتامين ب12 اعصاب تنميل فقر دم"
    },
    {
      nameAr: "أورليستات (زينيكال)",
      nameEn: "Orlistat",
      category: "nutrition",
      scientificClass: "مثبط إنزيم الليباز لإنقاص الوزن",
      dosage: "120 ملغ مع كل وجبة رئيسية تحتوي على دهون (حتى 3 مرات يومياً).",
      notes: "يمنع امتصاص 30% من دهون الوجبة؛ ينصح بمكملات الفيتامينات (A,D,E,K) قبل النوم.",
      organs: ["gi", "endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "تنحيف سمنة دهون رجيم زينيكال"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "أيزوتريتينوين (روأكوتان)",
      nameEn: "Isotretinoin",
      category: "derma",
      scientificClass: "ريتينويد فموي لحب الشباب الشديد",
      dosage: "0.5 - 1 ملغ/كغ يومياً مقسمة مع الطعام لمدة 4-6 أشهر.",
      notes: "ممنوع تماماً في الحمل (تشوهات خلقية شديدة)؛ يتطلب متابعة إنزيمات الكبد والدهون.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حب شباب بشرة جلدية روأكوتان"
    },
    {
      nameAr: "كريم فيوسيديك أسيد + بيتاميثازون (فيوسيكورت)",
      nameEn: "Fusidic Acid / Betamethasone",
      category: "derma",
      scientificClass: "مضاد حيوي موضعي مع كورتيزون",
      dosage: "يدهن موضعياً مرتين يومياً لمدة 7-10 أيام.",
      notes: "للإكزيما المصابة بعدوى بكتيرية؛ لا يستخدم لفترات طويلة أو على الوجه دون إشراف.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "اكزيما التهاب جلد كريم فيوسيكورت"
    },
    {
      nameAr: "مرهم موبيروسين (باكتروبان)",
      nameEn: "Mupirocin Ointment",
      category: "derma",
      scientificClass: "مضاد حيوي جلدي موضعي",
      dosage: "يدهن 3 مرات يومياً على المنطقة المصابة لمدة 5-10 أيام.",
      notes: "الأنسب لعلاج القوباء (Impetigo) والالتهابات البكتيرية السطحية بالجلد والأنف.",
      organs: ["skin", "ent"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "قوباء جروح بكتيريا جلد مرهم باكتروبان"
    },
    {
      nameAr: "تيربينافين (لاميسيل)",
      nameEn: "Terbinafine",
      category: "derma",
      scientificClass: "مضاد فطريات جلدي وجهازي",
      dosage: "كريم مرتين يومياً للجلد، أو 250 ملغ فموياً يومياً لفطريات الأظافر.",
      notes: "الأكثر فعالية لفطريات الأظافر والقدم الرياضي؛ يراقب الكبد عند الاستخدام الفموي.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "فطريات اظافر جلد تينيا لاميسيل"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "بريدنيزولون (هوستاكورتين)",
      nameEn: "Prednisolone",
      category: "immune",
      scientificClass: "كورتيكوستيرويد جهازي مضاد للالتهاب والمناعة",
      dosage: "5-60 ملغ صباحاً بعد الأكل حسب الحالة.",
      notes: "للأمراض المناعية والربو الحاد؛ لا يوقف فجأة بعد الاستخدام الطويل بل يُسحب تدريجياً.",
      organs: ["immune", "lung", "joints", "skin"],
      bestForOrgans: ["immune"],
      interactionTags: ["corticosteroid"],
      keywords: "كورتيزون مناعة حساسية التهاب بريدنيزولون"
    },
    {
      nameAr: "هيدروكسي كلوروكين (بلاكونيل)",
      nameEn: "Hydroxychloroquine",
      category: "immune",
      scientificClass: "معدّل مناعي (DMARD) للذئبة والروماتيزم",
      dosage: "200-400 ملغ يومياً مع الطعام (بحسب الوزن المثالي).",
      notes: "أساسي لمرضى الذئبة الحمراء والروماتويد؛ يتطلب فحصاً دورياً لشبكية العين.",
      organs: ["immune", "joints", "skin"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["qt_prolonging"],
      keywords: "ذئبة حمراء روماتويد مناعة بلاكونيل"
    },
    {
      nameAr: "آزاثيوبرين (إيموران)",
      nameEn: "Azathioprine",
      category: "immune",
      scientificClass: "مثبط مناعي",
      dosage: "1-2.5 ملغ/كغ يومياً.",
      notes: "للأمراض المناعية وزراعة الأعضاء؛ يمنع جمعه مع ألوبيورينول دون تقليل الجرعة بشدة.",
      organs: ["immune", "gi"],
      bestForOrgans: ["immune"],
      interactionTags: ["immunosuppressant"],
      keywords: "مناعة زراعة كرون التهاب امعاء ايموران"
    },
    {
      nameAr: "أداليموماب (هيوميرا)",
      nameEn: "Adalimumab",
      category: "immune",
      scientificClass: "دواء بيولوجي (مثبط TNF-alpha)",
      dosage: "40 ملغ تحت الجلد كل أسبوعين.",
      notes: "للمفاصل الروماتويدية والصدفية ومرض كرون؛ يجب فحص السل الكامن قبل البدء.",
      organs: ["immune", "joints", "skin", "gi"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي روماتويد صدفية كرون هيوميرا"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "سالبوتامول بخاخ (فنتولين)",
      nameEn: "Salbutamol",
      category: "respiratory",
      scientificClass: "موسع قصبات سريع المفعول (SABA)",
      dosage: "بختان عند ضيق التنفس أو قبل المجهود (حتى 4 مرات يومياً).",
      notes: "منقذ سريع لنوبات الربو وضيق النفس؛ قد يسبب رجفة خفيفة وتسارعاً في النبض.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو ضيق نفس بخاخ قصبات فنتولين"
    },
    {
      nameAr: "بوديسونيد + فورموتيرول (سيمبيكورت)",
      nameEn: "Budesonide / Formoterol",
      category: "respiratory",
      scientificClass: "بخاخ كورتيزون وموسع قصبات طويل المفعول",
      dosage: "استنشاق واحد أو اثنان مرتين يومياً حسب الخطة العلاجية.",
      notes: "للسيطرة على الربو والانسداد الرئوي؛ يجب المضمضة بالماء بعد كل استخدام لمنع الفطريات.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: ["corticosteroid"],
      keywords: "ربو تنفس قصبات بخاخ سيمبيكورت"
    },
    {
      nameAr: "مونتيلوكاست (سينغولير)",
      nameEn: "Montelukast",
      category: "respiratory",
      scientificClass: "مضاد مستقبلات الليكوترين",
      dosage: "10 ملغ مرة واحدة مساءً للبالغين.",
      notes: "للوقاية من نوبات الربو وحساسية الأنف؛ يراقب أي تغيرات مزاجية نادرة.",
      organs: ["lung", "ent", "immune"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو حساسية صدرية تنفس سينغولير"
    },
    {
      nameAr: "أسيتيل سيستين (فلوموسيل)",
      nameEn: "Acetylcysteine",
      category: "respiratory",
      scientificClass: "مذيب للمخاط ومضاد أكسدة",
      dosage: "600 ملغ فوار مرة واحدة يومياً (أو 200 ملغ 3 مرات).",
      notes: "يساعد في تسييل البلغم الكثيف في التهاب القصبات؛ ويستخدم وريدياً لترياق الباراسيتامول.",
      organs: ["lung", "gi"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "بلغم سعال كحة قصبات فوار فلوموسيل"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "ديكلوفيناك الصوديوم / البوتاسيوم (فولتارين / كاتافلام)",
      nameEn: "Diclofenac",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (NSAID)",
      dosage: "50 ملغ 2-3 مرات يومياً بعد الطعام (أو 75-100 ملغ ممتد المفعول).",
      notes: "مسكن قوي لآلام المفاصل والأسنان والمغص الكلوي؛ الحذر لمرضى القلب والكلى والمعدة.",
      organs: ["joints", "ent", "urology"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن الم اسنان مفاصل مغص فولتارين كاتافلام"
    },
    {
      nameAr: "كيتورولاك (كيتولاك)",
      nameEn: "Ketorolac",
      category: "pain",
      scientificClass: "مسكن ألم قوي غير ستيرويدي",
      dosage: "10 ملغ فموياً كل 6 ساعات أو 30 ملغ حقناً، لمدة لا تتجاوز 5 أيام.",
      notes: "بمفعول قوي للألم الحاد؛ يُمنع استخدامه أكثر من 5 أيام لتجنب نزيف المعدة وأذى الكلى.",
      organs: ["joints", "urology"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن قوي الم حاد ابرة كيتولاك"
    },
    {
      nameAr: "نابروكسين (نابروسين)",
      nameEn: "Naproxen",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (NSAID)",
      dosage: "250-500 ملغ كل 12 ساعة بعد الأكل.",
      notes: "ممتاز لآلام المفاصل والصداع والدورة الشهرية؛ أقل تأثيراً على القلب نسبياً بين المسكنات.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن الم دورة صداع مفاصل نابروكسين"
    },
    {
      nameAr: "إيتوريكوكسيب (أركوكسيا)",
      nameEn: "Etoricoxib",
      category: "pain",
      scientificClass: "مثبط انتقائي COX-2 مسكن ومضاد التهاب",
      dosage: "60-90 ملغ مرة واحدة يومياً (120 ملغ للنقرس الحاد لفترة قصيرة).",
      notes: "مريح للمعدة وطويل المفعول؛ ممنوع في ارتفاع الضغط غير المنضبط وأمراض الشرايين.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن مفاصل ظهر نقرس التهاب اركوكسيا"
    }
  );
}
