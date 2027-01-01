// drugs-13.js — الدفعة الثالثة عشرة (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "سيفاكلور (سيكلور)",
      nameEn: "Cefaclor",
      category: "ent",
      scientificClass: "مضاد حيوي سيفالوسبورين (الجيل الثاني)",
      dosage: "250-500 ملغ كل 8 ساعات للبالغين (20-40 ملغ/كغ/يوم للأطفال مقسمة).",
      notes: "فعال لالتهابات الأذن الوسطى والجيوب والبلعوم؛ يتوفر بشراب مقبول الطعم للأطفال.",
      organs: ["ent", "lung", "urology"],
      bestForOrgans: ["ent"],
      interactionTags: ["cephalosporin"],
      keywords: "اذن لوز جيوب شراب اطفال سيكلور"
    },
    {
      nameAr: "إليتريبتان (ريلباكس)",
      nameEn: "Eletriptan",
      category: "neuro",
      scientificClass: "تريبتان لعلاج نوبة الشقيقة الحادة",
      dosage: "40 ملغ عند بداية النوبة (يمكن تكرارها بعد ساعتين، بحد أقصى 80 ملغ/يوم).",
      notes: "سريع وقوي لنوبات الشقيقة؛ يُمنع مع أمراض الشرايين التاجية ومثبطات CYP3A4 القوية.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["triptan", "serotonergic"],
      keywords: "شقيقة صداع نصفي ريلباكس"
    },
    {
      nameAr: "بيزمس سبساليسيلات (بيبتو-بيزمول)",
      nameEn: "Bismuth Subsalicylate",
      category: "internal",
      scientificClass: "مطهر ومغلّف معوي مضاد للإسهال والجرثومة",
      dosage: "524 ملغ كل 30-60 دقيقة للإسهال (حد أقصى 8 جرعات/يوم)، أو ضمن العلاج الرباعي لجرثومة المعدة.",
      notes: "يلوّن البراز واللسان باللون الأسود مؤقتاً بشكل غير ضار؛ يُمنع للأطفال أثناء الحمى الفيروسية (متلازمة راي).",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: ["nsaid"],
      keywords: "اسهال جرثومة معدة عسر هضم بيبتو بيزمول"
    },
    {
      nameAr: "برافاستاتين (ليباستات)",
      nameEn: "Pravastatin",
      category: "cardio",
      scientificClass: "ستاتين محب للماء خافض للكوليسترول",
      dosage: "10-40 ملغ مرة واحدة مساءً.",
      notes: "لا يستقلب عبر CYP3A4 لذا هو الخيار الأقل تداخلاً مع أدوية زراعة الأعضاء والماكرولايد.",
      organs: ["heart", "endocrine"],
      bestForOrgans: ["endocrine", "heart"],
      interactionTags: ["statin"],
      keywords: "كوليسترول دهون شرايين زراعة ليباستات"
    },
    {
      nameAr: "ناتيغلينيد (ستارليكس)",
      nameEn: "Nateglinide",
      category: "diabetes",
      scientificClass: "ميغليتينايد محفز سريع وقصير للأنسولين",
      dosage: "60-120 ملغ قبل كل وجبة رئيسية بـ 1-30 دقيقة.",
      notes: "يُخفض ارتفاع السكر بعد الطعام مباشرة؛ تُلغى الجرعة عند تفويت الوجبة.",
      organs: ["endocrine"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["sulfonylurea"],
      keywords: "سكري وجبات انسولين ستارليكس"
    },
    {
      nameAr: "فيلوديبين (بلينديل)",
      nameEn: "Felodipine",
      category: "pressure",
      scientificClass: "حاصر قنوات كالسيوم ثنائي هيدروبيريدين",
      dosage: "2.5 - 10 ملغ مرة واحدة صباحاً (لا يُكسر القرص ممتد المفعول).",
      notes: "لضغط الدم والذبحة الصدرية؛ يجب تجنب عصير الجريب فروت لأنه يرفع تركيزه بشدة.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["ccb"],
      keywords: "ضغط قلب ذبحة بلينديل"
    },
    {
      nameAr: "زوبيكلون (إيموفان)",
      nameEn: "Zopiclone",
      category: "psych",
      scientificClass: "منوم غير بنزوديازيبيني (Z-drug)",
      dosage: "3.75 - 7.5 ملغ قبل النوم مباشرة لأقصر مدة (≤4 أسابيع).",
      notes: "للأرق قصير الأمد؛ قد يترك طعماً معدنياً مراً في الفم ويسبب اعتماداً مع الإطالة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "ارق نوم منوم ايموفان"
    },
    {
      nameAr: "أورفينادرين حقن (نورفليكس — طوارئ)",
      nameEn: "Orphenadrine Citrate Injection",
      category: "joints",
      scientificClass: "مرخي عضلات مركزي (حقن عضلي/وريدي)",
      dosage: "60 ملغ عضلياً أو وريدياً ببطء كل 12 ساعة في الشد العضلي الحاد.",
      notes: "سريع المفعول لتقلصات الظهر والرقبة الحادة في الطوارئ؛ يُحذر في الزرق وتضخم البروستات.",
      organs: ["joints", "brain"],
      bestForOrgans: ["joints"],
      interactionTags: ["cns_depressant"],
      keywords: "طوارئ شد عضلي ظهر رقبة ابرة نورفليكس"
    },
    {
      nameAr: "نورفلوكساسين (نوراكسين)",
      nameEn: "Norfloxacin",
      category: "urology",
      scientificClass: "مضاد حيوي فلوروكوينولون للمسالك البولية",
      dosage: "400 ملغ كل 12 ساعة لمدة 3-10 أيام على معدة فارغة.",
      notes: "مخصص لالتهابات المسالك البولية والبروستات والإسهال الجرثومي؛ يُفصل ساعتين عن الحديد والكالسيوم.",
      organs: ["urology", "gi"],
      bestForOrgans: ["urology"],
      interactionTags: ["fluoroquinolone", "qt_prolonging"],
      keywords: "مسالك بولية بروستات التهاب بول نوراكسين"
    },
    {
      nameAr: "فيتامين A (ريتينول)",
      nameEn: "Vitamin A (Retinol)",
      category: "nutrition",
      scientificClass: "فيتامين ذائب في الدهون للرؤية والمناعة",
      dosage: "2500-5000 وحدة يومياً للتعويض الغذائي، أو بروتوكول عالي محدد للحصبة لدى الأطفال.",
      notes: "ممنوع بجرعات عالية أثناء الحمل تماماً لخطر التشوهات الجنينية الشديد.",
      organs: ["skin", "immune"],
      bestForOrgans: ["immune", "skin"],
      interactionTags: [],
      keywords: "فيتامين أ نظر مناعة حصبة جلد"
    },
    {
      nameAr: "غريسيوفولفين (غريسوفين)",
      nameEn: "Griseofulvin",
      category: "derma",
      scientificClass: "مضاد فطريات فموي لسعفة الرأس",
      dosage: "500 ملغ يومياً للبالغين (أو 10-20 ملغ/كغ/يوم للأطفال) مع وجبة دهنية لـ 4-8 أسابيع.",
      notes: "العلاج الكلاسيكي لفطريات فروة الرأس (سعفة الرأس) عند الأطفال؛ يمتص أفضل مع طعام دسم وممنوع في الحمل.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: ["cyp_inducer"],
      keywords: "فطريات شعر فروة راس سعفة اطفال غريسوفين"
    },
    {
      nameAr: "غوليموماب (سيمبوني)",
      nameEn: "Golimumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي شهري (مثبط TNF)",
      dosage: "50 ملغ حقنة تحت الجلد مرة واحدة كل شهر للروماتويد والفقار اللاصق.",
      notes: "يمتاز بجرعته الشهرية الواحدة؛ يتطلب فحص السل الكامن والتهاب الكبد B قبل البدء.",
      organs: ["immune", "joints", "gi"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي روماتويد فقار قولون تقرحي سيمبوني"
    },
    {
      nameAr: "جليكوبيرونيوم بخاخ (سيبري بريزهيلر)",
      nameEn: "Glycopyrronium Bromide Inhaler",
      category: "respiratory",
      scientificClass: "موسع قصبات طويل المفعول (LAMA)",
      dosage: "كبسولة واحدة (50 ميكروغرام) استنشاقاً مرة واحدة يومياً.",
      notes: "علاج صيانة لمرض الانسداد الرئوي المزمن (COPD)؛ الكبسولة للاستنشاق بالجهاز فقط لا للبلع.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "انسداد رئوي مدخنين قصبات بخاخ سيبري"
    },
    {
      nameAr: "تينوكسيكام (تيلكوتيل)",
      nameEn: "Tenoxicam",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي طويل المفعول (NSAID)",
      dosage: "20 ملغ مرة واحدة يومياً بعد الطعام (أو حقناً في الألم الحاد).",
      notes: "يُستخدم لالتهاب المفاصل والنقرس الحاد وآلام الظهر؛ يُراعى الحذر لمرضى المعدة والكلى والقلب.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مسكن مفاصل نقرس ظهر تيلكوتيل"
    }
  );
}