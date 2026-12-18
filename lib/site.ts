export type Locale = "ar" | "en";

export type SiteContent = {
  locale: Locale;
  htmlLang: string;
  dir: "rtl" | "ltr";
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  bookingUrl: string;
  email: string;
  serviceAreas: string;
  hours: string;
  responseTime: string;
  doctor: {
    name: string;
    credentials: string;
    experience: string;
    bio: string;
  };
  nav: { href: string; label: string }[];
  labels: {
    home: string;
    services: string;
    about: string;
    contact: string;
    articles: string;
    bookVisit: string;
    callNow: string;
    whatsapp: string;
    installApp: string;
    installAppReady: string;
    installAppInstalled: string;
    installAppIos: string;
    menu: string;
    viewServices: string;
    learnMore: string;
    requestVisit: string;
    messageWhatsApp: string;
    sendRequest: string;
    whatsappInstead: string;
    mobileCare: string;
    atYourDoor: string;
    quickContact: string;
    call: string;
    emergencyTitle: string;
    emergencyText: string;
    footerTagline: string;
    footerPages: string;
    footerContact: string;
    footerArea: string;
    rights: string;
    medicalNote: string;
    notEmergency: string;
    serving: string;
    contactDetails: string;
    wereHere: string;
    contactIntro: string;
    getInTouch: string;
    contactPageIntro: string;
    bookPageTitle: string;
    bookPageLead: string;
    formEyebrow: string;
    formTitle: string;
    formIntro: string;
    nameLabel: string;
    phoneLabel: string;
    petLabel: string;
    timeLabel: string;
    areaLabel: string;
    concernLabel: string;
    namePlaceholder: string;
    petPlaceholder: string;
    timePlaceholder: string;
    concernPlaceholder: string;
    formNote: string;
    formSubmitting: string;
    formSubmit: string;
    formSuccess: string;
    formSuccessFallback: string;
    formError: string;
    faqTitle: string;
    faqLead: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    reviewsLead: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutPageTitle: string;
    aboutPageLead: string;
    meetDr: string;
    aboutCtaTitle: string;
    approachEyebrow: string;
    approachTitle: string;
    approachLead: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesLead: string;
    servicesPageTitle: string;
    servicesPageLead: string;
    whatWeOffer: string;
    allServicesTitle: string;
    allServicesLead: string;
    howItWorks: string;
    howItWorksTitle: string;
    howItWorksLead: string;
    visitExpectTitle: string;
    visitExpectLead: string;
    areaEyebrow: string;
    areaTitlePrefix: string;
    areaLead: string;
    trustHomeTitle: string;
    trustHomeText: string;
    trustProTitle: string;
    trustProText: string;
    trustClearTitle: string;
    trustClearText: string;
    trustLocalTitle: string;
    trustLocalText: string;
    homeHeroEyebrow: string;
    homeHeroTitle: string;
    homeHeroLead: string;
    homeCardBadge: string;
    homeCardTitle: string;
    homeCardText: string;
    homeCardConvenient: string;
    homeCardPersonal: string;
    homeCardLocal: string;
    heroTrust1: string;
    heroTrust2: string;
    heroTrust3: string;
    needHelp: string;
    needHelpTitle: string;
    needHelpLead: string;
    aboutValues: { title: string; description: string }[];
    extraServices: { title: string; description: string }[];
    noteLabel: string;
    servicesNote: string;
    articlesTitle: string;
    articlesLead: string;
    readArticle: string;
    backToArticles: string;
    noArticles: string;
    featured: string;
    minutesRead: string;
    publishedOn: string;
    categoryLabel: string;
    relatedArticles: string;
    adminTitle: string;
  };
  services: { title: string; description: string; icon: string }[];
  steps: { number: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  testimonials: { quote: string; name: string; detail: string }[];
};

const serviceAreasAr =
  "الإسكندرية: سموحة، الشاطبي، المنتزه، سيدي بشر، العصافرة، ميامي، الرمل، محرم بك، العجمي، برج العرب";
const serviceAreasEn =
  "Alexandria: Smouha, El Shatby, El Montaza, Sidi Bishr, El Asafra, Miami, El Raml, Moharam Bek, El Agamy, Borg El Arab";
const hoursAr = "متاحون 24/7 — اتصل أو راسل عبر واتساب";
const hoursEn = "Available 24/7 — call or WhatsApp";

const shared = {
  phone: "01033115780",
  phoneHref: "tel:+201033115780",
  whatsapp: "01033115780",
  whatsappHref: "https://wa.me/201033115780",
  bookingUrl: "",
  email: "",
};

export const siteAr: SiteContent = {
  locale: "ar",
  htmlLang: "ar",
  dir: "rtl",
  name: "د. زين للرعاية البيطرية المتنقلة",
  shortName: "د. زين البيطري",
  tagline: "رعاية بيطرية رحيمة تصل إلى باب منزلك.",
  description:
    "يقدّم د. زين للرعاية البيطرية المتنقلة زيارات بيطرية لطيفة ومهنية في راحة منزلك. توتر أقل لحيوانك الأليف، وراحة أكبر لك.",
  ...shared,
  serviceAreas: serviceAreasAr,
  hours: hoursAr,
  responseTime: "متاحون على مدار الساعة — زيارات في نفس اليوم حسب التوفر.",
  doctor: {
    name: "د. زين",
    credentials: "طبيب بيطري متنقل — الإسكندرية",
    experience: "زيارات منزلية للقطط والكلاب",
    bio: "يقدّم د. زين رعاية بيطرية هادئة ومراعية في المكان الذي يشعر فيه الحيوان الأليف بالأمان: المنزل. من الفحوصات الدورية إلى زيارات المرض، يتم التعامل مع كل موعد بصبر وشرح واضح واحترام للحيوان وأسرته. (استبدل هذا النص بالسيرة المعتمدة للدكتور زين.)",
  },
  nav: [
    { href: "/", label: "الرئيسية" },
    { href: "/services", label: "الخدمات" },
    { href: "/about", label: "من نحن" },
    { href: "/articles", label: "المقالات" },
    { href: "/contact", label: "تواصل معنا" },
  ],
  labels: {
    home: "الرئيسية",
    services: "الخدمات",
    about: "من نحن",
    contact: "تواصل معنا",
    articles: "المقالات",
    bookVisit: "احجز زيارة منزلية",
    callNow: "اتصل الآن",
    whatsapp: "واتساب",
    installApp: "تثبيت التطبيق",
    installAppReady: "ثبّت التطبيق على جهازك للوصول السريع.",
    installAppInstalled: "التطبيق مثبت بالفعل على جهازك.",
    installAppIos: "على iPhone: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».",
    menu: "القائمة",
    viewServices: "عرض الخدمات",
    learnMore: "اعرف المزيد عن د. زين",
    requestVisit: "اطلب زيارة",
    messageWhatsApp: "راسلنا عبر واتساب",
    sendRequest: "إرسال الطلب",
    whatsappInstead: "أو تواصل عبر واتساب",
    mobileCare: "رعاية بيطرية متنقلة",
    atYourDoor: "رعاية تصل إليك",
    quickContact: "طرق تواصل سريعة",
    call: "اتصال",
    emergencyTitle: "ملاحظة الطوارئ:",
    emergencyText:
      "نحن متاحون للرد والتواصل 24/7. إذا كان حيوانك الأليف يواجه صعوبة في التنفس، نزيفًا شديدًا، تسممًا، أو فقدان وعي، اتصل بنا فورًا للحصول على التوجيه، أو تواصل مع أقرب مستشفى طوارئ بيطري.",
    footerTagline: "رعاية تصل إليك",
    footerPages: "الصفحات",
    footerContact: "التواصل",
    footerArea: "منطقة الخدمة",
    rights: "جميع الحقوق محفوظة.",
    medicalNote: "المعلومات في هذا الموقع عامة ولا تُعد بديلاً عن الفحص البيطري المباشر.",
    notEmergency: "متاحون 24/7 — للحالات الحرجة اتصل بنا أو تواصل مع أقرب مستشفى طوارئ بيطري.",
    serving: "نخدم",
    contactDetails: "بيانات التواصل",
    wereHere: "نحن هنا لمساعدتك",
    contactIntro: "أخبرنا باحتياج حيوانك الأليف والوقت المناسب لك، وسنؤكد لك التوفر والخطوة التالية.",
    getInTouch: "تواصل معنا",
    contactPageIntro:
      "اتصل أو راسلنا عبر واتساب أو أرسل طلبًا وسنساعدك في حجز زيارة مناسبة. للحالات الطارئة، يرجى التواصل مع أقرب مستشفى طوارئ بيطري.",
    bookPageTitle: "احجز زيارة منزلية لحيوانك الأليف.",
    bookPageLead:
      "اتصل أو أرسل رسالة واتساب أو اترك طلبًا وسنساعدك في تحديد موعد مناسب. للحالات الطارئة، يرجى التواصل مع أقرب مستشفى طوارئ بيطري.",
    formEyebrow: "احجز زيارة",
    formTitle: "طلب زيارة منزلية",
    formIntro: "شاركنا بعض التفاصيل وسنرشدك للخطوة التالية. للحالات العاجلة، يُفضّل الاتصال مباشرة.",
    nameLabel: "الاسم *",
    phoneLabel: "رقم الهاتف *",
    petLabel: "نوع الحيوان واسمه *",
    timeLabel: "الوقت المفضل",
    areaLabel: "منطقتك",
    concernLabel: "كيف يمكننا المساعدة؟ *",
    namePlaceholder: "الاسم الكامل",
    petPlaceholder: "مثال: قطة - لولو",
    timePlaceholder: "مثال: غدًا صباحًا",
    concernPlaceholder: "اكتب لنا شكوى حيوانك الأليف أو الخدمة المطلوبة.",
    formNote:
      "بإرسال الطلب، أنت توافق على التواصل معك بخصوص هذا الموعد. يرجى عدم مشاركة معلومات شخصية حساسة أكثر من اللازم.",
    formSubmitting: "جارٍ تجهيز الطلب...",
    formSubmit: "طلب موعد",
    formSuccess:
      "تم تجهيز تفاصيل طلبك ونسخها. يرجى إرسالها عبر واتساب أو الاتصال بنا لتأكيد الحجز. (يمكن ربط النموذج بنظام استقبال طلبات لاحقًا.)",
    formSuccessFallback:
      "تم تجهيز طلبك. يرجى التواصل عبر واتساب أو الاتصال بنا مع التفاصيل لتأكيد الحجز. (يمكن ربط النموذج بنظام استقبال طلبات لاحقًا.)",
    formError: "يرجى تعبئة الحقول المطلوبة حتى نتمكن من مساعدتك.",
    faqTitle: "أسئلة شائعة حول الزيارات المنزلية.",
    faqLead: "إجابات سريعة تساعدك على الاستعداد. لديك سؤال آخر؟ تواصل معنا.",
    reviewsEyebrow: "آراء العملاء",
    reviewsTitle: "ثقة أصحاب الحيوانات الذين يبحثون عن خيار أهدأ.",
    reviewsLead: "التقييمات الحقيقية تبني ثقة حقيقية. استبدل هذه النماذج بآراء عملاء د. زين الموثّقة.",
    aboutEyebrow: "عن د. زين",
    aboutTitle: "تجربة بيطرية أهدأ لك ولحيوانك الأليف.",
    aboutPageTitle: "رعاية مبنية على الراحة والثقة والسهولة.",
    aboutPageLead:
      "تأسست خدمة د. زين للرعاية البيطرية المتنقلة لتجعل العناية بالحيوانات الأليفة أسهل. الزيارة المنزلية تعني توترًا أقل، وراحة أكبر، ووقتًا كافيًا للأسئلة.",
    meetDr: "تعرّف على د. زين",
    aboutCtaTitle: "طبيب بيطري ودود يأتي إليك.",
    approachEyebrow: "أسلوبنا",
    approachTitle: "ما الذي يمكنك توقعه في كل زيارة.",
    approachLead: "قيم بسيطة تقود طريقة تعاملنا مع حيوانك الأليف.",
    servicesEyebrow: "الخدمات",
    servicesTitle: "رعاية بيطرية يومية تصل إلى باب منزلك.",
    servicesLead:
      "من الفحوصات الدورية إلى زيارات المرض، يقدّم د. زين رعاية هادئة ومهتمة في المنزل. قد تختلف الخدمات المتاحة — يرجى التأكيد عند الحجز.",
    servicesPageTitle: "رعاية بيطرية تصل إلى حيوانك الأليف.",
    servicesPageLead:
      "يقدّم د. زين رعاية منزلية مدروسة تساعد الحيوان الأليف على الشعور بالراحة وتمنحك إرشادات واضحة. الخدمات أدناه أمثلة شائعة — تواصل معنا لتأكيد المناسب لحالة حيوانك.",
    whatWeOffer: "ماذا نقدّم",
    allServicesTitle: "رعاية للاحتياجات اليومية وطمأنينة أكبر.",
    allServicesLead: "كل حيوان أليف مختلف. يأخذ د. زين الوقت الكافي للفحص بلطف وشرح الخطوات التالية بوضوح.",
    howItWorks: "كيف تعمل الخدمة",
    howItWorksTitle: "زيارات منزلية بسيطة وخالية من التوتر.",
    howItWorksLead: "الحصول على رعاية لحيوانك الأليف سهل. إليك ما يمكن توقعه.",
    visitExpectTitle: "ماذا تتوقع خلال الزيارة المنزلية.",
    visitExpectLead: "نجعل العملية بسيطة لتتمكن من التركيز على حيوانك الأليف.",
    areaEyebrow: "منطقة الخدمة",
    areaTitlePrefix: "زيارات بيطرية منزلية في",
    areaLead:
      "نصل إليك لتقديم رعاية جيدة لحيوانك الأليف في المنزل. تواصل معنا لتأكيد توفر الخدمة في منطقتك واختيار الوقت المناسب.",
    trustHomeTitle: "راحة المنزل",
    trustHomeText: "البيئة المألوفة تساعد على تقليل الخوف والقلق.",
    trustProTitle: "رعاية مهنية",
    trustProText: "فحص مدروس وإرشادات عملية يمكنك الوثوق بها.",
    trustClearTitle: "تواصل واضح",
    trustClearText: "نشرح الخيارات بلغة بسيطة خطوة بخطوة.",
    trustLocalTitle: "زيارات محلية",
    trustLocalText: "نخدم",
    homeHeroEyebrow: "رعاية بيطرية متنقلة في المنزل",
    homeHeroTitle: "رعاية بيطرية لطيفة بدون عناء زيارة العيادة.",
    homeHeroLead:
      "يقدّم د. زين للرعاية البيطرية المتنقلة رعاية بيطرية مهنية ورحيمة إلى باب منزلك — ليشعر حيوانك الأليف بالأمان، وتشعر أنت بالاطمئنان.",
    homeCardBadge: "زيارات منزلية للقطط والكلاب",
    homeCardTitle: "رعاية تصل إلى المكان الذي يشعر فيه حيوانك الأليف بالراحة.",
    homeCardText:
      "البيئة الهادئة في المنزل تساعد الحيوان الأليف على الاسترخاء، وتمنح د. زين مساحة لتقديم رعاية هادئة وغير مستعجلة.",
    homeCardConvenient: "مريح: بدون تنقل، بدون غرفة انتظار، وبدون توتر إضافي.",
    homeCardPersonal: "شخصي: اهتمام فردي وإجابات واضحة على أسئلتك.",
    homeCardLocal: "محلي:",
    heroTrust1: "زيارات منزلية أقل توترًا",
    heroTrust2: "إرشاد واضح ومهتم",
    heroTrust3: "نخدم",
    needHelp: "تحتاج مساعدة؟",
    needHelpTitle: "غير متأكد من الزيارة المناسبة لحيوانك الأليف؟",
    needHelpLead: "أرسل رسالة أو اتصل بنا. سنساعدك على فهم الخطوة التالية المناسبة لحالة حيوانك.",
    aboutValues: [
      { title: "تعامل لطيف", description: "نتعامل بهدوء وصبر ليشعر الحيوان الأليف بالأمان أثناء الفحص والعلاج." },
      { title: "تواصل واضح", description: "ستحصل على شرح صادق وخيارات عملية دون مصطلحات مربكة." },
      { title: "راحة مع جودة", description: "الزيارات المنزلية توفر الوقت وتقلل التوتر مع الحفاظ على جودة الرعاية." },
    ],
    extraServices: [
      { title: "إرشاد الوقاية من الطفيليات", description: "نصائح حول الوقاية من البراغيث والقراد والديدان حسب نمط حياة حيوانك. (يُؤكد عند الحجز.)" },
      { title: "إرشاد الفحوصات الأساسية", description: "تقييم الأعراض وتوجيهك للخطوة التالية، بما في ذلك متى تحتاج لفحوصات مخبرية أو زيارة عيادة." },
      { title: "نصائح صحية للحيوان الأليف", description: "دعم عملي بخصوص التغذية والسلوك والأسئلة اليومية أثناء الزيارة." },
    ],
    noteLabel: "ملاحظة:",
    servicesNote:
      "الخدمات المذكورة أمثلة ويجب تأكيدها مع د. زين. بعض الحالات قد تتطلب رعاية في عيادة أو مستشفى طوارئ.",
    articlesTitle: "مقالات وإرشادات بيطرية",
    articlesLead: "نصائح عملية من د. زين لرعاية قططك وكلابك في المنزل، بلغة بسيطة وخطوات واضحة.",
    readArticle: "اقرأ المقال",
    backToArticles: "العودة للمقالات",
    noArticles: "لا توجد مقالات منشورة بعد. عد قريبًا لمزيد من الإرشادات.",
    featured: "مقال مميز",
    minutesRead: "دقيقة قراءة",
    publishedOn: "نُشر في",
    categoryLabel: "التصنيف",
    relatedArticles: "مقالات ذات صلة",
    adminTitle: "لوحة نشر المقالات",
  },
  services: [
    { title: "فحوصات الصحة العامة", description: "فحص شامل لمتابعة صحة حيوانك الأليف واكتشاف أي مشكلة مبكرًا.", icon: "🩺" },
    { title: "التطعيمات", description: "لقاحات أساسية وإضافية حسب عمر حيوانك الأليف واحتياجاته.", icon: "💉" },
    { title: "زيارات المرض", description: "تقييم لطيف وخطة علاج عندما لا يكون حيوانك الأليف على ما يرام.", icon: "🐾" },
    { title: "رعاية الجراء والقطط الصغيرة", description: "بداية صحية تشمل الفحص واللقاحات والوقاية من الطفيليات والإرشاد.", icon: "🐶" },
    { title: "رعاية الحيوانات المسنّة", description: "دعم يركز على الراحة لكبار السن، بما في ذلك الحركة وجودة الحياة.", icon: "❤️" },
    { title: "علاجات بسيطة ومتابعات", description: "رعاية منزلية مريحة للحالات البسيطة ومتابعة ما بعد الزيارة. (أكد قائمة الخدمات.)", icon: "🏡" },
  ],
  steps: [
    { number: "1", title: "تواصل معنا", description: "اتصل أو أرسل واتساب أو طلب حجز مع وصف بسيط للحالة والوقت المناسب." },
    { number: "2", title: "نأتي إلى منزلك", description: "يصل د. زين بالأدوات الأساسية لفحص حيوانك الأليف وعلاجه في المكان الذي يشعر فيه بالأمان." },
    { number: "3", title: "خطة واضحة", description: "تحصل على إرشادات واضحة وخيارات علاج وخطوات متابعة بسهولة." },
  ],
  faqs: [
    { question: "ما هي المناطق التي تخدمونها؟", answer: `نخدم حاليًا ${serviceAreasAr} على مدار الساعة. تواصل معنا للتأكد من أن منطقتك ضمن نطاق الزيارات المنزلية.` },
    { question: "ما الحيوانات التي تعالجونها؟", answer: "نعتني بشكل أساسي بالقطط والكلاب. إذا كان لديك حيوان آخر، تواصل معنا لنتأكد من إمكانية المساعدة. (حدّث هذه الإجابة حسب الأنواع الفعلية.)" },
    { question: "كيف أستعد للزيارة المنزلية؟", answer: "اختر مكانًا هادئًا ومضيئًا وأبقِ حيوانك الأليف قريبًا. جهّز أي تقارير طبية أو أدوية أو أسئلة لديك للاستفادة القصوى من الزيارة." },
    { question: "هل تتعاملون مع الحالات الطارئة؟", answer: "للحالات الطارئة المهددة للحياة، يرجى التواصل فورًا مع أقرب مستشفى طوارئ بيطري يعمل 24/7. إذا لم تكن متأكدًا، اتصل بنا وسنوجهك للرعاية المناسبة." },
    { question: "كم تكلفة الزيارة المنزلية؟", answer: "تعتمد التكلفة على نوع الزيارة والموقع واحتياجات حيوانك الأليف. تواصل معنا لمعرفة الرسوم الحالية والحصول على تقدير قبل الموعد. (استبدل بالسعر المؤكد.)" },
  ],
  testimonials: [
    { quote: "كان د. زين لطيفًا جدًا مع قطتنا. الزيارة المنزلية جعلت كل شيء بدون توتر.", name: "عميل (نموذج)", detail: "استبدل هذا بتقييم حقيقي بإذن صاحبه." },
    { quote: "محترف، لطيف، وفي الموعد. كان من المريح جدًا ألا نضطر للسفر وكلبنا مريض.", name: "عميل محلي (نموذج)", detail: "استبدل هذا بتقييم حقيقي بإذن صاحبه." },
    { quote: "شرح واضح ورعاية ممتازة. أخيرًا وجدنا طبيبًا يشعر جرونا بالراحة معه.", name: "صاحب حيوان أليف (نموذج)", detail: "استبدل هذا بتقييم حقيقي بإذن صاحبه." },
  ],
};

export const siteEn: SiteContent = {
  locale: "en",
  htmlLang: "en",
  dir: "ltr",
  name: "Dr Zain Mobile Vet Clinic",
  shortName: "Dr Zain Vet Clinic",
  tagline: "Compassionate veterinary care, right at your doorstep.",
  description:
    "Dr Zain Mobile Vet Clinic provides gentle, professional veterinary visits in the comfort of your home. Less stress for pets, more convenience for you.",
  ...shared,
  serviceAreas: serviceAreasEn,
  hours: hoursEn,
  responseTime: "Available 24/7 — same-day visits subject to availability.",
  doctor: {
    name: "Dr. Zain",
    credentials: "Mobile Veterinarian — Alexandria",
    experience: "Home visits for dogs & cats",
    bio: "Dr. Zain provides calm, thoughtful veterinary care in a pet's favorite place: home. From routine checkups to sick visits, every appointment is handled with patience, clear communication, and respect for both pets and their families. (Replace this with Dr. Zain's verified bio.)",
  },
  nav: [
    { href: "/en", label: "Home" },
    { href: "/en/services", label: "Services" },
    { href: "/en/about", label: "About" },
    { href: "/en/articles", label: "Articles" },
    { href: "/en/contact", label: "Contact" },
  ],
  labels: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    articles: "Articles",
    bookVisit: "Book a Home Visit",
    callNow: "Call now",
    whatsapp: "WhatsApp",
    installApp: "Install app",
    installAppReady: "Install the app on your device for quick access.",
    installAppInstalled: "The app is already installed on your device.",
    installAppIos: "On iPhone: tap Share, then “Add to Home Screen”.",
    menu: "Menu",
    viewServices: "View Services",
    learnMore: "Learn more about Dr. Zain",
    requestVisit: "Request a Visit",
    messageWhatsApp: "Message on WhatsApp",
    sendRequest: "Request Appointment",
    whatsappInstead: "WhatsApp Instead",
    mobileCare: "Mobile veterinary care",
    atYourDoor: "Care that comes to you",
    quickContact: "Quick contact actions",
    call: "Call",
    emergencyTitle: "Emergency note:",
    emergencyText:
      "We answer calls 24/7. If your pet has trouble breathing, severe bleeding, collapse, poisoning, or another life-threatening emergency, call us immediately for guidance, or contact your nearest emergency animal hospital right away.",
    footerTagline: "Care that comes to you",
    footerPages: "Pages",
    footerContact: "Contact",
    footerArea: "Service Area",
    rights: "All rights reserved.",
    medicalNote: "Medical information on this site is general and not a substitute for an in-person veterinary exam.",
    notEmergency: "Available 24/7 — for critical emergencies call us or your nearest animal hospital.",
    serving: "Serving",
    contactDetails: "Contact details",
    wereHere: "We're here to help",
    contactIntro: "Reach out with your pet's needs and your preferred time. We'll confirm availability and next steps.",
    getInTouch: "Get in touch",
    contactPageIntro:
      "Call, WhatsApp, or send a request and we'll help you schedule a convenient visit. For urgent emergencies, please contact your nearest 24/7 animal hospital.",
    bookPageTitle: "Book a home visit for your pet.",
    bookPageLead:
      "Call, WhatsApp, or send a request and we'll help you schedule a convenient visit. For urgent emergencies, please contact your nearest 24/7 animal hospital.",
    formEyebrow: "Book a visit",
    formTitle: "Request a home visit",
    formIntro: "Share a few details and we'll guide you on the next step. For urgent concerns, please call directly.",
    nameLabel: "Your name *",
    phoneLabel: "Phone number *",
    petLabel: "Pet type & name *",
    timeLabel: "Preferred time",
    areaLabel: "Your area",
    concernLabel: "How can we help? *",
    namePlaceholder: "Full name",
    petPlaceholder: "e.g. Dog - Bruno",
    timePlaceholder: "e.g. Tomorrow morning",
    concernPlaceholder: "Tell us about your pet's concern, symptoms, or the service you need.",
    formNote:
      "By submitting, you agree to be contacted about this request. Please avoid sharing sensitive personal information beyond what's needed for the booking.",
    formSubmitting: "Preparing request...",
    formSubmit: "Request Appointment",
    formSuccess:
      "Your request details are ready. We copied them to your clipboard — please send them via WhatsApp or call us to confirm your booking. (Connect a form backend to submit automatically.)",
    formSuccessFallback:
      "Your request is ready. Please WhatsApp or call us with these details to confirm your booking. (Connect a form backend to submit automatically.)",
    formError: "Please fill in the required fields so we can help you.",
    faqTitle: "Common questions about home vet visits.",
    faqLead: "Quick answers to help you feel prepared. Have another question? Just ask.",
    reviewsEyebrow: "Reviews",
    reviewsTitle: "Trusted by pet owners who want a calmer option.",
    reviewsLead: "Real reviews build real trust. Replace the samples below with verified testimonials from Dr. Zain's clients.",
    aboutEyebrow: "About Dr. Zain",
    aboutTitle: "A calmer vet experience for pets and the people who love them.",
    aboutPageTitle: "Care built around comfort, trust, and convenience.",
    aboutPageLead:
      "Dr Zain Mobile Vet Clinic was created to make veterinary care easier for pets and the people who love them. Home visits mean less stress, more comfort, and more time for real conversations.",
    meetDr: "Meet Dr. Zain",
    aboutCtaTitle: "A friendly vet who comes to you.",
    approachEyebrow: "Our approach",
    approachTitle: "What you can expect from every visit.",
    approachLead: "Simple values that guide how we care for your pet.",
    servicesEyebrow: "Services",
    servicesTitle: "Everyday veterinary care, delivered to your door.",
    servicesLead:
      "From routine wellness to sick visits, Dr. Zain provides calm, attentive care at home. Service availability may vary — please confirm when booking.",
    servicesPageTitle: "Veterinary care that comes to your pet.",
    servicesPageLead:
      "Dr. Zain offers thoughtful, home-based care designed to keep pets comfortable and give owners clear guidance. Below are common services — please contact us to confirm what's right for your pet.",
    whatWeOffer: "What we offer",
    allServicesTitle: "Care for everyday needs and peace of mind.",
    allServicesLead:
      "Every pet is different. Dr. Zain takes time to examine your pet gently and explain the best next steps.",
    howItWorks: "How it works",
    howItWorksTitle: "Simple, stress-free home visits.",
    howItWorksLead: "Getting care for your pet is easy. Here’s what to expect.",
    visitExpectTitle: "What to expect during a home visit.",
    visitExpectLead: "We keep the process simple so you can focus on your pet.",
    areaEyebrow: "Service area",
    areaTitlePrefix: "Mobile vet visits in",
    areaLead:
      "We bring quality pet care to your home. Reach out to confirm availability in your neighborhood and find a time that works for you.",
    trustHomeTitle: "At-home comfort",
    trustHomeText: "Familiar surroundings help reduce fear and anxiety.",
    trustProTitle: "Professional care",
    trustProText: "Thoughtful exams and practical guidance you can trust.",
    trustClearTitle: "Clear communication",
    trustClearText: "We explain options in plain language, step by step.",
    trustLocalTitle: "Local mobile visits",
    trustLocalText: "Serving",
    homeHeroEyebrow: "Mobile veterinary care at home",
    homeHeroTitle: "Gentle vet care, right at your home.",
    homeHeroLead:
      "Dr Zain Mobile Vet Clinic brings compassionate, professional veterinary care to your doorstep — so your pet can feel safe, and you can feel supported.",
    homeCardBadge: "Home visits for dogs & cats",
    homeCardTitle: "Care that meets your pet where they're most comfortable.",
    homeCardText:
      "A calm home environment helps pets relax and helps Dr. Zain provide thoughtful, unhurried care.",
    homeCardConvenient: "Convenient: no travel, no waiting room, no extra stress.",
    homeCardPersonal: "Personal: one-on-one attention and clear answers to your questions.",
    homeCardLocal: "Local:",
    heroTrust1: "Low-stress home visits",
    heroTrust2: "Clear, caring guidance",
    heroTrust3: "Serving",
    needHelp: "Need help deciding?",
    needHelpTitle: "Not sure which visit your pet needs?",
    needHelpLead: "Send a message or call us. We'll help you understand the right next step for your pet's situation.",
    aboutValues: [
      { title: "Gentle handling", description: "We take a calm, patient approach so pets feel safer during exams and treatments." },
      { title: "Clear communication", description: "You’ll get honest explanations and practical options, without confusing jargon." },
      { title: "Convenience with care", description: "Home visits save time and reduce stress while keeping quality care at the center." },
    ],
    extraServices: [
      { title: "Parasite Prevention Guidance", description: "Advice on flea, tick, and worm prevention based on your pet's lifestyle and risk. (Confirm offered products/services.)" },
      { title: "Basic Diagnostics Guidance", description: "Assessment of symptoms and guidance on next steps, including when lab tests or clinic care may be needed." },
      { title: "Pet Health Advice", description: "Practical support for nutrition, behavior concerns, and day-to-day care questions during your visit." },
    ],
    noteLabel: "Note:",
    servicesNote:
      "Services listed are examples and should be confirmed with Dr. Zain. Some conditions may require clinic or emergency hospital care.",
    articlesTitle: "Veterinary articles & guides",
    articlesLead: "Practical advice from Dr. Zain on caring for your dogs and cats at home — explained simply, step by step.",
    readArticle: "Read article",
    backToArticles: "Back to articles",
    noArticles: "No articles published yet. Check back soon for more guides.",
    featured: "Featured article",
    minutesRead: "min read",
    publishedOn: "Published",
    categoryLabel: "Category",
    relatedArticles: "Related articles",
    adminTitle: "Articles dashboard",
  },
  services: [
    { title: "Wellness Checkups", description: "Nose-to-tail exams to monitor your pet's health and catch concerns early.", icon: "🩺" },
    { title: "Vaccinations", description: "Core and lifestyle vaccines tailored to your pet's age and needs.", icon: "💉" },
    { title: "Sick Pet Visits", description: "Gentle assessment and treatment plans when your pet isn't feeling their best.", icon: "🐾" },
    { title: "Puppy & Kitten Care", description: "A healthy start with exams, vaccines, parasite prevention, and guidance.", icon: "🐶" },
    { title: "Senior Pet Care", description: "Comfort-focused support for aging pets, including mobility and quality-of-life care.", icon: "❤️" },
    { title: "Minor Treatments & Follow-ups", description: "Convenient at-home care for minor issues and post-visit follow-up. (Confirm service list.)", icon: "🏡" },
  ],
  steps: [
    { number: "1", title: "Get in touch", description: "Call, WhatsApp, or send a booking request with your pet's concern and preferred time." },
    { number: "2", title: "We visit your home", description: "Dr. Zain arrives with the essentials to examine and care for your pet where they feel safest." },
    { number: "3", title: "Clear care plan", description: "You get straightforward guidance, treatment options, and next steps for ongoing care." },
  ],
  faqs: [
    { question: "What areas do you serve?", answer: `We currently serve ${serviceAreasEn} around the clock. Contact us to confirm if your location is within our mobile visit range.` },
    { question: "What pets do you treat?", answer: "We primarily care for dogs and cats. Please reach out if you have another type of pet so we can confirm how we can help. (Update with actual species treated.)" },
    { question: "How do I prepare for a home visit?", answer: "Choose a quiet, well-lit space and keep your pet nearby. Have any medical records, medications, or questions ready so we can make the most of the visit." },
    { question: "Do you handle emergencies?", answer: "For life-threatening emergencies, please contact your nearest 24/7 emergency animal hospital immediately. If you're unsure, call us and we'll help guide you to the right level of care." },
    { question: "How much does a home visit cost?", answer: "Pricing depends on the visit type, location, and your pet's needs. Contact us for current visit fees and an estimate before your appointment. (Replace with confirmed pricing.)" },
  ],
  testimonials: [
    { quote: "Dr. Zain was so gentle with our cat. Having the visit at home made everything stress-free.", name: "Happy Pet Owner (sample)", detail: "Replace with a real, permissioned review." },
    { quote: "Professional, kind, and on time. It was such a relief not to travel with a sick dog.", name: "Local Client (sample)", detail: "Replace with a real, permissioned review." },
    { quote: "Clear explanations and great care. We finally found a vet our puppy feels comfortable with.", name: "Pet Parent (sample)", detail: "Replace with a real, permissioned review." },
  ],
};

export function getSite(locale: Locale): SiteContent {
  return locale === "ar" ? siteAr : siteEn;
}

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "ar") return clean === "/en" ? "/" : clean.replace(/^\/en/, "") || "/";
  // en
  if (clean === "/") return "/en";
  return `/en${clean}`;
}
