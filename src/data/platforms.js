/**
 * Digital platforms. Each entry is intentionally shaped differently at the
 * presentation layer: every platform owns its own capability set, screen
 * mockups and technical notes rather than sharing a single mirrored template.
 */
export const platforms = [
  {
    slug: 'atlas',
    name: 'Atlas',
    kicker: { en: 'Data & intelligence', fa: 'داده و هوشمندی' },
    headline: {
      en: 'The operating layer for decisions.',
      fa: 'لایه عملیاتیِ تصمیم‌گیری.',
    },
    intro: {
      en: 'Atlas is a data platform for organisations that need one trustworthy version of reality. It ingests events from products, finance and operations, models them once, and serves the same definitions to dashboards, APIs and models.',
      fa: 'اطلس یک پلتفرم داده برای سازمان‌هایی است که به یک نسخه قابل اعتماد از واقعیت نیاز دارند. رویدادها را از محصولات، مالی و عملیات دریافت می‌کند، یک‌بار مدل‌سازی می‌کند و همان تعریف‌ها را در اختیار داشبوردها، APIها و مدل‌ها می‌گذارد.',
    },
    purpose: {
      en: 'Most teams do not have a reporting problem; they have a definitions problem. Atlas makes the definition the product: a versioned semantic layer that analysts, services and machine-learning pipelines all read from.',
      fa: 'بیشتر تیم‌ها مشکل گزارش ندارند؛ مشکل تعریف دارند. اطلس تعریف را به محصول تبدیل می‌کند: لایه معنایی نسخه‌بندی‌شده‌ای که تحلیلگران، سرویس‌ها و خطوط یادگیری ماشین همه از آن می‌خوانند.',
    },
    image: '/images/platform-network.jpg',
    accent: '#E32736',
    status: { en: 'Available', fa: 'در دسترس' },
    externalUrl: '#',
    features: [
      {
        title: { en: 'Semantic layer', fa: 'لایه معنایی' },
        text: {
          en: 'Metrics are defined once in version control and compiled for every consumer.',
          fa: 'متریک‌ها یک‌بار در کنترل نسخه تعریف و برای همه مصرف‌کننده‌ها کامپایل می‌شوند.',
        },
      },
      {
        title: { en: 'Streaming ingestion', fa: 'دریافت جریانی' },
        text: {
          en: 'Event and CDC connectors with schema contracts and replay from any offset.',
          fa: 'اتصال‌دهنده‌های رویداد و CDC با قرارداد اسکیما و بازپخش از هر نقطه.',
        },
      },
      {
        title: { en: 'Access policies', fa: 'سیاست‌های دسترسی' },
        text: {
          en: 'Row and column policies evaluated at query time, written as code.',
          fa: 'سیاست‌های سطر و ستون که هنگام پرس‌وجو ارزیابی می‌شوند و به‌صورت کد نوشته می‌شوند.',
        },
      },
      {
        title: { en: 'Query budget', fa: 'بودجه پرس‌وجو' },
        text: {
          en: 'Per-team cost and latency budgets with automatic query routing.',
          fa: 'بودجه هزینه و تأخیر برای هر تیم، همراه با مسیریابی خودکار پرس‌وجو.',
        },
      },
    ],
    benefits: [
      {
        title: { en: 'One number, everywhere', fa: 'یک عدد، در همه‌جا' },
        text: {
          en: 'Finance, product and leadership stop reconciling spreadsheets because they read the same contract.',
          fa: 'مالی، محصول و مدیریت دیگر جداول را تطبیق نمی‌دهند، چون از یک قرارداد می‌خوانند.',
        },
      },
      {
        title: { en: 'Change without fear', fa: 'تغییر بدون ترس' },
        text: {
          en: 'Every metric change is reviewed, versioned and observable in downstream usage.',
          fa: 'هر تغییر متریک بازبینی، نسخه‌بندی و در مصرف پایین‌دستی قابل مشاهده است.',
        },
      },
      {
        title: { en: 'Models that can be traced', fa: 'مدل‌هایی قابل ردیابی' },
        text: {
          en: 'Training sets carry the lineage of the definitions that produced them.',
          fa: 'مجموعه‌های آموزش، تبار تعریف‌هایی را که آن‌ها را ساخته‌اند همراه دارند.',
        },
      },
    ],
    architecture: [
      { en: 'Rust ingestion workers behind a schema registry', fa: 'کارگرهای دریافت Rust پشت یک رجیستری اسکیما' },
      { en: 'Open table format on object storage — no vendor lock-in', fa: 'قالب جدول باز روی ذخیره‌سازی شیئی — بدون قفل‌شدن به فروشنده' },
      { en: 'Policy-as-code compiled to SQL and API filters', fa: 'سیاست‌به‌صورت‌کد، کامپایل‌شده به SQL و فیلترهای API' },
      { en: 'OpenAPI 3.1, TypeScript and Python clients', fa: 'OpenAPI 3.1، کلاینت‌های TypeScript و پایتون' },
    ],
    screens: [
      { id: 'semantic', label: { en: 'Metric graph', fa: 'گراف متریک' } },
      { id: 'lineage', label: { en: 'Lineage', fa: 'تبار داده' } },
    ],
    cta: {
      en: 'Atlas is available to design partners. Tell us what you are building and we will show you the semantic model.',
      fa: 'اطلس برای شرکای طراحی در دسترس است. بگویید چه می‌سازید تا مدل معنایی را به شما نشان دهیم.',
    },
  },
  {
    slug: 'ledger',
    name: 'Ledger',
    kicker: { en: 'Financial infrastructure', fa: 'زیرساخت مالی' },
    headline: {
      en: 'Money movement, made legible.',
      fa: 'جابه‌جایی پول، قابل فهم.',
    },
    intro: {
      en: 'Ledger is a double-entry core for products that handle value. Accounts, transfers, fees and reconciliation live in one append-only system with an API honest enough to build a bank on.',
      fa: 'لجر یک هسته دوبل برای محصولاتی است که با ارزش سروکار دارند. حساب‌ها، انتقال‌ها، کارمزدها و تطبیق در یک سیستم فقط‌افزودنی با APIای زندگی می‌کنند که بتوان بانک را بر آن ساخت.',
    },
    purpose: {
      en: 'Payment flows break in the spaces between systems: an authorisation here, a settlement file there, a spreadsheet in the middle. Ledger gives every movement a single, auditable representation — including the ones that failed.',
      fa: 'جریان‌های پرداخت در فاصله میان سیستم‌ها می‌شکنند: یک تأیید اینجا، یک فایل تسویه آنجا و یک صفحه‌گسترده در میانه. لجر به هر جابه‌جایی یک نمایش واحد و قابل ممیزی می‌دهد — از جمله جابه‌جایی‌هایی که شکست خورده‌اند.',
    },
    image: '/images/product-ui.jpg',
    accent: '#9E0300',
    status: { en: 'Private beta', fa: 'بتای خصوصی' },
    externalUrl: '#',
    features: [
      {
        title: { en: 'Immutable entries', fa: 'ثبت‌های تغییرناپذیر' },
        text: {
          en: 'No destructive updates. Reversals are explicit and visible in the audit trail.',
          fa: 'بدون به‌روزرسانی مخرب. برگشت‌ها صریح و در مسیر ممیزی قابل مشاهده‌اند.',
        },
      },
      {
        title: { en: 'Multi-rail settlement', fa: 'تسویه چندمسیره' },
        text: {
          en: 'Card, bank transfer and wallet rails reconciled into a single balance view.',
          fa: 'مسیرهای کارت، انتقال بانکی و کیف پول، تطبیق‌شده در یک نمای مانده واحد.',
        },
      },
      {
        title: { en: 'Idempotent by contract', fa: 'تکرارناپذیر بر اساس قرارداد' },
        text: {
          en: 'Every write accepts an idempotency key; retries never double-charge.',
          fa: 'هر نوشتن یک کلید تکرارناپذیر می‌پذیرد؛ تلاش دوباره هرگز دوبار برداشت نمی‌کند.',
        },
      },
      {
        title: { en: 'Reconciliation studio', fa: 'استودیوی تطبیق' },
        text: {
          en: 'A reviewable queue for unmatched items with rule suggestions and approvals.',
          fa: 'صفی قابل بازبینی برای اقلام تطبیق‌نشده با پیشنهاد قاعده و تأیید.',
        },
      },
    ],
    benefits: [
      {
        title: { en: 'Answers after the incident', fa: 'پاسخ پس از حادثه' },
        text: {
          en: 'Reconstruct any balance at any point in time without a data restore.',
          fa: 'بازسازی هر مانده در هر لحظه از زمان، بدون بازیابی داده.',
        },
      },
      {
        title: { en: 'Fewer silent failures', fa: 'شکست‌های خاموش کمتر' },
        text: {
          en: 'Unmatched and pending states are first-class, so operations sees the gaps.',
          fa: 'وضعیت‌های تطبیق‌نشده و در انتظار، درجه‌اول هستند تا عملیات فاصله‌ها را ببیند.',
        },
      },
      {
        title: { en: 'Audit without exports', fa: 'ممیزی بدون خروجی‌گیری' },
        text: {
          en: 'Auditors receive scoped read access to the same records your team uses.',
          fa: 'ممیزان دسترسی خواندن محدود به همان سوابقی را می‌گیرند که تیم شما استفاده می‌کند.',
        },
      },
    ],
    architecture: [
      { en: 'PostgreSQL append-only journal with hash-chained entries', fa: 'ژورنال فقط‌افزودنی PostgreSQL با ثبت‌های زنجیره‌هش‌شده' },
      { en: 'Event-sourced state projections for reporting', fa: 'نمایش‌های وضعیت مبتنی بر رویداد برای گزارش‌گیری' },
      { en: 'Per-tenant encryption keys and field-level redaction', fa: 'کلیدهای رمزنگاری هر مستأجر و حذف اطلاعات در سطح فیلد' },
      { en: 'Signed webhooks with replay protection', fa: 'وب‌هوک‌های امضاشده با محافظت در برابر بازپخش' }],
    screens: [
      { id: 'ledger', label: { en: 'Ledger explorer', fa: 'کاوشگر دفتر کل' } },
      { id: 'recon', label: { en: 'Reconciliation', fa: 'تطبیق' } },
    ],
    cta: {
      en: 'Ledger is in private beta with a small group of payment teams. If your product moves money, we would like to understand your reconciliation problem.',
      fa: 'لجر در بتای خصوصی با گروه کوچکی از تیم‌های پرداخت است. اگر محصول شما پول جابه‌جا می‌کند، دوست داریم مسئله تطبیق شما را بشناسیم.',
    },
  },
  {
    slug: 'orbit',
    name: 'Orbit',
    kicker: { en: 'Web3 infrastructure', fa: 'زیرساخت وب۳' },
    headline: {
      en: 'On-chain, without the theatre.',
      fa: 'زنجیره‌ای، بدون نمایش.',
    },
    intro: {
      en: 'Orbit is the infrastructure layer for products that use public networks as a settlement primitive rather than a marketing device. Wallet abstraction, audited contracts and indexed chain data behind one API.',
      fa: 'اوربیت لایه زیرساختی محصولاتی است که از شبکه‌های عمومی به‌عنوان یک اصل تسویه استفاده می‌کنند، نه ابزار تبلیغ. انتزاع کیف پول، قراردادهای ممیزی‌شده و داده زنجیره‌ای ایندکس‌شده پشت یک API.',
    },
    purpose: {
      en: 'Public networks are powerful precisely because they are unforgiving. Orbit exists so teams can keep that finality while giving users an experience that behaves like ordinary software: no seed phrase ceremony, no unexplained gas, no broken states.',
      fa: 'شبکه‌های عمومی دقیقاً به این دلیل قدرتمندند که سهل‌گیر نیستند. اوربیت وجود دارد تا تیم‌ها این قطعیت را نگه دارند و در همان حال تجربه‌ای عادی مثل نرم‌افزار معمولی به کاربر بدهند: بدون مراسم عبارت بازیابی، بدون کارمزد غیرمنتظره و بدون وضعیت‌های شکسته.',
    },
    image: '/images/hero-atmos.jpg',
    accent: '#E32736',
    status: { en: 'Available', fa: 'در دسترس' },
    externalUrl: '#',
    features: [
      {
        title: { en: 'Smart accounts', fa: 'حساب‌های هوشمند' },
        text: {
          en: 'Session keys, spending limits and social recovery with policy enforcement.',
          fa: 'کلیدهای نشست، سقف هزینه و بازیابی اجتماعی با اعمال سیاست.',
        },
      },
      {
        title: { en: 'Gas abstraction', fa: 'انتزاع کارمزد' },
        text: {
          en: 'Sponsor fees, pay in stablecoins, or batch them into a subscription.',
          fa: 'پرداخت کارمزد به‌نیابت، پرداخت با استیبل‌کوین یا تجمیع در یک اشتراک.',
        },
      },
      {
        title: { en: 'Indexed reads', fa: 'خواندن ایندکس‌شده' },
        text: {
          en: 'Sub-second queries over decoded contract events with reorg awareness.',
          fa: 'پرس‌وجوهای زیر یک ثانیه روی رویدادهای رمزگشایی‌شده، با آگاهی از بازآرایی زنجیره.',
        },
      },
      {
        title: { en: 'Deployment guardrails', fa: 'حفاظ‌های استقرار' },
        text: {
          en: 'Bytecode verification, upgrade delays and role separation by default.',
          fa: 'تأیید بایت‌کد، تأخیر ارتقا و تفکیک نقش‌ها به‌صورت پیش‌فرض.',
        },
      },
    ],
    benefits: [
      {
        title: { en: 'Users who never see a wallet', fa: 'کاربرانی که کیف پول نمی‌بینند' },
        text: {
          en: 'Sign in with an email; keys are created, protected and recovered behind the interface.',
          fa: 'با ایمیل وارد شوید؛ کلیدها پشت رابط ساخته، محافظت و بازیابی می‌شوند.',
        },
      },
      {
        title: { en: 'Clear failure modes', fa: 'حالت‌های شکست شفاف' },
        text: {
          en: 'Transactions have explicit pending, replaced and dropped states your UI can trust.',
          fa: 'تراکنش‌ها وضعیت‌های صریح در انتظار، جایگزین‌شده و رهاشده دارند که رابط شما می‌تواند به آن اتکا کند.',
        },
      },
      {
        title: { en: 'Compliance surface', fa: 'سطح انطباق' },
        text: {
          en: 'Address screening and jurisdiction rules as configurable policies, not hardcoded checks.',
          fa: 'بررسی نشانی و قواعد حوزه قضایی به‌صورت سیاست قابل تنظیم، نه بررسی سخت‌کدشده.',
        },
      },
    ],
    architecture: [
      { en: 'ERC-4337 account abstraction with modular validators', fa: 'انتزاع حساب ERC-4337 با اعتبارسنج‌های ماژولار' },
      { en: 'Deterministic contract deployment across supported chains', fa: 'استقرار قطعی قرارداد در زنجیره‌های پشتیبانی‌شده' },
      { en: 'Indexer with deterministic reorg handling and checkpoints', fa: 'ایندکسر با مدیریت قطعی بازآرایی و نقاط بازرسی' },
      { en: 'Key shares held in HSM-backed custody', fa: 'سهم‌های کلید در نگهداری مبتنی بر HSM' }],
    screens: [
      { id: 'wallet', label: { en: 'Account console', fa: 'کنسول حساب' } },
      { id: 'activity', label: { en: 'Chain activity', fa: 'فعالیت زنجیره' } },
    ],
    cta: {
      en: 'Orbit is for teams with a real product and a reason to use a public network. We will help you decide whether you actually need one.',
      fa: 'اوربیت برای تیم‌هایی است که محصول واقعی دارند و دلیلی برای استفاده از شبکه عمومی. کمک می‌کنیم تصمیم بگیرید آیا واقعاً به آن نیاز دارید.',
    },
  },
  {
    slug: 'signal',
    name: 'Signal',
    kicker: { en: 'Connected systems', fa: 'سیستم‌های متصل' },
    headline: {
      en: 'A fleet you can actually see.',
      fa: 'ناوگانی که واقعاً می‌بینید.',
    },
    intro: {
      en: 'Signal connects physical devices to a dependable control plane: telemetry, signed over-the-air updates, device state and alerting, deployed inside your own cloud account.',
      fa: 'سیگنال دستگاه‌های فیزیکی را به یک لایه کنترل قابل اتکا متصل می‌کند: تله‌متری، به‌روزرسانی امضاشده از راه دور، وضعیت دستگاه و هشدار — مستقر در حساب ابری خودتان.',
    },
    purpose: {
      en: 'Hardware teams usually discover their fleet software problem after the first thousand devices. Signal provides the unglamorous parts — identity, update safety, offline behaviour — as infrastructure rather than a side project.',
      fa: 'تیم‌های سخت‌افزاری معمولاً مسئله نرم‌افزار ناوگان را پس از نخستین هزار دستگاه کشف می‌کنند. سیگنال بخش‌های بی‌زرق‌وبرق را — هویت، ایمنی به‌روزرسانی، رفتار آفلاین — به‌عنوان زیرساخت فراهم می‌کند، نه پروژه جانبی.',
    },
    image: '/images/product-lens.jpg',
    accent: '#E32736',
    status: { en: 'Preview', fa: 'پیش‌نمایش' },
    externalUrl: '#',
    features: [
      {
        title: { en: 'Device identity', fa: 'هویت دستگاه' },
        text: {
          en: 'Hardware-rooted certificates provisioned at manufacture, rotated without downtime.',
          fa: 'گواهی‌های ریشه‌دار در سخت‌افزار که هنگام تولید صادر و بدون قطعی چرخش می‌یابند.',
        },
      },
      {
        title: { en: 'Safe rollouts', fa: 'انتشار ایمن' },
        text: {
          en: 'Canary cohorts, health gates and automatic rollback on failure signals.',
          fa: 'گروه‌های کاناری، دروازه‌های سلامت و بازگشت خودکار در صورت نشانه‌های خطا.',
        },
      },
      {
        title: { en: 'Offline first', fa: 'آفلاین‌محور' },
        text: {
          en: 'Devices buffer, replay and converge after disconnection without duplicate effects.',
          fa: 'دستگاه‌ها پس از قطعی بافر می‌کنند، بازپخش می‌کنند و بدون اثر تکراری همگرا می‌شوند.',
        },
      },
      {
        title: { en: 'Fleet queries', fa: 'پرس‌وجوی ناوگان' },
        text: {
          en: 'Ask questions across every device, then act on the result in the same console.',
          fa: 'در همه دستگاه‌ها پرس‌وجو کنید و در همان کنسول بر نتیجه اقدام کنید.',
        },
      },
    ],
    benefits: [
      {
        title: { en: 'Updates you can stop', fa: 'به‌روزرسانی‌ای که می‌توانید متوقف کنید' },
        text: {
          en: 'A bad release is contained to a cohort and reversed before it spreads.',
          fa: 'یک انتشار بد در یک گروه محدود می‌شود و پیش از گسترش، بازگردانده می‌شود.',
        },
      },
      {
        title: { en: 'Support that has evidence', fa: 'پشتیبانی با شواهد' },
        text: {
          en: 'Connectivity, version and error history per device, without asking the customer.',
          fa: 'تاریخچه اتصال، نسخه و خطا برای هر دستگاه، بدون پرسیدن از مشتری.',
        },
      },
      {
        title: { en: 'Your cloud, your data', fa: 'ابر شما، داده شما' },
        text: {
          en: 'Deployed with Terraform into your account; we never hold the device database.',
          fa: 'با Terraform در حساب شما مستقر می‌شود؛ ما هرگز پایگاه داده دستگاه‌ها را نگه نمی‌داریم.',
        },
      },
    ],
    architecture: [
      { en: 'MQTT broker at the edge with mTLS device authentication', fa: 'کارگزار MQTT در لبه با احراز هویت mTLS دستگاه' },
      { en: 'Time-series store tuned for high-cardinality device tags', fa: 'ذخیره‌گاه سری‌زمانی تنظیم‌شده برای برچسب‌های پرشمار دستگاه' },
      { en: 'Delta-compressed update artifacts with signature verification', fa: 'بسته‌های به‌روزرسانی فشرده دلتا با تأیید امضا' },
      { en: 'Terraform modules and a local emulator for development', fa: 'ماژول‌های Terraform و شبیه‌ساز محلی برای توسعه' }],
    screens: [
      { id: 'fleet', label: { en: 'Fleet overview', fa: 'نمای ناوگان' } },
      { id: 'rollout', label: { en: 'Rollout control', fa: 'کنترل انتشار' } },
    ],
    cta: {
      en: 'Signal is in preview with hardware teams. Bring a device and a rollout problem; we will bring the control plane.',
      fa: 'سیگنال در پیش‌نمایش با تیم‌های سخت‌افزاری است. یک دستگاه و یک مسئله انتشار بیاورید؛ لایه کنترل با ما.',
    },
  },
]

export function getPlatform(slug) {
  return platforms.find((platform) => platform.slug === slug)
}

export default platforms
