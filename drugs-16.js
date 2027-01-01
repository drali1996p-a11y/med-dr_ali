// drugs-14.js — الدفعة الرابعة عشرة (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "كيتوتيفين (زاديتين)",
      nameEn: "Ketotifen",
      category: "ent",
      scientificClass: "مثبت خلايا بدينة ومضاد هيستامين",
      dosage: "1 ملغ مرتين يومياً مع الطعام (متوفر كشراب للأطفال وقطرة للعين).",
      notes: "للوقاية من حساسية الأنف والربو التحسسي عند الأطفال والشرى؛ قد يسبب نعاساً وزيادة خفيفة بالشهية.",
      organs: ["ent", "lung", "skin"],
      bestForOrgans: ["ent", "lung"],
      interactionTags: ["cns_depressant"],
      keywords: "حساسية اطفال ربو شرى شراب زاديتين"
    },
    {
      nameAr: "إيثوسوكسيميد (زارونتين)",
      nameEn: "Ethosuximide",
      category: "neuro",
      scientificClass: "مضاد صرع خاص بنوبات الغياب",
      dosage: "250 ملغ يومياً وتزاد تدريجياً حتى 20-40 ملغ/كغ/يوم (بحد أقصى 1.5 غرام/يوم).",
      notes: "الخط الأول لعلاج نوبات الغياب (Absence Seizures) لدى الأطفال؛ يُؤخذ مع الطعام لتقليل اضطراب المعدة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["antiepileptic"],
      keywords: "صرع غياب اطفال تشنج اعصاب زارونتين"
    },
    {
      nameAr: "كوليستيرامين (كويستران)",
      nameEn: "Cholestyramine",
      category: "internal",
      scientificClass: "رابط للأحماض الصفراوية",
      dosage: "4 غرام (كيس واحد) مذاب في الماء أو العصير 1-3 مرات يومياً قبل الوجبات.",
      notes: "يعالج الإسهال الناتج عن سوء امتصاص الأملاح الصفراوية وحكة ركود الكبد؛ يفصل 4 ساعات عن جميع الأدوية.",
      organs: ["gi", "endocrine"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "اسهال صفراء كبد حكة كوليسترول كويستران"
    },
    {
      nameAr: "ستربتوكيناز حقن وريدية (طوارئ)",
      nameEn: "Streptokinase",
      category: "cardio",
      scientificClass: "مذيب خثرات (حالّ للفيبرين — مستشفيات)",
      dosage: "1.5 مليون وحدة بالتسريب الوريدي خلال 60 دقيقة لجلطة القلب الحادة (أو بروتوكول الجلطة الرئوية).",
      notes: "لا يُعاد إعطاؤه للمريض نفسه لعدة أشهر/سنوات لتكوّن أجسام مضادة ضده؛ يراقب النزف والضغط.",
      organs: ["heart", "lung"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "طوارئ جلطة قلب رئوية مذيب خثرات مستشفى ستربتوكيناز"
    },
    {
      nameAr: "إكسيناتيد ممتد المفعول (بايتا / بيديوريون)",
      nameEn: "Exenatide",
      category: "diabetes",
      scientificClass: "ناهض مستقبلات GLP-1",
      dosage: "2 ملغ حقنة تحت الجلد أسبوعياً (بيديوريون) أو 5-10 ميكروغرام مرتين يومياً قبل الأكل (بايتا).",
      notes: "يساعد في ضبط السكري وإنقاص الوزن؛ يُمنع في القصور الكلوي الشديد (CrCl <30).",
      organs: ["endocrine", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري تنحيف وزن ابرة بايتا بيديوريون"
    },
    {
      nameAr: "بوميتانيد (بورينيكس)",
      nameEn: "Bumetanide",
      category: "pressure",
      scientificClass: "مدر بول عروي فائق القوة",
      dosage: "0.5 - 2 ملغ صباحاً فموياً أو وريدياً (1 ملغ بوميتانيد ≈ 40 ملغ فيوروسيميد).",
      notes: "ممتاز لوذمات فشل القلب والكلى المستعصية التي لم تستجب لجرعات فيوروسيميد؛ يراقب البوتاسيوم.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: ["diuretic"],
      keywords: "مدر بول وذمة قلب كلى سوائل بورينيكس"
    },
    {
      nameAr: "كلوربرومازين (لارغاكتيل)",
      nameEn: "Chlorpromazine",
      category: "psych",
      scientificClass: "مضاد ذهان تقليدي من الجيل الأول",
      dosage: "25-100 ملغ 3 مرات يومياً للذهان والهياج، أو 25 ملغ للفواق (الحازوقة) المستعصي.",
      notes: "يسبب نعاساً وهبوط ضغط انتصابي وحساسية للشمس؛ يُحذر من إطالة QT والأعراض خارج الهرمية.",
      organs: ["brain", "gi"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant", "qt_prolonging"],
      keywords: "ذهان هياج حازوقة فواق لارغاكتيل"
    },
    {
      nameAr: "باميدرونات وريدي (أريديا — مستشفيات)",
      nameEn: "Pamidronate",
      category: "joints",
      scientificClass: "بيسفوسفونات وريدي للعظام والكالسيوم",
      dosage: "30-90 ملغ بالتسريب الوريدي البطيء خلال 2-4 ساعات كل 3-4 أسابيع أو حسب الكالسيوم.",
      notes: "يعالج فرط كالسيوم الدم الخبيث وآلام النقائل العظمية وداء باجت؛ تُفحص وظائف الكلى قبل كل جرعة.",
      organs: ["joints", "endocrine"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "كالسيوم عظام هشاشة باجت مستشفى اريديا"
    },
    {
      nameAr: "أوفلوكساسين أقراص (تاريفيد)",
      nameEn: "Ofloxacin Oral",
      category: "urology",
      scientificClass: "مضاد حيوي فلوروكوينولون",
      dosage: "200-400 ملغ كل 12 ساعة لمدة 7-14 يوماً (أو حتى 28 يوماً لالتهاب البروستات).",
      notes: "ممتاز لالتهابات البروستات والحوض والمسالك البولية؛ يُراقب ألم الأوتار ويُفصل عن الكالسيوم والحديد.",
      organs: ["urology", "lung"],
      bestForOrgans: ["urology"],
      interactionTags: ["fluoroquinolone", "qt_prolonging"],
      keywords: "بروستات حوض مسالك بولية مضاد تاريفيد"
    },
    {
      nameAr: "بيريدوكسين — فيتامين B6",
      nameEn: "Pyridoxine (Vitamin B6)",
      category: "nutrition",
      scientificClass: "فيتامين داعم للأعصاب ومضاد لغثيان الحمل",
      dosage: "10-25 ملغ 3 مرات يومياً لغثيان الحمل، أو 25-50 ملغ يومياً مع أدوية السل (أيزونيازيد).",
      notes: "يقي من اعتلال الأعصاب المحيطية؛ الجرعات العالية جداً (>200 ملغ/يوم مطولاً) قد تؤذي الأعصاب الحسية.",
      organs: ["brain", "gi"],
      bestForOrgans: ["brain", "gi"],
      interactionTags: [],
      keywords: "فيتامين ب6 غثيان حمل اعصاب تنميل"
    },
    {
      nameAr: "يوريا كريم 10% – 40%",
      nameEn: "Urea Cream",
      category: "derma",
      scientificClass: "مرطب عميق ومذيب للكيراتين والجلد السميك",
      dosage: "يدهن مرة إلى مرتين يومياً على الجلد الجاف أو تشققات الكعبين (10% للجسم، 30-40% للقدم والأظافر).",
      notes: "يسحب الرطوبة داخل الجلد ويزيل القشور السميكة؛ يُتجنب وضعه على جروح متشققة نازفة.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "جفاف تشقق قدم كعب جلد سميك يوريا"
    },
    {
      nameAr: "أباتاسيبت (أورينسيا)",
      nameEn: "Abatacept",
      category: "immune",
      scientificClass: "معدّل مناعي بيولوجي (مثبط تنشيط الخلايا التائية)",
      dosage: "125 ملغ حقنة تحت الجلد أسبوعياً (أو تسريب وريدي شهري حسب الوزن).",
      notes: "للتهاب المفاصل الروماتويدي والتهاب المفاصل الصدفي؛ لا يُجمع مع مثبطات TNF ويُفحص السل قبل البدء.",
      organs: ["immune", "joints"],
      bestForOrgans: ["immune", "joints"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي روماتويد مفاصل مناعة اورينسيا"
    },
    {
      nameAr: "بيكلوميتازون بخاخ فموي (كلينيل / بيكوتيد)",
      nameEn: "Beclometasone Inhaler",
      category: "respiratory",
      scientificClass: "كورتيكوستيرويد استنشاقي وقائي للربو",
      dosage: "100-400 ميكروغرام مرتين يومياً بانتظام حسب شدة الربو.",
      notes: "يقي من نوبات الربو ويقلل التهاب الشعب؛ ليس للنوبات الطارئة وتجب المضمضة بالماء بعده.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "ربو قصبات بخاخ اطفال كورتيزون كلينيل"
    },
    {
      nameAr: "هيدرومورفون (ديلوديد — مستشفيات)",
      nameEn: "Hydromorphone",
      category: "pain",
      scientificClass: "مسكن أفيوني عالي الفعالية",
      dosage: "2-4 ملغ فموياً كل 4-6 ساعات، أو 0.2 - 1 ملغ وريدياً ببطء في المستشفى.",
      notes: "أقوى من المورفين بنحو 5-7 أضعاف؛ يُفضل نسبياً في القصور الكلوي مع المراقبة الدقيقة للتنفس.",
      organs: ["brain", "joints"],
      bestForOrgans: ["brain"],
      interactionTags: ["opioid", "cns_depressant"],
      keywords: "مسكن قوي اورام جراحة مستشفى ديلوديد"
    }
  );
}