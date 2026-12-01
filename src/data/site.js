export const brand = {
  name: 'YASIN',
  nameFa: 'یاسین',
  tagline: {
    en: 'Independent technology company',
    fa: 'شرکت مستقل فناوری',
  },
  email: 'hello@yasin.example',
  support: 'support@yasin.example',
  phone: '+98 21 0000 0000',
  phoneHref: 'tel:+982100000000',
}

export const nav = {
  primary: [
    { key: 'nav.products', to: '/products' },
    { key: 'nav.platforms', to: '/platforms' },
    { key: 'nav.services', to: '/services' },
    { key: 'nav.insights', to: '/insights' },
    { key: 'nav.about', to: '/about' },
  ],
  company: [
    { key: 'nav.about', to: '/about' },
    { key: 'nav.vision', to: '/vision' },
    { key: 'nav.mission', to: '/mission' },
    { key: 'nav.team', to: '/team' },
    { key: 'nav.careers', to: '/careers' },
    { key: 'nav.cooperation', to: '/cooperation' },
    { key: 'nav.contact', to: '/contact' },
  ],
  secondary: [
    { key: 'nav.faq', to: '/faq' },
    { key: 'nav.privacy', to: '/privacy', fallback: 'Privacy Policy', fallbackFa: 'حریم خصوصی' },
    { key: 'nav.terms', to: '/terms', fallback: 'Terms & Conditions', fallbackFa: 'شرایط استفاده' },
  ],
}

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', handle: '@yasin' },
  { label: 'GitHub', href: 'https://github.com/', handle: '@yasin' },
  { label: 'X', href: 'https://x.com/', handle: '@yasin' },
  { label: 'Instagram', href: 'https://instagram.com/', handle: '@yasin' },
]

export const offices = [
  {
    city: { en: 'Tehran', fa: 'تهران' },
    country: { en: 'Iran', fa: 'ایران' },
    note: { en: 'Studio & product teams', fa: 'استودیو و تیم‌های محصول' },
    timezone: 'UTC+3:30',
  },
  {
    city: { en: 'Berlin', fa: 'برلین' },
    country: { en: 'Germany', fa: 'آلمان' },
    note: { en: 'European partnerships', fa: 'همکاری‌های اروپایی' },
    timezone: 'UTC+1',
  },
  {
    city: { en: 'Dubai', fa: 'دبی' },
    country: { en: 'UAE', fa: 'امارات' },
    note: { en: 'Financial systems practice', fa: 'تیم سیستم‌های مالی' },
    timezone: 'UTC+4',
  },
]

/** Demonstration figures — clearly labelled as placeholders in the interface. */
export const stats = [
  { value: 48, suffix: '+', label: { en: 'Products shipped', fa: 'محصول عرضه‌شده' } },
  { value: 12, suffix: '', label: { en: 'Countries served', fa: 'کشور خدمات‌گیرنده' } },
  { value: 6, suffix: '', label: { en: 'Platform products', fa: 'محصول پلتفرمی' } },
  { value: 96, suffix: '%', label: { en: 'Client retention (demo)', fa: 'حفظ مشتری (نمایشی)' } },
]

export const footerNote = {
  en: 'YASIN is a fictional company built as a frontend demonstration. Products, articles, figures and team structure are placeholders, and no real transaction can be completed.',
  fa: 'یاسین شرکتی خیالی است که به‌عنوان نمونه اولیه فرانت‌اند ساخته شده است. محصولات، مقالات، اعداد و ساختار تیم همگی نمونه‌اند و هیچ تراکنش واقعی انجام نمی‌شود.',
}
