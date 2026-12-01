export const services = [
  {
    slug: 'product-design',
    index: '01',
    title: { en: 'Product & Experience Design', fa: 'طراحی محصول و تجربه' },
    short: {
      en: 'Interface, interaction and identity for products that need to be understood at a glance.',
      fa: 'رابط، تعامل و هویت برای محصولاتی که باید در یک نگاه فهمیده شوند.',
    },
    intro: {
      en: 'We design product surfaces the way engineers wish they were specified: with real states, real content and real constraints. Work begins with the system, not the screen.',
      fa: 'ما سطوح محصول را همان‌گونه طراحی می‌کنیم که مهندسان آرزو دارند مستند شده باشد: با وضعیت‌های واقعی، محتوای واقعی و محدودیت‌های واقعی. کار از سیستم آغاز می‌شود، نه از صفحه.',
    },
    image: '/images/about-studio.jpg',
    capabilities: [
      { en: 'Product strategy and scoping', fa: 'استراتژی و تعیین دامنه محصول' },
      { en: 'Design systems and component libraries', fa: 'سیستم‌های طراحی و کتابخانه کامپوننت' },
      { en: 'Interaction and motion specification', fa: 'مشخصات تعامل و حرکت' },
      { en: 'Bilingual and right-to-left interface design', fa: 'طراحی رابط دوزبانه و راست‌به‌چپ' },
      { en: 'Accessibility review and remediation', fa: 'بازبینی و اصلاح دسترس‌پذیری' },
      { en: 'Prototyping for engineering handoff', fa: 'نمونه‌سازی برای تحویل به مهندسی' },
    ],
    process: [
      {
        title: { en: 'Frame', fa: 'قاب‌بندی' },
        text: {
          en: 'A short, uncomfortable conversation about what the product is for and what it refuses to do.',
          fa: 'گفت‌وگویی کوتاه و صادقانه درباره اینکه محصول برای چه هست و چه کاری را نمی‌پذیرد.',
        },
      },
      {
        title: { en: 'Structure', fa: 'ساختار' },
        text: {
          en: 'Information architecture and the object model, documented before visual work begins.',
          fa: 'معماری اطلاعات و مدل شیء، مستندشده پیش از آغاز کار بصری.',
        },
      },
      {
        title: { en: 'Surface', fa: 'سطح' },
        text: {
          en: 'Typography, grid, states and motion — designed as one system across both languages.',
          fa: 'تایپوگرافی، شبکه، وضعیت‌ها و حرکت — به‌عنوان یک سیستم واحد در هر دو زبان.',
        },
      },
      {
        title: { en: 'Handover', fa: 'تحویل' },
        text: {
          en: 'Tokens in code, a living component library and a recorded walkthrough for the build team.',
          fa: 'توکن‌ها در کد، کتابخانه کامپوننت زنده و واک‌تروی ضبط‌شده برای تیم ساخت.',
        },
      },
    ],
    deliverables: [
      { en: 'Product principles and scope brief', fa: 'اصول محصول و بریف دامنه' },
      { en: 'Interface system in Figma', fa: 'سیستم رابط در فیگما' },
      { en: 'Motion and interaction specification', fa: 'مشخصات حرکت و تعامل' },
      { en: 'Token pipeline and component documentation', fa: 'خط لوله توکن و مستندات کامپوننت' },
    ],
    stack: ['Figma', 'React', 'Tailwind CSS', 'Motion', 'Storybook', 'Playwright'],
  },
  {
    slug: 'software-engineering',
    index: '02',
    title: { en: 'Software Engineering', fa: 'مهندسی نرم‌افزار' },
    short: {
      en: 'Web platforms and product engineering with a bias toward clarity and long service life.',
      fa: 'پلتفرم‌های وب و مهندسی محصول با گرایش به شفافیت و عمر طولانی.',
    },
    intro: {
      en: 'We build front ends and service layers that stay understandable after the launch deck is archived. Type-safe boundaries, observable systems and deployment pipelines you can operate without us.',
      fa: 'ما فرانت‌اندها و لایه‌های سرویسی می‌سازیم که پس از بایگانی ارائه معرفی هم قابل فهم بمانند. مرزهای نوع‌دار، سیستم‌های قابل مشاهده و خطوط استقرار که بدون ما هم بتوانید اجرا کنید.',
    },
    image: '/images/product-system.jpg',
    capabilities: [
      { en: 'React and TypeScript application architecture', fa: 'معماری اپلیکیشن React و TypeScript' },
      { en: 'Django REST Framework and API design', fa: 'Django REST Framework و طراحی API' },
      { en: 'Design system engineering', fa: 'مهندسی سیستم طراحی' },
      { en: 'Performance and Core Web Vitals', fa: 'کارایی و شاخص‌های وب' },
      { en: 'CI/CD, observability and release engineering', fa: 'CI/CD، مشاهده‌پذیری و مهندسی انتشار' },
      { en: 'Technical due diligence and rescue work', fa: 'بررسی فنی و نجات پروژه' },
    ],
    process: [
      {
        title: { en: 'Audit', fa: 'بازبینی' },
        text: {
          en: 'Read the repository and the deployment before proposing anything.',
          fa: 'پیش از هر پیشنهادی، مخزن و استقرار را می‌خوانیم.',
        },
      },
      {
        title: { en: 'Foundations', fa: 'پایه‌ها' },
        text: {
          en: 'Fix the contracts: types, API shapes, environments and the test seam.',
          fa: 'قراردادها را اصلاح می‌کنیم: نوع‌ها، شکل API، محیط‌ها و نقطه اتصال آزمون.',
        },
      },
      {
        title: { en: 'Delivery', fa: 'تحویل' },
        text: {
          en: 'Small, reviewable increments shipped behind flags with a real rollback path.',
          fa: 'افزایش‌های کوچک و قابل بازبینی، پشت فلگ و با مسیر بازگشت واقعی.',
        },
      },
      {
        title: { en: 'Transfer', fa: 'واگذاری' },
        text: {
          en: 'Documentation, pairing sessions and a written operational runbook.',
          fa: 'مستندات، جلسات همراهی و راهنمای اجرایی مکتوب.',
        },
      },
    ],
    deliverables: [
      { en: 'Application and component architecture', fa: 'معماری اپلیکیشن و کامپوننت' },
      { en: 'API integration layer and typed clients', fa: 'لایه یکپارچه‌سازی API و کلاینت‌های نوع‌دار' },
      { en: 'Test strategy for critical paths', fa: 'استراتژی آزمون برای مسیرهای حیاتی' },
      { en: 'Deployment and observability setup', fa: 'راه‌اندازی استقرار و مشاهده‌پذیری' },
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Django', 'DRF', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'fintech-systems',
    index: '03',
    title: { en: 'Fintech & Payment Systems', fa: 'فین‌تک و سیستم‌های پرداخت' },
    short: {
      en: 'Ledgers, reconciliation and payment flows built for audit rather than demo.',
      fa: 'دفتر کل، تطبیق و جریان‌های پرداخت، ساخته‌شده برای ممیزی نه نمایش.',
    },
    intro: {
      en: 'Money systems have an unusual property: correctness is cumulative. Our fintech practice designs for the failed transfer, the reversed entry and the auditor who arrives two years later.',
      fa: 'سیستم‌های پولی ویژگی نامعمولی دارند: درستی انباشته می‌شود. تیم فین‌تک ما برای انتقال ناموفق، ثبت برگشتی و ممیزی که دو سال بعد می‌آید طراحی می‌کند.',
    },
    image: '/images/product-ui.jpg',
    capabilities: [
      { en: 'Double-entry ledger design', fa: 'طراحی دفتر کل دوبل' },
      { en: 'Payment orchestration and routing', fa: 'هماهنگی و مسیریابی پرداخت' },
      { en: 'Reconciliation and settlement pipelines', fa: 'خطوط تطبیق و تسویه' },
      { en: 'Multi-currency and precision handling', fa: 'مدیریت چندارزی و دقت اعشار' },
      { en: 'PCI-aware architecture review', fa: 'بازبینی معماری آگاه از PCI' },
      { en: 'Financial reporting surfaces', fa: 'سطوح گزارش‌گیری مالی' },
    ],
    process: [
      {
        title: { en: 'Map the money', fa: 'نقشه‌برداری پول' },
        text: {
          en: 'Every account, fee, rail and failure state written down before architecture.',
          fa: 'هر حساب، کارمزد، مسیر و وضعیت شکست پیش از معماری مکتوب می‌شود.',
        },
      },
      {
        title: { en: 'Model invariants', fa: 'مدل‌سازی ناورداها' },
        text: {
          en: 'Define the rules that must never break, then enforce them in the database and the API.',
          fa: 'قواعدی که هرگز نباید بشکنند را تعریف و در پایگاه داده و API اعمال می‌کنیم.',
        },
      },
      {
        title: { en: 'Build the edges', fa: 'ساخت لبه‌ها' },
        text: {
          en: 'Integrations are where money systems fail; we treat them as the primary surface.',
          fa: 'یکپارچه‌سازی‌ها محل شکست سیستم‌های پولی هستند؛ آن‌ها را سطح اصلی کار می‌دانیم.',
        },
      },
      {
        title: { en: 'Rehearse failure', fa: 'تمرین شکست' },
        text: {
          en: 'Simulated declines, duplicate webhooks and out-of-order settlements before launch.',
          fa: 'شبیه‌سازی رد پرداخت، وب‌هوک تکراری و تسویه بی‌ترتیب پیش از عرضه.',
        },
      },
    ],
    deliverables: [
      { en: 'Ledger and account model', fa: 'مدل دفتر کل و حساب' },
      { en: 'Payment flow and state diagrams', fa: 'نمودار جریان و وضعیت پرداخت' },
      { en: 'Reconciliation specification', fa: 'مشخصات تطبیق' },
      { en: 'Operational runbook and audit trail design', fa: 'راهنمای عملیاتی و طراحی مسیر ممیزی' },
    ],
    stack: ['PostgreSQL', 'Kafka', 'Django', 'Redis', 'Terraform', 'Grafana'],
  },
  {
    slug: 'web3-infrastructure',
    index: '04',
    title: { en: 'Web3 & Distributed Infrastructure', fa: 'وب۳ و زیرساخت توزیع‌شده' },
    short: {
      en: 'Contracts, wallets and indexed chain data for products with a real reason to be on-chain.',
      fa: 'قراردادها، کیف پول و داده زنجیره‌ای ایندکس‌شده برای محصولاتی که دلیل واقعی برای زنجیره‌ای بودن دارند.',
    },
    intro: {
      en: 'We are skeptical of chains used as decoration and rigorous about the ones that are load-bearing. The work starts with a simple question: what does this network make possible that a database cannot?',
      fa: 'ما به زنجیره‌هایی که فقط تزئینی‌اند بدبینیم و درباره آن‌هایی که بار اصلی را حمل می‌کنند سخت‌گیر. کار با یک پرسش ساده شروع می‌شود: این شبکه چه چیزی را ممکن می‌کند که یک پایگاه داده نمی‌تواند؟',
    },
    image: '/images/hero-atmos.jpg',
    capabilities: [
      { en: 'Smart contract architecture and review', fa: 'معماری و بازبینی قرارداد هوشمند' },
      { en: 'Account abstraction and wallet flows', fa: 'انتزاع حساب و جریان‌های کیف پول' },
      { en: 'Indexers and chain data APIs', fa: 'ایندکسرها و APIهای داده زنجیره‌ای' },
      { en: 'Token and incentive modelling', fa: 'مدل‌سازی توکن و انگیزه' },
      { en: 'Audit preparation', fa: 'آماده‌سازی ممیزی' },
      { en: 'Deployment, monitoring and incident response', fa: 'استقرار، پایش و پاسخ به حادثه' },
    ],
    process: [
      {
        title: { en: 'Justify', fa: 'توجیه' },
        text: {
          en: 'A written argument for why the network is the right substrate — or a recommendation not to use it.',
          fa: 'استدلالی مکتوب برای اینکه چرا شبکه بستر مناسب است — یا توصیه به استفاده نکردن از آن.',
        },
      },
      {
        title: { en: 'Threat model', fa: 'مدل تهدید' },
        text: {
          en: 'Enumerate the adversaries, the upgrade powers and the economic assumptions.',
          fa: 'شمردن دشمنان، اختیارات ارتقا و فرض‌های اقتصادی.',
        },
      },
      {
        title: { en: 'Contract first', fa: 'قرارداد در اولویت' },
        text: {
          en: 'The contract is the specification; the interface is built to match it.',
          fa: 'قرارداد همان مشخصات است؛ رابط برای هماهنگی با آن ساخته می‌شود.',
        },
      },
      {
        title: { en: 'Launch carefully', fa: 'عرضه محتاطانه' },
        text: {
          en: 'Caps, pauses and monitored rollout on the public network.',
          fa: 'سقف‌ها، توقف اضطراری و انتشار پایش‌شده روی شبکه عمومی.',
        },
      },
    ],
    deliverables: [
      { en: 'Protocol and contract specification', fa: 'مشخصات پروتکل و قرارداد' },
      { en: 'Test suite and invariant checks', fa: 'مجموعه آزمون و بررسی ناورداها' },
      { en: 'Indexed API and client SDK', fa: 'API ایندکس‌شده و کیت توسعه کلاینت' },
      { en: 'Audit package and runbook', fa: 'بسته ممیزی و راهنمای اجرایی' },
    ],
    stack: ['Solidity', 'Foundry', 'TypeScript', 'Rust', 'The Graph', 'Viem'],
  },
  {
    slug: 'ai-data-platforms',
    index: '05',
    title: { en: 'Applied AI & Data Platforms', fa: 'هوش کاربردی و پلتفرم داده' },
    short: {
      en: 'Retrieval, evaluation and data infrastructure for AI features that must be dependable.',
      fa: 'بازیابی، ارزیابی و زیرساخت داده برای قابلیت‌های هوشی که باید قابل اتکا باشند.',
    },
    intro: {
      en: 'A demo model is easy. A system whose errors are visible, measurable and bounded is engineering. We build the second kind: retrieval grounded in your data, evaluation before deployment and graceful behaviour when the model is wrong.',
      fa: 'مدل نمایشی آسان است. سیستمی که خطاهایش قابل مشاهده، اندازه‌گیری و محدود باشد، مهندسی است. ما نوع دوم را می‌سازیم: بازیابی مبتنی بر داده شما، ارزیابی پیش از استقرار و رفتار محترمانه وقتی مدل اشتباه می‌کند.',
    },
    image: '/images/platform-network.jpg',
    capabilities: [
      { en: 'Retrieval-augmented architecture', fa: 'معماری مبتنی بر بازیابی' },
      { en: 'Evaluation harnesses and regression sets', fa: 'چارچوب ارزیابی و مجموعه‌های رگرسیون' },
      { en: 'Data pipelines and semantic indexing', fa: 'خطوط داده و ایندکس معنایی' },
      { en: 'Human-in-the-loop review flows', fa: 'جریان‌های بازبینی با حضور انسان' },
      { en: 'Cost and latency engineering', fa: 'مهندسی هزینه و تأخیر' },
      { en: 'Governance, logging and red-teaming', fa: 'حاکمیت، گزارش‌گیری و آزمون نفوذ' },
    ],
    process: [
      {
        title: { en: 'Define the task', fa: 'تعریف مسئله' },
        text: {
          en: 'Write the evaluation before the prompt. If it cannot be measured, it is not ready.',
          fa: 'ارزیابی را پیش از پرامپت بنویسید. اگر قابل اندازه‌گیری نیست، آماده نیست.',
        },
      },
      {
        title: { en: 'Ground it', fa: 'زمینه‌مندسازی' },
        text: {
          en: 'Curate the source material, then make retrieval boringly reliable.',
          fa: 'منبع را پالایش کنید، سپس بازیابی را به‌طرز خسته‌کننده‌ای قابل اتکا کنید.',
        },
      },
      {
        title: { en: 'Instrument', fa: 'ابزارگذاری' },
        text: {
          en: 'Trace every request, token and citation so failures are reproducible.',
          fa: 'هر درخواست، توکن و ارجاع را ردیابی کنید تا خطاها بازتولیدپذیر باشند.',
        },
      },
      {
        title: { en: 'Constrain', fa: 'محدودسازی' },
        text: {
          en: 'Refuse, cite or escalate. A dependable product knows when not to answer.',
          fa: 'رد کنید، ارجاع دهید یا ارجاع بدهید به انسان. محصول قابل اتکا می‌داند کِی پاسخ ندهد.',
        },
      },
    ],
    deliverables: [
      { en: 'Evaluation set and reporting dashboard', fa: 'مجموعه ارزیابی و داشبورد گزارش' },
      { en: 'Retrieval pipeline and index design', fa: 'خط لوله بازیابی و طراحی ایندکس' },
      { en: 'Inference service with cost controls', fa: 'سرویس استنتاج با کنترل هزینه' },
      { en: 'Governance and incident playbook', fa: 'حاکمیت و راهنمای حادثه' },
    ],
    stack: ['Python', 'PostgreSQL', 'pgvector', 'FastAPI', 'TypeScript', 'OpenTelemetry'],
  },
]

export function getService(slug) {
  return services.find((service) => service.slug === slug)
}

export default services
