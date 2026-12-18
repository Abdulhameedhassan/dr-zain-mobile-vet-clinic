import type { Locale } from "@/lib/site";

export type ArticleStatus = "published" | "draft";

export type Article = {
  id: string;
  /** Groups the Arabic and English versions of the same article for hreflang. */
  group: string;
  slug: string;
  locale: Locale;
  title: string;
  excerpt: string;
  /** Plain text. Lines starting with "## " become section headings. */
  content: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: string;
  featured?: boolean;
  status: ArticleStatus;
};

export const seedArticles: Article[] = [
  {
    id: "seed-ar-visit-prep",
    group: "home-visit-prep",
    slug: "home-vet-visit-preparation",
    locale: "ar",
    title: "كيف تستعد لزيارة الطبيب البيطري في المنزل؟",
    excerpt: "خطوات بسيطة تجعل الزيارة المنزلية أكثر هدوءًا لحيوانك الأليف وأكثر فائدة لك.",
    content: `الزيارة المنزلية تهدف إلى تقليل التوتر عن حيوانك الأليف. تجهيز المكان مسبقًا يساعد د. زين على إتمام الفحص بهدوء ويمنحك وقتًا أطول لطرح أسئلتك.

## اختر مكانًا هادئًا ومضيئًا
اجعل الغرفة هادئة، بعيدة عن أصوات التلفاز والزوار، وأبقِ حيوانك الأليف في مساحة مألوفة لا تشعر فيها بالخوف. الضوء الجيد يساعد على ملاحظة أي تغييرات في العينين أو الجلد أو الحركة.

## جهّز المعلومات المهمة
احتفظ بأي تقارير سابقة، أو أدوية يتناولها حيوانك، أو صور للأعراض التي لاحظتها. دوّن متى بدأت الأعراض وهل تغيّرت منذ ذلك الحين.

## ثبّت الروتين قدر الإمكان
لا تغيّر مواعيد الأكل أو المشي قبل الزيارة. الحيوانات تستريح أكثر عندما يبقى يومها كما تعرفه.

## اكتب أسئلتك قبل الموعد
من السهل نسيان الأسئلة وقت الفحص. اكتب أهم ثلاثة أسئلة لديك، واسأل عن الخطوة التالية الواضحة بعد الزيارة.

تواصل مع د. زين عبر الهاتف أو واتساب على 01033115780 لحجز زيارة مناسبة في الإسكندرية.`,
    category: "إرشادات الزيارة",
    tags: ["زيارة منزلية", "تحضير", "قطط", "كلاب"],
    author: "د. زين",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-20",
    featured: true,
    status: "published",
  },
  {
    id: "seed-ar-cat-signs",
    group: "cat-illness-signs",
    slug: "cat-illness-signs",
    locale: "ar",
    title: "علامات المرض التي لا يجب تجاهلها في القطط",
    excerpt: "القطط تخفي الألم جيدًا. تعرّف على التغييرات الصغيرة التي تستحق اتصالًا بالطبيب البيطري.",
    content: `القطط تميل إلى إخفاء الألم، لذلك قد تظهر المشكلة متأخرة. ملاحظة التغييرات اليومية الصغيرة هي أفضل طريقة لاكتشافها مبكرًا.

## تغيّر في الأكل أو الشرب
توقف القط عن الأكل ليوم كامل، أو شربه أكثر من المعتاد، كلاهما يستحق فحصًا. التغيّر المفاجئ في الوزن خلال أسابيع قليلة أيضًا علامة مهمة.

## انسحاب أو تغيّر في السلوك
القط الذي يختبئ أكثر من المعتاد، أو يتجنب اللعب، أو يصبح عدوانيًا، قد يكون مريضًا. لا تفترض أن ذلك مجرد مزاج سيئ.

## أعراض في اللitter Box
التبول خارج الصندوق، أو التكرار دون خروج بول، أو براز غير معتاد، تحتاج تقييمًا بيطريًا سريعًا — خاصة عند الذكور.

## تنفس أو حركة غير طبيعية
فتح الفم للتنفس، أو صعوبة في المشي، أو فقدان توازن، تستدعي اتصالًا فوريًا. للحالات الحرجة، تواصل مع أقرب مستشفى طوارئ بيطري.

إذا لم تكن متأكدًا، اتصل بنا على 01033115780 وسنساعدك في تحديد الخطوة المناسبة.`,
    category: "صحة القطط",
    tags: ["قطط", "أعراض", "فحص مبكر"],
    author: "د. زين",
    publishedAt: "2026-10-30",
    featured: true,
    status: "published",
  },
  {
    id: "seed-ar-vaccines",
    group: "puppy-kitten-vaccines",
    slug: "puppy-kitten-vaccination-guide",
    locale: "ar",
    title: "دليل التطعيمات الأساسية للجراء والقطط الصغيرة",
    excerpt: "ما الذي تحتاج معرفته عن مواعيد التطعيم والوقاية من الطفيليات في الأشهر الأولى؟",
    content: `الأشهر الأولى هي أهم وقت لبناء مناعة جيدة. خطة التطعيم تتأثر بعمر الحيوان وصحته ونمط حياته، لذلك يُفضّل مراجعتها مع الطبيب البيطري.

## لماذا التطعيمات مهمة؟
التطعيمات تحمي من أمراض معدية قد تكون خطيرة على الجراء والقطط الصغيرة. الالتزام بالمواعيد يقلل فرص الإصابة ويخفف شدتها إن حدثت.

## مبادئ عامة للجدول
تبدأ التطعيمات الأساسية عادةً في عمر أسابيع قليلة، وتُكرر على فترات ثم تُحدَّث سنويًا بحسب نوع اللقاح وإرشادات الطبيب. لا تعتمد على جدول عام دون مراجعة حالتك.

## الوقاية من الطفيليات
البراغيث والقراد والديدان شائعة في الإسكندرية، خاصة مع المشي في الحدائق. اسأل عن خطة وقاية مناسبة لعمر حيوانك ووزنه.

## بعد الزيارة
قد يظهر خفاض طفيف في النشاط أو تورّم بسيط في موضع الحقن. راقب حيوانك وتواصل معنا إن استمر أكثر من يوم أو ظهرت أعراض أخرى.

احجز زيارة عبر 01033115780 لمراجعة جدول التطعيمات المناسب لحيوانك.`,
    category: "وقاية وصحة",
    tags: ["تطعيمات", "جراء", "قطط صغيرة", "طفيليات"],
    author: "د. زين",
    publishedAt: "2026-09-22",
    status: "published",
  },
  {
    id: "seed-ar-heat",
    group: "summer-heat-safety",
    slug: "summer-heat-safety-for-pets",
    locale: "ar",
    title: "الحرارة والحيوانات الأليفة: نصائح عملية في صيف الإسكندرية",
    excerpt: "كيف تحمي قطك أو كلبك من الحرارة مع الحفاظ على روتين يومي آمن؟",
    content: `الرطوبة في الإسكندرية قد تجعل الحرارة أشدّ على الحيوانات الأليفة، حتى في الظل. بعض الاحتياطات البسيطة تصنع فرقًا كبيرًا.

## تجنّب أوقات الذروة
قلّل المشي في منتصف النهار، واختر الصباح الباكر أو بعد الغروب. الأسفلت الساخن قد يحرق وسادة القدم، فاختبره بيدك قبل المشي.

## ماء نظيف في كل مكان
وفّر أكثر من وعاء ماء نظيف في أماكن مختلفة من المنزل، وجدّده باستمرار. الجفاف من أخطر المشاكل في الصيف.

## علامات الإجهاد الحراري
اللهاث الشديد، أو اللعاب الكثير، أو الخمول المفاجئ، أو القيء، تستدعي نقل الحيوان إلى مكان بارد واتصالًا بالطبيب البيطري.

## لا تترك حيوانك في السيارة
حتى مع فتح النوافذ، ترتفع حرارة السيارة بسرعة. أنهِ المهمة بسرعة أو اترك الحيوان في المنزل.

للاستشارة أو حجز زيارة منزلية، اتصل بنا على 01033115780.`,
    category: "نصائح موسمية",
    tags: ["صيف", "حرارة", "إسكندرية", "سلامة"],
    author: "د. زين",
    publishedAt: "2026-08-12",
    status: "published",
  },
  {
    id: "seed-en-visit-prep",
    group: "home-visit-prep",
    slug: "home-vet-visit-preparation",
    locale: "en",
    title: "How to Prepare for an At-Home Vet Visit",
    excerpt: "A few simple steps make home visits calmer for your pet and more useful for you.",
    content: `A home visit is designed to reduce stress for your pet. Preparing the space in advance helps Dr. Zain complete a calm exam and gives you more time for questions.

## Choose a quiet, well-lit room
Turn off the TV, keep visitors away, and let your pet stay in a familiar area. Good light makes it easier to notice changes in the eyes, skin, or movement.

## Gather the important details
Keep previous reports, current medications, and photos of symptoms you noticed. Write down when signs started and whether they have changed.

## Keep the routine steady
Avoid changing feeding or walk times before the visit. Pets relax more when the day feels normal.

## Write your questions down
It is easy to forget things during the exam. Note your top three questions and ask for a clear next step.

Call or WhatsApp Dr. Zain on 01033115780 to book a visit in Alexandria.`,
    category: "Visit guidance",
    tags: ["home visit", "preparation", "cats", "dogs"],
    author: "Dr. Zain",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-20",
    featured: true,
    status: "published",
  },
  {
    id: "seed-en-cat-signs",
    group: "cat-illness-signs",
    slug: "cat-illness-signs",
    locale: "en",
    title: "Cat Illness Signs You Should Not Ignore",
    excerpt: "Cats hide discomfort well. Learn the small changes that are worth a vet call.",
    content: `Cats often hide pain, so problems can appear late. Noticing small day-to-day changes is the best way to catch them early.

## Changes in eating or drinking
Not eating for a full day, or drinking much more than usual, deserves a check. Sudden weight changes over a few weeks matter too.

## Withdrawal or behaviour changes
A cat that hides more, stops playing, or becomes uncharacteristically grumpy may be unwell. Do not assume it is just a mood.

## Litter box changes
Urinating outside the box, repeated trips without passing urine, or unusual stools need prompt assessment — especially in male cats.

## Breathing or movement changes
Open-mouth breathing, trouble walking, or loss of balance needs immediate help. For critical emergencies, contact your nearest emergency animal hospital.

If you are unsure, call us on 01033115780 and we will help you decide the right next step.`,
    category: "Cat health",
    tags: ["cats", "symptoms", "early detection"],
    author: "Dr. Zain",
    publishedAt: "2026-10-30",
    featured: true,
    status: "published",
  },
  {
    id: "seed-en-vaccines",
    group: "puppy-kitten-vaccines",
    slug: "puppy-kitten-vaccination-guide",
    locale: "en",
    title: "A Guide to Puppy & Kitten Vaccinations",
    excerpt: "What to know about vaccine timing and parasite prevention in the first months.",
    content: `The first months matter most for building immunity. Vaccine plans depend on age, health, and lifestyle, so review them with your vet.

## Why vaccines matter
Core vaccines protect against infectious diseases that can be serious for puppies and kittens. Sticking to the schedule lowers risk and reduces severity if illness occurs.

## General schedule principles
Core vaccines usually start at a few weeks of age and are repeated before annual boosters. Do not rely on a generic chart without reviewing your pet's situation.

## Parasite prevention
Fleas, ticks, and worms are common in Alexandria, especially with walks in parks. Ask for a plan suited to your pet's age and weight.

## After the visit
Mild tiredness or a small swelling at the injection site can happen. Monitor your pet and contact us if it lasts more than a day or other signs appear.

Book a visit on 01033115780 to review the right vaccine schedule for your pet.`,
    category: "Prevention",
    tags: ["vaccines", "puppies", "kittens", "parasites"],
    author: "Dr. Zain",
    publishedAt: "2026-09-22",
    status: "published",
  },
  {
    id: "seed-en-heat",
    group: "summer-heat-safety",
    slug: "summer-heat-safety-for-pets",
    locale: "en",
    title: "Heat & Pets: Practical Summer Tips for Alexandria",
    excerpt: "Keep your dog or cat safe in the heat without disrupting their daily routine.",
    content: `Humidity in Alexandria can make heat harder for pets, even in the shade. A few small habits make a real difference.

## Avoid peak hours
Keep walks short around midday and choose early morning or after sunset. Hot pavement can burn paw pads — test it with your hand first.

## Fresh water everywhere
Place more than one clean water bowl around the home and refresh it often. Dehydration is one of the biggest summer risks.

## Signs of heat stress
Heavy panting, excessive drooling, sudden lethargy, or vomiting need a cool space and a call to your vet.

## Never leave a pet in the car
Even with windows open, car interiors heat up fast. Finish your errand quickly or leave your pet at home.

For advice or a home visit, call us on 01033115780.`,
    category: "Seasonal tips",
    tags: ["summer", "heat", "Alexandria", "safety"],
    author: "Dr. Zain",
    publishedAt: "2026-08-12",
    status: "published",
  },
];

export function newArticleId() {
  return `art_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
