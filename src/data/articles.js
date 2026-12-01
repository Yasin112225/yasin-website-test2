export const articleCategories = [
  { id: 'engineering', label: { en: 'Engineering', fa: 'مهندسی' } },
  { id: 'design', label: { en: 'Design', fa: 'طراحی' } },
  { id: 'fintech', label: { en: 'Fintech', fa: 'فین‌تک' } },
  { id: 'web3', label: { en: 'Web3', fa: 'وب۳' } },
  { id: 'company', label: { en: 'Company', fa: 'شرکت' } },
]

export const articles = [
  {
    slug: 'the-quiet-infrastructure',
    title: {
      en: 'The quiet infrastructure behind instant products',
      fa: 'زیرساخت خاموشِ پشت محصولات آنی',
    },
    excerpt: {
      en: 'Speed in an interface is almost never an interface achievement. It is a series of unglamorous decisions made far below the screen.',
      fa: 'سرعت در یک رابط تقریباً هرگز دستاورد خود رابط نیست؛ مجموعه‌ای از تصمیم‌های بی‌زرق‌وبرق است که بسیار پایین‌تر از صفحه گرفته شده‌اند.',
    },
    category: 'engineering',
    date: '2026-11-18',
    readTime: 7,
    author: { en: 'YASIN Engineering', fa: 'تیم مهندسی یاسین' },
    cover: '/images/platform-network.jpg',
    featured: true,
    body: [
      {
        type: 'p',
        text: {
          en: 'Ask a team why their product feels slow and you will usually hear about the frontend: bundle size, render counts, a chart that re-renders on every keystroke. Those are real problems. They are rarely the first cause. In most products we audit, the interface is faithfully waiting for something it was never told how to anticipate.',
          fa: 'از یک تیم بپرسید چرا محصولش کند حس می‌شود و معمولاً درباره فرانت‌اند می‌شنوید: حجم باندل، تعداد رندر، نموداری که با هر کلید بازرندر می‌شود. این‌ها مسائل واقعی‌اند، اما به‌ندرت علت نخست هستند. در بیشتر محصولاتی که بازبینی می‌کنیم، رابط صادقانه منتظر چیزی است که هرگز به آن گفته نشده چگونه پیش‌بینی‌اش کند.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'The quiet infrastructure is the set of decisions that make the fast path possible: what is computed when, what is cached where, which request is allowed to be stale, and which number the user is actually looking at. None of these appear in a design file. All of them determine whether the design feels instant.',
          fa: 'زیرساخت خاموش مجموعه تصمیم‌هایی است که مسیر سریع را ممکن می‌کند: چه چیزی کِی محاسبه می‌شود، چه چیزی کجا کش می‌شود، کدام درخواست اجازه دارد کهنه باشد و کاربر واقعاً به کدام عدد نگاه می‌کند. هیچ‌یک از این‌ها در فایل طراحی دیده نمی‌شود، اما همه‌شان تعیین می‌کنند طراحی آنی حس شود یا نه.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Latency is a product decision', fa: 'تأخیر یک تصمیم محصولی است' },
      },
      {
        type: 'p',
        text: {
          en: 'A balance can be thirty seconds old and still correct. An unread-message count cannot be. Treating both with the same caching policy is not a technical shortcut; it is a product misunderstanding. When we map a product, we write down the acceptable age of every number on every screen. That single artefact resolves more performance arguments than any profiling session.',
          fa: 'مانده حساب می‌تواند سی ثانیه قدیمی و همچنان درست باشد. تعداد پیام خوانده‌نشده نمی‌تواند. رفتار یکسان با هر دو در سیاست کش، میان‌بر فنی نیست؛ سوءتفاهم محصولی است. وقتی محصولی را نقشه‌برداری می‌کنیم، سن قابل قبول هر عدد در هر صفحه را می‌نویسیم. همان یک سند بیشتر از هر جلسه پروفایلینگ، بحث‌های کارایی را حل می‌کند.',
        },
      },
      {
        type: 'quote',
        text: {
          en: 'A interface that shows the right number late is better than one that shows the wrong number instantly — but only if it says so.',
          fa: 'رابطی که عدد درست را دیر نشان دهد بهتر از رابطی است که عدد غلط را فوری نشان دهد — به شرط آنکه این را بگوید.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'The best teams we work with make staleness visible. A subtle timestamp, a quiet refresh indicator, a skeleton that matches the final layout. These are small courtesies that convert an invisible system into a trustworthy one.',
          fa: 'بهترین تیم‌هایی که با آن‌ها کار می‌کنیم، کهنگی را قابل مشاهده می‌کنند: یک زمان ثبت کوچک، نشانگر بازآوری آرام، اسکلتی که با چیدمان نهایی هماهنگ است. این‌ها ادب کوچکی هستند که سیستم نامرئی را به سیستمی قابل اعتماد تبدیل می‌کنند.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Build the seam, not the guess', fa: 'درز را بساز، نه حدس را' },
      },
      {
        type: 'p',
        text: {
          en: 'A frontend that assumes a single API shape will always be fragile. Not because APIs change maliciously, but because products do. We keep an explicit integration layer between views and data: typed adapters, one place where a response becomes a domain object, and mock implementations that share the same contract as the future backend. When the real service arrives, the interface does not get rewritten. It stops pretending.',
          fa: 'فرانت‌اندی که یک شکل API را فرض می‌کند همیشه شکننده است؛ نه چون APIها بدخواهانه تغییر می‌کنند، بلکه چون محصول تغییر می‌کند. ما یک لایه یکپارچه‌سازی صریح میان نما و داده نگه می‌داریم: آداپتورهای نوع‌دار، یک نقطه که پاسخ به شیء دامنه تبدیل می‌شود، و پیاده‌سازی‌های نمایشی که همان قرارداد بک‌اند آینده را دارند. وقتی سرویس واقعی برسد، رابط بازنویسی نمی‌شود؛ فقط دیگر تظاهر نمی‌کند.',
        },
      },
    ],
  },
  {
    slug: 'designing-for-darkness',
    title: {
      en: 'Designing for darkness: interfaces that respect attention',
      fa: 'طراحی برای تاریکی: رابط‌هایی که به توجه احترام می‌گذارند',
    },
    excerpt: {
      en: 'A dark interface is not a colour choice. It is a decision about what deserves to emit light.',
      fa: 'رابط تیره یک انتخاب رنگی نیست؛ تصمیمی است درباره اینکه چه چیزی شایسته انتشار نور است.',
    },
    category: 'design',
    date: '2026-11-04',
    readTime: 6,
    author: { en: 'YASIN Design', fa: 'تیم طراحی یاسین' },
    cover: '/images/philosophy.jpg',
    featured: true,
    body: [
      {
        type: 'p',
        text: {
          en: 'Most dark interfaces are light interfaces with the values inverted. The result is technically dark and visually loud: pure black text on grey cards, glowing accents everywhere, five competing elevation levels. Darkness, used well, is an act of subtraction.',
          fa: 'بیشتر رابط‌های تیره، رابط‌های روشنی هستند که مقادیرشان معکوس شده است. نتیجه از نظر فنی تیره و از نظر بصری پرصدا است: متن کاملاسفید روی کارت‌های خاکستری، تأکیدهای درخشان در همه‌جا و پنج سطح ارتفاع رقیب. تاریکی اگر درست استفاده شود، عملی از جنس کم‌کردن است.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Light is a budget', fa: 'نور یک بودجه است' },
      },
      {
        type: 'p',
        text: {
          en: 'On a dark surface, every bright element competes with the content. We allocate contrast the way a cinematographer allocates light: one primary subject, a few supporting planes, everything else allowed to recede. In practice that means a single accent colour with a strict job description, borders measured in single-digit luminance steps, and no glow unless it communicates state.',
          fa: 'روی سطح تیره، هر عنصر روشن با محتوا رقابت می‌کند. ما کنتراست را همان‌طور تخصیص می‌دهیم که فیلم‌بردار نور را: یک سوژه اصلی، چند سطح پشتیبان و اجازه عقب‌نشینی به بقیه. در عمل یعنی یک رنگ تأکید با شرح وظیفه دقیق، مرزهایی با اختلاف روشنایی تک‌رقمی و بدون درخشش، مگر آنکه وضعیتی را اعلام کند.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'The accent is the loudest voice in the room, so it should speak rarely. We use red for the current state, the primary action and the thing the user came to do — never for decoration. When everything is emphasised, emphasis disappears.',
          fa: 'رنگ تأکید بلندترین صدای اتاق است، پس باید کم صحبت کند. ما قرمز را برای وضعیت جاری، اقدام اصلی و کاری که کاربر آمده انجام دهد به کار می‌بریم — هرگز برای تزئین. وقتی همه‌چیز تأکید شود، تأکید از بین می‌رود.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Typography carries the hierarchy', fa: 'تایپوگرافی سلسله‌مراتب را حمل می‌کند' },
      },
      {
        type: 'p',
        text: {
          en: 'Without the crutch of shadows and gradients, scale and spacing do the work. A display face at 120 pixels with negative tracking, a body face at 17 pixels with generous leading, and a monospaced label at 11 pixels are enough to organise an entire page. The discipline is in keeping the number of sizes small and the jumps between them decisive.',
          fa: 'بدون تکیه بر سایه و گرادیان، مقیاس و فاصله کار را انجام می‌دهند. یک فونت نمایشی در ۱۲۰ پیکسل با فاصله حروف منفی، یک فونت متن در ۱۷ پیکسل با فاصله خط سخاوتمندانه و یک برچسب تک‌عرض در ۱۱ پیکسل برای سازمان‌دهی یک صفحه کامل کافی است. نظم در کم نگه‌داشتن تعداد اندازه‌ها و قاطع بودن پرش میان آن‌هاست.',
        },
      },
      {
        type: 'quote',
        text: {
          en: 'If a screen works in greyscale, colour is free to mean something.',
          fa: 'اگر صفحه‌ای در مقیاس خاکستری کار کند، رنگ آزاد است تا معنایی داشته باشد.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'This is also why bilingual products need more than a font swap. Persian sets taller and joins differently; negative tracking that flatters Latin capitals damages Arabic script. We design the two typographic systems in parallel, sharing hierarchy but not measurements.',
          fa: 'به همین دلیل محصولات دوزبانه بیش از تعویض فونت نیاز دارند. فارسی بلندتر می‌نشیند و اتصال‌های متفاوتی دارد؛ فاصله حروف منفی‌ای که به حروف بزرگ لاتین زیبایی می‌دهد، به خط فارسی آسیب می‌زند. ما دو سیستم تایپوگرافی را موازی طراحی می‌کنیم؛ هم‌سلسله‌مراتب اما نه هم‌اندازه.',
        },
      },
    ],
  },
  {
    slug: 'ledgers-as-products',
    title: {
      en: 'Ledgers are products, not plumbing',
      fa: 'دفتر کل محصول است، نه لوله‌کشی',
    },
    excerpt: {
      en: 'The accounting core is usually the last system a fintech team designs and the first one they regret.',
      fa: 'هسته حسابداری معمولاً آخرین سیستمی است که تیم فین‌تک طراحی می‌کند و نخستین چیزی که پشیمانی می‌آورد.',
    },
    category: 'fintech',
    date: '2026-10-21',
    readTime: 8,
    author: { en: 'YASIN Financial Systems', fa: 'تیم سیستم‌های مالی یاسین' },
    cover: '/images/product-ui.jpg',
    featured: false,
    body: [
      {
        type: 'p',
        text: {
          en: 'Every payment product eventually meets the same afternoon: a customer says a number is wrong, and nobody can reconstruct why. The balance is correct in the database. The report disagrees. The provider says the settlement happened. The story of how those three facts relate lives nowhere, because the ledger was treated as an implementation detail.',
          fa: 'هر محصول پرداخت بالاخره به همان بعدازظهر می‌رسد: مشتری می‌گوید عددی اشتباه است و هیچ‌کس نمی‌تواند بازسازی کند چرا. مانده در پایگاه داده درست است. گزارش چیز دیگری می‌گوید. ارائه‌دهنده می‌گوید تسویه انجام شده. روایت ارتباط این سه واقعیت هیچ‌جا نیست، چون دفتر کل به‌عنوان جزئیات پیاده‌سازی دیده شده بود.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Model the story, not the table', fa: 'روایت را مدل کن، نه جدول را' },
      },
      {
        type: 'p',
        text: {
          en: 'A ledger worth building records intent as well as effect. That means entries carry a reason, a correlation identifier and a link to the external artefact that triggered them. When something goes wrong, you ask the system a question in the language of the business: which reversal followed this authorisation, and which fee was calculated against it?',
          fa: 'دفتر کلی که ارزش ساختن داشته باشد، هم قصد را ثبت می‌کند هم اثر را. یعنی هر ثبت دلیلی، شناسه همبستگی و پیوندی به سند بیرونی محرک خود دارد. وقتی مشکلی پیش می‌آید، از سیستم با زبان کسب‌وکار سؤال می‌پرسید: کدام برگشت پس از این تأیید رخ داد و کدام کارمزد بر مبنای آن محاسبه شد؟',
        },
      },
      {
        type: 'p',
        text: {
          en: 'We insist on three properties before a ledger is considered usable. Entries are append-only, so history cannot be silently rewritten. Corrections are themselves entries, so they can be counted and audited. And every external integration is idempotent, because networks retry and humans click twice.',
          fa: 'ما پیش از قابل استفاده دانستن دفتر کل بر سه ویژگی پافشاری می‌کنیم. ثبت‌ها فقط‌افزودنی‌اند تا تاریخچه بی‌صدا بازنویسی نشود. اصلاحات خودشان ثبت‌اند تا قابل شمارش و ممیزی باشند. و هر یکپارچه‌سازی بیرونی تکرارناپذیر است، چون شبکه‌ها دوباره تلاش می‌کنند و انسان‌ها دوبار کلیک می‌کنند.',
        },
      },
      {
        type: 'quote',
        text: {
          en: 'The measure of a financial system is not whether it balances today, but whether it can prove how it balanced today.',
          fa: 'معیار یک سیستم مالی این نیست که امروز متوازن است یا نه؛ این است که بتواند ثابت کند چگونه امروز متوازن شد.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Reconciliation is the interface', fa: 'تطبیق همان رابط است' },
      },
      {
        type: 'p',
        text: {
          en: 'Teams often build beautiful payment flows and then leave reconciliation to a spreadsheet. But the operation that keeps trust is the unmatched queue: the visible list of things that do not yet agree. Treating that queue as a first-class product surface — with ownership, ageing and suggested matches — turns a monthly panic into a daily ten-minute habit.',
          fa: 'تیم‌ها اغلب جریان‌های پرداخت زیبا می‌سازند و سپس تطبیق را به صفحه‌گسترده می‌سپارند. اما عملیاتی که اعتماد را نگه می‌دارد، صف تطبیق‌نشده‌هاست: فهرست مرئی چیزهایی که هنوز هم‌خوان نیستند. اگر این صف را به‌عنوان سطح محصول درجه‌اول ببینیم — با مالکیت، عمر و پیشنهاد تطبیق — هراس ماهانه به عادت روزانه ده‌دقیقه‌ای تبدیل می‌شود.',
        },
      },
    ],
  },
  {
    slug: 'onchain-without-theater',
    title: {
      en: 'On-chain without the theater',
      fa: 'زنجیره‌ای، بدون نمایش',
    },
    excerpt: {
      en: 'A public network is a settlement guarantee. Everything else is a design choice you still have to make.',
      fa: 'شبکه عمومی یک تضمین تسویه است. باقی چیزها انتخاب‌های طراحی‌اند که هنوز باید بگیرید.',
    },
    category: 'web3',
    date: '2026-10-02',
    readTime: 6,
    author: { en: 'YASIN Protocol', fa: 'تیم پروتکل یاسین' },
    cover: '/images/hero-atmos.jpg',
    featured: false,
    body: [
      {
        type: 'p',
        text: {
          en: 'There is a version of Web3 product design that opens with a wallet and a token. There is a quieter version that opens with a question: what must be verifiable by someone who does not trust us? Start there and most of the ceremony disappears.',
          fa: 'نسخه‌ای از طراحی محصول وب۳ وجود دارد که با کیف پول و توکن آغاز می‌شود. نسخه آرام‌تری هم هست که با یک پرسش شروع می‌شود: چه چیزی باید توسط کسی که به ما اعتماد ندارد قابل راستی‌آزمایی باشد؟ از آنجا شروع کنید و بیشتر تشریفات ناپدید می‌شوند.',
        },
      },
      {
        type: 'h2',
        text: { en: 'What the chain is actually for', fa: 'زنجیره واقعاً برای چه هست' },
      },
      {
        type: 'p',
        text: {
          en: 'A chain gives you durable ordering, credible neutrality and an auditable history of state transitions. It does not give you privacy, cheap storage or a good user experience. Products that treat those as separate layers — the chain for settlement, an ordinary application for interaction — consistently ship better than products that push every interaction on-chain.',
          fa: 'زنجیره به شما ترتیب پایدار، بی‌طرفی باورپذیر و تاریخچه قابل ممیزی تغییر وضعیت می‌دهد. اما حریم خصوصی، ذخیره‌سازی ارزان و تجربه کاربری خوب نمی‌دهد. محصولاتی که این‌ها را لایه‌های جدا می‌بینند — زنجیره برای تسویه، اپلیکیشن معمولی برای تعامل — پیوسته بهتر از محصولاتی عرضه می‌شوند که همه تعامل‌ها را روی زنجیره می‌برند.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'Account abstraction is the most useful idea to reach production in years, precisely because it hides the parts users should never have had to learn. Session keys, sponsored fees and recovery guardians are not conveniences. They are the difference between software and an exam.',
          fa: 'انتزاع حساب مفیدترین ایده سال‌های اخیر است، دقیقاً چون بخش‌هایی را پنهان می‌کند که کاربر هرگز نباید مجبور به یادگیری‌شان می‌شد. کلیدهای نشست، کارمزد به‌نیابت و نگهبانان بازیابی فقط راحتی نیستند؛ تفاوت نرم‌افزار با یک آزمون هستند.',
        },
      },
      {
        type: 'quote',
        text: {
          en: 'If your product needs a glossary before the first screen, the protocol is doing the interface’s job.',
          fa: 'اگر محصول شما پیش از صفحه اول به واژه‌نامه نیاز دارد، پروتکل دارد کار رابط را انجام می‌دهد.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'The engineering discipline that matters is not contract syntax. It is the willingness to not deploy. We have recommended against a chain in three of the last five engagements, because a relational database with an append-only audit table answered the trust question better. That advice is easier to give when the goal is a working product rather than a narrative.',
          fa: 'نظم مهندسی مهم، نحو قراردادها نیست؛ آمادگی برای مستقر نکردن است. در سه مورد از پنج همکاری اخیر، ما استفاده از زنجیره را توصیه نکردیم، چون یک پایگاه داده رابطه‌ای با جدول ممیزی فقط‌افزودنی پاسخ بهتری به پرسش اعتماد می‌داد. دادن چنین توصیه‌ای وقتی که هدف محصولی کارآمد باشد، نه یک روایت، آسان‌تر است.',
        },
      },
    ],
  },
  {
    slug: 'the-edge-is-the-new-datacenter',
    title: {
      en: 'The edge is the new data center',
      fa: 'لبه، مرکز داده تازه است',
    },
    excerpt: {
      en: 'Computation is returning to where the data is produced — and that changes what a device is.',
      fa: 'محاسبه در حال بازگشت به جایی است که داده تولید می‌شود — و این معنای دستگاه را تغییر می‌دهد.',
    },
    category: 'engineering',
    date: '2026-09-16',
    readTime: 7,
    author: { en: 'YASIN Engineering', fa: 'تیم مهندسی یاسین' },
    cover: '/images/product-lens.jpg',
    featured: false,
    body: [
      {
        type: 'p',
        text: {
          en: 'For fifteen years, the default architecture was to send everything to a region and ask questions later. That default made sense when bandwidth was free and latency was not a product feature. It stops making sense when a camera produces four gigabytes a day and only forty kilobytes of it matter.',
          fa: 'پانزده سال، معماری پیش‌فرض این بود که همه‌چیز به یک منطقه ارسال شود و بعد سؤال بپرسیم. این پیش‌فرض وقتی منطقی بود که پهنای باند ارزان باشد و تأخیر ویژگی محصول نباشد. وقتی دوربینی روزی چهار گیگابایت تولید می‌کند و تنها چهل کیلوبایتش اهمیت دارد، دیگر منطقی نیست.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Filter where the data is born', fa: 'همان‌جا که داده متولد می‌شود فیلتر کن' },
      },
      {
        type: 'p',
        text: {
          en: 'Edge intelligence is often described as a performance strategy. It is more usefully understood as a data minimisation strategy. If a small model can decide that a frame contains a person, the infrastructure never has to store the frame, the legal team never has to justify it and the user never has to trust a retention policy.',
          fa: 'هوش لبه اغلب استراتژی کارایی توصیف می‌شود. فهم بهترش این است که استراتژی کمینه‌سازی داده است. اگر مدل کوچکی بتواند تشخیص دهد فریمی شامل یک انسان است، زیرساخت هرگز مجبور به ذخیره فریم نیست، تیم حقوقی مجبور به توجیه آن نیست و کاربر مجبور به اعتماد به سیاست نگهداری نیست.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'The engineering constraints are unforgiving: a few hundred megabytes of memory, a thermal envelope measured in watts and a network that disappears without notice. In exchange you get something cloud architectures struggle to provide — behaviour that remains correct when disconnected, and evidence that never left the building.',
          fa: 'محدودیت‌های مهندسی سخت‌گیرانه‌اند: چند صد مگابایت حافظه، توان حرارتی چند وات و شبکه‌ای که بی‌خبر قطع می‌شود. در عوض چیزی به دست می‌آورید که معماری‌های ابری به‌سختی می‌دهند: رفتاری که در حالت قطعی هم درست می‌ماند و شواهدی که هرگز از ساختمان خارج نشده.',
        },
      },
      {
        type: 'quote',
        text: {
          en: 'The cheapest byte to protect is the one you never collected.',
          fa: 'ارزان‌ترین بایتی که می‌توان محافظت کرد، بایتی است که هرگز جمع‌آوری نشده.',
        },
      },
      {
        type: 'h2',
        text: { en: 'Fleets are distributed systems', fa: 'ناوگان‌ها سیستم‌های توزیع‌شده‌اند' },
      },
      {
        type: 'p',
        text: {
          en: 'Once you have a thousand devices in the field, updates become the hardest part of the product. Partial failure is the normal case, not the exception. Mature teams budget for update infrastructure before the first shipment and design for rollback as carefully as they design for install. The device that cannot be reached is still part of the system; it simply has not been asked yet.',
          fa: 'وقتی هزار دستگاه در میدان دارید، به‌روزرسانی سخت‌ترین بخش محصول می‌شود. شکست جزئی حالت عادی است، نه استثنا. تیم‌های بالغ پیش از نخستین محموله برای زیرساخت به‌روزرسانی بودجه می‌گذارند و بازگشت را به‌همان دقت نصب طراحی می‌کنند. دستگاهی که در دسترس نیست هنوز بخشی از سیستم است؛ فقط هنوز از او پرسیده نشده.',
        },
      },
    ],
  },
  {
    slug: 'the-company-as-a-system',
    title: {
      en: 'The company as a system',
      fa: 'شرکت به‌مثابه یک سیستم',
    },
    excerpt: {
      en: 'Independent studios live or die by the coherence between what they make and how they are organised.',
      fa: 'استودیوهای مستقل به تناسب میان آنچه می‌سازند و چگونه سازمان یافته‌اند زنده‌اند.',
    },
    category: 'company',
    date: '2026-09-01',
    readTime: 5,
    author: { en: 'YASIN Editorial', fa: 'تحریریه یاسین' },
    cover: '/images/about-studio.jpg',
    featured: false,
    body: [
      {
        type: 'p',
        text: {
          en: 'YASIN began as a small group of engineers and designers who kept meeting the same problem from different sides: products were being assembled faster than they could be understood. We decided to build a company around the opposite instinct — fewer projects, longer horizons, systems that survive their authors.',
          fa: 'یاسین با گروه کوچکی از مهندسان و طراحان آغاز شد که پیوسته یک مسئله را از سوهای مختلف می‌دیدند: محصولات سریع‌تر از آنکه فهمیده شوند مونتاژ می‌شدند. تصمیم گرفتیم شرکتی را حول غریزه‌ای مخالف بسازیم — پروژه‌های کمتر، افق‌های طولانی‌تر و سیستم‌هایی که پس از سازندگانشان بمانند.',
        },
      },
      {
        type: 'h2',
        text: { en: 'One studio, several practices', fa: 'یک استودیو، چند تخصص' },
      },
      {
        type: 'p',
        text: {
          en: 'We organise around practices rather than departments: product design, software engineering, financial systems, protocol infrastructure and applied data. Each practice owns its craft standards; every engagement pairs at least two of them. This is deliberately inefficient. It is also why a designer at YASIN can argue with a ledger model, and why a protocol engineer sits in a typography review.',
          fa: 'ما حول تخصص‌ها سازمان می‌یابیم، نه دپارتمان‌ها: طراحی محصول، مهندسی نرم‌افزار، سیستم‌های مالی، زیرساخت پروتکل و داده کاربردی. هر تخصص استانداردهای حرفه‌ای خود را دارد و هر همکاری حداقل دو تخصص را کنار هم می‌نشاند. این عمداً کم‌بازده است. و همین دلیل است که طراحِ یاسین می‌تواند با یک مدل دفتر کل بحث کند و مهندس پروتکل در بازبینی تایپوگرافی حاضر می‌شود.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'Independence matters to us more than headcount. We fund our own product work — Node, Halo, Slate, Atlas, Ledger, Orbit — because shipping our own products is the only honest way to keep learning what it feels like to be a client. It also means we can decline work that we would not be proud to sign.',
          fa: 'استقلال برای ما مهم‌تر از تعداد افراد است. ما کار محصولی خودمان را تأمین مالی می‌کنیم — نود، هالو، اسلیت، اطلس، لجر و اوربیت — چون عرضه محصولات خودمان تنها راه صادقانه برای یادگیری این است که مشتری بودن چه حسی دارد. همچنین یعنی می‌توانیم کاری را که به آن افتخار نمی‌کنیم نپذیریم.',
        },
      },
      {
        type: 'quote',
        text: {
          en: 'A studio is not its portfolio. It is the set of decisions it repeats.',
          fa: 'استودیو مجموعه کارهایش نیست؛ مجموعه تصمیم‌هایی است که تکرار می‌کند.',
        },
      },
      {
        type: 'p',
        text: {
          en: 'This site is a demonstration build, and the catalog is fictional. The intent behind it is not. We wanted to show how we think about surface, motion, language and structure when nobody is asking for a template — because that is the same conversation we have with every client before the first screen is drawn.',
          fa: 'این سایت یک نسخه نمایشی است و کاتالوگ آن خیالی است. اما نیت پشت آن خیالی نیست. می‌خواستیم نشان دهیم وقتی کسی قالب آماده نمی‌خواهد، درباره سطح، حرکت، زبان و ساختار چگونه فکر می‌کنیم — چون همان گفت‌وگویی است که پیش از ترسیم نخستین صفحه با هر مشتری داریم.',
        },
      },
    ],
  },
]

export function getArticle(slug) {
  return articles.find((article) => article.slug === slug)
}

export function getRelatedArticles(slug, limit = 3) {
  const current = getArticle(slug)
  if (!current) return articles.slice(0, limit)
  const sameCategory = articles.filter((a) => a.slug !== slug && a.category === current.category)
  const others = articles.filter((a) => a.slug !== slug && a.category !== current.category)
  return [...sameCategory, ...others].slice(0, limit)
}

export default articles
