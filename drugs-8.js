// drugs-8.js — الدفعة الثامنة (أدوية الديدان والطفيليات الشاملة + 53 دواءً جديداً بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    // ================== 1. أدوية الديدان والطفيليات (ضمن internal) ==================
    {
      nameAr: "ميبيندازول (فيرموكس)",
      nameEn: "Mebendazole",
      category: "internal",
      scientificClass: "مضاد ديدان معوية (بنزيميدازول)",
      dosage: "100 ملغ جرعة واحدة للديدان الدبوسية (تُكرر بعد أسبوعين)، أو 100 ملغ مرتين يومياً لـ 3 أيام للأسكارس والخطافية.",
      notes: "يعمل موضعياً داخل الأمعاء؛ يُمنع أثناء الحمل ويجب علاج جميع أفراد الأسرة في حالة الديدان الدبوسية.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "ديدان دبوسية اسكارس خطافية سوطية طفيليات فيرموكس"
    },
    {
      nameAr: "باموات البيرانتيل (كومبانترين)",
      nameEn: "Pyrantel Pamoate",
      category: "internal",
      scientificClass: "مضاد ديدان يشل العضلات العصبية للديدان",
      dosage: "11 ملغ/كغ جرعة فموية واحدة (بحد أقصى 1 غرام)، تُكرر بعد أسبوعين للدبوسية.",
      notes: "فعال للديدان الدبوسية والأسكارس والخطافية؛ لا يُجمع مع البيبرازين لتضاد آلية العمل.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "ديدان دبوسية اسكارس اطفال شراب كومبانترين"
    },
    {
      nameAr: "بيبرازين (أنتيبار)",
      nameEn: "Piperazine",
      category: "internal",
      scientificClass: "مضاد ديدان مرخي لعضلات الدودة",
      dosage: "للأسكارس: 50-75 ملغ/كغ يومياً لـ يومين (حد أقصى 3.5 غرام)؛ للدبوسية: 65 ملغ/كغ يومياً لـ 7 أيام.",
      notes: "يشل الديدان فتخرج حية مع البراز؛ يُمنع في مرضى الصرع والقصور الكلوي أو الكبدي الشديد.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "ديدان اسكارس دبوسية شراب انتيبار"
    },
    {
      nameAr: "برازيكوانتيل (بيلتريسيد / ديستوسيد)",
      nameEn: "Praziquantel",
      category: "internal",
      scientificClass: "مضاد ديدان للبلهارسيا والشريطية والمثقوبة",
      dosage: "للبلهارسيا: 20 ملغ/كغ 3 مرات في يوم واحد؛ للشريطية: 5-10 ملغ/كغ جرعة واحدة مع الأكل.",
      notes: "تُبلع الأقراص كاملة مع الماء دون مضغ لمرارتها؛ يُمنع في داء الكيسات المذنبة بالعين.",
      organs: ["gi", "urology", "brain"],
      bestForOrgans: ["gi", "urology"],
      interactionTags: [],
      keywords: "بلهارسيا ديدان شريطية مثقوبة ديستوسيد بيلتريسيد"
    },
    {
      nameAr: "نيكلوزاميد (يوميسان)",
      nameEn: "Niclosamide",
      category: "internal",
      scientificClass: "مضاد ديدان شريطية معوية",
      dosage: "2 غرام (4 أقراص) جرعة واحدة بعد إفطار خفيف لشريطية البقر والسمك، أو لـ 7 أيام للشريطية القزمة.",
      notes: "يجب مضغ الأقراص جيداً جداً قبل البلع (أو سحقها بماء للأطفال)؛ لا يقتل البيض.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "ديدان شريطية وحيدة معوية يوميسان"
    },
    {
      nameAr: "إيفرمكتين (ستروميكتول / إيفرزين)",
      nameEn: "Ivermectin",
      category: "internal",
      scientificClass: "مضاد ديدان أسطوانية وطفيليات وجرب",
      dosage: "150-200 ميكروغرام/كغ جرعة واحدة على معدة فارغة (تُكرر بعد 7-14 يوماً للجرب).",
      notes: "العلاج الأول للديدان الأسطوانية (Strongyloides) والفيلاريا والجرب؛ يُتجنب في الحمل والأطفال دون 15 كغم.",
      organs: ["gi", "skin"],
      bestForOrgans: ["gi", "skin"],
      interactionTags: [],
      keywords: "ديدان اسطوانية جرب طفيليات ايفرزين ستروميكتول"
    },
    {
      nameAr: "تريكلابيندازول (إيغاتين)",
      nameEn: "Triclabendazole",
      category: "internal",
      scientificClass: "مضاد ديدان مثقوبة كبدية",
      dosage: "10 ملغ/كغ جرعة واحدة بعد الطعام (أو جرعتان بفاصل 12 ساعة للإصابة الشديدة).",
      notes: "العلاج النوعي لدودة الكبد (Fascioliasis)؛ قد يسبب ألماً بالربع العلوي الأيمن نتيجة موت الطفيلي.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: ["qt_prolonging"],
      keywords: "دودة كبد متورقات طفيليات ايغاتين"
    },
    {
      nameAr: "ديثيل كاربامازين (هيترازان)",
      nameEn: "Diethylcarbamazine",
      category: "internal",
      scientificClass: "مضاد فيلاريا وديدان خيطية دموية",
      dosage: "6 ملغ/كغ يومياً مقسمة على 3 جرعات لمدة 12 يوماً (تُدرّج بالبداية).",
      notes: "لداء الفيلاريات اللمفاوية (داء الفيل)؛ يُمنع في العمى النهري لتجنب تفاعلات العين الشديدة.",
      organs: ["immune", "skin"],
      bestForOrgans: ["immune"],
      interactionTags: [],
      keywords: "فيلاريا داء الفيل ديدان خيطية هيترازان"
    },
    {
      nameAr: "باموات البيرفينيوم (موفين)",
      nameEn: "Pyrvinium Pamoate",
      category: "internal",
      scientificClass: "مضاد ديدان دبوسية موضعي غير ممتص",
      dosage: "5 ملغ/كغ جرعة واحدة (بحد أقصى 350 ملغ) وتُكرر بعد 2-3 أسابيع.",
      notes: "لا يُمتص من الأمعاء تقريباً؛ يلوّن البراز بالأحمر الزاهي بشكل غير ضار وتُبلع أقراصه دون مضغ.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "ديدان دبوسية حكة شرج اطفال موفين"
    },
    {
      nameAr: "نيتازوكسانيد (نانازوكسيد / ألينيا)",
      nameEn: "Nitazoxanide",
      category: "internal",
      scientificClass: "مضاد طفيليات أولية وديدان واسع الطيف",
      dosage: "500 ملغ كل 12 ساعة لمدة 3 أيام مع الطعام (100-200 ملغ كل 12 ساعة للأطفال).",
      notes: "فعال للجيارديا والكريبتوسبوريديوم وبعض الديدان؛ قد يغير لون البول للأصفر المخضر.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "طفيليات جيارديا اسهال ديدان شراب نانازوكسيد"
    },
    {
      nameAr: "تينيدازول (فاسيجين)",
      nameEn: "Tinidazole",
      category: "internal",
      scientificClass: "مضاد أوليات وبكتيريا لاهوائية",
      dosage: "2 غرام جرعة واحدة مع الطعام للجيارديا والمشعرات، أو 2 غرام يومياً لـ 3 أيام للأميبا.",
      notes: "تحمل معدي أفضل من فلاجيل؛ يُمنع شرب الكحول أثناء العلاج وبعده بـ 3 أيام.",
      organs: ["gi", "urology"],
      bestForOrgans: ["gi", "urology"],
      interactionTags: [],
      keywords: "اميبا جيارديا طفيليات مشعرات فاسيجين"
    },
    {
      nameAr: "سيكنيدازول (سيكنول)",
      nameEn: "Secnidazole",
      category: "internal",
      scientificClass: "مضاد طفيليات أولية طويل المفعول",
      dosage: "2 غرام جرعة واحدة قبل الأكل مباشرة للبالغين (30 ملغ/كغ للأطفال).",
      notes: "يعالج الأميبا والجيارديا والتهاب المهبل الجرثومي بجرعة يوم واحد؛ يُتجنب في الحمل والرضاعة.",
      organs: ["gi", "urology"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "اميبا جيارديا طفيليات جرعة واحدة سيكنول"
    },
    {
      nameAr: "بارومومايسين (هوماتين)",
      nameEn: "Paromomycin",
      category: "internal",
      scientificClass: "مضاد أميبا وطفيليات معوية لا يُمتص",
      dosage: "25-35 ملغ/كغ يومياً مقسمة على 3 جرعات مع الوجبات لمدة 7 أيام.",
      notes: "خيار آمن ومفضل لتطهير الأمعاء من أكياس الأميبا، ومناسب في الحمل لقلة امتصاصه.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "اميبا طفيليات اكياس حامل هوماتين"
    },
    {
      nameAr: "ديلوكسانيد فوروات (فوراميد)",
      nameEn: "Diloxanide Furoate",
      category: "internal",
      scientificClass: "مبيد أكياس الأميبا المعوية",
      dosage: "500 ملغ 3 مرات يومياً لمدة 10 أيام للبالغين.",
      notes: "يقضي على الأكياس المتحوصلة للأميبا بعد فلاجيل أو لدى حاملي العدوى بدون أعراض.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "اميبا اكياس طفيليات معدة فوراميد"
    },

    // ================== 2. الأنف والأذن والحنجرة (ent) ==================
    {
      nameAr: "أموكسيسيلين (أموكسيل)",
      nameEn: "Amoxicillin",
      category: "ent",
      scientificClass: "مضاد حيوي بنسلين واسع الطيف",
      dosage: "500 ملغ كل 8 ساعات (أو 1000 ملغ كل 12 ساعة) لمدة 7-10 أيام.",
      notes: "أساسي لالتهاب الحلق واللوزتين والأذن الوسطى والجيوب غير المقاومة؛ آمن في الحمل.",
      organs: ["ent", "lung", "urology"],
      bestForOrgans: ["ent"],
      interactionTags: ["penicillin"],
      keywords: "لوز اذن حنجرة اسنان شراب اموكسيل"
    },
    {
      nameAr: "زايلوميتازولين بخاخ أنف (أوتريفين العادي)",
      nameEn: "Xylometazoline Nasal Spray",
      category: "ent",
      scientificClass: "مزيل احتقان أنفي موضعي",
      dosage: "بخة واحدة في كل فتحة أنف 2-3 مرات يومياً لمدة لا تزيد عن 5 أيام.",
      notes: "يخفف احتقان الزكام سريعاً؛ الاستعمال المطول يسبب ارتداد الاحتقان وتُحذر الجرعات العالية في الضغط.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "احتقان انف زكام انسداد بخاخ"
    },
    {
      nameAr: "بيلاستين (بليكستين)",
      nameEn: "Bilastine",
      category: "ent",
      scientificClass: "مضاد هيستامين حديث غير مسبب للنعاس",
      dosage: "20 ملغ مرة واحدة يومياً قبل الأكل بساعة أو بعده بساعتين.",
      notes: "لا يسبب نعاساً نهائياً؛ يجب أخذه بعيداً عن الطعام وعصائر الفاكهة لضمان امتصاصه.",
      organs: ["ent", "skin"],
      bestForOrgans: ["ent", "skin"],
      interactionTags: [],
      keywords: "حساسية انف شرى عطاس حكة بليكستين"
    },
    {
      nameAr: "أزيلاستين بخاخ أنفي (أستيلين)",
      nameEn: "Azelastine Nasal Spray",
      category: "ent",
      scientificClass: "مضاد هيستامين أنفي سريع المفعول",
      dosage: "بخة إلى بختين في كل فتحة أنف مرتين يومياً.",
      notes: "يبدأ مفعوله خلال 15 دقيقة؛ قد يترك طعماً مراً خفيفاً في الحلق عند إمالة الرأس للخلف.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "بخاخ انف حساسية عطاس استيلين"
    },

    // ================== 3. الجملة العصبية (neuro) ==================
    {
      nameAr: "تريهاكسيفينيديل (أرتان)",
      nameEn: "Trihexyphenidyl",
      category: "neuro",
      scientificClass: "مضاد كولين لباركنسون والآثار العصبية لمضادات الذهان",
      dosage: "2 ملغ 2-3 مرات يومياً (يُبدأ بـ 1 ملغ ويُدرّج).",
      notes: "يخفف الرعاش والتصلب الناتج عن أدوية الذهان؛ قد يسبب جفاف فم وإمساكاً وتشوش رؤية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "باركنسون رعاش تيبس اعصاب ارتان"
    },
    {
      nameAr: "روبينيرول (ريكويب)",
      nameEn: "Ropinirole",
      category: "neuro",
      scientificClass: "ناهض مستقبلات الدوبامين",
      dosage: "0.25 ملغ 3 مرات لباركنسون، أو 0.25-2 ملغ مساءً لتململ الساقين.",
      notes: "يقلل الحاجة لحك الساقين ليلاً ويعالج باركنسون؛ قد يسبب غثياناً وهبوط ضغط انتصابي.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "باركنسون تململ ساقين ريكويب"
    },
    {
      nameAr: "ريفاستيغمين كبسولات ولصقات (إكسيلون)",
      nameEn: "Rivastigmine",
      category: "neuro",
      scientificClass: "مثبط كولين إستيراز للخرف وألزهايمر",
      dosage: "لصقة 4.6 ملغ يومياً ثم 9.5 ملغ، أو كبسولات 1.5-6 ملغ مرتين مع الطعام.",
      notes: "تتميز اللصقات بتقليل الغثيان وتُبدل كل 24 ساعة في موضع مختلف على الجلد.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "زهايمر خرف ذاكرة لصقة اكسيلون"
    },
    {
      nameAr: "زولبيديم (ستيلنوكس)",
      nameEn: "Zolpidem",
      category: "neuro",
      scientificClass: "منوم غير بنزوديازيبيني (Z-drug)",
      dosage: "5-10 ملغ قبل النوم مباشرة (5 ملغ للنساء وكبار السن) لأقصر مدة.",
      notes: "مخصص للأرق قصير الأمد؛ يُؤخذ عند التوجه للسرير مع توفير 7-8 ساعات للنوم لتجنب النعاس الصباحي.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "ارق نوم منوم ستيلنوكس"
    },

    // ================== 4. الباطنية (internal) ==================
    {
      nameAr: "تراميبوتين (ترياكتون / ديبريدات)",
      nameEn: "Trimebutine",
      category: "internal",
      scientificClass: "منظم لحركة الأمعاء والقولون",
      dosage: "100-200 ملغ 3 مرات يومياً قبل الأكل بـ 15-30 دقيقة.",
      notes: "ممتاز للقولون العصبي سواء الإمساك أو الإسهال، ولتقلصات المعدة والأمعاء.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "قولون عصبي مغص تقلصات معدة ديبريدات ترياكتون"
    },
    {
      nameAr: "سيميثيكون (ديفلات / إسبوميزان)",
      nameEn: "Simethicone",
      category: "internal",
      scientificClass: "طارد للغازات ومضاد للانتفاخ",
      dosage: "40-125 ملغ بعد الوجبات وعند النوم (متوفر كنقط لمغص الرضع).",
      notes: "يعمل فيزيائياً داخل المعدة ولا يُمتص بالدم، لذا هو آمن تماماً للرضع والحوامل.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "غازات انتفاخ مغص رضع بطن ديفلات"
    },
    {
      nameAr: "سوكرالفات (أولسيفيت / كارافيت)",
      nameEn: "Sucralfate",
      category: "internal",
      scientificClass: "مغلّف ومجبر لقرحة المعدة والاثني عشر",
      dosage: "1 غرام 4 مرات يومياً قبل الوجبات بساعة وعند النوم.",
      notes: "يشكل طبقة عازلة فوق القرحة؛ يجب فصله بساعتين عن باقي الأدوية لمنع إعاقة امتصاصها.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "قرحة معدة اثني عشر التهاب مريء"
    },
    {
      nameAr: "ليفوثيروكسين (إلتروكسين / يوثروكس)",
      nameEn: "Levothyroxine",
      category: "internal",
      scientificClass: "هرمون الغدة الدرقية الصناعي (T4)",
      dosage: "25-150 ميكروغرام مرة واحدة يومياً حسب وزن المريض وفحص TSH.",
      notes: "يُؤخذ على معدة فارغة صباحاً قبل الإفطار بـ 30-60 دقيقة ويُفصل 4 ساعات عن الحديد والكالسيوم.",
      organs: ["endocrine", "heart"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "غدة درقية خمول كسل درقية التروكسين يوثروكس"
    },
    {
      nameAr: "كاربيمازول (نيوميركازول)",
      nameEn: "Carbimazole",
      category: "internal",
      scientificClass: "مثبط تصنيع هرمون الغدة الدرقية",
      dosage: "15-40 ملغ يومياً مبدئياً ثم تُخفض لصيانة 5-15 ملغ يومياً.",
      notes: "لفرط نشاط الغدة الدرقية؛ يجب مراجعة الطبيب فوراً عند ظهور التهاب حلق أو حمى (لفحص كريات الدم).",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "فرط نشاط درقية غدة درقية نيوميركازول"
    },

    // ================== 5. القلب والأوردة والأوعية (cardio) ==================
    {
      nameAr: "فوندابارينوكس (أريكسترا)",
      nameEn: "Fondaparinux",
      category: "cardio",
      scientificClass: "مثبط انتقائي للعامل Xa تحت الجلد",
      dosage: "2.5 ملغ للوقاية، أو 5-10 ملغ حسب الوزن مرة واحدة يومياً تحت الجلد.",
      notes: "بديل آمن في حالات نقص الصفيحات المحدث بالهيبارين (HIT) والجلطات الوريدية والقلبية.",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "مميع جلطة تخثر ابرة اريكسترا"
    },
    {
      nameAr: "براسوغريل (إفيينت)",
      nameEn: "Prasugrel",
      category: "cardio",
      scientificClass: "مضاد صفائح دموية قوي (P2Y12)",
      dosage: "60 ملغ جرعة تحميلية ثم 10 ملغ يومياً مع الأسبرين (5 ملغ لمن وزنهم <60 كغم).",
      notes: "بعد القسطرة والجلطات القلبية؛ ممنوع تماماً لمن لديهم تاريخ سكتة دماغية أو نزف دماغي سابق.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["antiplatelet"],
      keywords: "قسطرة دعامة جلطة قلب افيينت"
    },
    {
      nameAr: "ديبيريدامول (بيرسانتين)",
      nameEn: "Dipyridamole",
      category: "cardio",
      scientificClass: "مضاد صفائح وموسع وعائي",
      dosage: "75-100 ملغ 3-4 مرات يومياً (أو 200 ملغ ممتد مع الأسبرين للوقاية من السكتة).",
      notes: "يُستخدم للوقاية الثانوية من السكتات الدماغية ومع صمامات القلب؛ قد يسبب صداعاً بالبداية.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart", "brain"],
      interactionTags: ["antiplatelet"],
      keywords: "جلطة دماغ سكتة مميع بيرسانتين"
    },
    {
      nameAr: "نيكورانديل (إيكوريل)",
      nameEn: "Nicorandil",
      category: "cardio",
      scientificClass: "فاتح قنوات البوتاسيوم ومانح نيترات",
      dosage: "10-20 ملغ مرتين يومياً (يُبدأ بـ 5 ملغ لتجنب الصداع).",
      notes: "لوقاية الذبحة الصدرية المستقرة؛ ممنوع تماماً مع فياجرا وسياليس وقد يسبب تقرحات فموية نادراً.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["nitrate"],
      keywords: "ذبحة صدرية قلب شرايين ايكوريل"
    },

    // ================== 6. السكري (diabetes) ==================
    {
      nameAr: "كاناغليفلوزين (إنفوكانا)",
      nameEn: "Canagliflozin",
      category: "diabetes",
      scientificClass: "مثبط SGLT2 للسكري وحماية الكلى",
      dosage: "100-300 ملغ مرة واحدة يومياً قبل أول وجبة.",
      notes: "يخفض السكر ويحمي الكلى في اعتلال الكلى السكري؛ يجب الإكثار من الماء ومراقبة القدمين.",
      organs: ["endocrine", "urology", "heart"],
      bestForOrgans: ["endocrine", "urology"],
      interactionTags: [],
      keywords: "سكري كلى قلب انفوكانا"
    },
    {
      nameAr: "ساكساغليبتين (أونغليزا)",
      nameEn: "Saxagliptin",
      category: "diabetes",
      scientificClass: "مثبط إنزيم DPP-4",
      dosage: "5 ملغ مرة واحدة يومياً (2.5 ملغ في القصور الكلوي).",
      notes: "يضبط السكر دون زيادة وزن؛ يُتجنب في مرضى فشل القلب المتقدم.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري تراكمي اونغليزا"
    },
    {
      nameAr: "دولاغلوتايد (تروليسيتي)",
      nameEn: "Dulaglutide",
      category: "diabetes",
      scientificClass: "ناهض مستقبلات GLP-1 أسبوعي",
      dosage: "0.75 - 1.5 ملغ حقنة تحت الجلد مرة واحدة أسبوعياً (وحتى 4.5 ملغ).",
      notes: "قلم جاهز وسهل الاستخدام مرة أسبوعياً ويقلل مخاطر القلب؛ قد يسبب غثياناً بالبداية.",
      organs: ["endocrine", "heart", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري قلم ابرة اسبوعي تروليسيتي"
    },
    {
      nameAr: "أنسولين ليسبرو (هيومالوغ)",
      nameEn: "Insulin Lispro",
      category: "diabetes",
      scientificClass: "أنسولين سريع المفعول جداً للوجبات",
      dosage: "يُحقن تحت الجلد قبل الوجبة مباشرة بـ 0-15 دقيقة حسب الوحدات.",
      notes: "يبدأ مفعوله خلال 15 دقيقة؛ يُعطى فقط عند توفر الوجبة لتجنب هبوط السكر.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين سريع قلم سكري هيومالوغ"
    },

    // ================== 7. الضغط (pressure) ==================
    {
      nameAr: "أولميسارتان (أولميتيك)",
      nameEn: "Olmesartan",
      category: "pressure",
      scientificClass: "حاصر مستقبلات الأنجيوتنسين (ARB)",
      dosage: "20-40 ملغ مرة واحدة يومياً.",
      notes: "خافض ضغط قوي يدوم 24 ساعة؛ ممنوع أثناء الحمل ونادراً ما يسبب إسهالاً مزمناً مع طول الاستخدام.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["arb"],
      keywords: "ضغط قلب شرايين اولميتيك"
    },
    {
      nameAr: "أتينولول (تينورمين)",
      nameEn: "Atenolol",
      category: "pressure",
      scientificClass: "حاصر بيتا 1 انتقائي",
      dosage: "25-100 ملغ مرة واحدة يومياً.",
      notes: "يخفض الضغط والنبض؛ يُتجنب في الربو وتُعدل جرعته في القصور الكلوي ولا يوقف فجأة.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["beta_blocker"],
      keywords: "ضغط خفقان قلب تينورمين"
    },
    {
      nameAr: "برازوسين (ميني بريس)",
      nameEn: "Prazosin",
      category: "pressure",
      scientificClass: "حاصر ألفا 1 موسع للأوعية",
      dosage: "1 ملغ عند النوم مبدئياً وتزاد تدريجياً حتى 2-5 ملغ مرتين يومياً.",
      notes: "تؤخذ الجرعة الأولى عند النوم لتجنب هبوط الضغط المفاجئ؛ يُستخدم أيضاً للكوابيس في PTSD.",
      organs: ["heart", "urology", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: [],
      keywords: "ضغط بروستات كوابيس ميني بريس"
    },
    {
      nameAr: "ديلتيازيم (كارديزيم / ألتياكم)",
      nameEn: "Diltiazem",
      category: "pressure",
      scientificClass: "حاصر قنوات كالسيوم غير ثنائي هيدروبيريدين",
      dosage: "120-360 ملغ يومياً (ممتد المفعول) للضغط أو الذبحة وتنظيم النبض.",
      notes: "يبطئ النبض ويخفض الضغط؛ يُمنع جمعه مع حاصرات بيتا في تباطؤ القلب أو فشل القلب الانقباضي.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["ccb"],
      keywords: "ضغط نبض تسارع ذبحة كارديزيم"
    },

    // ================== 8. النفسية والاكتئاب (psych) ==================
    {
      nameAr: "فلوفوكسامين (فافيرين)",
      nameEn: "Fluvoxamine",
      category: "psych",
      scientificClass: "مثبط استرداد سيروتونين انتقائي (SSRI)",
      dosage: "50 ملغ مساءً وتزاد تدريجياً حتى 100-300 ملغ يومياً.",
      notes: "المرجع الأشهر للوسواس القهري؛ تداخلاته الكبدية كثيرة ويُمنع مع تيزانيدين.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["ssri", "serotonergic"],
      keywords: "وسواس قهري قلق اكتئاب فافيرين"
    },
    {
      nameAr: "بوبروبيون (ويلبوترين)",
      nameEn: "Bupropion",
      category: "psych",
      scientificClass: "مثبط استرداد الدوبامين والنورأدرينالين",
      dosage: "150 ملغ صباحاً، وقد ترفع إلى 300 ملغ يومياً.",
      notes: "لا يسبب زيادة وزن أو ضعفاً جنسياً ويُساعد في ترك التدخين؛ يُمنع في مرضى الصرع.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "اكتئاب ترك تدخين طاقة ويلبوترين"
    },
    {
      nameAr: "ترازودون (تريتيكو)",
      nameEn: "Trazodone",
      category: "psych",
      scientificClass: "مضاد اكتئاب ومنوم (SARI)",
      dosage: "50-100 ملغ قبل النوم للأرق، أو 150-300 ملغ للاكتئاب.",
      notes: "مفيد للأرق المزمن دون إدمان البنزوديازيبين؛ قد يسبب دوخة عند الوقوف ونادراً انتصاباً مؤلماً.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["serotonergic", "cns_depressant", "qt_prolonging"],
      keywords: "ارق نوم اكتئاب قلق تريتيكو"
    },
    {
      nameAr: "سولبيريد (دوغماتيل)",
      nameEn: "Sulpiride",
      category: "psych",
      scientificClass: "مضاد ذهان ومنظم نفسي-جسدي",
      dosage: "50 ملغ 2-3 مرات يومياً للقلق والقولون العصبي، أو 200-800 ملغ للذهان.",
      notes: "واسع الاستخدام للقلق المصحوب بأعراض معدة وقولون؛ يرفع هرمون الحليب (البرولاكتين).",
      organs: ["brain", "gi"],
      bestForOrgans: ["brain", "gi"],
      interactionTags: ["qt_prolonging", "cns_depressant"],
      keywords: "قولون قلق توتر معدة دوخة دوغماتيل"
    },

    // ================== 9. المفاصل والعمود الفقري (joints) ==================
    {
      nameAr: "سيكلوبنزابرين (فلكسيريل)",
      nameEn: "Cyclobenzaprine",
      category: "joints",
      scientificClass: "مرخي عضلات مركزي قصير الأمد",
      dosage: "5-10 ملغ 3 مرات يومياً (أو مساءً) لمدة لا تتجاوز 2-3 أسابيع.",
      notes: "لتشنجات الظهر والرقبة الحادة؛ يسبب نعاساً وجفاف فم وله تداخل سيروتونيني.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant", "serotonergic"],
      keywords: "شد عضلي ظهر رقبة تشنج فلكسيريل"
    },
    {
      nameAr: "حمض الإيباندرونيك (بونيفا)",
      nameEn: "Ibandronic Acid",
      category: "joints",
      scientificClass: "بيسفوسفونات شهري لهشاشة العظام",
      dosage: "150 ملغ قرص واحد شهرياً على الريق (أو 3 ملغ وريدياً كل 3 أشهر).",
      notes: "يُشرب مع كوب ماء كامل ويبقى المريض منتصباً لـ 60 دقيقة قبل الأكل.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام شهري بونيفا"
    },
    {
      nameAr: "دياكيريئين (أرتيرودار)",
      nameEn: "Diacerein",
      category: "joints",
      scientificClass: "مثبط إنترلوكين-1 لخشونة المفاصل",
      dosage: "50 ملغ مرة واحدة مساءً لأسبوعين، ثم 50 ملغ مرتين يومياً مع الأكل.",
      notes: "يبطئ تآكل غضروف الركبة والورك؛ يبدأ تدريجياً لتقليل الإسهال ويصبغ البول بلون داكن غير ضار.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "خشونة ركبة غضروف مفاصل ارتيرودار"
    },
    {
      nameAr: "كالسيتونين بخاخ أنفي (مياكالسيك)",
      nameEn: "Calcitonin Salmon",
      category: "joints",
      scientificClass: "هرمون منظم للكالسيوم ومخفف لآلام كسور الهشاشة",
      dosage: "بخة واحدة (200 وحدة) يومياً بالتناوب بين فتحتي الأنف.",
      notes: "مفيد لتخفيف ألم كسور الفقرات الحاد المصاحب لهشاشة العظام وخفض الكالسيوم المرتفع.",
      organs: ["joints", "ent"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "هشاشة عظام كسور فقرات الم مياكالسيك"
    },

    // ================== 10. التناسلية والجهاز البولي (urology) ==================
    {
      nameAr: "تولتيرودين (ديتروسيتول)",
      nameEn: "Tolterodine",
      category: "urology",
      scientificClass: "مضاد كولين لفرط نشاط المثانة",
      dosage: "2 ملغ مرتين يومياً (أو 4 ملغ ممتد المفعول مرة يومياً).",
      notes: "يقلل الإلحاح وسلس البول بجفاف فم أقل نسبياً من أوكسي بوتينين.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: ["qt_prolonging"],
      keywords: "مثانة سلس تبول ديتروسيتول"
    },
    {
      nameAr: "فاردينافيل (ليفيترا)",
      nameEn: "Vardenafil",
      category: "urology",
      scientificClass: "مثبط PDE5 لضعف الانتصاب",
      dosage: "10 ملغ (5-20 ملغ) قبل العلاقة بـ 30-60 دقيقة.",
      notes: "فعال لمرضى السكري؛ ممنوع تماماً مع أدوية النيترات القلبية ويحذر من إطالة QT.",
      organs: ["urology", "heart"],
      bestForOrgans: ["urology"],
      interactionTags: ["pde5", "qt_prolonging"],
      keywords: "انتصاب جنسية سكري ليفيترا"
    },
    {
      nameAr: "دوتاستيرايد (أفودارت)",
      nameEn: "Dutasteride",
      category: "urology",
      scientificClass: "مثبط 5-ألفا ريدوكتاز مزدوج للبروستات",
      dosage: "0.5 ملغ كبسولة واحدة يومياً.",
      notes: "يُقلص حجم البروستات المتضخمة ويقلل الحاجة للجراحة؛ ممنوع لمسه أو تناوله من قِبل الحوامل.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "بروستات تضخم تبول افودارت"
    },
    {
      nameAr: "فينازوبيريدين (بيريديوم)",
      nameEn: "Phenazopyridine",
      category: "urology",
      scientificClass: "مسكن موضعي لمجرى البول",
      dosage: "100-200 ملغ 3 مرات يومياً بعد الأكل لمدة أقصاها يومان مع المضاد الحيوي.",
      notes: "يزيل حرقان وألم البول سريعاً؛ يلون البول بالبرتقالي-الأحمر، ويُمنع في التفوّل (G6PD) والقصور الكلوي.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "حرقان بول الم مسالك مثانة بيريديوم"
    },

    // ================== 11. التغذية والحميات (nutrition) ==================
    {
      nameAr: "فيتامين B المركب (نيوروبين B1-B6-B12)",
      nameEn: "Vitamin B Complex (B1/B6/B12)",
      category: "nutrition",
      scientificClass: "مركب فيتامينات الأعصاب والتمثيل الغذائي",
      dosage: "قرص واحد يومياً بعد الطعام (أو حقنة عضلية 2-3 مرات أسبوعياً للحالات الحادة).",
      notes: "يدعم صحة الأعصاب الطرفية في السكري وآلام الظهر والوهن العام.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "فيتامين ب اعصاب تنميل طاقة نيوروبين"
    },
    {
      nameAr: "بيوتين (فيتامين B7)",
      nameEn: "Biotin",
      category: "nutrition",
      scientificClass: "فيتامين داعم للشعر والأظافر والجلد",
      dosage: "2.5 - 10 ملغ يومياً.",
      notes: "يُوقف قبل فحوصات الغدة الدرقية والقلب بـ 48-72 ساعة لأنه قد يعطي نتائج مخبرية خاطئة.",
      organs: ["skin", "endocrine"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "شعر اظافر تساقط جلد بيوتين"
    },
    {
      nameAr: "سيلينيوم (سيلينيوم ACE)",
      nameEn: "Selenium",
      category: "nutrition",
      scientificClass: "معدن مضاد أكسدة داعم للغدة الدرقية والمناعة",
      dosage: "55-200 ميكروغرام يومياً مع الطعام.",
      notes: "يساعد في دعم المناعة وتقليل الأجسام المضادة في التهاب الغدة الدرقية المناعي (هاشيموتو).",
      organs: ["immune", "endocrine"],
      bestForOrgans: ["immune", "endocrine"],
      interactionTags: [],
      keywords: "مناعة مضاد اكسدة درقية هاشيموتو سيلينيوم"
    },

    // ================== 12. الأدوية الجلدية بأنواعها (derma) ==================
    {
      nameAr: "بيتاميثازون + كلوتريمازول + جنتامايسين (كوادريدرم)",
      nameEn: "Betamethasone / Clotrimazole / Gentamicin",
      category: "derma",
      scientificClass: "كريم ثلاثي (كورتيزون + مضاد فطريات + مضاد بكتيريا)",
      dosage: "يدهن مرتين يومياً لأقصر فترة ممكنة (5-7 أيام).",
      notes: "للالتهابات الجلدية المختلطة؛ يُتجنب استخدامه المطول أو على الوجه ومنطقة الحفاض.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "جلد التهاب فطريات بكتيريا حساسية كوادريدرم"
    },
    {
      nameAr: "كالسيبوتريول (دايفونيكس)",
      nameEn: "Calcipotriol",
      category: "derma",
      scientificClass: "نظير فيتامين D3 خالٍ من الكورتيزون للصدفية",
      dosage: "يدهن مرتين يومياً على لويحات الصدفية (الحد الأقصى 100 غرام أسبوعياً).",
      notes: "خيار آمن للمداومة في الصدفية دون ترقق الجلد؛ تُغسل اليدان بعد الدهن.",
      organs: ["skin", "immune"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "صدفية قشور جلد بدون كورتيزون دايفونيكس"
    },
    {
      nameAr: "مينوكسيديل موضعي 2% و5% (روجين / هيرغرو)",
      nameEn: "Minoxidil Topical",
      category: "derma",
      scientificClass: "محفز موضعي لنمو الشعر",
      dosage: "1 مل (6-8 بخات) على فروة الرأس الجافة مرتين يومياً للرجال، ومرة للرغوة 5% أو مرتين 2% للنساء.",
      notes: "يتطلب استمرارية 4-6 أشهر لرؤية النتائج؛ قد يحدث تساقط مؤقت في الأسابيع الأولى وممنوع في الحمل.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "تساقط شعر صلع وراثي فروة راس مينوكسيديل"
    },
    {
      nameAr: "حمض الأزيليك 20% كريم (سكينورين)",
      nameEn: "Azelaic Acid",
      category: "derma",
      scientificClass: "مضاد التهاب ومفتح آمن لحب الشباب والوردية",
      dosage: "يدهن مرتين يومياً على بشرة نظيفة وجافة.",
      notes: "من الخيارات الآمنة في الحمل والرضاعة لعلاج حب الشباب والوردية والتصبغات بعد الحبوب.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "حب شباب وردية تصبغات حامل سكينورين"
    },

    // ================== 13. الأدوية المناعية كلها (immune) ==================
    {
      nameAr: "إنفليكسيماب (ريميكيد)",
      nameEn: "Infliximab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي وريدي (مثبط TNF)",
      dosage: "3-5 ملغ/كغ بالتسريب الوريدي في الأسبوع 0، 2، 6 ثم كل 8 أسابيع.",
      notes: "لمرض كرون والتهاب القولون التقرحي والروماتويد والصدفية؛ يجب فحص السل والكبد قبل البدء.",
      organs: ["immune", "gi", "joints", "skin"],
      bestForOrgans: ["immune", "gi"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي كرون قولون تقرحي روماتويد ريميكيد"
    },
    {
      nameAr: "سيروليموس (رابامون)",
      nameEn: "Sirolimus",
      category: "immune",
      scientificClass: "مثبط mTOR مانع لرفض الأعضاء المزروعة",
      dosage: "2 ملغ يومياً بعد جرعة تحميلية (تُعاير حسب تركيز الدم).",
      notes: "لزراعة الكلى؛ يؤخر التئام الجروح فيُوقف مؤقتاً قبل العمليات ويرفع الدهون بالدم.",
      organs: ["immune", "urology"],
      bestForOrgans: ["immune", "urology"],
      interactionTags: ["immunosuppressant"],
      keywords: "زراعة كلى مناعة رابامون"
    },
    {
      nameAr: "توفاسيتينيب (زيلجانز)",
      nameEn: "Tofacitinib",
      category: "immune",
      scientificClass: "مثبط إنزيمات JAK فموي",
      dosage: "5 ملغ مرتين يومياً للروماتويد (أو 10 ملغ مرتين لبدء القولون التقرحي).",
      notes: "دواء فموي بديل للبيولوجي؛ يفحص السل وتُراقب الدهون والدم واحتمالية الجلطات والعدوى.",
      organs: ["immune", "joints", "gi"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "روماتويد قولون تقرحي مناعة زيلجانز"
    },

    // ================== 14. الجهاز التنفسي (respiratory) ==================
    {
      nameAr: "فلوتيكازون بخاخ فموي (فليكسوتايد)",
      nameEn: "Fluticasone Inhaler",
      category: "respiratory",
      scientificClass: "كورتيزون استنشاقي وقائي للربو",
      dosage: "100-500 ميكروغرام مرتين يومياً حسب شدة الربو.",
      notes: "يسيطر على التهاب الشعب الهوائية المزمن؛ لا ينفع في النوبة الطارئة وتجب المضمضة بعده.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: ["corticosteroid"],
      keywords: "ربو قصبات بخاخ كورتيزون فليكسوتايد"
    },
    {
      nameAr: "سالميتيرول بخاخ (سيريفينت)",
      nameEn: "Salmeterol",
      category: "respiratory",
      scientificClass: "موسع قصبات طويل المفعول (LABA)",
      dosage: "50 ميكروغرام استنشاقاً مرتين يومياً.",
      notes: "لا يُستخدم وحده في الربو دون كورتيزون استنشاقي، ولا يُستخدم للنوبة الحادة.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو قصبات ضيق نفس سيريفينت"
    },
    {
      nameAr: "جوايفينيسين شراب (روبيتوسين)",
      nameEn: "Guaifenesin",
      category: "respiratory",
      scientificClass: "مقشع ومرقق للبلغم",
      dosage: "200-400 ملغ كل 4 ساعات (بحد أقصى 2.4 غرام يومياً).",
      notes: "يساعد في إخراج البلغم مع السعال الرطب؛ يجب شرب الكثير من الماء ليظهر مفعوله بوضوح.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "بلغم كحة سعال رطب شراب"
    },

    // ================== 15. المسكنات ومضادات الالتهاب (pain) ==================
    {
      nameAr: "كيتوبروفين (بروفينيد / أوروفيل)",
      nameEn: "Ketoprofen",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (NSAID)",
      dosage: "50-100 ملغ مرتين يومياً بعد الأكل (أو 200 ملغ ممتد مرة واحدة، ويتوفر كجل موضعي).",
      notes: "مسكن ومضاد التهاب قوي للمفاصل والعضلات؛ الجل الموضعي يُحمى من أشعة الشمس المباشرة.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن مفاصل ظهر عضلات جل بروفينيد"
    },
    {
      nameAr: "ميفيناميك أسيد (بونستان)",
      nameEn: "Mefenamic Acid",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (لآلام الدورة والأسنان)",
      dosage: "500 ملغ مبدئياً ثم 250 ملغ كل 6 ساعات (أو 500 ملغ 3 مرات) بعد الأكل لأقصر مدة (حد أقصى 7 أيام).",
      notes: "ممتاز لآلام وتقلصات الدورة الشهرية وغزارة الطمث وآلام الأسنان.",
      organs: ["urology", "ent", "joints"],
      bestForOrgans: ["urology", "ent"],
      interactionTags: ["nsaid"],
      keywords: "الم دورة شهرية اسنان مسكن بونستان"
    },
    {
      nameAr: "أسيكلوفيناك (أيرتال / بريستال)",
      nameEn: "Aceclofenac",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي لطيف نسبياً على المعدة",
      dosage: "100 ملغ مرتين يومياً بعد الأكل.",
      notes: "مخصص لآلام خشونة المفاصل والروماتويد وألم الظهر؛ تراعى احتياطات المسكنات للكلى والمعدة.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مفاصل خشونة ظهر مسكن ايرتال"
    }
  );
}