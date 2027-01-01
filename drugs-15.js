// drugs-15.js — الدفعة الخامسة عشرة (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "نيومايسين + بوليميكسين B + هيدروكورتيزون قطرة أذنية",
      nameEn: "Neomycin / Polymyxin B / Hydrocortisone Otic",
      category: "ent",
      scientificClass: "مضادان حيويان وكورتيزون موضعي للأذن",
      dosage: "3-4 نقاط في الأذن المصابة 3-4 مرات يومياً لمدة 7-10 أيام.",
      notes: "لالتهاب الأذن الخارجية؛ ممنوع تماماً في حال وجود ثقب في طبلة الأذن لاحتوائه على أمينوغليكوزيد.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "اذن قطرة التهاب اذن خارجية"
    },
    {
      nameAr: "إنتاكابون (كومتان)",
      nameEn: "Entacapone",
      category: "neuro",
      scientificClass: "مثبط إنزيم COMT داعم لليفودوبا في باركنسون",
      dosage: "200 ملغ تُؤخذ مع كل جرعة من ليفودوبا/كاربيدوبا (بحد أقصى 1600 ملغ/يوم).",
      notes: "لا يعمل بمفرده بل يطيل مفعول ليفودوبا ويقلل فترات التصلب؛ يلوّن البول بالبرتقالي البني غير الضار.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "باركنسون رعاش ليفودوبا كومتان"
    },
    {
      nameAr: "دوكوسات الصوديوم (كولاس / دوفولاك ستول)",
      nameEn: "Docusate Sodium",
      category: "internal",
      scientificClass: "ملين مطري للبراز (Stool Softener)",
      dosage: "100 ملغ 1-3 مرات يومياً مع كوب ماء كبير.",
      notes: "يلين البراز دون تحفيز تقلصات الأمعاء؛ مثالي بعد العمليات الجراحية والجلطات القلبية والبواسير لمنع الحزق.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "امساك مطري بواسير بعد جراحة قلب"
    },
    {
      nameAr: "فليكاينيد (تامبوكور)",
      nameEn: "Flecainide",
      category: "cardio",
      scientificClass: "مضاد اضطراب نظم القلب (Class IC)",
      dosage: "50-150 ملغ مرتين يومياً تحت إشراف طبيب القلب.",
      notes: "لإعادة نظم القلب الطبيعي في الرجفان الأذيني الانتيابي؛ ممنوع تماماً في الجلطات القلبية السابقة وضعف العضلة.",
      organs: ["heart"],
      bestForOrgans: ["heart"],
      interactionTags: ["qt_prolonging"],
      keywords: "نبض خفقان رجفان نظم قلب تامبوكور"
    },
    {
      nameAr: "أنسولين غلارجين + ليكسيسيناتيد (سوليكوا)",
      nameEn: "Insulin Glargine / Lixisenatide",
      category: "diabetes",
      scientificClass: "قلم مركب (أنسولين قاعدي + ناهض GLP-1)",
      dosage: "يُحقن تحت الجلد مرة واحدة يومياً خلال الساعة التي تسبق الوجبة الرئيسية الأولى.",
      notes: "يضبط سكر الصيام وسكر ما بعد الوجبة في قلم واحد دون زيادة وزن ملحوظة.",
      organs: ["endocrine", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: ["insulin"],
      keywords: "انسولين قلم سكري سوليكوا"
    },
    {
      nameAr: "ميتولازون (زاروكسولين)",
      nameEn: "Metolazone",
      category: "pressure",
      scientificClass: "مدر بول شبيه بالثيازيد عالي الفعالية",
      dosage: "2.5 - 5 ملغ صباحاً قبل فيوروسيميد بـ 30 دقيقة في الوذمات المستعصية.",
      notes: "يُحدث إدراراً قوياً جداً عند مشاركته مع مدرات العروة؛ يتطلب مراقبة لصيقة للبوتاسيوم والصوديوم والكلى.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart", "urology"],
      interactionTags: ["diuretic"],
      keywords: "مدر بول وذمة قلب كلى زاروكسولين"
    },
    {
      nameAr: "بروميزيبام (ليكسوتانيل)",
      nameEn: "Bromazepam",
      category: "psych",
      scientificClass: "بنزوديازيبين مضاد قلق وتوتر",
      dosage: "1.5 - 3 ملغ 2-3 مرات يومياً لأقصر فترة ممكنة بإشراف طبي.",
      notes: "لتهدئة القلق والتوتر الحاد؛ يسبب نعاساً واعتماداً دوائياً ولا يُصرف إلا بوصفة مقيدة.",
      organs: ["brain"],
      bestForOrgans: ["brain"],
      interactionTags: ["cns_depressant"],
      keywords: "قلق توتر مهدئ نوم ليكسوتانيل"
    },
    {
      nameAr: "كولاجين متحلل من النوع الثاني",
      nameEn: "Hydrolyzed Collagen Type II",
      category: "joints",
      scientificClass: "مكمل بنيوي داعم لغضاريف المفاصل",
      dosage: "الجرعة القياسية حسب التركيز (40 ملغ غير مشوّه UC-II أو 10 غرام متحلل يومياً).",
      notes: "يساعد في تقليل تيبس المفاصل ودعم صحة الغضاريف في خشونة الركبة والرياضيين.",
      organs: ["joints", "skin"],
      bestForOrgans: ["joints"],
      interactionTags: [],
      keywords: "خشونة ركبة غضروف مفاصل كولاجين"
    },
    {
      nameAr: "فيسوتيرودين (توفياز)",
      nameEn: "Fesoterodine",
      category: "urology",
      scientificClass: "مضاد مسكارين لفرط نشاط المثانة",
      dosage: "4-8 ملغ مرة واحدة يومياً (قرص ممتد المفعول يُبلع كاملاً).",
      notes: "يخفف تكرار التبول والإلحاح البولي؛ قد يسبب جفاف الفم والإمساك ويُحذر في الزرق ضيق الزاوية.",
      organs: ["urology"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "مثانة سلس تبول توفياز"
    },
    {
      nameAr: "كالسيتريول (روكالتيرول)",
      nameEn: "Calcitriol",
      category: "nutrition",
      scientificClass: "الشكل الفعّال النهائي لفيتامين D3",
      dosage: "0.25 - 1 ميكروغرام يومياً حسب مستوى الكالسيوم وPTH.",
      notes: "لا يحتاج تنشيطاً بالكلى لذا هو أساسي لمرضى الفشل الكلوي المتقدم وقصور جارات الدرقية.",
      organs: ["urology", "joints", "endocrine"],
      bestForOrgans: ["urology", "joints"],
      interactionTags: [],
      keywords: "كلى كالسيوم فيتامين د جارات درقية روكالتيرول"
    },
    {
      nameAr: "تازاروتين جل وكريم (تازوراك)",
      nameEn: "Tazarotene",
      category: "derma",
      scientificClass: "ريتينويد موضعي من الجيل الثالث",
      dosage: "يدهن بطبقة رقيقة مساءً على لويحات الصدفية أو حب الشباب.",
      notes: "ممنوع تماماً أثناء الحمل أو التخطيط له؛ يُستخدم معه مرطب وواقي شمس نهاراً.",
      organs: ["skin"],
      bestForOrgans: ["skin"],
      interactionTags: [],
      keywords: "صدفية حب شباب بشرة تقشير تازوراك"
    },
    {
      nameAr: "ميبوليزوماب (نوكالا)",
      nameEn: "Mepolizumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مضاد IL-5)",
      dosage: "100 ملغ حقنة تحت الجلد كل 4 أسابيع للربو اليوزيني (أو 300 ملغ لالتهاب الأوعية EGPA).",
      notes: "يخفض الخلايا الحمضية (Eosinophils) في الربو الشديد ولحميات الأنف المزمنة؛ يُراعى فحص الطفيليات قبل البدء.",
      organs: ["immune", "lung", "ent"],
      bestForOrgans: ["lung", "immune"],
      interactionTags: [],
      keywords: "بيولوجي ربو شديد حساسية يوزيني نوكالا"
    },
    {
      nameAr: "دورناز ألفا محلول تبخير (بولموزايم)",
      nameEn: "Dornase Alfa",
      category: "respiratory",
      scientificClass: "إنزيم مفكك للحمض النووي لمخاط الرئة",
      dosage: "2.5 ملغ (أمبولة واحدة) عبر جهاز التبخير مرة واحدة يومياً.",
      notes: "مخصص لمرضى التليف الكيسي (Cystic Fibrosis) لتقليل لزوجة البلغم وتحسين وظائف الرئة؛ يُحفظ مبرداً.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "تبخير بلغم تليف كيسي رئة بولموزايم"
    },
    {
      nameAr: "ميتاميزول / ديبيرون (نوفالجين)",
      nameEn: "Metamizole (Dipyrone)",
      category: "pain",
      scientificClass: "مسكن ألم وخافض حرارة قوي ومضاد تشنج",
      dosage: "500-1000 ملغ فموياً أو حقناً كل 6-8 ساعات عند اللزوم لأقصر فترة.",
      notes: "فعال جداً للحمى الشديدة والمغص وآلام ما بعد الجراحة؛ قد يسبب نادراً انخفاضاً حاداً في كريات الدم البيضاء (ندرة المحببات).",
      organs: ["brain", "gi", "urology"],
      bestForOrgans: ["brain", "urology"],
      interactionTags: [],
      keywords: "حرارة مغص مسكن قوي ابرة نوفالجين"
    }
  );
}