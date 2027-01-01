// drugs-19.js — الدفعة التاسعة عشرة (14 دواءً جديداً لجميع الأقسام بدون تكرار)

if (typeof DRUGS_DB !== "undefined" && Array.isArray(DRUGS_DB)) {
  DRUGS_DB.push(
    {
      nameAr: "هيكسيتيدين غسول فم (هيكسيتريل)",
      nameEn: "Hexetidine Mouthwash",
      category: "ent",
      scientificClass: "مطهر ومضاد بكتيري وفطري للفم والحلق",
      dosage: "مضمضة وغرغرة بـ 15 مل غير مخففة لمدة 30 ثانية مرتين إلى 3 مرات يومياً.",
      notes: "لالتهاب اللثة والحلق وتقرحات الفم ورائحة الفم الكريهة؛ لا يصبغ الأسنان ككلورهيكسيدين ولا يُبلع.",
      organs: ["ent"],
      bestForOrgans: ["ent"],
      interactionTags: [],
      keywords: "لثة حلق فم غرغرة مضمضة هيكسيتريل"
    },
    {
      nameAr: "مانيتول وريدي 20% (طوارئ وذمة الدماغ)",
      nameEn: "Mannitol 20% IV",
      category: "neuro",
      scientificClass: "مدر بول أسموزي خافض لضغط الدماغ والعين",
      dosage: "0.25 - 1 غرام/كغ بالتسريب الوريدي السريع خلال 20-30 دقيقة في الطوارئ.",
      notes: "منقذ للحياة في طوارئ وذمة الدماغ وارتفاع الضغط داخل القحف ونوبة الزرق الحادة؛ يُراقب الصوديوم والكلى.",
      organs: ["brain", "urology"],
      bestForOrgans: ["brain"],
      interactionTags: ["diuretic"],
      keywords: "طوارئ دماغ وذمة ضغط جمجمة عناية مركزة مانيتول"
    },
    {
      nameAr: "ليناكلوتيد (كونستيلا / لينزيس)",
      nameEn: "Linaclotide",
      category: "internal",
      scientificClass: "ناهض مستقبلات GC-C للقولون العصبي الإمساكي",
      dosage: "145-290 ميكروغرام مرة واحدة يومياً قبل الإفطار بـ 30 دقيقة.",
      notes: "يزيد إفراز السوائل المعوية ويخفف ألم البطن في القولون العصبي المصحوب بالإمساك؛ ممنوع للأطفال <6 سنوات.",
      organs: ["gi"],
      bestForOrgans: ["gi"],
      interactionTags: [],
      keywords: "قولون عصبي امساك مزمن بطن كونستيلا"
    },
    {
      nameAr: "تينيكتيبلاز حقن وريدية (ميتاليز — طوارئ)",
      nameEn: "Tenecteplase",
      category: "cardio",
      scientificClass: "مذيب خثرات متطور (حقنة وريدية واحدة)",
      dosage: "جرعة واحدة وريدية سريعة خلال 5-10 ثوانٍ حسب الوزن (30-50 ملغ) لجلطة القلب الحادة.",
      notes: "يمتاز بإعطائه كدفعة واحدة سريعة في الطوارئ لفتح الشريان التاجي؛ يراقب النزف بدقة.",
      organs: ["heart", "brain"],
      bestForOrgans: ["heart"],
      interactionTags: ["anticoagulant"],
      keywords: "طوارئ جلطة قلب مذيب خثرات مستشفى ميتاليز"
    },
    {
      nameAr: "ليكسيسيناتيد (ليكسوميا)",
      nameEn: "Lixisenatide",
      category: "diabetes",
      scientificClass: "ناهض مستقبلات GLP-1 قصير المفعول",
      dosage: "10 ميكروغرام تحت الجلد يومياً لـ 14 يوماً ثم 20 ميكروغرام يومياً قبل أول وجبة بساعة.",
      notes: "يبطئ إفراغ المعدة بفعالية فيخفض ارتفاع السكر بعد الطعام؛ يفصل عن الأدوية الحساسة للامتصاص السريع.",
      organs: ["endocrine", "gi"],
      bestForOrgans: ["endocrine"],
      interactionTags: [],
      keywords: "سكري ابرة بعد الاكل ليكسوميا"
    },
    {
      nameAr: "بيريندوبريل + إنداباميد (نوليبريل / بريتريلكس)",
      nameEn: "Perindopril / Indapamide",
      category: "pressure",
      scientificClass: "تركيبة ثنائية للضغط (ACEi + مدر ثيازيدي)",
      dosage: "قرص واحد صباحاً قبل الإفطار بانتظام (بتركيز 2.5/0.625 أو 5/1.25 أو 10/2.5 ملغ).",
      notes: "تآزر قوي لخفض الضغط وحماية الكلى والقلب في السكري؛ ممنوع أثناء الحمل.",
      organs: ["heart", "urology"],
      bestForOrgans: ["heart"],
      interactionTags: ["ace_inhibitor", "diuretic"],
      keywords: "ضغط قلب سكري كلى نوليبريل بريتريلكس"
    },
    {
      nameAr: "نالتريكسون (ريفيا)",
      nameEn: "Naltrexone",
      category: "psych",
      scientificClass: "مناهض مستقبلات الأفيون لعلاج الإدمان",
      dosage: "50 ملغ مرة واحدة يومياً لعلاج الاعتماد الكحولي أو الأفيوني (بعد التنظيف التام من الأفيونات).",
      notes: "يُمنع البدء به قبل خلو الجسم من الأفيونات بـ 7-10 أيام وإلا تسبب بانسحاب حاد مفاجئ.",
      organs: ["brain", "gi"],
      bestForOrgans: ["brain"],
      interactionTags: [],
      keywords: "ادمان كحول افيون تعافي ريفيا"
    },
    {
      nameAr: "راسبوريكاز وريدي (إليتيك — مستشفيات)",
      nameEn: "Rasburicase",
      category: "joints",
      scientificClass: "إنزيم أكسيداز اليورات المؤتلف لخفض حمض اليوريك فوراً",
      dosage: "0.2 ملغ/كغ بالتسريب الوريدي خلال 30 دقيقة يومياً في المستشفى.",
      notes: "يُفكك حمض اليوريك خلال ساعات في متلازمة تحلل الورم؛ ممنوع تماماً في مرضى التفوّل (G6PD).",
      organs: ["urology", "joints"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "يوريك اورام كلى مستشفى تفول اليتيك"
    },
    {
      nameAr: "إيبويتين ألفا / داربيبويتين (إيبريكس / أرانيسب)",
      nameEn: "Epoetin Alfa / Darbepoetin",
      category: "urology",
      scientificClass: "محفز إنتاج كريات الدم الحمراء (ESA) لفقر دم الكلى",
      dosage: "حقن تحت الجلد أو وريدياً 1-3 مرات أسبوعياً (أو كل أسبوعين لداربيبويتين) حسب الهيموغلوبين.",
      notes: "العلاج الأساسي لفقر دم الفشل الكلوي المزمن؛ يتطلب توفر مخزون حديد كافٍ ويراقب ضغط الدم.",
      organs: ["urology", "heart"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "فشل كلوي غسيل كلى فقر دم انيميا ايبريكس ارانيسب"
    },
    {
      nameAr: "بيكربونات الصوديوم الفموية (سودة)",
      nameEn: "Sodium Bicarbonate Oral",
      category: "nutrition",
      scientificClass: "مُقلّي للدم والبول ومعادل للحماض الاستقلابي",
      dosage: "650-1300 ملغ 2-3 مرات يومياً (تُضبط حسب مستوى بيكربونات الدم في القصور الكلوي).",
      notes: "تُستخدم لتصحيح الحماض الاستقلابي لدى مرضى الكلى المزمنين ولإذابة حصى حمض اليوريك.",
      organs: ["urology", "gi"],
      bestForOrgans: ["urology"],
      interactionTags: [],
      keywords: "كلى حموضة دم حصى يوريك فشل كلوي"
    },
    {
      nameAr: "حمض الترانيكساميك (سيكلوكابرون)",
      nameEn: "Tranexamic Acid",
      category: "derma",
      scientificClass: "مضاد انحلال الفيبرين (لوقف النزف وللكلف المعند)",
      dosage: "500-1000 ملغ 3 مرات لوقف النزف؛ أو 250 ملغ مرتين يومياً لـ 8-12 أسبوعاً للكلف المعند بإشراف جلدية.",
      notes: "يُوقف نزيف الدورة الغزير والطوارئ، ويُستخدم بجرعات منخفضة للكلف المقاوم؛ ممنوع مع تاريخ جلطات وريدية.",
      organs: ["skin", "urology", "heart"],
      bestForOrgans: ["urology", "skin"],
      interactionTags: [],
      keywords: "نزيف دورة كلف بشرة جراحة سيكلوكابرون"
    },
    {
      nameAr: "ريسانكيزوماب (سكاي ريزي)",
      nameEn: "Risankizumab",
      category: "immune",
      scientificClass: "جسم مضاد بيولوجي (مثبط IL-23)",
      dosage: "150 ملغ تحت الجلد في الأسبوع 0 و4 ثم كل 12 أسبوعاً للصدفية ومرض كرون.",
      notes: "يحقق نسب صفاء عالية جداً في الصدفية بجرعة واحدة فقط كل 3 أشهر؛ يفحص السل قبل البدء.",
      organs: ["immune", "skin", "gi"],
      bestForOrgans: ["skin", "gi"],
      interactionTags: ["immunosuppressant"],
      keywords: "بيولوجي صدفية كرون قولون سكاي ريزي"
    },
    {
      nameAr: "بيرفينيدون (إسبريت)",
      nameEn: "Pirfenidone",
      category: "respiratory",
      scientificClass: "دواء مضاد للتليف الرئوي (IPF)",
      dosage: "تُدرّج الجرعة حتى 801 ملغ 3 مرات يومياً مع الطعام.",
      notes: "يبطئ تدهور وظائف الرئة في التليف الرئوي مجهول السبب؛ يسبب حساسية ضوئية شديدة (يلزم واقي شمس) ويراقب الكبد.",
      organs: ["lung"],
      bestForOrgans: ["lung"],
      interactionTags: [],
      keywords: "تليف رئة تنفس رئة اسبريت"
    },
    {
      nameAr: "سولينداك (كلينوريل)",
      nameEn: "Sulindac",
      category: "pain",
      scientificClass: "مضاد التهاب غير ستيرويدي (NSAID)",
      dosage: "150-200 ملغ مرتين يومياً مع الطعام.",
      notes: "يُعتبر نسبياً أقل تأثيراً على تدفق الدم الكلوي بين مسكنات NSAIDs؛ تبقى احتياطات المعدة قائمة.",
      organs: ["joints"],
      bestForOrgans: ["joints"],
      interactionTags: ["nsaid"],
      keywords: "مفاصل التهاب مسكن كلى كلينوريل"
    }
  );
}