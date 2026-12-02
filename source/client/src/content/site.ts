/**
 * Design system reminder — Calm Laboratory: restrained, bilingual health education.
 * Content is educational only; wording must avoid diagnosis and treatment claims.
 */
export type Language = "en" | "ar";

export type Localized = Record<Language, string>;

export const text = (value: Localized, language: Language) => value[language];

const assetBase = `${import.meta.env.BASE_URL}assets/images`;

export type Article = {
  slug: string;
  image: string;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  description: Localized;
  readingTime: Localized;
  body: Localized[];
  observe: Localized[];
  care: Localized;
  references: { title: Localized; url: string }[];
};

export const articles: Article[] = [
  {
    slug: "kidney-stones-urine-color",
    image: `${assetBase}/kidney-stones-cover.webp`,
    category: { en: "Kidney & urinary health", ar: "صحة الكلى والمسالك" },
    title: { en: "Kidney stones: when pain and urine color deserve attention", ar: "حصى الكلى: متى يستدعي الألم ولون البول الانتباه؟" },
    excerpt: { en: "A practical overview of kidney-stone symptoms, urine color changes, and the signs that should prompt timely care.", ar: "نظرة عملية على أعراض حصى الكلى وتغير لون البول والعلامات التي تستدعي رعاية في الوقت المناسب." },
    description: { en: "Kidney stones may cause severe side or back pain and can sometimes be associated with blood in urine. This guide explains the context without treating color as a diagnosis.", ar: "قد تسبب حصى الكلى ألماً شديداً في الخاصرة أو الظهر وقد ترتبط أحياناً بوجود دم في البول. يشرح هذا الدليل السياق دون اعتبار اللون تشخيصاً." },
    readingTime: { en: "4 min read", ar: "قراءة ٤ دقائق" },
    body: [
      { en: "A kidney stone can cause sharp pain in the back, side, lower abdomen, or groin as it moves through the urinary tract. Blood from irritation may make urine look pink, red, or brown, but foods, medicines, and other conditions can also change its appearance.", ar: "قد تسبب حصاة الكلى ألماً حاداً في الظهر أو الخاصرة أو أسفل البطن أو الأربية أثناء تحركها في المسالك البولية. وقد يجعل النزف الناتج عن تهيج المسالك البول وردياً أو أحمر أو بنياً، لكن الطعام والأدوية وحالات أخرى قد تغير المظهر أيضاً." },
      { en: "Urine color cannot confirm a stone. A clinician may use the symptom history, urinalysis, blood tests, and imaging to assess the cause. Fever or chills with suspected stone pain, repeated vomiting, or inability to pass urine needs urgent assessment because infection or blockage may be present.", ar: "لا يؤكد لون البول وجود حصاة. قد يستخدم المختص التاريخ المرضي وتحليل البول وفحوص الدم والتصوير لتقييم السبب. تستدعي الحمى أو القشعريرة مع ألم يُشتبه أنه بسبب حصاة، أو القيء المتكرر، أو عدم القدرة على التبول تقييماً عاجلاً لاحتمال وجود عدوى أو انسداد." },
    ],
    observe: [
      { en: "A new pink, red, or brown appearance", ar: "مظهر وردي أو أحمر أو بني جديد" },
      { en: "One-sided back or side pain", ar: "ألم في جانب واحد من الظهر أو الخاصرة" },
      { en: "Nausea or difficulty passing urine", ar: "غثيان أو صعوبة في إخراج البول" },
    ],
    care: { en: "Seek urgent medical assessment for severe or worsening flank pain, fever or chills, repeated vomiting, difficulty or inability to pass urine, or visible blood. Fever with possible urinary obstruction is especially urgent.", ar: "اطلب تقييماً طبياً عاجلاً عند ألم الخاصرة الشديد أو المتفاقم، أو الحمى أو القشعريرة، أو القيء المتكرر، أو صعوبة التبول أو تعذره، أو ظهور دم مرئي. وتكون الحمى مع احتمال انسداد المسالك حالة تستدعي استعجالاً خاصاً." },
    references: [
      { title: { en: "Kidney stones: symptoms and causes — NIDDK", ar: "أعراض حصى الكلى وأسبابها" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/symptoms-causes" },
      { title: { en: "Diagnosis of kidney stones — NIDDK", ar: "تشخيص حصى الكلى" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/diagnosis" },
      { title: { en: "Urine color — Mayo Clinic", ar: "لون البول" }, url: "https://www.mayoclinic.org/diseases-conditions/urine-color/symptoms-causes/syc-20367333" },
    ],
  },
  {
    slug: "blood-in-urine-hematuria",
    image: `${assetBase}/hematuria-cover.webp`,
    category: { en: "Important urine signals", ar: "علامات البول المهمة" },
    title: { en: "Blood in urine: changes that should not be ignored", ar: "الدم في البول: تغيّرات لا ينبغي تجاهلها" },
    excerpt: { en: "What pink, red, or brown urine can mean, why it needs context, and which accompanying symptoms matter most.", ar: "ما الذي قد يعنيه البول الوردي أو الأحمر أو البني، ولماذا يحتاج إلى سياق، وما الأعراض المصاحبة الأكثر أهمية." },
    description: { en: "Blood in urine is called hematuria. It may be visible or only found in testing, and it can have several possible causes that need clinical context.", ar: "يسمى وجود الدم في البول بالبيلة الدموية. قد يكون مرئياً أو يُكتشف فقط بالفحص، وله أسباب محتملة متعددة تحتاج إلى سياق سريري." },
    readingTime: { en: "5 min read", ar: "قراءة ٥ دقائق" },
    body: [
      { en: "Blood in urine is called hematuria. It may be visible as pink, red, or brown urine, or found only on a urine test. Possible causes include infection, stones, vigorous exercise, medicines, and kidney, bladder, or prostate conditions. Color alone cannot identify the cause; some foods and medicines can also mimic blood-related color changes.", ar: "يسمى وجود الدم في البول بالبيلة الدموية. وقد يظهر على شكل بول وردي أو أحمر أو بني، أو لا يُكتشف إلا بتحليل البول. تشمل الأسباب المحتملة العدوى والحصوات والتمارين الشاقة وبعض الأدوية وحالات الكلى أو المثانة أو البروستاتا. لا يحدد اللون وحده السبب؛ كما قد تحاكي بعض الأطعمة والأدوية تغيرات اللون المرتبطة بالدم." },
      { en: "Visible blood should be discussed with a healthcare professional even if it happens once, is painless, or disappears. Assessment may include medical history, examination, urinalysis, and—depending on the findings—blood tests or imaging. Microscopic blood may not change urine color at all.", ar: "ينبغي مناقشة الدم المرئي في البول مع مختص صحي حتى لو ظهر مرة واحدة أو دون ألم أو اختفى. وقد يشمل التقييم التاريخ المرضي والفحص وتحليل البول، وربما فحوص الدم أو التصوير بحسب النتائج. أما الدم المجهري فقد لا يغير لون البول إطلاقاً." },
    ],
    observe: [
      { en: "Pink, red, cola-colored, or visibly bloody urine", ar: "بول وردي أو أحمر أو بلون الكولا أو دموي بوضوح" },
      { en: "Burning, pain, fever, or a new urinary symptom", ar: "حرقان أو ألم أو حمى أو عرض بولي جديد" },
      { en: "A color change that continues after a possible food trigger has passed", ar: "تغير لون يستمر بعد زوال أثر طعام محتمل" },
    ],
    care: { en: "Contact a healthcare professional promptly about any visible blood in urine, including a first episode or painless bleeding. Seek emergency care for heavy bleeding or clots with difficulty urinating, inability to pass urine, faintness, severe pain, or fever.", ar: "تواصل سريعاً مع مختص صحي عند ظهور دم مرئي في البول، حتى في المرة الأولى أو عند غياب الألم. اطلب رعاية طارئة عند النزف الغزير أو الجلطات المصحوبة بصعوبة التبول، أو تعذر إخراج البول، أو الإغماء أو الدوار الشديد، أو الألم الشديد أو الحمى." },
    references: [
      { title: { en: "Hematuria (blood in the urine) — NIDDK", ar: "البيلة الدموية (الدم في البول)" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/hematuria-blood-urine" },
      { title: { en: "Urine color: symptoms and causes — Mayo Clinic", ar: "لون البول: الأعراض والأسباب" }, url: "https://www.mayoclinic.org/diseases-conditions/urine-color/symptoms-causes/syc-20367333" },
    ],
  },
  {
    slug: "chronic-kidney-disease-urine-signs",
    image: `${assetBase}/ckd-cover.webp`,
    category: { en: "Kidney health", ar: "صحة الكلى" },
    title: { en: "Chronic kidney disease: why signs can be subtle", ar: "مرض الكلى المزمن: لماذا قد تكون العلامات خفية؟" },
    excerpt: { en: "An educational introduction to urinary changes, risk factors, and the tests clinicians use to assess kidney health.", ar: "مقدمة تثقيفية للتغيرات البولية وعوامل الخطورة والفحوص التي يستخدمها الأطباء لتقييم صحة الكلى." },
    description: { en: "Chronic kidney disease may develop with few early symptoms. Urine color alone cannot identify it; routine assessment is based on the broader clinical picture and tests.", ar: "قد يتطور مرض الكلى المزمن مع أعراض قليلة في البداية. لا يمكن للون البول وحده تحديده؛ ويعتمد التقييم على الصورة السريرية الأوسع والفحوص." },
    readingTime: { en: "5 min read", ar: "قراءة ٥ دقائق" },
    body: [
      { en: "Chronic kidney disease (CKD) often causes no symptoms in its early stages. Urine color, foam, swelling, or changes in urination cannot diagnose CKD on their own; many people discover it through testing, especially when they have risk factors such as diabetes, high blood pressure, cardiovascular disease, or a family history of kidney failure.", ar: "غالباً لا يسبب مرض الكلى المزمن أعراضاً في مراحله المبكرة. ولا يستطيع لون البول أو رغوته أو التورم أو تغير التبول تشخيص المرض بمفردها؛ إذ يكتشفه كثيرون عبر الفحوص، خصوصاً عند وجود عوامل خطورة مثل السكري أو ارتفاع ضغط الدم أو أمراض القلب والأوعية أو تاريخ عائلي للفشل الكلوي." },
      { en: "Two key checks are a blood test to estimate glomerular filtration rate (eGFR) and a urine albumin-to-creatinine ratio (UACR). Clinicians interpret results alongside medical history and may repeat tests over time; a single abnormal result does not automatically establish chronic kidney disease. CKD requires evidence of kidney damage or reduced kidney function that lasts at least 3 months.", ar: "من الفحوص الأساسية تحليل دم لتقدير معدل الترشيح الكبيبي (eGFR)، وتحليل نسبة الألبومين إلى الكرياتينين في البول (UACR). يفسر المختص النتائج مع التاريخ الصحي وقد يكرر الفحوص بمرور الوقت؛ فالنتيجة غير الطبيعية لمرة واحدة لا تثبت تلقائياً مرض الكلى المزمن. ويتطلب التشخيص دليلاً على تلف الكلى أو انخفاض وظيفتها يستمر لمدة 3 أشهر على الأقل." },
    ],
    observe: [
      { en: "Persistent urinary changes rather than a single observation", ar: "تغيرات بولية مستمرة لا ملاحظة واحدة" },
      { en: "Swelling, fatigue, or a changed urine pattern", ar: "تورم أو تعب أو تغير في نمط البول" },
      { en: "Existing diabetes, high blood pressure, or family history", ar: "سكري أو ضغط مرتفع أو تاريخ عائلي قائم" },
    ],
    care: { en: "If you have diabetes, high blood pressure, cardiovascular disease, or a family history of kidney failure, ask a healthcare professional whether kidney testing is appropriate. Seek prompt care for a major new change in urination, visible blood, or new swelling; very little or no urine with severe illness needs urgent assessment.", ar: "إذا كنت مصاباً بالسكري أو ارتفاع ضغط الدم أو مرض قلبي وعائي، أو لديك تاريخ عائلي للفشل الكلوي، فاسأل مختصاً صحياً عن ملاءمة فحوص الكلى. اطلب تقييماً سريعاً عند تغير كبير وجديد في التبول أو ظهور دم مرئي أو تورم جديد؛ أما قلة البول الشديدة أو انقطاعه مع اعتلال شديد فتحتاج إلى تقييم عاجل." },
    references: [
      { title: { en: "What is chronic kidney disease? — NIDDK", ar: "ما مرض الكلى المزمن؟" }, url: "https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/what-is-chronic-kidney-disease" },
      { title: { en: "Identify and evaluate patients with CKD — NIDDK", ar: "تقييم مرض الكلى المزمن وفحوصه" }, url: "https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/kidney-disease/identify-manage-patients/evaluate-ckd" },
      { title: { en: "Albuminuria (proteinuria) — National Kidney Foundation", ar: "الألبومين في البول (البيلة البروتينية)" }, url: "https://www.kidney.org/kidney-topics/albuminuria-proteinuria" },
    ],
  },
  {
    slug: "foamy-urine-proteinuria",
    image: `${assetBase}/foamy-urine-cover.webp`,
    category: { en: "Urine testing", ar: "تحليل البول" },
    title: { en: "Foamy urine and protein: when to ask about testing", ar: "البول الرغوي والبروتين: متى تسأل عن الفحص؟" },
    excerpt: { en: "A clear distinction between temporary bubbles and persistent foamy urine, plus the role of a urine test.", ar: "تمييز واضح بين الفقاعات العابرة والبول الرغوي المستمر، مع دور تحليل البول." },
    description: { en: "A quick stream can make temporary bubbles. Persistently foamy urine may have different explanations and is best assessed with appropriate testing rather than appearance alone.", ar: "يمكن لتدفق البول السريع أن ينتج فقاعات مؤقتة. قد تكون للرغوة المستمرة تفسيرات مختلفة ومن الأفضل تقييمها بالفحوص المناسبة لا بالمظهر وحده." },
    readingTime: { en: "4 min read", ar: "قراءة ٤ دقائق" },
    body: [
      { en: "A forceful urine stream can create bubbles that clear quickly. Repeated foam may have several explanations, and protein (albumin) in urine is one possibility—but foam cannot confirm proteinuria or show why it is happening. Some people with albumin in their urine have no noticeable symptoms.", ar: "قد يؤدي تدفق البول بقوة إلى ظهور فقاعات تختفي سريعاً. وقد تكون للرغوة المتكررة تفسيرات متعددة، منها احتمال وجود البروتين (الألبومين) في البول؛ لكن الرغوة لا تؤكد البيلة البروتينية ولا تكشف سببها. وبعض الأشخاص لديهم ألبومين في البول دون أعراض ملحوظة." },
      { en: "A clinician may request urinalysis and a urine albumin-to-creatinine ratio (UACR), which measures albumin in relation to creatinine and helps account for urine concentration. Results should be interpreted with health history and, when needed, repeat testing—not by judging the toilet appearance.", ar: "قد يطلب المختص تحليل البول ونسبة الألبومين إلى الكرياتينين في البول (UACR)، وهي تقيس الألبومين مقارنة بالكرياتينين وتساعد على مراعاة تركيز البول. ينبغي تفسير النتائج مع التاريخ الصحي، وقد يلزم تكرار الفحص، لا الحكم من مظهر البول في المرحاض." },
    ],
    observe: [
      { en: "Foam that is repeated and does not clear quickly", ar: "رغوة متكررة لا تختفي سريعاً" },
      { en: "New swelling or a noticeable change in urination", ar: "تورم جديد أو تغير ملحوظ في التبول" },
      { en: "Other symptoms or existing kidney risk factors", ar: "أعراض أخرى أو عوامل خطورة كلوية قائمة" },
    ],
    care: { en: "Arrange a medical review if new foamy urine keeps recurring, especially with swelling, visible blood, high blood pressure, diabetes, or known kidney risk. Seek urgent care for severe symptoms or inability to urinate; foam alone is not usually an emergency diagnosis.", ar: "رتّب مراجعة طبية إذا تكررت الرغوة الجديدة باستمرار، خصوصاً مع التورم أو الدم المرئي أو ارتفاع ضغط الدم أو السكري أو وجود عوامل خطورة كلوية معروفة. اطلب رعاية عاجلة عند الأعراض الشديدة أو تعذر التبول؛ فالرغوة وحدها لا تمثل تشخيصاً طارئاً." },
    references: [
      { title: { en: "Assess urine albumin — NIDDK", ar: "تقييم ألبومين البول — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/kidney-disease/identify-manage-patients/evaluate-ckd/assess-urine-albumin" },
      { title: { en: "Albuminuria (proteinuria) — National Kidney Foundation", ar: "الألبومين في البول — المؤسسة الوطنية للكلى" }, url: "https://www.kidney.org/kidney-topics/albuminuria-proteinuria" },
      { title: { en: "Urinalysis — Mayo Clinic", ar: "تحليل البول — مايو كلينك" }, url: "https://www.mayoclinic.org/tests-procedures/urinalysis/about/pac-20384907" },
    ],
  },
  {
    slug: "kidney-infection-pyelonephritis",
    image: `${assetBase}/kidney-infection-cover.webp`,
    category: { en: "Urinary infections", ar: "التهابات المسالك" },
    title: { en: "Kidney infection: how it differs from bladder symptoms", ar: "التهاب الكلى: كيف يختلف عن أعراض المثانة؟" },
    excerpt: { en: "An educational guide to symptoms that can suggest a urinary infection needs prompt professional care.", ar: "دليل تثقيفي للأعراض التي قد تشير إلى أن عدوى المسالك تحتاج إلى رعاية مهنية سريعة." },
    description: { en: "Urinary symptoms can have different causes. Fever, pain in the side or back, and feeling very unwell need prompt professional assessment.", ar: "قد يكون للأعراض البولية أسباب مختلفة. الحمى وألم الجانب أو الظهر والشعور بتوعك شديد تحتاج إلى تقييم مهني سريع." },
    readingTime: { en: "4 min read", ar: "قراءة ٤ دقائق" },
    body: [
      { en: "A kidney infection is a urinary tract infection that usually begins in the bladder and spreads to one or both kidneys. Symptoms can include fever and chills, pain in the back, side, or groin, painful or frequent urination, cloudy or bloody urine, and nausea or vomiting. Urine color or odor alone cannot diagnose an infection.", ar: "التهاب الكلى هو عدوى في المسالك البولية تبدأ عادة في المثانة ثم تمتد إلى كلية واحدة أو الكليتين. وقد تشمل الأعراض الحمى والقشعريرة وألم الظهر أو الخاصرة أو الأربية، والتبول المؤلم أو المتكرر، والبول العكر أو الدموي، والغثيان أو القيء. ولا يشخّص لون البول أو رائحته العدوى بمفردهما." },
      { en: "A suspected kidney infection needs prompt professional assessment because it can become serious and, rarely, lead to sepsis. A clinician may use symptoms, examination, urine tests or culture, and sometimes blood tests or imaging to guide care.", ar: "يحتاج الاشتباه بالتهاب الكلى إلى تقييم مهني سريع لأنه قد يصبح خطيراً، وقد يؤدي نادراً إلى الإنتان (تعفن الدم). وقد يعتمد المختص على الأعراض والفحص وتحليل البول أو زرعه، وأحياناً فحوص الدم أو التصوير لتوجيه الرعاية." },
    ],
    observe: [
      { en: "Burning or urgency with urination", ar: "حرقان أو إلحاح عند التبول" },
      { en: "Fever, chills, or flank pain", ar: "حمى أو قشعريرة أو ألم في الخاصرة" },
      { en: "Feeling markedly unwell or vomiting", ar: "شعور واضح بالتوعك أو قيء" },
    ],
    care: { en: "Seek medical care right away if urinary symptoms occur with fever or chills, back or flank pain, nausea, or vomiting. Confusion, rapid breathing, faintness, severe weakness, or rapidly worsening illness are emergency warning signs.", ar: "اطلب الرعاية الطبية فوراً إذا ترافقَت الأعراض البولية مع الحمى أو القشعريرة أو ألم الظهر أو الخاصرة أو الغثيان أو القيء. ويُعد التشوش أو التنفس السريع أو الإغماء أو الضعف الشديد أو التدهور السريع علامات تستدعي الطوارئ." },
    references: [
      { title: { en: "Kidney infection (pyelonephritis) — NIDDK", ar: "التهاب الكلى — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-infection-pyelonephritis" },
      { title: { en: "Symptoms and causes of kidney infection — NIDDK", ar: "أعراض التهاب الكلى وأسبابه — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-infection-pyelonephritis/symptoms-causes" },
      { title: { en: "Bladder infection symptoms and causes — NIDDK", ar: "أعراض التهاب المثانة وأسبابه — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/symptoms-causes" },
    ],
  },
  {
    slug: "iga-nephropathy-urine",
    image: `${assetBase}/iga-nephropathy-cover.webp`,
    category: { en: "Glomerular conditions", ar: "أمراض الكبيبات" },
    title: { en: "IgA nephropathy: pink urine and foam in context", ar: "اعتلال الكلية بـ IgA: البول الوردي والرغوة في سياقها" },
    excerpt: { en: "A measured introduction to a glomerular kidney condition, and why urine appearance requires testing and clinical context.", ar: "مقدمة متزنة لحالة تصيب كبيبات الكلى، ولماذا يحتاج مظهر البول إلى فحص وسياق سريري." },
    description: { en: "IgA nephropathy is a kidney condition that can be associated with blood or protein in urine. These signs are not unique to IgA nephropathy.", ar: "اعتلال الكلية بـ IgA حالة كلوية قد ترتبط بوجود دم أو بروتين في البول. وهذه العلامات ليست خاصة به وحده." },
    readingTime: { en: "5 min read", ar: "قراءة ٥ دقائق" },
    body: [
      { en: "IgA nephropathy is a condition involving the kidney's filtering units. Some people have visible blood that makes urine look pink or cola-colored, protein in the urine that may cause foam, or swelling; others have no obvious symptoms and are identified through testing. These findings occur in many conditions and do not identify IgA nephropathy by themselves.", ar: "اعتلال الكلية بـ IgA حالة تصيب وحدات الترشيح في الكلى. قد يظهر لدى بعض الأشخاص دم يجعل البول وردياً أو بلون الكولا، أو بروتين في البول قد يسبب رغوة، أو تورم؛ بينما لا تظهر أعراض واضحة لدى آخرين ويُكتشف الأمر بالفحوص. وتحدث هذه العلامات في حالات كثيرة ولا تحدد اعتلال الكلية بـ IgA بمفردها." },
      { en: "Assessment may include urine and blood tests to check protein levels and kidney function. A kidney biopsy is required to confirm IgA nephropathy; urine color, a recent respiratory infection, or a urine test alone cannot establish the diagnosis. The KDIGO 2025 guideline provides current specialist recommendations, and individual evaluation and monitoring should be planned with a kidney-care team.", ar: "قد يشمل التقييم تحاليل البول والدم لفحص البروتين ووظائف الكلى. وتلزم خزعة الكلى لتأكيد اعتلال الكلية بـ IgA؛ فلا يثبت التشخيص لون البول أو عدوى تنفسية حديثة أو تحليل البول وحده. وتقدم إرشادات KDIGO لعام 2025 توصيات تخصصية حديثة، وينبغي وضع التقييم والمتابعة الفردية مع فريق رعاية الكلى." },
    ],
    observe: [
      { en: "Repeated pink, red, or tea-colored urine", ar: "بول وردي أو أحمر أو بلون الشاي متكرر" },
      { en: "Persistent foam or a known kidney-health concern", ar: "رغوة مستمرة أو قلق كُلوي معروف" },
      { en: "Changes after a respiratory or other infection", ar: "تغيرات بعد عدوى تنفسية أو غيرها" },
    ],
    care: { en: "Discuss repeated visible blood, persistent foamy urine, swelling, or abnormal kidney tests with a healthcare professional. Seek urgent care for heavy bleeding, very little urine, or severe or rapidly worsening symptoms.", ar: "ناقش الدم المرئي المتكرر أو الرغوة المستمرة أو التورم أو نتائج فحوص الكلى غير الطبيعية مع مختص صحي. اطلب رعاية عاجلة عند النزف الغزير أو قلة البول الشديدة أو الأعراض الشديدة أو المتفاقمة بسرعة." },
    references: [
      { title: { en: "IgA nephropathy — NIDDK", ar: "اعتلال الكلية بـ IgA — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/kidney-disease/iga-nephropathy" },
      { title: { en: "KDIGO 2025 IgAN/IgAV Clinical Practice Guideline", ar: "إرشادات KDIGO لعام 2025 لاعتلال الكلية بـ IgA" }, url: "https://kdigo.org/guidelines/iga-nephropathy/" },
    ],
  },
  {
    slug: "uti-symptoms-urine-color",
    image: `${assetBase}/uti-cover.webp`,
    category: { en: "Urinary health", ar: "صحة المسالك البولية" },
    title: { en: "UTI symptoms and urine color: what belongs together", ar: "أعراض التهاب المسالك ولون البول: ما الذي ينبغي النظر إليه معاً؟" },
    excerpt: { en: "How urinary symptoms, odor, cloudiness, and color can fit into a bigger picture—without relying on one visual sign.", ar: "كيف يمكن أن تتكامل الأعراض البولية والرائحة والعكارة واللون في صورة أكبر دون الاعتماد على علامة بصرية واحدة." },
    description: { en: "A urinary tract infection can affect comfort, frequency, and urine appearance. Symptoms and testing—not color alone—inform professional assessment.", ar: "قد يؤثر التهاب المسالك على الراحة وتواتر البول ومظهره. الأعراض والفحوص، لا اللون وحده، هي ما يوجه التقييم المهني." },
    readingTime: { en: "4 min read", ar: "قراءة ٤ دقائق" },
    body: [
      { en: "A bladder infection may cause burning during urination, frequent or urgent trips to the toilet, lower abdominal discomfort, and cloudy, bloody, or strong-smelling urine. Cloudiness, odor, or color change on its own can have other causes and does not confirm a urinary tract infection.", ar: "قد يسبب التهاب المثانة حرقاناً أثناء التبول، أو تكرار الحاجة إلى المرحاض أو الإلحاح، أو انزعاجاً أسفل البطن، وقد يبدو البول عكراً أو دموياً أو ذا رائحة قوية. أما العكارة أو الرائحة أو تغير اللون بمفرده فقد تكون له أسباب أخرى ولا يؤكد التهاب المسالك البولية." },
      { en: "A healthcare professional considers symptoms and medical history and may request urinalysis or a urine culture when appropriate. Fever, chills, pain in the back or side, nausea, or vomiting can indicate that infection has reached the kidneys and needs prompt assessment. Drinking extra water should not delay care for concerning symptoms.", ar: "ينظر المختص الصحي في الأعراض والتاريخ المرضي، وقد يطلب تحليل البول أو زرعه عند الحاجة. وقد تشير الحمى أو القشعريرة أو ألم الظهر أو الخاصرة أو الغثيان أو القيء إلى وصول العدوى للكلى، ما يستدعي تقييماً سريعاً. ولا ينبغي أن يؤخر شرب الماء طلب الرعاية عند وجود أعراض مقلقة." },
    ],
    observe: [
      { en: "Burning, urgency, or needing to urinate more often", ar: "حرقان أو إلحاح أو الحاجة للتبول أكثر" },
      { en: "Cloudy urine or an unusually strong odor with symptoms", ar: "بول عكر أو رائحة قوية غير معتادة مع أعراض" },
      { en: "Fever, flank pain, or blood in urine", ar: "حمى أو ألم خاصرة أو دم في البول" },
    ],
    care: { en: "Contact a healthcare professional for persistent or bothersome urinary symptoms. Seek same-day or urgent assessment if symptoms include fever, chills, flank or back pain, vomiting, pregnancy, or feeling very unwell; severe symptoms require emergency care.", ar: "تواصل مع مختص صحي عند استمرار الأعراض البولية أو إزعاجها. واطلب تقييماً في اليوم نفسه أو تقييماً عاجلاً إذا شملت الأعراض الحمى أو القشعريرة أو ألم الخاصرة أو الظهر أو القيء أو الحمل أو الشعور بتوعك شديد؛ أما الأعراض الشديدة فتحتاج إلى رعاية طارئة." },
    references: [
      { title: { en: "Symptoms and causes of bladder infection in adults — NIDDK", ar: "أعراض التهاب المثانة وأسبابه لدى البالغين — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/symptoms-causes" },
      { title: { en: "Diagnosis of bladder infection in adults — NIDDK", ar: "تشخيص التهاب المثانة لدى البالغين — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/diagnosis" },
      { title: { en: "Kidney infection — NIDDK", ar: "التهاب الكلى — NIDDK" }, url: "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-infection-pyelonephritis" },
    ],
  },
];

export const urineColors = [
  { tone: "#F8F2CA", type: "typical", label: { en: "Pale straw", ar: "قشي فاتح" }, note: { en: "Often consistent with usual hydration.", ar: "غالباً ما يتماشى مع ترطيب اعتيادي." }, action: { en: "Keep observing the overall pattern.", ar: "واصل ملاحظة النمط العام." } },
  { tone: "#F4D352", type: "typical", label: { en: "Yellow", ar: "أصفر" }, note: { en: "A common shade of urine color.", ar: "درجة شائعة من لون البول." }, action: { en: "Consider your recent fluid intake and context.", ar: "ضع شربك للسوائل وسياقك الأخير في الاعتبار." } },
  { tone: "#CB852B", type: "watch", label: { en: "Deep yellow / amber", ar: "أصفر داكن / كهرماني" }, note: { en: "May occur when urine is more concentrated.", ar: "قد يحدث عندما يكون البول أكثر تركيزاً." }, action: { en: "Hydrate if appropriate for you; reassess persistent changes.", ar: "اشرب سوائل إذا كان ذلك مناسباً لك؛ وقيّم التغيرات المستمرة." } },
  { tone: "#DC7740", type: "watch", label: { en: "Orange", ar: "برتقالي" }, note: { en: "Can be affected by medicines, food, or other factors.", ar: "قد يتأثر بالأدوية أو الطعام أو عوامل أخرى." }, action: { en: "Review context and seek advice if it persists or comes with symptoms.", ar: "راجع السياق واطلب النصيحة إذا استمر أو ترافق مع أعراض." } },
  { tone: "#D46B6B", type: "care", label: { en: "Pink / red", ar: "وردي / أحمر" }, note: { en: "May reflect food pigments or blood; it needs context.", ar: "قد يعكس أصباغ الطعام أو الدم؛ ويحتاج إلى سياق." }, action: { en: "Contact a clinician, especially if unexplained or persistent.", ar: "تواصل مع مختص، خصوصاً إذا كان غير مفسر أو مستمراً." } },
  { tone: "#70402E", type: "care", label: { en: "Brown", ar: "بني" }, note: { en: "Can have several explanations, including concentration and medical causes.", ar: "له عدة تفسيرات، منها التركيز وأسباب طبية." }, action: { en: "Seek advice if persistent or paired with concerning symptoms.", ar: "اطلب النصيحة إذا استمر أو ترافق مع أعراض مقلقة." } },
  { tone: "#B8D3DD", type: "watch", label: { en: "Cloudy", ar: "عكر" }, note: { en: "May occur with crystals, infection, or other factors.", ar: "قد يحدث مع بلورات أو عدوى أو عوامل أخرى." }, action: { en: "Look at symptoms, not cloudiness in isolation.", ar: "انظر إلى الأعراض لا إلى العكارة منفردة." } },
];

export const sourceLinks = [
  { name: "NIDDK — Kidney health and urinary conditions", url: "https://www.niddk.nih.gov/health-information" },
  { name: "National Kidney Foundation — Kidney health", url: "https://www.kidney.org/" },
  { name: "KDIGO — Clinical practice guidelines", url: "https://kdigo.org/guidelines/" },
  { name: "Mayo Clinic — Urine color", url: "https://www.mayoclinic.org/diseases-conditions/urine-color/symptoms-causes/syc-20367333" },
];
