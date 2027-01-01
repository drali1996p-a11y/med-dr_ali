// drugs-12.js — الدفعة الثانية عشرة (42 دواءً جديداً لجميع أقسام الدليل الدوائي الشامل بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "فينيليفرين + ديميثيندين (فيبروسيل)",
      nameEn: "Phenylephrine / Dimethindene",
      category: "ent",
      scientificClass: "مزيل احتقان ومضاد هيستامين أنفي موضعي",
      dosage: "بخة إلى بختين (أو 3-4 نقط) في كل فتحة أنف 3-4 مرات يومياً لمدة لا تتجاوز أسبوعاً.",
      notes: "يفتح احتقان الأنف التحسسي ونزلات البرد؛ لا يُستخدم لأكثر من 7 أيام متصلة لتفادي الاحتقان الارتدادي.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "احتقان انف زكام حساسية نقط بخاخ فيبروسيل"
    },
    {
      nameAr: "سبيرامايسين (روفاميسين)",
      nameEn: "Spiramycin",
      category: "ent",
      scientificClass: "مضاد حيوي ماكرولايد (للأسنان والحنجرة والحمل)",
      dosage: "3 ملايين وحدة دولية مرتين إلى 3 مرات يومياً لمدة 5-10 أيام.",
      notes: "شائع في التهابات الأسنان واللثة والحلق، ويُعد الخيار المفضل والآمن لداء المقوسات (التوكسوبلازما) أثناء الحمل.",
      organs: ["ent", "immune"],
      bestForOrgans: ["ent"],
      interactionTags: ["macrolide"],
      keywords: "اسنان لثة لوز توكسوبلازما حامل روفاميسين"
    },
    {
      nameAr: "ميكونازول جل فموي (دكتارين جل فموي)",
      nameEn: "Miconazole Oral Gel",
      category: "ent",
      scientificClass: "مضاد فطريات موضعي للفم والبلعوم",
      dosage: "نصف ملعقة صغيرة (أو ربع للرضع) 4 مرات يومياً بعد الأكل، يُمسح بالفم ويُبقى قبل البلع.",
      notes: "فعال جداً لفطريات الفم واللسان؛ تحذير مهم: يُمتص جزئياً وقد يرفع تأثير الوارفارين بشكل خطير.",
      organs: ["ent", "gi"],
      bestForOrgans: ["ent"],
      interactionTags: ["azole", "cyp_inhibitor"],
      keywords: "فطريات فم لسان سلاق رضع جل دكتارين"
    },

    // ================== 2. الجملة العصبية (neuro) ==================
    {
      nameAr: "بريفيراسيتام (بريفيكت)",
      nameEn: "Brivaracetam",
      category: "neuro",
      scientificClass: "مضاد صرع حديث (الجيل الأحدث بعد ليفيتيراسيتام)",
      dosage: "25-100 ملغ مرتين يومياً فموياً أو وريدياً.",
      notes: "أسرع نفاذاً للدماغ من ليفيتيراسيتام وبآثار سلوكية وعصبية (تهيّج) أقل؛ لا يُوقف فجأة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic"],
      keywords: "صرع تشنج نوبات اعصاب بريفيكت"
    },
    {
      nameAr: "إيرينوماب (أيموفيغ)",
      nameEn: "Erenumab",
      category: "neuro",
      scientificClass: "جسم مضاد بيولوجي وقائي للشقيقة (مثبط مستقبل CGRP)",
      dosage: "70 أو 140 ملغ حقنة تحت الجلد مرة واحدة كل شهر.",
      notes: "للوقاية من الشقيقة المزمنة والمتكررة؛ قد يسبب إمساكاً أو ارتفاعاً خفيفاً بالضغط لدى البعض.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "شقيقة صداع نصفي حقنة شهرية ايموفيغ"
    },
    {
      nameAr: "ميكليزين (نافيدوكسين / بونين)",
      nameEn: "Meclizine",
      category: "neuro",
      scientificClass: "مضاد هيستامين للدوار والغثيان",
      dosage: "25-50 ملغ يومياً للدوار، أو ساعة قبل السفر لدوار الحركة.",
      notes: "ممتاز للدوار الدهليزي وغثيان الصباح (غالباً مع B6) ودوار السفر، ويسبب نعاساً أقل من ديمينهيدرينات.",
      organs: ["brain", "ent", "gi"],
      bestForOrgans: ["brain", "ent"],
      interactionTags: ["cns_depressant"],
      keywords: "دوار دوخة سفر غثيان حمل نافيدوكسين"
    },

    // ================== 3. الباطنية (internal) ==================
    {
      nameAr: "فانكومايسين فموي (لعلاج التهاب القولون بالمطثية)",
      nameEn: "Vancomycin Oral",
      category: "internal",
      scientificClass: "مضاد حيوي غليكوببتيد معوي غير ممتص",
      dosage: "125 ملغ فموياً كل 6 ساعات لمدة 10 أيام لالتهاب القولون بالمطثية العسيرة (C. difficile).",
      notes: "يعمل موضعياً داخل الأمعاء فقط في الإسهال الناتج عن المضادات الحيوية؛ الشكل الفموي لا ينفع للعدوى الجهازية.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "اسهال قولون مطثية عسيرة امعاء فانكومايسين"
    },
    {
      nameAr: "سوفوسبوفير + فيلباتاسفير (إبكلوزا)",
      nameEn: "Sofosbuvir / Velpatasvir",
      category: "internal",
      scientificClass: "مضاد فيروسات مباشر لالتهاب الكبد C",
      dosage: "قرص واحد (400/100 ملغ) مرة واحدة يومياً لمدة 12 أسبوعاً.",
      notes: "يعالج جميع أنماط فيروس التهاب الكبد C بنسب شفاء تتجاوز 95%؛ يُمنع جمعه مع أميودارون (خطر تباطؤ قلب شديد) ومع PPIs دون ضبط.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "كبد فيروس سي التهاب كبد ابكلوزا"
    },
    {
      nameAr: "أوكتيلونيوم بروميد (سبازمومين)",
      nameEn: "Otilonium Bromide",
      category: "internal",
      scientificClass: "مضاد تشنج انتقائي لعضلات القولون الملساء",
      dosage: "40 ملغ 2-3 مرات يومياً قبل الأكل بـ 20 دقيقة.",
      notes: "يمتص بقدر ضئيل جداً فيعمل موضعياً في القولون العصبي دون آثار جهازية أو نعاس.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "قولون عصبي مغص انتفاخ بطن سبازمومين"
    },

    // ================== 4. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "سوتالول (بيتابيس)",
      nameEn: "Sotalol",
      category: "cardio",
      scientificClass: "حاصر بيتا ومضاد اضطراب نظم القلب (Class III)",
      dosage: "80 ملغ مرتين يومياً وتُعاير حتى 160 ملغ مرتين تحت مراقبة تخطيط القلب.",
      notes: "ينظم الرجفان الأذيني واضطرابات النظم البطينية؛ يطيل فترة QT وتُعدل جرعته بدقة حسب الكلى.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["beta_blocker", "qt_prolonging"],
      keywords: "نبض خفقان رجفان نظم قلب سوتالول"
    },
    {
      nameAr: "إيزوسوربيد ثنائي النيترات (إيزورديل)",
      nameEn: "Isosorbide Dinitrate",
      category: "cardio",
      scientificClass: "نترات موسعة للشرايين التاجية والأوردة",
      dosage: "5-10 ملغ تحت اللسان لنوبة الذبحة، أو 10-40 ملغ فموياً (أو وريدياً لطرئ وذمة الرئة).",
      notes: "يعالج الذبحة وفشل القلب (مع هيدرالازين)؛ ممنوع تماماً مع فياجرا وسياليس وليفيترا.",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["nitrate"],
      keywords: "ذبحة صدرية وذمة رئة طوارئ قلب ايزورديل"
    },
    {
      nameAr: "سيلوستازول (بليتال)",
      nameEn: "Cilostazol",
      category: "cardio",
      scientificClass: "مثبط PDE3 موسع وعائي ومضاد صفائح للأطراف",
      dosage: "100 ملغ مرتين يومياً قبل الأكل بنصف ساعة أو بعده بساعتين.",
      notes: "يحسن مسافة المشي في العرج المتقطع وأمراض شرايين الساق؛ ممنوع تماماً في فشل القلب بجميع درجاته.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["antiplatelet"],
      keywords: "اوعية شرايين ساقين عرج متقطع تروية بليتال"
    },

    // ================== 5. السكري (diabetes) ==================
    {
      nameAr: "سيماغلوتايد فموي (ريبيلسوس)",
      nameEn: "Oral Semaglutide",
      category: "diabetes",
      scientificClass: "ناهض مستقبلات GLP-1 فموي",
      dosage: "3 ملغ يومياً لشهر ثم 7 ملغ (وحتى 14 ملغ) صباحاً على الريق.",
      notes: "يُؤخذ على معدة فارغة تماماً مع رشفة ماء قليلة (≤120 مل) والانتظار 30 دقيقة قبل أي طعام أو شراب أو دواء آخر.",
      organs: ["endocrine", "heart", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري حبوب تنحيف وزن ريبيلسوس"
    },
    {
      nameAr: "غليبيزيد (مينيدياب)",
      nameEn: "Glipizide",
      category: "diabetes",
      scientificClass: "سلفونيل يوريا (الجيل الثاني قصير المفعول)",
      dosage: "2.5 - 10 ملغ قبل الإفطار بـ 30 دقيقة (أو مقسمة قبل الوجبات، حد أقصى 20-40 ملغ).",
      notes: "أقل عرضة للتسبب بهبوط السكر الممتد مقارنة بغليبنكلاميد في القصور الكلوي البسيط.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sulfonylurea"],
      keywords: "سكري بنكرياس انسولين مينيدياب"
    },
    {
      nameAr: "أنسولين ديجلوديك + ليراغلوتايد (زولتوفاي)",
      nameEn: "Insulin Degludec / Liraglutide",
      category: "diabetes",
      scientificClass: "قلم مركب (أنسولين قاعدي + ناهض GLP-1)",
      dosage: "يُحقن تحت الجلد مرة واحدة يومياً في نفس الموعد وتُعاير الوحدات حسب سكر الصيام.",
      notes: "يجمع بين ضبط سكر الصيام وبعد الأكل مع تقليل خطر زيادة الوزن وهبوط السكر.",
      organs: ["endocrine", "heart"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين قلم سكري زولتوفاي"
    },

    // ================== 6. الضغط (pressure) ==================
    {
      nameAr: "أزيلسارتان ميدوكسوميل (إيداربي)",
      nameEn: "Azilsartan Medoxomil",
      category: "pressure",
      scientificClass: "حاصر مستقبلات الأنجيوتنسين (ARB) عالي الفعالية",
      dosage: "40-80 ملغ مرة واحدة يومياً.",
      notes: "من أقوى أدوية فئة ARB في خفض الضغط طوال 24 ساعة؛ ممنوع أثناء الحمل ويراقب البوتاسيوم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["arb"],
      keywords: "ضغط مرتفع قلب شرايين ايداربي"
    },
    {
      nameAr: "موكسونيدين (فيزيوتينس)",
      nameEn: "Moxonidine",
      category: "pressure",
      scientificClass: "ناهض مستقبلات الإيميدازولين I1 المركزي",
      dosage: "0.2 - 0.4 ملغ مرة واحدة يومياً (حتى 0.6 ملغ مقسمة).",
      notes: "مفيد لمرضى الضغط المصابين بالسمنة ومتلازمة الأيض؛ نعاسه وجفاف الفم أقل من كلونيدين ولا يوقف فجأة.",
      organs: ["heart", "brain", "endocrine"],
      bestForOrgans: ["heart"],
      interactionTags: ["cns_depressant"],
      keywords: "ضغط سمنة أيض فيزيوتينس"
    },
    {
      nameAr: "نيتروبروسيد الصوديوم (طوارئ — عناية مركزة)",
      nameEn: "Sodium Nitroprusside",
      category: "pressure",
      scientificClass: "موسع شرايين وأوردة فوري (طوارئ الضغط الخبيث)",
      dosage: "تسريب وريدي مستمر بالمضخة في العناية المركزة مع مراقبة الضغط الشرياني لحظياً.",
      notes: "يُحفظ المحلول معزوماً عن الضوء؛ يُعطى لفترات قصيرة لتجنب تسمم السيانيد في القصور الكلوي أو الكبدي.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "طوارئ ضغط خبيث تسلخ ابهر عناية مركزة نيتروبروسيد"
    },

    // ================== 7. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "بالبيريدون (إنفيجا)",
      nameEn: "Paliperidone",
      category: "psych",
      scientificClass: "مضاد ذهان غير نمطي (المستقلب النشط لريسبيريدون)",
      dosage: "3-9 ملغ مرة واحدة صباحاً (أو حقن عضلية شهرية/ربع سنوية ممتدة المفعول).",
      notes: "لا يعتمد استقلابه على الكبد فيُناسب مرضى الكبد؛ يرفع البرولاكتين وقد يطيل QT.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "فصام ذهان ابرة شهرية انفيجا"
    },
    {
      nameAr: "أغوميلاتين (فالدوكسان)",
      nameEn: "Agomelatine",
      category: "psych",
      scientificClass: "مضاد اكتئاب ناهض للميلاتونين ومناهض لـ 5-HT2C",
      dosage: "25-50 ملغ مرة واحدة قبل النوم.",
      notes: "ينظم دورة النوم في الاكتئاب دون زيادة وزن أو تأثير جنسي؛ يجب فحص وظائف الكبد قبل البدء وخلال الأشهر الأولى.",
      organs: ["brain", "gi"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "اكتئاب ارق نوم فالدوكسان"
    },
    {
      nameAr: "هيدروكسيزين (أتاراكس)",
      nameEn: "Hydroxyzine",
      category: "psych",
      scientificClass: "مضاد هيستامين مهدئ ومضاد قلق وحكة",
      dosage: "25-50 ملغ مساءً أو مقسمة للقلق والحكة والشرى.",
      notes: "بديل غير إدماني لتهدئة القلق واضطراب النوم والحكة الشديدة؛ يُحذر من إطالة QT بالجرعات العالية ولكبار السن.",
      organs: ["brain", "skin"],
      bestForOrgans: ["brain", "skin"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "قلق ارق حكة شرى حساسية اتاراكس"
    },

    // ================== 8. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "ريزيدرونات (أكتونيل)",
      nameEn: "Risedronate",
      category: "joints",
      scientificClass: "بيسفوسفونات لهشاشة العظام",
      dosage: "35 ملغ أسبوعياً (أو 150 ملغ شهرياً) على معدة فارغة تماماً.",
      notes: "يُشرب مع كوب ماء عادي كامل والبقاء بوضعية الجلوس أو الوقوف لـ 30 دقيقة قبل أي طعام أو شراب.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام عمود فقري اكتونيل"
    },
    {
      nameAr: "روموسوزوماب (إيفينيتي)",
      nameEn: "Romosozumab",
      category: "joints",
      scientificClass: "جسم مضاد بيولوجي (مثبط Sclerostin) لبناء العظم",
      dosage: "210 ملغ (حقنتان تحت الجلد) مرة واحدة كل شهر لمدة 12 شهراً فقط.",
      notes: "يبني العظم ويقلل هدمه في الهشاشة الشديدة جداً؛ ممنوع لمن لديهم تاريخ جلطة قلبية أو دماغية خلال آخر سنة.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام كسور بيولوجي ايفينيتي"
    },
    {
      nameAr: "بروبنسيد (بينيميد)",
      nameEn: "Probenecid",
      category: "joints",
      scientificClass: "طارد لحمض اليوريك عبر البول (للنقرس المزمن)",
      dosage: "250 ملغ مرتين يومياً لأسبوع ثم 500 ملغ مرتين يومياً مع الإكثار من الماء.",
      notes: "يُمنع في وجود حصى كلى سابقة أو قصور كلوي؛ يزيد تركيز البنسلينات والميثوتريكسات بالدم.",
      organs: ["joints", "urology"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "نقرس يوريك مفاصل بروبنسيد"
    },

    // ================== 9. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "تيرازوسين (هيترين)",
      nameEn: "Terazosin",
      category: "urology",
      scientificClass: "حاصر مستقبلات ألفا 1 للبروستات والضغط",
      dosage: "تبدأ بـ 1 ملغ عند النوم وتزاد تدريجياً حتى 5-10 ملغ يومياً.",
      notes: "يرخي عضلات البروستات ويخفض الضغط؛ يجب أخذ الجرعة الأولى قبل النوم لتفادي هبوط الضغط الانتصابي.",
      organs: ["urology", "heart"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "بروستات تبول تضخم ضغط هيترين"
    },
    {
      nameAr: "ألبروستاديل (كافيرجيكت)",
      nameEn: "Alprostadil",
      category: "urology",
      scientificClass: "بروستاغلاندين E1 موسع وعائي موضعي لضعف الانتصاب",
      dosage: "حقن موضعي داخل الجسم الكهفي أو تحميلة إحليلية حسب المعايرة الطبية (لا تتجاوز 3 مرات أسبوعياً).",
      notes: "بديل فعال عندما تفشل الحبوب الفموية أو تُمنع مع النيترات؛ يجب مراجعة الطوارئ فوراً إذا استمر الانتصاب >4 ساعات.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "انتصاب جنسية نيترات كافيرجيكت"
    },
    {
      nameAr: "كليندامايسين كريم وتحاميل مهبلية (دالاسين مهبلي)",
      nameEn: "Clindamycin Vaginal",
      category: "urology",
      scientificClass: "مضاد حيوي موضعي لالتهاب المهبل الجرثومي",
      dosage: "مطباق واحد من الكريم (أو تحميلة 100 ملغ) مهبلياً عند النوم لمدة 3-7 ليالٍ.",
      notes: "علاج موضعي لالتهاب المهبل البكتيري (BV)؛ يضعف الواقي الذكري المطاطي خلال العلاج وبعده بـ 72 ساعة.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "التهاب مهبل افرازات نسائية تحاميل كريم"
    },

    // ================== 10. التغذية والحميات (nutrition) ==================
    {
      nameAr: "ألفا-ليبويك أسيد (ثيوتاسيد)",
      nameEn: "Alpha-Lipoic Acid",
      category: "nutrition",
      scientificClass: "مضاد أكسدة داعم للأعصاب واستقلاب السكر",
      dosage: "600 ملغ مرة واحدة يومياً على معدة فارغة قبل الإفطار بـ 30 دقيقة (أو وريدياً بالبداية).",
      notes: "واسع الاستخدام لالتهاب وتنميل الأعصاب السكري؛ يخفض السكر قليلاً ويُفصل عن الحديد والكالسيوم.",
      organs: ["brain", "endocrine", "gi"],
      bestForOrgans: ["brain", "endocrine"],
      interactionTags: [],
      keywords: "اعصاب سكري تنميل حرقان ثيوتاسيد"
    },
    {
      nameAr: "سيفيلامير (رينفيلا / ريناجيل)",
      nameEn: "Sevelamer",
      category: "nutrition",
      scientificClass: "رابط فوسفات خالٍ من الكالسيوم لمرضى الكلى",
      dosage: "800-1600 ملغ 3 مرات يومياً مع كل وجبة طعام مباشرة.",
      notes: "يمنع امتصاص الفوسفات من الطعام لدى مرضى القصور الكلوي والغسيل دون رفع الكالسيوم؛ يخفض LDL أيضاً.",
      organs: ["urology", "gi", "joints"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "فشل كلوي غسيل كلى فوسفات رينفيلا"
    },
    {
      nameAr: "ثيامين — فيتامين B1",
      nameEn: "Thiamine (Vitamin B1)",
      category: "nutrition",
      scientificClass: "فيتامين أساسي لاستقلاب الطاقة والجهاز العصبي",
      dosage: "100 ملغ يومياً فموياً للوقاية، أو 100-500 ملغ وريدياً في الطوارئ قبل إعطاء الجلوكوز عند الاشتباه بنقصه.",
      notes: "ضروري للوقاية من اعتلال فيرنيكه الدماغي في سوء التغذية والقيء الحملي الشديد.",
      organs: ["brain", "heart"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "فيتامين ب1 اعصاب دماغ سوء تغذية طوارئ ثيامين"
    },

    // ================== 11. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "ميترونيدازول جل وكريم موضعي 0.75% (روزيكس)",
      nameEn: "Metronidazole Topical Gel",
      category: "derma",
      scientificClass: "مضاد التهاب وطفيليات موضعي للوردية",
      dosage: "يدهن بطبقة رقيقة مرتين يومياً على مناطق الاحمرار في الوجه.",
      notes: "العلاج الموضعي الأول للوردية (Rosacea) وتقليل البثور والاحمرار؛ يُحفظ بعيداً عن العينين.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "وردية احمرار وجه بثور جلد روزيكس"
    },
    {
      nameAr: "تريتينوين + هيدروكينون + فلوسينولون (تري-لوما / بيغمانورم)",
      nameEn: "Fluocinolone / Hydroquinone / Tretinoin",
      category: "derma",
      scientificClass: "الخلطة الثلاثية الطبية لعلاج الكلف والتصبغات",
      dosage: "يدهن بطبقة رقيقة مساءً فقط على التصبغات لمدة 8 أسابيع كحد أقصى.",
      notes: "يلزم الالتزام الصارم بواقي شمس صباحاً؛ ممنوع تماماً في الحمل ولا يُستعمل لأكثر من شهرين لتجنب التهيج وترقق الجلد.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "كلف تصبغات بقع تفتيح وجه بيغمانورم تري لوما"
    },
    {
      nameAr: "كالامين لوشن",
      nameEn: "Calamine Lotion",
      category: "derma",
      scientificClass: "ملطف ومبرد موضعي مضاد للحكة",
      dosage: "يُرجّ جيداً ويدهن موضعياً 3-4 مرات يومياً على الجلد المصاب.",
      notes: "آمن جداً لتهدئة حكة جدري الماء (العنقز) ولدغات الحشرات وحروق الشمس الخفيفة لدى الأطفال والكبار.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حكة جدري ماء عنقز لدغات حساسية اطفال كالامين"
    },

    // ================== 12. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "بيليموماب (بنليستا)",
      nameEn: "Belimumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي للذئبة الحمراء (مثبط BLyS)",
      dosage: "200 ملغ حقنة تحت الجلد أسبوعياً (أو 10 ملغ/كغ وريدياً كل 4 أسابيع بعد التحميل).",
      notes: "مخصص للذئبة الحمراء الجهازية والتهاب الكلى الذئبي النشط؛ يقلل الحاجة للكورتيزون ويراقب الحالة المزاجية.",
      organs: ["immune", "urology", "joints", "skin"],
      bestForOrgans: ["immune", "urology"],
      interactionTags: ["immunosuppressant"],
      keywords: "ذئبة حمراء كلى مناعة بيولوجي بنليستا"
    },
    {
      nameAr: "أناكينرا (كينيريت)",
      nameEn: "Anakinra",
      category: "immune",
      scientificClass: "مناهض مستقبل إنترلوكين-1 (IL-1Ra)",
      dosage: "100 ملغ حقنة تحت الجلد يومياً.",
      notes: "فعال لحمى البحر المتوسط المقاومة للكولشيسين، والتهاب التامور المتكرر، وأمراض الالتهاب الذاتي.",
      organs: ["immune", "joints", "heart"],
      bestForOrgans: ["immune", "heart"],
      interactionTags: ["immunosuppressant"],
      keywords: "حمى بحر متوسط تامور مناعة بيولوجي كينيريت"
    },
    {
      nameAr: "إيفيروليموس (سيرتيكان / أفينيتور)",
      nameEn: "Everolimus",
      category: "immune",
      scientificClass: "مثبط mTOR لمنع رفض الأعضاء المزروعة",
      dosage: "0.75 ملغ مرتين يومياً مبدئياً وتُعاير حسب تركيز الدواء بالدم.",
      notes: "لزراعة الكلى والقلب والكبد؛ يراقب شفاء الجروح وزلال البول والدهون بالدم.",
      organs: ["immune", "urology", "heart"],
      bestForOrgans: ["immune", "urology"],
      interactionTags: ["immunosuppressant"],
      keywords: "زراعة كلى قلب مناعة سيرتيكان"
    },

    // ================== 13. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "فلوتيكازون + أوميكليدينيوم + فيلانتيرول (تريليجي إليبتا)",
      nameEn: "Fluticasone / Umeclidinium / Vilanterol",
      category: "respiratory",
      scientificClass: "بخاخ ثلاثي (ICS + LAMA + LABA) مرة يومياً",
      dosage: "استنشاق واحد فقط كل 24 ساعة في نفس التوقيت.",
      notes: "علاج ثلاثي متكامل لحالات الانسداد الرئوي المزمن (COPD) والربو غير المنضبط؛ تجب المضمضة بعده.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو انسداد رئوي مدخنين بخاخ ثلاثي تريليجي"
    },
    {
      nameAr: "روفلوميلاست (داكساس)",
      nameEn: "Roflumilast",
      category: "respiratory",
      scientificClass: "مثبط PDE4 فموي مضاد لالتهاب الشعب المزمن",
      dosage: "500 ميكروغرام مرة واحدة يومياً (أو 250 ميكروغرام لأول 4 أسابيع).",
      notes: "يقلل نوبات تفاقم COPD الشديد المصحوب بالسعال والبلغم المزمن؛ قد يسبب نقصان وزن خفيفاً واضطراب نوم.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "انسداد رئوي قصبات مدخنين داكساس"
    },
    {
      nameAr: "تيربوتالين (بريكانيل)",
      nameEn: "Terbutaline",
      category: "respiratory",
      scientificClass: "موسع قصبات ناهض بيتا 2 سريع المفعول",
      dosage: "2.5 - 5 ملغ فموياً 3 مرات يومياً، أو استنشاقاً عند اللزوم (أو حقناً في الطوارئ).",
      notes: "للربو وتضيق القصبات، ويستخدم أيضاً في طوارئ الولادة لإرخاء تقلصات الرحم مؤقتاً؛ يسبب رجفة وتسارع نبض.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو قصبات ضيق نفس شراب حبوب بريكانيل"
    },

    // ================== 14. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "ديكسإيبوبروفين (سيريماكس)",
      nameEn: "Dexibuprofen",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (المتماكب النشط لإيبوبروفين)",
      dosage: "300-400 ملغ مرتين إلى 3 مرات يومياً بعد الطعام (بحد أقصى 1200 ملغ/يوم).",
      notes: "يعطي نفس فعالية إيبوبروفين بجرعة أقل وتحمل معدي أفضل نسبياً لآلام الأسنان والمفاصل والدورة.",
      organs: ["joints", "ent"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن اسنان مفاصل دورة سيريماكس"
    },
    {
      nameAr: "ميثيل ساليسيلات + مينثول كريم (ديب هيت / بن غاي)",
      nameEn: "Methyl Salicylate / Menthol",
      category: "pain",
      scientificClass: "مسكن ودهان موضعي مسخّن للعضلات والمفاصل",
      dosage: "يدهن ويدلك بلطف على مكان الألم 2-3 مرات يومياً.",
      notes: "لآلام العضلات والشد الرياضي والمفاصل؛ لا يوضع على جروح مفتوحة أو مع كمادة ساخنة، ويُحذر بمساحات كبيرة مع الوارفارين.",
      organs: ["joints", "skin"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "دهان مسكن عضلات شد رياضي مفاصل ديب هيت"
    },
    {
      nameAr: "نالوكسون حقن وبخاخ (ناركان — طوارئ ترياق الأفيونات)",
      nameEn: "Naloxone",
      category: "pain",
      scientificClass: "مضاد مستقبلات الأفيون (منقذ للحياة في الجرعة الزائدة)",
      dosage: "0.4 - 2 ملغ وريدياً/عضلياً أو 4 ملغ بخاخ أنفي في طوارئ تسمم الأفيونات وتثبيط التنفس.",
      notes: "يعكس مفعول المورفين والفنتانيل والترامادول والهيروين فوراً؛ مدة مفعوله أقصر من بعض الأفيونات لذا يجب استمرار المراقبة.",
      organs: ["brain", "lung"],
      bestForOrgans: ["brain", "lung"],
      interactionTags: [],
      keywords: "طوارئ ترياق تسمم افيونات مورفين تنفس نالوكسون"
    }
  );
}