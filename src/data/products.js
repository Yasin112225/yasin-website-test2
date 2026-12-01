/**
 * Demonstration catalog. Shaped like a Django REST Framework payload so the
 * storefront can later point at /api/products/ without touching UI components.
 */
export const productCategories = [
  { id: 'hardware', label: { en: 'Hardware', fa: 'سخت‌افزار' } },
  { id: 'software', label: { en: 'Software', fa: 'نرم‌افزار' } },
  { id: 'design', label: { en: 'Design systems', fa: 'سیستم‌های طراحی' } },
  { id: 'infrastructure', label: { en: 'Infrastructure', fa: 'زیرساخت' } },
]

export const productTypes = [
  { id: 'physical', labelKey: 'type.physical' },
  { id: 'digital', labelKey: 'type.digital' },
  { id: 'subscription', labelKey: 'type.subscription' },
  { id: 'service', labelKey: 'type.service' },
]

const node = {
  id: 'p-node-one',
  slug: 'node-one',
  name: 'Node One',
  family: { en: 'Compute', fa: 'رایانش' },
  category: 'hardware',
  type: 'physical',
  price: 549,
  image: '/images/product-node.jpg',
  gallery: ['/images/product-node.jpg', '/images/philosophy.jpg', '/images/about-studio.jpg'],
  tagline: {
    en: 'Personal compute, distilled to a single object.',
    fa: 'رایانش شخصی، خلاصه‌شده در یک شیء.',
  },
  description: {
    en: 'Node One is a compact workstation for people who build. A machined aluminium body, a passively cooled 8-core system and a single cable replace the tower under the desk. It runs a full desktop environment, hosts local models and stays silent while doing it.',
    fa: 'نود وان یک ایستگاه کاری فشرده برای کسانی است که می‌سازند. بدنه آلومینیومی ماشین‌کاری‌شده، سیستم هشت‌هسته‌ای بدون فن و یک کابل واحد جای کیس بزرگ زیر میز را می‌گیرد. محیط دسکتاپ کامل را اجرا می‌کند، مدل‌های محلی را میزبانی می‌کند و در تمام این مدت بی‌صدا می‌ماند.',
  },
  availability: 'in-stock',
  featured: true,
  badge: { en: 'New', fa: 'جدید' },
  features: [
    {
      title: { en: 'Silent by construction', fa: 'سکوت در ساختار' },
      text: {
        en: 'A vapour chamber and finned chassis move heat without a single moving part.',
        fa: 'اتاق بخار و بدنه پره‌دار، گرما را بدون هیچ قطعه متحرکی منتقل می‌کنند.',
      },
    },
    {
      title: { en: 'Local-first intelligence', fa: 'هوشمندی محلی' },
      text: {
        en: 'A dedicated neural engine runs models up to 13B parameters entirely on device.',
        fa: 'موتور عصبی اختصاصی، مدل‌های تا ۱۳ میلیارد پارامتر را کاملاً روی دستگاه اجرا می‌کند.',
      },
    },
    {
      title: { en: 'One cable, everything', fa: 'یک کابل، همه‌چیز' },
      text: {
        en: 'Display, data and 96 W of power over a single USB-C connection.',
        fa: 'تصویر، داده و ۹۶ وات توان از طریق یک اتصال USB-C.',
      },
    },
    {
      title: { en: 'Open firmware', fa: 'فرم‌ور باز' },
      text: {
        en: 'Signed boot, documented pin headers and a published hardware reference.',
        fa: 'بوت امضاشده، پایه‌های مستندشده و مرجع سخت‌افزاری عمومی.',
      },
    },
  ],
  specs: [
    { label: { en: 'Processor', fa: 'پردازنده' }, value: { en: 'YASIN A1 · 8-core', fa: 'یاسین A1 · هشت‌هسته‌ای' } },
    { label: { en: 'Memory', fa: 'حافظه' }, value: { en: '16 GB unified', fa: '۱۶ گیگابایت یکپارچه' } },
    { label: { en: 'Storage', fa: 'حافظه ذخیره‌سازی' }, value: { en: '512 GB NVMe', fa: '۵۱۲ گیگابایت NVMe' } },
    { label: { en: 'Ports', fa: 'درگاه‌ها' }, value: { en: '2× USB-C, HDMI 2.1, 2.5 GbE', fa: '۲× USB-C، HDMI 2.1، شبکه ۲.۵ گیگابیتی' } },
    { label: { en: 'Wireless', fa: 'بی‌سیم' }, value: { en: 'Wi-Fi 6E · Bluetooth 5.3', fa: 'وای‌فای 6E · بلوتوث 5.3' } },
    { label: { en: 'Dimensions', fa: 'ابعاد' }, value: { en: '148 × 148 × 46 mm', fa: '۱۴۸ × ۱۴۸ × ۴۶ میلی‌متر' } },
    { label: { en: 'Weight', fa: 'وزن' }, value: { en: '1.24 kg', fa: '۱.۲۴ کیلوگرم' } },
    { label: { en: 'Warranty', fa: 'گارانتی' }, value: { en: '24 months', fa: '۲۴ ماه' } },
  ],
}

const halo = {
  id: 'p-halo',
  slug: 'halo',
  name: 'Halo',
  family: { en: 'Audio', fa: 'صدا' },
  category: 'hardware',
  type: 'physical',
  price: 329,
  image: '/images/product-halo.jpg',
  gallery: ['/images/product-halo.jpg', '/images/about-studio.jpg'],
  tagline: {
    en: 'A room-aware speaker with a spatial memory.',
    fa: 'اسپیکری آگاه از فضا، با حافظه‌ای مکانی.',
  },
  description: {
    en: 'Halo maps the room before it plays a note. Six microphones and a pair of upward drivers shape sound around furniture, walls and listeners. The woven shell is replaceable, the software is private by default, and the physical microphone switch cuts the array at the hardware level.',
    fa: 'هالو پیش از نواختن نخستین نُت، فضا را نقشه‌برداری می‌کند. شش میکروفون و دو درایور رو به بالا، صدا را حول مبلمان، دیوارها و شنوندگان شکل می‌دهند. پوشش بافته‌شده قابل تعویض است، نرم‌افزار به‌صورت پیش‌فرض خصوصی است و کلید فیزیکی میکروفون، آرایه را در سطح سخت‌افزار قطع می‌کند.',
  },
  availability: 'in-stock',
  featured: true,
  features: [
    {
      title: { en: 'Room mapping', fa: 'نقشه‌برداری فضا' },
      text: {
        en: 'Ultrasonic calibration adapts the output to the geometry of your room in under twenty seconds.',
        fa: 'کالیبراسیون فراصوت، خروجی را در کمتر از بیست ثانیه با هندسه اتاق شما هماهنگ می‌کند.',
      },
    },
    {
      title: { en: 'Private listening', fa: 'شنیدن خصوصی' },
      text: {
        en: 'Voice processing happens on device. Recordings never leave the speaker unless you export them.',
        fa: 'پردازش صدا روی دستگاه انجام می‌شود. ضبط‌ها بدون تصمیم شما از اسپیکر خارج نمی‌شوند.',
      },
    },
    {
      title: { en: 'Repairable shell', fa: 'بدنه قابل تعمیر' },
      text: {
        en: 'Fabric, drivers and the power board are user-replaceable with two tools.',
        fa: 'پارچه، درایورها و برد تغذیه با دو ابزار توسط کاربر قابل تعویض هستند.',
      },
    },
  ],
  specs: [
    { label: { en: 'Drivers', fa: 'درایورها' }, value: { en: '2× 25 mm tweeter, 1× 90 mm woofer', fa: '۲× توییتر ۲۵ میلی‌متری، ۱× ووفر ۹۰ میلی‌متری' } },
    { label: { en: 'Microphones', fa: 'میکروفون‌ها' }, value: { en: '6-element far-field array', fa: 'آرایه شش‌عنصری برد بلند' } },
    { label: { en: 'Connectivity', fa: 'اتصال' }, value: { en: 'Wi-Fi 6, Bluetooth 5.3, USB-C audio', fa: 'وای‌فای ۶، بلوتوث 5.3، صدای USB-C' } },
    { label: { en: 'Dimensions', fa: 'ابعاد' }, value: { en: '180 × 180 × 214 mm', fa: '۱۸۰ × ۱۸۰ × ۲۱۴ میلی‌متر' } },
    { label: { en: 'Finish', fa: 'پوشش' }, value: { en: 'Graphite, ash, clay', fa: 'گرافیتی، خاکستر، رسی' } },
  ],
}

const slate = {
  id: 'p-slate',
  slug: 'slate',
  name: 'Slate',
  family: { en: 'Display', fa: 'نمایشگر' },
  category: 'hardware',
  type: 'physical',
  price: 489,
  image: '/images/product-slate.jpg',
  gallery: ['/images/product-slate.jpg', '/images/philosophy.jpg'],
  tagline: {
    en: 'A writing surface that refuses to glow at you.',
    fa: 'سطحی برای نوشتن که به چشمان شما نور نمی‌پاشد.',
  },
  description: {
    en: 'Slate is a 10.3-inch electronic paper tablet for thinking in ink. The display holds an image without power, the stylus needs no charging, and the software exports clean vector pages instead of locking notes in a silo.',
    fa: 'اسلیت یک تبلت کاغذ الکترونیکی ۱۰.۳ اینچی برای اندیشیدن با جوهر است. نمایشگر بدون مصرف انرژی تصویر را نگه می‌دارد، قلم به شارژ نیاز ندارد و نرم‌افزار به‌جای حبس یادداشت‌ها، صفحات برداری تمیز صادر می‌کند.',
  },
  availability: 'preorder',
  featured: true,
  features: [
    {
      title: { en: 'Zero-glare paper', fa: 'کاغذ بدون تابش' },
      text: {
        en: 'A 300 ppi electrophoretic panel with a warm front light and no PWM flicker.',
        fa: 'پنل الکتروفورتیک ۳۰۰ppi با نور جلوی گرم و بدون سوسوی PWM.',
      },
    },
    {
      title: { en: 'Open export', fa: 'خروجی باز' },
      text: {
        en: 'PDF, SVG and Markdown over USB or local network. Your notebook is a folder, not a service.',
        fa: 'PDF، SVG و Markdown از طریق USB یا شبکه محلی. دفتر شما یک پوشه است، نه یک سرویس ابری.',
      },
    },
    {
      title: { en: 'Weeks, not hours', fa: 'هفته‌ها، نه ساعت‌ها' },
      text: {
        en: 'A 4,200 mAh cell and an idle-state display measured in weeks of regular use.',
        fa: 'باتری ۴۲۰۰ میلی‌آمپری و نمایشگر کم‌مصرف، با استفاده معمول هفته‌ها دوام می‌آورد.',
      },
    },
  ],
  specs: [
    { label: { en: 'Display', fa: 'نمایشگر' }, value: { en: '10.3" e-paper · 1872 × 1404', fa: '۱۰.۳ اینچ کاغذ الکترونیکی · ۱۸۷۲ × ۱۴۰۴' } },
    { label: { en: 'Stylus', fa: 'قلم' }, value: { en: 'Wacom EMR, no battery', fa: 'Wacom EMR، بدون باتری' } },
    { label: { en: 'Storage', fa: 'حافظه' }, value: { en: '64 GB', fa: '۶۴ گیگابایت' } },
    { label: { en: 'Battery', fa: 'باتری' }, value: { en: '4,200 mAh · USB-C', fa: '۴۲۰۰ میلی‌آمپر · USB-C' } },
    { label: { en: 'Weight', fa: 'وزن' }, value: { en: '372 g', fa: '۳۷۲ گرم' } },
  ],
}

const lens = {
  id: 'p-lens',
  slug: 'lens',
  name: 'Lens',
  family: { en: 'Security', fa: 'امنیت' },
  category: 'hardware',
  type: 'physical',
  price: 199,
  image: '/images/product-lens.jpg',
  gallery: ['/images/product-lens.jpg', '/images/platform-network.jpg'],
  tagline: {
    en: 'Local video intelligence for the edge of your network.',
    fa: 'هوش ویدئویی محلی، در لبه شبکه شما.',
  },
  description: {
    en: 'Lens records to your own storage and decides on device what matters. Person, vehicle and package detection run on a small neural processor; only metadata leaves the camera. A physical shutter closes the lens when the camera is not in use.',
    fa: 'لنز روی حافظه خودتان ضبط می‌کند و درباره آنچه اهمیت دارد، روی دستگاه تصمیم می‌گیرد. تشخیص انسان، خودرو و بسته روی یک پردازنده عصبی کوچک اجرا می‌شود و تنها فراداده از دوربین خارج می‌گردد. زمانی که دوربین در حال استفاده نیست، پرده فیزیکی لنز را می‌بندد.',
  },
  availability: 'in-stock',
  featured: false,
  features: [
    {
      title: { en: 'On-device detection', fa: 'تشخیص روی دستگاه' },
      text: {
        en: 'Events are classified before they are stored — no cloud subscription required.',
        fa: 'رویدادها پیش از ذخیره دسته‌بندی می‌شوند — بدون نیاز به اشتراک ابری.',
      },
    },
    {
      title: { en: 'Private by default', fa: 'خصوصی از آغاز' },
      text: {
        en: 'Local RTSP and a signed firmware channel. No inbound ports, no vendor backdoor.',
        fa: 'پروتکل RTSP محلی و کانال فرم‌ور امضاشده. بدون پورت ورودی و بدون درِ پشتی فروشنده.',
      },
    },
    {
      title: { en: 'Designed for weather', fa: 'ساخته‌شده برای اقلیم' },
      text: {
        en: 'IP66 housing, −20 °C to 50 °C operation and a 12 V or PoE feed.',
        fa: 'بدنه IP66، عملکرد از منفی ۲۰ تا ۵۰ درجه سلسیوس و تغذیه ۱۲ ولت یا PoE.',
      },
    },
  ],
  specs: [
    { label: { en: 'Sensor', fa: 'سنسور' }, value: { en: '1/1.8" · 4K30', fa: '۱/۱.۸ اینچ · 4K30' } },
    { label: { en: 'Lens', fa: 'لنز' }, value: { en: '2.8 mm f/1.6 · 128°', fa: '۲.۸ میلی‌متر f/1.6 · ۱۲۸ درجه' } },
    { label: { en: 'Processor', fa: 'پردازنده' }, value: { en: '2 TOPS neural SoC', fa: 'SoC عصبی ۲ TOPS' } },
    { label: { en: 'Storage', fa: 'حافظه' }, value: { en: 'microSD to 1 TB, NVR ready', fa: 'microSD تا ۱ ترابایت، آماده NVR' } },
    { label: { en: 'Rating', fa: 'استاندارد' }, value: { en: 'IP66 · IK08', fa: 'IP66 · IK08' } },
  ],
}

const aperture = {
  id: 'p-aperture',
  slug: 'aperture',
  name: 'Aperture',
  family: { en: 'Workflow software', fa: 'نرم‌افزار گردش کار' },
  category: 'software',
  type: 'subscription',
  price: 19,
  period: 'mo',
  image: '/images/product-ui.jpg',
  gallery: ['/images/product-ui.jpg', '/images/product-system.jpg'],
  tagline: {
    en: 'A studio operating system for product teams.',
    fa: 'سیستم‌عامل استودیویی برای تیم‌های محصول.',
  },
  description: {
    en: 'Aperture connects research, decisions and delivery in one timeline. Briefs become living documents, decisions carry their evidence, and release notes assemble themselves from the work that actually shipped.',
    fa: 'اپرچر پژوهش، تصمیم و تحویل را در یک خط زمانی به هم متصل می‌کند. بریف‌ها به اسناد زنده تبدیل می‌شوند، تصمیم‌ها شواهد خود را همراه دارند و یادداشت‌های انتشار از دل کاری که واقعاً انجام شده شکل می‌گیرند.',
  },
  availability: 'instant',
  badge: { en: 'Subscription', fa: 'اشتراک' },
  features: [
    {
      title: { en: 'Decision records', fa: 'سوابق تصمیم' },
      text: {
        en: 'Every decision is a first-class object with context, owner and reversal conditions.',
        fa: 'هر تصمیم یک شیء مستقل با زمینه، مالک و شرایط بازگشت است.',
      },
    },
    {
      title: { en: 'Living briefs', fa: 'بریف‌های زنده' },
      text: {
        en: 'Strategy and execution share a single surface, so the document never goes stale.',
        fa: 'استراتژی و اجرا یک سطح مشترک دارند تا سند هرگز کهنه نشود.',
      },
    },
    {
      title: { en: 'Open API', fa: 'API باز' },
      text: {
        en: 'REST and webhooks for everything visible in the interface. Export at any time.',
        fa: 'REST و وب‌هوک برای هر چیزی که در رابط می‌بینید. خروجی گرفتن در هر زمان.',
      },
    },
  ],
  specs: [
    { label: { en: 'Seats', fa: 'کاربران' }, value: { en: 'Per seat, monthly', fa: 'به‌ازای هر کاربر، ماهانه' } },
    { label: { en: 'Storage', fa: 'فضای ذخیره' }, value: { en: '250 GB included', fa: '۲۵۰ گیگابایت شامل اشتراک' } },
    { label: { en: 'Platforms', fa: 'پلتفرم‌ها' }, value: { en: 'Web, macOS, Windows, iOS', fa: 'وب، مک، ویندوز، iOS' } },
    { label: { en: 'Security', fa: 'امنیت' }, value: { en: 'SSO, SCIM, audit log', fa: 'SSO، SCIM، گزارش ممیزی' } },
    { label: { en: 'Trial', fa: 'دوره آزمایشی' }, value: { en: '14 days', fa: '۱۴ روز' } },
  ],
}

const atlasKit = {
  id: 'p-atlas-kit',
  slug: 'atlas-kit',
  name: 'Atlas Kit',
  family: { en: 'Design system', fa: 'سیستم طراحی' },
  category: 'design',
  type: 'digital',
  price: 89,
  image: '/images/product-system.jpg',
  gallery: ['/images/product-system.jpg', '/images/product-ui.jpg'],
  tagline: {
    en: 'The interface language behind YASIN platforms.',
    fa: 'زبان رابط کاربری پشت پلتفرم‌های یاسین.',
  },
  description: {
    en: 'Atlas Kit packages the tokens, components and motion rules used across our own products. It ships as React components and Figma libraries, with light and dark themes, logical properties for right-to-left layouts and accessible interaction states built in.',
    fa: 'کیت اطلس شامل توکن‌ها، کامپوننت‌ها و قواعد حرکتی است که در محصولات خودمان استفاده می‌شود. این کیت به‌صورت کامپوننت‌های React و کتابخانه‌های فیگما ارائه می‌شود، با تم روشن و تیره، ویژگی‌های منطقی برای چیدمان راست‌به‌چپ و حالت‌های تعاملی دسترس‌پذیر.',
  },
  availability: 'instant',
  badge: { en: 'Digital', fa: 'دیجیتال' },
  features: [
    {
      title: { en: 'Bidirectional by design', fa: 'دوطرفه از پایه' },
      text: {
        en: 'Every component is built on logical CSS properties, so RTL is a first-class layout.',
        fa: 'هر کامپوننت بر پایه ویژگی‌های منطقی CSS ساخته شده است؛ RTL یک چیدمان درجه‌اول است.',
      },
    },
    {
      title: { en: 'Motion tokens', fa: 'توکن‌های حرکت' },
      text: {
        en: 'Durations and easings tuned for interface work, with reduced-motion alternatives.',
        fa: 'مدت‌زمان و شیب‌های حرکتی تنظیم‌شده برای رابط، همراه با جایگزین‌های کاهش حرکت.',
      },
    },
    {
      title: { en: 'Lifetime updates', fa: 'به‌روزرسانی مادام‌العمر' },
      text: {
        en: 'One purchase, every future release, including the token pipeline.',
        fa: 'یک خرید، همه نسخه‌های آینده، شامل خط لوله توکن‌ها.',
      },
    },
  ],
  specs: [
    { label: { en: 'Format', fa: 'قالب' }, value: { en: 'React · TypeScript · Figma', fa: 'React · TypeScript · فیگما' } },
    { label: { en: 'Styling', fa: 'استایل‌دهی' }, value: { en: 'Tailwind CSS + CSS variables', fa: 'Tailwind CSS + متغیرهای CSS' } },
    { label: { en: 'Components', fa: 'کامپوننت‌ها' }, value: { en: '64 primitives, 18 patterns', fa: '۶۴ جزء پایه، ۱۸ الگو' } },
    { label: { en: 'License', fa: 'لایسنس' }, value: { en: 'Single team, unlimited projects', fa: 'یک تیم، پروژه‌های نامحدود' } },
  ],
}

const ledgerCloud = {
  id: 'p-ledger-cloud',
  slug: 'ledger-cloud',
  name: 'Ledger Cloud',
  family: { en: 'Financial infrastructure', fa: 'زیرساخت مالی' },
  category: 'software',
  type: 'subscription',
  price: 49,
  period: 'mo',
  image: '/images/platform-network.jpg',
  gallery: ['/images/platform-network.jpg', '/images/product-ui.jpg'],
  tagline: {
    en: 'Double-entry accounting as an API.',
    fa: 'حسابداری دوبل به‌صورت API.',
  },
  description: {
    en: 'A programmable ledger with append-only entries, multi-currency balances and reconciliation primitives. Ledger Cloud is the hosted surface of our fintech platform, designed for teams building products where money movement must be explainable after the fact.',
    fa: 'دفتر کل برنامه‌پذیر با ثبت‌های فقط‌افزودنی، مانده‌های چندارزی و اصول تطبیق. لجر کلود سطح میزبانی‌شده پلتفرم فین‌تک ماست؛ برای تیم‌هایی که در محصولشان جابه‌جایی پول باید پس از واقعه قابل توضیح باشد.',
  },
  availability: 'instant',
  badge: { en: 'Subscription', fa: 'اشتراک' },
  features: [
    {
      title: { en: 'Append-only by default', fa: 'فقط‌افزودنی به‌صورت پیش‌فرض' },
      text: {
        en: 'Corrections are new entries, never silent edits. Every balance has a history.',
        fa: 'اصلاحات، ثبت تازه‌اند و هرگز ویرایش خاموش نیستند. هر مانده تاریخچه دارد.',
      },
    },
    {
      title: { en: 'Multi-currency', fa: 'چندارزی' },
      text: {
        en: 'Native handling of currency, precision and exchange snapshots at entry time.',
        fa: 'مدیریت بومی ارز، دقت اعشار و تصویر لحظه‌ای نرخ در زمان ثبت.',
      },
    },
    {
      title: { en: 'Reconciliation jobs', fa: 'کارهای تطبیق' },
      text: {
        en: 'Match bank or PSP statements against ledger entries with reviewable rules.',
        fa: 'تطبیق صورت‌حساب بانک یا درگاه با ثبت‌های دفتر کل، با قواعد قابل بازبینی.',
      },
    },
  ],
  specs: [
    { label: { en: 'API', fa: 'API' }, value: { en: 'REST + idempotency keys', fa: 'REST + کلیدهای تکرارناپذیر' } },
    { label: { en: 'SDKs', fa: 'کیت‌های توسعه' }, value: { en: 'TypeScript, Python, Go', fa: 'TypeScript، پایتون، Go' } },
    { label: { en: 'Regions', fa: 'مناطق' }, value: { en: 'EU, Middle East (roadmap)', fa: 'اروپا، خاورمیانه (در نقشه راه)' } },
    { label: { en: 'Support', fa: 'پشتیبانی' }, value: { en: 'Business hours, dedicated channel', fa: 'ساعات کاری، کانال اختصاصی' } },
  ],
}

const orbitStarter = {
  id: 'p-orbit-starter',
  slug: 'orbit-starter',
  name: 'Orbit Launch',
  family: { en: 'Web3 engineering', fa: 'مهندسی وب۳' },
  category: 'infrastructure',
  type: 'service',
  price: 1450,
  image: '/images/hero-atmos.jpg',
  gallery: ['/images/hero-atmos.jpg', '/images/platform-network.jpg'],
  tagline: {
    en: 'A production-grade on-chain product, launched in six weeks.',
    fa: 'یک محصول زنجیره‌ای آماده بهره‌برداری، در شش هفته.',
  },
  description: {
    en: 'A fixed-scope engagement for teams that need to ship a first on-chain product without accumulating protocol debt. We design the token model only if it is needed, build the contracts, wire the application and hand over a runbook your engineers can actually operate.',
    fa: 'یک همکاری با دامنه مشخص برای تیم‌هایی که می‌خواهند نخستین محصول زنجیره‌ای خود را بدون بدهی فنی انباشته عرضه کنند. مدل توکن را فقط در صورت نیاز طراحی می‌کنیم، قراردادها را می‌سازیم، اپلیکیشن را متصل می‌کنیم و راهنمای اجرایی تحویل می‌دهیم که تیم شما واقعاً بتواند با آن کار کند.',
  },
  availability: 'made-to-order',
  features: [
    {
      title: { en: 'Scope before code', fa: 'دامنه پیش از کد' },
      text: {
        en: 'A written systems brief and threat model before the first contract is deployed.',
        fa: 'یک بریف مکتوب سیستم و مدل تهدید، پیش از استقرار نخستین قرارداد.',
      },
    },
    {
      title: { en: 'Audit-ready', fa: 'آماده ممیزی' },
      text: {
        en: 'Invariants, tests and documentation structured for a third-party audit.',
        fa: 'ناورداها، آزمون‌ها و مستندات ساختاریافته برای ممیزی مستقل.',
      },
    },
    {
      title: { en: 'Handover, not lock-in', fa: 'تحویل، نه وابستگی' },
      text: {
        en: 'Your repository, your infrastructure accounts, a recorded walkthrough.',
        fa: 'مخزن شما، حساب‌های زیرساختی شما و یک واک‌تروی ضبط‌شده.',
      },
    },
  ],
  specs: [
    { label: { en: 'Duration', fa: 'مدت' }, value: { en: '6 weeks, fixed scope', fa: '۶ هفته، دامنه ثابت' } },
    { label: { en: 'Team', fa: 'تیم' }, value: { en: '2 engineers, 1 designer', fa: '۲ مهندس، ۱ طراح' } },
    { label: { en: 'Networks', fa: 'شبکه‌ها' }, value: { en: 'EVM, Solana', fa: 'EVM، سولانا' } },
    { label: { en: 'Includes', fa: 'شامل' }, value: { en: 'Contracts, app, runbook, audit prep', fa: 'قراردادها، اپلیکیشن، راهنما، آماده‌سازی ممیزی' } },
  ],
}

const signalIntegration = {
  id: 'p-signal',
  slug: 'signal-integration',
  name: 'Signal Integration',
  family: { en: 'Platform services', fa: 'خدمات پلتفرم' },
  category: 'infrastructure',
  type: 'service',
  price: 2900,
  image: '/images/philosophy.jpg',
  gallery: ['/images/philosophy.jpg', '/images/product-lens.jpg'],
  tagline: {
    en: 'Connect a fleet of devices to a system you can trust.',
    fa: 'اتصال ناوگان دستگاه‌ها به سیستمی قابل اعتماد.',
  },
  description: {
    en: 'A scoped integration sprint for hardware teams who need device telemetry, over-the-air updates and fleet observability without building a platform team first. We connect your hardware to Signal and leave you with the dashboards, alerts and deployment pipeline.',
    fa: 'یک اسپرینت یکپارچه‌سازی با دامنه مشخص برای تیم‌های سخت‌افزاری که به تله‌متری دستگاه، به‌روزرسانی از راه دور و مشاهده‌پذیری ناوگان نیاز دارند، بدون آنکه ابتدا تیم پلتفرم بسازند. ما سخت‌افزار شما را به سیگنال متصل می‌کنیم و داشبوردها، هشدارها و خط لوله استقرار را برایتان باقی می‌گذاریم.',
  },
  availability: 'made-to-order',
  features: [
    {
      title: { en: 'Signed OTA', fa: 'به‌روزرسانی امضاشده' },
      text: {
        en: 'Staged rollouts with automatic rollback and per-device pins.',
        fa: 'انتشار مرحله‌ای با بازگشت خودکار و تثبیت نسخه برای هر دستگاه.',
      },
    },
    {
      title: { en: 'Fleet truth', fa: 'تصویر واقعی ناوگان' },
      text: {
        en: 'Device shadow state, connectivity history and anomaly alerts in one view.',
        fa: 'وضعیت سایه دستگاه، تاریخچه اتصال و هشدار ناهنجاری در یک نما.',
      },
    },
    {
      title: { en: 'Runs on your cloud', fa: 'اجرا روی ابر شما' },
      text: {
        en: 'Deployed into your account with infrastructure as code, not ours.',
        fa: 'استقرار در حساب شما با زیرساخت به‌صورت کد، نه حساب ما.',
      },
    },
  ],
  specs: [
    { label: { en: 'Duration', fa: 'مدت' }, value: { en: '4–8 weeks', fa: '۴ تا ۸ هفته' } },
    { label: { en: 'Protocols', fa: 'پروتکل‌ها' }, value: { en: 'MQTT, HTTPS, BLE gateway', fa: 'MQTT، HTTPS، دروازه BLE' } },
    { label: { en: 'Clouds', fa: 'ابرها' }, value: { en: 'AWS, GCP, on-premise', fa: 'AWS، GCP، درون‌سازمانی' } },
  ],
}

export const products = [
  node,
  halo,
  slate,
  lens,
  aperture,
  atlasKit,
  ledgerCloud,
  orbitStarter,
  signalIntegration,
]

export const featuredProducts = products.filter((product) => product.featured)

export default products
