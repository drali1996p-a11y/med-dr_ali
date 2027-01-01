// drugs-7.js — الدفعة السابعة (أدوية الطوارئ، الحقن الوريدية، التبخير، وإضافات تخصصية)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "سيفدينير (أومنيسيف)",
      nameEn: "Cefdinir",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الثالث)",
      dosage: "300 ملغ كل 12 ساعة أو 600 ملغ مرة واحدة يومياً لمدة 5-10 أيام.",
      notes: "مقبول الطعم في شرابات الأطفال وفعال للجيوب واللوزتين والأذن؛ يسبب أحياناً تلون البراز بالأحمر مع الحديد.",
      organs: ["ent", "lung", "skin"],
      bestForOrgans: ["ent"],
      interactionTags: ["cephalosporin"],
      keywords: "جيوب لوز اذن اطفال شراب اومنيسيف"
    },
    {
      nameAr: "كليندامايسين (دالاسين سي)",
      nameEn: "Clindamycin",
      category: "ent",
      scientificClass: "مضاد حيوي لينكوزاميد (ضد اللاهوائيات)",
      dosage: "150-300 ملغ كل 6 ساعات (أو 300-450 ملغ كل 8 ساعات).",
      notes: "ممتاز لالتهابات الأسنان واللوز المتكررة والخراجات؛ يؤخذ مع كوب ماء كامل وقد يسبب إسهالاً.",
      organs: ["ent", "skin", "joints"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: [],
      keywords: "اسنان خراج لوز التهاب جلد دالاسين"
    },
    {
      nameAr: "أوفلوكساسين قطرة أذنية (فلوكسال)",
      nameEn: "Ofloxacin Otic Drops",
      category: "ent",
      scientificClass: "مضاد حيوي فلوروكوينولون موضعي للأذن",
      dosage: "5-10 نقاط في الأذن المصابة مرتين يومياً لمدة 7-10 أيام.",
      notes: "آمن للاستعمال حتى مع وجود ثقب في طبلة الأذن على عكس القطرات الحاوية على أمينوغليكوزيد.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "اذن قطرة طبلة التهاب فلوكسال"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "ديازيبام حقن وتحاميل (فاليوم — طوارئ)",
      nameEn: "Diazepam",
      category: "neuro",
      scientificClass: "بنزوديازيبين سريع المفعول لإيقاف الاختلاجات",
      dosage: "5-10 ملغ وريدياً ببطء أو تحميلة شرجية 0.5 ملغ/كغ للأطفال عند التشنج الحاد.",
      notes: "دواء طوارئ لإيقاف نوبات الصرع المستمرة والتشنج الحراري؛ يراقب التنفس عند الحقن الوريدي.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "طوارئ تشنج صرع اختلاج حرارة اطفال فاليوم"
    },
    {
      nameAr: "بيراسيتام (نوتروبيل)",
      nameEn: "Piracetam",
      category: "neuro",
      scientificClass: "محسن وظائف الدماغ ومضاد رمع عضلي",
      dosage: "800 ملغ 3 مرات يومياً فموياً (أو حقن وريدية حسب الحالة).",
      notes: "يستخدم لدعم الذاكرة والدوار والرمع العضلي القشري؛ تُعدل الجرعة في القصور الكلوي.",
      organs: ["brain", "ent"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiplatelet"],
      keywords: "ذاكرة دوار اعصاب دماغ نوتروبيل"
    },
    {
      nameAr: "براميبيكسول (سيفيرول)",
      nameEn: "Pramipexole",
      category: "neuro",
      scientificClass: "ناهض مستقبلات الدوبامين",
      dosage: "0.125 ملغ 3 مرات يومياً وتزاد تدريجياً في باركنسون، أو مساءً لمتلازمة تململ الساقين.",
      notes: "يعالج باركنسون وتململ الساقين؛ قد يسبب نوبات نعاس مفاجئة وهبوط ضغط انتصابي.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "باركنسون رعاش تململ ساقين سيفيرول"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "سيفترياكسون فيال وريدي/عضلي (روسيفين)",
      nameEn: "Ceftriaxone",
      category: "internal",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الثالث — طوارئ ومستشفيات)",
      dosage: "1-2 غرام وريدياً أو عضلياً كل 24 ساعة (أو كل 12 ساعة بالتهاب السحايا).",
      notes: "أساسي للتيفوئيد والتهابات البطن والرئة والمسالك؛ يُمنع خلطه أو حقنه مع محاليل الكالسيوم للرضع.",
      organs: ["gi", "lung", "urology", "brain"],
      bestForOrgans: ["gi", "lung", "urology"],
      interactionTags: ["cephalosporin"],
      keywords: "ابرة فيال تيفوئيد التهاب طوارئ مستشفى روسيفين"
    },
    {
      nameAr: "ديكسلانسوبرازول (ديكسيلانت)",
      nameEn: "Dexlansoprazole",
      category: "internal",
      scientificClass: "مثبط مضخة البروتون ثنائي التحرر",
      dosage: "30-60 ملغ مرة واحدة يومياً في أي وقت.",
      notes: "يتميز بإمكانية تناوله قبل أو بعد الطعام دون التقيد بوقت الإفطار للارتجاع المريئي الشديد.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "ارتجاع معدة حموضة قرحة ديكسيلانت"
    },
    {
      nameAr: "ماكروغول / بولي إيثيلين غليكول (موفكول)",
      nameEn: "Macrogol (PEG 3350)",
      category: "internal",
      scientificClass: "ملين أسموزي آمن للكبار والأطفال",
      dosage: "1-3 أكياس يومياً مذابة في الماء حسب شدة الإمساك.",
      notes: "لا يُمتص ولا يسبب غازات أو تعوداً؛ الخيار الأول للإمساك المزمن لدى الأطفال والكبار.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "امساك اطفال مزمن ملين اكياس موفكول"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "أدرينالين / إبينفرين حقن (طوارئ)",
      nameEn: "Epinephrine (Adrenaline)",
      category: "cardio",
      scientificClass: "منبه ألفا وبيتا الأدريناليني (منقذ للحياة)",
      dosage: "0.3-0.5 ملغ عضلياً في الفخذ للحساسية المفرطة، أو 1 ملغ وريدياً في الإنعاش القلبي.",
      notes: "العلاج الأول والمنقذ للصدمة التحسسية الحادة (Anaphylaxis) وتوقف القلب.",
      organs: ["heart", "lung", "immune"],
      bestForOrgans: ["heart", "immune"],
      interactionTags: [],
      keywords: "طوارئ صدمة تحسس انعاش قلب ادرينالين"
    },
    {
      nameAr: "أتروبين كبريتات حقن (طوارئ)",
      nameEn: "Atropine Sulfate",
      category: "cardio",
      scientificClass: "مضاد كولين (طوارئ تباطؤ القلب والتسمم)",
      dosage: "0.5 - 1 ملغ وريدياً كل 3-5 دقائق لتباطؤ النبض العرضي (بحد أقصى 3 ملغ).",
      notes: "يُستخدم في طوارئ بطء القلب الحاد والتسمم بالمبيدات الحشرية الفوسفاتية العضوية.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "طوارئ تباطؤ نبض قلب تسمم مبيدات اتروبين"
    },
    {
      nameAr: "إيفابرادين (كورالان)",
      nameEn: "Ivabradine",
      category: "cardio",
      scientificClass: "مثبط قناة If الجيبية مبطئ للنبض",
      dosage: "5 ملغ مرتين يومياً مع الطعام (تعدل إلى 2.5 أو 7.5 ملغ مرتين).",
      notes: "يبطئ ضربات القلب دون خفض الضغط في فشل القلب؛ قد يسبب ومضات ضوئية عابرة بالرؤية.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["qt_prolonging"],
      keywords: "قلب تسارع نبض فشل قلب ذبحة كورالان"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "تيرزيباتيد (مونجارو)",
      nameEn: "Tirzepatide",
      category: "diabetes",
      scientificClass: "ناهض مزدوج لمستقبلات GIP و GLP-1",
      dosage: "2.5 ملغ تحت الجلد أسبوعياً لمدة 4 أسابيع ثم ترفع تدريجياً (5 إلى 15 ملغ).",
      notes: "فعالية عالية في خفض التراكمي وإنقاص الوزن؛ يسبب غثياناً بالبداية ويمنع مع تاريخ أورام الغدة النخاعي.",
      organs: ["endocrine", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري تنحيف وزن سمنة ابرة مونجارو"
    },
    {
      nameAr: "أنسولين ريجيولار الصافي (أكترابيد — طوارئ)",
      nameEn: "Regular Human Insulin",
      category: "diabetes",
      scientificClass: "أنسولين قصير المفعول (تحت الجلد ووريدي)",
      dosage: "تحت الجلد قبل الأكل بـ 30 دقيقة، أو وريدياً في طوارئ الحماض الكيتوني وارتفاع البوتاسيوم.",
      notes: "النوع الوحيد من الأنسولين البشري الذي يُعطى وريدياً في المستشفيات والطوارئ.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين صافي طوارئ مستشفى سكري اكترابيد"
    },
    {
      nameAr: "أكاربوز (جلوكوباي)",
      nameEn: "Acarbose",
      category: "diabetes",
      scientificClass: "مثبط إنزيم ألفا غلوكوسيداز",
      dosage: "50-100 ملغ مع أول لقمة من كل وجبة رئيسية.",
      notes: "يبطئ امتصاص النشويات ويخفض سكر ما بعد الأكل؛ عند حدوث هبوط سكر يُعالج بالجلوكوز النقي لا بالسكر العادي.",
      organs: ["endocrine", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري نشويات بعد الاكل غازات جلوكوباي"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "لابيتالول حقن وأقراص (ترانديت)",
      nameEn: "Labetalol",
      category: "pressure",
      scientificClass: "حاصر ألفا وبيتا (لطوارئ الضغط والحمل)",
      dosage: "100-400 ملغ فموياً مرتين، أو حقن وريدية بطيئة في طوارئ ارتفاع الضغط الحاد.",
      notes: "من الخيارات الأساسية الآمنة لارتفاع الضغط الشديد أثناء الحمل وتسلخ الأبهر.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: ["beta_blocker"],
      keywords: "طوارئ ضغط حمل تسمم حمل ابرة لابيتالول"
    },
    {
      nameAr: "ليركانيديبين (زانيديب)",
      nameEn: "Lercanidipine",
      category: "pressure",
      scientificClass: "حاصر قنوات كالسيوم (الجيل الثالث)",
      dosage: "10-20 ملغ مرة واحدة يومياً قبل الأكل بـ 15 دقيقة.",
      notes: "يتميز بنسبة أقل بكثير من تورم الكاحلين مقارنة بأملوديبين.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["ccb"],
      keywords: "ضغط تورم اقدام قلب زانيديب"
    },
    {
      nameAr: "إيربيسارتان (أبروفيل)",
      nameEn: "Irbesartan",
      category: "pressure",
      scientificClass: "حاصر مستقبلات الأنجيوتنسين (ARB)",
      dosage: "150-300 ملغ مرة واحدة يومياً.",
      notes: "يحمي الكلى من اعتلال الكلى السكري ويخفض الضغط بكفاءة؛ ممنوع أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: ["arb"],
      keywords: "ضغط كلى سكري زلال ابروفيل"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "هالوبيريدول (هالدول)",
      nameEn: "Haloperidol",
      category: "psych",
      scientificClass: "مضاد ذهان تقليدي (طوارئ الهياج والذهان)",
      dosage: "2-5 ملغ عضلياً أو فموياً في الهياج الحاد، أو 1-10 ملغ يومياً للصيانة.",
      notes: "فعال للهياج الحاد والهذيان؛ قد يسبب تيبساً عضلياً وإطالة فترة QT القلبية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["qt_prolonging", "cns_depressant"],
      keywords: "طوارئ هياج ذهان هذيان فصام هالدول"
    },
    {
      nameAr: "كلونازيبام (ريفوتريل)",
      nameEn: "Clonazepam",
      category: "psych",
      scientificClass: "بنزوديازيبين طويل المفعول",
      dosage: "0.5 - 2 ملغ يومياً مقسمة أو مساءً حسب الحالة.",
      notes: "للصرع ونوبات الهلع واضطرابات النوم؛ دواء مقيد يسبب اعتماداً ولا يوقف فجأة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "هلع صرع قلق نوم ريفوتريل"
    },
    {
      nameAr: "أريبيبرازول (أبيليفاي)",
      nameEn: "Aripiprazole",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي (منظم للدوبامين)",
      dosage: "5-15 ملغ مرة واحدة يومياً (حتى 30 ملغ).",
      notes: "أقل تسبباً بزيادة الوزن والنعاس مقارنة بغيره؛ قد يسبب تململاً حركياً في البداية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "اكتئاب ثنائي القطب ذهان توحد ابيليفاي"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "ثيوكلشيكوسيد (موسكوريل)",
      nameEn: "Thiocolchicoside",
      category: "joints",
      scientificClass: "مرخي عضلات ومضاد تشنج عضلي",
      dosage: "4-8 ملغ مرتين يومياً فموياً لمدة لا تزيد عن 7 أيام، أو حقنة 4 ملغ عضلياً مرتين لـ 5 أيام.",
      notes: "واسع الاستخدام لشد الظهر والرقبة دون نعاس شديد؛ ممنوع تماماً في الحمل والرضاعة.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "شد عضلي ظهر رقبة ديسك ابرة حبوب موسكوريل"
    },
    {
      nameAr: "ميثوكاربامول (روباكسين)",
      nameEn: "Methocarbamol",
      category: "joints",
      scientificClass: "مرخي عضلات هيكلي مركزي",
      dosage: "500-1500 ملغ 3-4 مرات يومياً مبدئياً ثم 750 ملغ 3 مرات.",
      notes: "لتقلصات العضلات الحادة؛ قد يغير لون البول للأخضر أو الأسود غير الضار.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant"],
      keywords: "تشنج عضلات ظهر الم روباكسين"
    },
    {
      nameAr: "حمض الزوليدرونيك (أكلاستا)",
      nameEn: "Zoledronic Acid",
      category: "joints",
      scientificClass: "بيسفوسفونات وريدي لهشاشة العظام",
      dosage: "5 ملغ بالتسريب الوريدي البطيء (أكثر من 15 دقيقة) مرة واحدة كل سنة.",
      notes: "مريح جداً لكبار السن بدلاً من الحبوب الأسبوعية؛ يتطلب فحص الكلى والكالسيوم قبل الإعطاء.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام مغذي سنوي اكلاستا"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "سيلودوسين (أوروكس)",
      nameEn: "Silodosin",
      category: "urology",
      scientificClass: "حاصر ألفا 1A عالي الانتقائية للبروستات",
      dosage: "8 ملغ مرة واحدة يومياً مع وجبة الطعام.",
      notes: "تأثيره على هبوط الضغط قليل جداً، لكنه يسبب قذفاً راجعاً لدى نسبة ملحوظة من المرضى.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "بروستات تبول تضخم اوروكس"
    },
    {
      nameAr: "سترات البوتاسيوم (يوراليت يو)",
      nameEn: "Potassium Citrate",
      category: "urology",
      scientificClass: "مُقلّي للبول ومذيب لحصى الكلى",
      dosage: "تُضبط الجرعة حسب فحص حموضة البول (pH) عادة 2-3 مرات يومياً بعد الأكل.",
      notes: "يمنع تكوّن حصى حمض اليوريك وأوكسالات الكالسيوم؛ يراقب البوتاسيوم لدى مرضى الكلى.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: ["potassium_sparing"],
      keywords: "حصى كلى رمل حامض يوريك يوراليت"
    },
    {
      nameAr: "دابوكستين (بريليجي)",
      nameEn: "Dapoxetine",
      category: "urology",
      scientificClass: "مثبط استرداد سيروتونين قصير المفعول",
      dosage: "30-60 ملغ قبل العلاقة بـ 1-3 ساعات (مرة واحدة باليوم كحد أقصى).",
      notes: "لعلاج سرعة القذف لدى الرجال؛ يؤخذ مع كوب ماء كامل وتجنب الكحول ومثبطات MAO.",
      organs: ["urology", "brain"],
      bestForOrgans: ["urology"],
      interactionTags: ["ssri", "serotonergic"],
      keywords: "سرعة قذف جنسية رجال بريليجي"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "أملاح الإماهة الفموية (ORS)",
      nameEn: "Oral Rehydration Salts",
      category: "nutrition",
      scientificClass: "محلول معالجة الجفاف والأملاح",
      dosage: "يُحل الكيس في لتر ماء (أو حسب حجم الكيس) ويُعطى رشفات متكررة بعد كل إسهال أو تقيؤ.",
      notes: "حجر الأساس لإنقاذ الأطفال والكبار من جفاف الإسهال؛ لا يُغلى المحلول بعد تحضيره.",
      organs: ["gi", "urology"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "جفاف اسهال تقيؤ اطفال املاح معالجة"
    },
    {
      nameAr: "حديد وريدي — سكروز الحديد / كاربوكسي مالتوز (فينوفير / فيرينجيكت)",
      nameEn: "Iron Sucrose / Ferric Carboxymaltose",
      category: "nutrition",
      scientificClass: "حديد وريدي لعلاج فقر الدم الشديد",
      dosage: "يُعطى وريدياً بالتنقيط في المستشفى حسب معادلة نقص الهيموغلوبين والوزن.",
      notes: "للمرضى الذين لا يتحملون الحديد الفموي أو لديهم فقر دم شديد أو في الثلث الأخير من الحمل.",
      organs: ["gi", "immune"],
      bestForOrgans: ["gi"],
      interactionTags: ["iron"],
      keywords: "فقر دم انيميا حديد مغذي وريد فينوفير فيرينجيكت"
    },
    {
      nameAr: "ألفاكالسيدول (ون-ألفا)",
      nameEn: "Alfacalcidol",
      category: "nutrition",
      scientificClass: "نظير فيتامين D النشط",
      dosage: "0.25 - 1 ميكروغرام يومياً حسب مستوى الكالسيوم.",
      notes: "مخصص لمرضى الفشل الكلوي وقصور جارات الدرقية؛ يتطلب مراقبة الكالسيوم لتجنب ارتفاعه.",
      organs: ["joints", "urology", "endocrine"],
      bestForOrgans: ["joints", "urology"],
      interactionTags: [],
      keywords: "كلى كالسيوم فيتامين د جارات درقية ون الفا"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "أسيكلوفير أقراص وكريم (زوفيراكس)",
      nameEn: "Acyclovir",
      category: "derma",
      scientificClass: "مضاد فيروسات (الهربس والحزام الناري)",
      dosage: "400 ملغ 3 مرات للهربس، أو 800 ملغ 5 مرات يومياً لـ 7 أيام للحزام الناري.",
      notes: "أفضل نتيجة عند البدء خلال 72 ساعة من ظهور الطفح؛ يجب الإكثار من شرب الماء لحماية الكلى.",
      organs: ["skin", "brain"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حزام ناري هربس جدري فيروس زوفيراكس"
    },
    {
      nameAr: "ميكونازول + هيدروكورتيزون كريم (داكتاكورت)",
      nameEn: "Miconazole / Hydrocortisone",
      category: "derma",
      scientificClass: "مضاد فطريات مع كورتيزون خفيف",
      dosage: "يدهن مرتين يومياً لمدة لا تتجاوز 7-14 يوماً.",
      notes: "لالتهابات الثنايا الجلدية وتسلخات الحفاض الفطرية المصحوبة باحمرار؛ يُستبدل بمضاد فطريات صافي بعد التحسن.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "فطريات تسلخات حفاض اطفال ثنايا داكتاكورت"
    },
    {
      nameAr: "هيدروكينون 4% كريم (إلدوكوين فورت)",
      nameEn: "Hydroquinone 4%",
      category: "derma",
      scientificClass: "كريم تفتيح طبي لعلاج الكلف والتصبغات",
      dosage: "يدهن مساءً على البقع الداكنة فقط لمدة 2-3 أشهر كحد أقصى.",
      notes: "يلزم استخدام واقي شمس نهاراً وإيقافه عند التهيج؛ ممنوع في الحمل ويُتجنب الاستخدام المزمن.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "كلف تصبغات بقع تفتيح بشرة الدوكوين"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "هيدروكورتيزون فيال وريدي (سولو-كورتيف — طوارئ)",
      nameEn: "Hydrocortisone Sodium Succinate",
      category: "immune",
      scientificClass: "كورتيكوستيرويد سريع المفعول للحالات الحرجة",
      dosage: "100-200 ملغ وريدياً في الطوارئ كل 6-8 ساعات حسب الحالة.",
      notes: "أساسي في طوارئ نوبات الربو الحادة، الحساسية المفرطة، وأزمة قصور الغدة الكظرية.",
      organs: ["immune", "lung", "endocrine"],
      bestForOrgans: ["immune", "lung"],
      interactionTags: ["corticosteroid"],
      keywords: "طوارئ كورتيزون حساسية ربو صدمة ابرة سولو كورتيف"
    },
    {
      nameAr: "ميثيل بريدنيزولون (سولو-ميدرول / ميدرول)",
      nameEn: "Methylprednisolone",
      category: "immune",
      scientificClass: "كورتيكوستيرويد متوسط المفعول عالي الفعالية",
      dosage: "4-48 ملغ فموياً، أو 500-1000 ملغ وريدياً (نبضي) لهجمات التصلب والذئبة.",
      notes: "احتباسه للسوائل أقل من هيدروكورتيزون؛ لا يوقف فجأة بعد الاستخدام الطويل.",
      organs: ["immune", "brain", "joints", "lung"],
      bestForOrgans: ["immune", "brain"],
      interactionTags: ["corticosteroid"],
      keywords: "تصلب لويحي ذئبة مناعة كورتيزون ميدرول"
    },
    {
      nameAr: "إيتانيرسيبت (إنبريل)",
      nameEn: "Etanercept",
      category: "immune",
      scientificClass: "دواء بيولوجي (مثبط TNF)",
      dosage: "50 ملغ حقنة تحت الجلد مرة واحدة أسبوعياً.",
      notes: "للتهاب المفاصل الروماتويدي والصدفية والتهاب الفقار اللاصق؛ يجب فحص السل قبل البدء.",
      organs: ["immune", "joints", "skin"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي روماتويد صدفية فقار ابرة انبريل"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "إبراتروبيوم بروميد تبخير (أتروفينت — طوارئ)",
      nameEn: "Ipratropium Bromide",
      category: "respiratory",
      scientificClass: "موسع قصبات مضاد كولين (SAMA)",
      dosage: "250-500 ميكروغرام عبر جهاز التبخير مع سالبوتامول في النوبات الحادة.",
      notes: "يعزز توسع القصبات في طوارئ الربو الحاد وCOPD؛ يُحمى الوجه والعينان من رذاذ التبخير.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "تبخير طوارئ ربو قصبات ضيق نفس اتروفينت"
    },
    {
      nameAr: "بوديسونيد معلق للتبخير (بالميكورت)",
      nameEn: "Budesonide Nebulizer Suspension",
      category: "respiratory",
      scientificClass: "كورتيزون استنشاقي عبر جهاز التبخير",
      dosage: "0.5 - 1 ملغ عبر التبخير مرتين يومياً (أو 2 ملغ جرعة طوارئ للخانوق عند الأطفال).",
      notes: "ممتاز للخانوق (Croup) عند الأطفال والربو؛ يُغسل الوجه والفم بعد جلسة التبخير.",
      organs: ["lung", "ent"],
      bestForOrgans: ["lung"],
      interactionTags: ["corticosteroid"],
      keywords: "تبخير اطفال خانوق كحة ربو بالميكورت"
    },
    {
      nameAr: "كربوسيستين (ميوكودين / رايناثيول)",
      nameEn: "Carbocisteine",
      category: "respiratory",
      scientificClass: "منظم ومذيب للمخاط والبلغم",
      dosage: "750 ملغ 3 مرات يومياً مبدئياً ثم 375 ملغ 4 مرات (متوفر كشراب للأطفال).",
      notes: "يحسن لزوجة البلغم في التهاب القصبات المزمن والتهابات الأذن الإفرازية؛ الحذر مع قرحة المعدة.",
      organs: ["lung", "ent"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "بلغم شراب اطفال سعال قصبات كربوسيستين"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "باراسيتامول وريدي (برفلجان 1 غرام — مستشفيات)",
      nameEn: "Paracetamol IV (1000 mg/100 ml)",
      category: "pain",
      scientificClass: "مسكن ألم وخافض حرارة وريدي",
      dosage: "1 غرام بالتسريب الوريدي خلال 15 دقيقة كل 6 ساعات (بحد أقصى 4 غرام/يوم).",
      notes: "للحمى الشديدة وألم ما بعد العمليات؛ تُخفّض الجرعة لمرضى الكبد أو من يقل وزنهم عن 50 كغ.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "مغذي وريد حرارة عمليات الم مستشفى برفلجان"
    },
    {
      nameAr: "نيفوبام (أكوبان)",
      nameEn: "Nefopam",
      category: "pain",
      scientificClass: "مسكن مركزي غير أفيوني وغير ستيرويدي",
      dosage: "30-60 ملغ فموياً كل 8 ساعات، أو 20 ملغ عضلياً/وريدياً ببطء كل 4-6 ساعات.",
      notes: "بديل ممتاز لا يؤذي المعدة ولا يثبط التنفس؛ يُعطى ببطء لتجنب الدوخة والتعرق ويمنع في الصرع.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["serotonergic"],
      keywords: "مسكن الم عمليات مغص بدون معدة ابرة حبوب اكوبان"
    },
    {
      nameAr: "مورفين كبريتات حقن (طوارئ)",
      nameEn: "Morphine Sulfate",
      category: "pain",
      scientificClass: "مسكن أفيوني قوي (طوارئ وعناية مركزة)",
      dosage: "2-5 ملغ وريدياً ببطء شديد في الطوارئ تحت المراقبة (أو حسب بروتوكول الألم).",
      notes: "لآلام الجلطة القلبية الحادة والكسور الشديدة ووذمة الرئة؛ يُراقب التنفس والضغط وترياقه نالوكسون.",
      organs: ["brain", "heart", "lung"],
      bestForOrgans: ["brain", "heart"],
      interactionTags: ["opioid", "cns_depressant"],
      keywords: "طوارئ الم شديد جلطة قلب عناية مركزة مورفين"
    }
  );
}
