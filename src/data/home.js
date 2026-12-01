export const hero = {
  eyebrow: { en: 'Independent technology company', fa: 'شرکت مستقل فناوری' },
  headline: {
    en: 'Technology that companies are built on.',
    fa: 'فناوری‌ای که کسب‌وکارها بر آن ساخته می‌شوند.',
  },
  support: {
    en: 'YASIN designs and builds digital products, software platforms and financial infrastructure for organisations that intend to operate them for years.',
    fa: 'یاسین محصولات دیجیتال، پلتفرم‌های نرم‌افزاری و زیرساخت مالی را برای سازمان‌هایی طراحی و می‌سازد که قصد دارند سال‌ها آن‌ها را اجرا کنند.',
  },
  primaryCta: { label: { en: 'Explore products', fa: 'مشاهده محصولات' }, to: '/products' },
  secondaryCta: { label: { en: 'About YASIN', fa: 'درباره یاسین' }, to: '/about' },
  meta: [
    { k: { en: 'Disciplines', fa: 'تخصص‌ها' }, v: { en: 'Design · Software · Fintech', fa: 'طراحی · نرم‌افزار · فین‌تک' } },
    { k: { en: 'Operating', fa: 'حوزه فعالیت' }, v: { en: 'Global, remote-first', fa: 'جهانی، دورکاری‌محور' } },
  ],
  image: '/images/hero-atmos.jpg',
  imageAlt: {
    en: 'A dark architectural interior crossed by a single beam of red light',
    fa: 'فضای معماری تیره با پرتوی باریک نور قرمز',
  },
}

export const intro = {
  eyebrow: { en: 'The company', fa: 'شرکت' },
  heading: {
    en: 'One studio for product, engineering and infrastructure.',
    fa: 'یک استودیو برای محصول، مهندسی و زیرساخت.',
  },
  body: [
    {
      en: 'YASIN is an independent technology company with a product practice and an engineering practice in the same room. We build digital products, financial infrastructure and connected systems for organisations that intend to operate them for years.',
      fa: 'یاسین یک شرکت مستقل فناوری است که تخصص محصول و تخصص مهندسی را در یک اتاق گرد آورده است. ما محصولات دیجیتال، زیرساخت مالی و سیستم‌های متصل را برای سازمان‌هایی می‌سازیم که قصد دارند سال‌ها آن‌ها را اجرا کنند.',
    },
  ],
  facts: [
    { k: { en: 'Model', fa: 'مدل' }, v: { en: 'Independent, self-funded', fa: 'مستقل، خودتأمین' } },
    { k: { en: 'Practices', fa: 'تخصص‌ها' }, v: { en: 'Five, one studio', fa: 'پنج تخصص، یک استودیو' } },
    { k: { en: 'Languages', fa: 'زبان‌ها' }, v: { en: 'English · فارسی', fa: 'انگلیسی · فارسی' } },
  ],
  cta: { label: { en: 'How we work', fa: 'شیوه کار ما' }, to: '/about' },
  image: '/images/about-studio.jpg',
  imageAlt: { en: 'The YASIN studio', fa: 'استودیوی یاسین' },
}

export const businessAreas = {
  eyebrow: { en: 'Business areas', fa: 'حوزه‌های فعالیت' },
  heading: { en: 'Four areas, one operating standard.', fa: 'چهار حوزه، یک استاندارد عملیاتی.' },
  lede: {
    en: 'Each area has its own team, roadmap and commercial model — and shares the same engineering standard.',
    fa: 'هر حوزه تیم، نقشه راه و مدل تجاری خود را دارد و همگی یک استاندارد مهندسی مشترک دارند.',
  },
  items: [
    {
      id: 'products',
      icon: 'products',
      title: { en: 'Products', fa: 'محصولات' },
      text: {
        en: 'A small catalog of hardware and software designed and supported in-house.',
        fa: 'کاتالوگی کوچک از سخت‌افزار و نرم‌افزار که درون شرکت طراحی و پشتیبانی می‌شود.',
      },
      to: '/products',
    },
    {
      id: 'platforms',
      icon: 'platforms',
      title: { en: 'Platforms', fa: 'پلتفرم‌ها' },
      text: {
        en: 'Data, money, public networks and connected devices as operating platforms.',
        fa: 'داده، پول، شبکه‌های عمومی و دستگاه‌های متصل به‌عنوان پلتفرم‌های عملیاتی.',
      },
      to: '/platforms',
    },
    {
      id: 'services',
      icon: 'services',
      title: { en: 'Services', fa: 'خدمات' },
      text: {
        en: 'Product design and engineering engagements for a small number of clients.',
        fa: 'همکاری‌های طراحی محصول و مهندسی برای تعداد محدودی مشتری.',
      },
      to: '/services',
    },
    {
      id: 'insights',
      icon: 'insights',
      title: { en: 'Research', fa: 'پژوهش' },
      text: {
        en: 'Published notes on engineering, design and financial systems.',
        fa: 'یادداشت‌های منتشرشده درباره مهندسی، طراحی و سیستم‌های مالی.',
      },
      to: '/insights',
    },
  ],
}

export const featuredSection = {
  eyebrow: { en: 'Products', fa: 'محصولات' },
  heading: { en: 'Objects and software we would use ourselves.', fa: 'محصولاتی که خودمان استفاده می‌کنیم.' },
  lede: {
    en: 'A curated selection from the catalog. Every product begins as an internal tool and leaves the building only when it is better than the alternative.',
    fa: 'انتخابی از کاتالوگ. هر محصول به‌عنوان ابزاری درونی آغاز می‌شود و تنها زمانی عرضه می‌گردد که از جایگزینش بهتر باشد.',
  },
  cta: { label: { en: 'All products', fa: 'همه محصولات' }, to: '/products' },
}

export const platformsSection = {
  eyebrow: { en: 'Digital platforms', fa: 'پلتفرم‌های دیجیتال' },
  heading: { en: 'Four platforms. One operating logic.', fa: 'چهار پلتفرم. یک منطق عملیاتی.' },
  lede: {
    en: 'Each platform is a product in its own right, with independent teams and roadmaps. They share architecture standards, not features.',
    fa: 'هر پلتفرم محصولی مستقل با تیم و نقشه راه خود است. آن‌ها استانداردهای معماری را به اشتراک می‌گذارند، نه قابلیت‌ها را.',
  },
  cta: { label: { en: 'Explore platforms', fa: 'مشاهده پلتفرم‌ها' }, to: '/platforms' },
}

export const servicesSection = {
  eyebrow: { en: 'Services', fa: 'خدمات' },
  heading: { en: 'What we do for other organisations.', fa: 'آنچه برای دیگر سازمان‌ها انجام می‌دهیم.' },
  lede: {
    en: 'We take on a small number of engagements each year, scoped around a system worth owning.',
    fa: 'هر سال تعداد محدودی همکاری می‌پذیریم؛ با دامنه‌ای حول سیستمی که ارزش مالکیت داشته باشد.',
  },
  cta: { label: { en: 'All services', fa: 'همه خدمات' }, to: '/services' },
}

export const insightsSection = {
  eyebrow: { en: 'Insights', fa: 'بینش‌ها' },
  heading: { en: 'Notes from inside the work.', fa: 'یادداشت‌هایی از دل کار.' },
  lede: {
    en: 'Essays on engineering, design and infrastructure, written as we meet them in practice.',
    fa: 'جستارهایی درباره مهندسی، طراحی و زیرساخت، آن‌گونه که در عمل با آن‌ها روبه‌رو می‌شویم.',
  },
  cta: { label: { en: 'All insights', fa: 'همه بینش‌ها' }, to: '/insights' },
}

export const ctaSection = {
  eyebrow: { en: 'Collaboration', fa: 'همکاری' },
  heading: {
    en: 'Bring us the problem you have not been able to frame.',
    fa: 'مسئله‌ای را بیاورید که نتوانسته‌اید قاب‌بندی کنید.',
  },
  body: {
    en: 'We take on a handful of new engagements each quarter across product design, engineering and platform strategy. A short note about what you are building is the best place to start.',
    fa: 'هر فصل تعداد محدودی همکاری تازه در طراحی محصول، مهندسی و استراتژی پلتفرم می‌پذیریم. شروع بهتر، یادداشتی کوتاه درباره چیزی است که می‌سازید.',
  },
  primary: { label: { en: 'Start a conversation', fa: 'شروع گفت‌وگو' }, to: '/contact' },
  secondary: { label: { en: 'Business cooperation', fa: 'همکاری تجاری' }, to: '/cooperation' },
}
