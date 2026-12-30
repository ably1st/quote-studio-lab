/** Languages, interface text and URL helpers. */
export const languages = ['ar', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'ar';

export const dir = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/** The work categories. The key (left) is what you write in index.md. */
export const categories = {
  decor: { ar: 'تنفيذ ديكورات', en: 'Decor & Interior Execution', short_en: 'Decor & Interior' },
  art: { ar: 'أعمال فنية', en: 'Art Works', short_en: 'Art Works' },
  sculpture: { ar: 'مجسمات', en: 'Sculptures & Models', short_en: 'Sculptures & Models' },
  '3d-printing': { ar: 'طباعة ثلاثية الأبعاد', en: '3D Printing', short_en: '3D Printing' },
  drawings: { ar: 'مخططات ورسومات هندسية', en: 'Plans & Technical Drawings', short_en: 'Plans & Drawings' },
} as const;
export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as Category[];

export const categoryLabel = (c: Category, lang: Lang, short = false) =>
  lang === 'ar' ? categories[c].ar : short ? categories[c].short_en : categories[c].en;

export const ui = {
  ar: {
    work: 'الأعمال',
    about: 'عن المختبر',
    team: 'الفريق',
    teamTitle: 'فريق المختبر',
    teamLead: 'فريق صغير يصمّم ويجرّب وينفّذ.',
    contact: 'تواصل',
    selectedWork: 'أعمال مختارة',
    allWork: 'كل الأعمال',
    all: 'الكل',
    grid: 'شبكة',
    index: 'فهرس',
    view: 'العرض',
    filter: 'التصنيف',
    client: 'العميل',
    year: 'السنة',
    location: 'الموقع',
    category: 'التصنيف',
    scope: 'نطاق العمل',
    materials: 'المواد',
    dimensions: 'الأبعاد',
    photo: 'تصوير',
    nextProject: 'المشروع التالي',
    backToWork: 'كل الأعمال',
    entity: 'إحدى كيانات ستوديو اقتباس للفنون',
    skip: 'تخطَّ إلى المحتوى',
    switchTo: 'English',
    noResults: 'لا توجد أعمال في هذا التصنيف بعد.',
    notFound: 'الصفحة غير موجودة.',
    home: 'الرئيسية',
    email: 'البريد',
    phone: 'الهاتف / واتساب',
    instagram: 'إنستغرام',
    whatsapp: 'واتساب',
    studio: 'الاستوديو',
    openMap: 'فتح الخريطة',
    visitStudio: 'زيارة ستوديو اقتباس للفنون',
    explore: 'تصفّح الموقع',
    capabilities: 'القدرات',
    cta: 'عندك مشروع؟',
    form: {
      label: 'نموذج التواصل',
      name: 'الاسم',
      contact: 'البريد أو الجوال',
      message: 'الرسالة',
      send: 'إرسال',
      sending: 'جارٍ الإرسال…',
      sent: 'وصلت رسالتك. سنرد عليك قريباً.',
      failed: 'تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلنا بالبريد.',
      errName: 'اكتب اسمك.',
      errContact: 'اكتب بريداً أو رقم جوال صحيحاً.',
      errMessage: 'اكتب رسالتك.',
      trap: 'اترك هذا الحقل فارغاً',
    },
    imageOf: (title: string, n: number) => `${title} — صورة ${n}`,
    description:
      'مختبر ستوديو اقتباس — ذراع التصنيع والإنتاج في ستوديو اقتباس للفنون بعنيزة: تنفيذ ديكورات، أعمال فنية، مجسمات، وطباعة ثلاثية الأبعاد.',
  },
  en: {
    work: 'Work',
    about: 'About',
    team: 'Team',
    teamTitle: 'Meet the Team',
    teamLead: 'A small team that designs, tests and builds.',
    contact: 'Contact',
    selectedWork: 'Selected Work',
    allWork: 'All Work',
    all: 'All',
    grid: 'Grid',
    index: 'Index',
    view: 'View',
    filter: 'Category',
    client: 'Client',
    year: 'Year',
    location: 'Location',
    category: 'Category',
    scope: 'Scope',
    materials: 'Materials',
    dimensions: 'Dimensions',
    photo: 'Photography',
    nextProject: 'Next Project',
    backToWork: 'All Work',
    entity: 'A Quote Studio for Arts entity',
    skip: 'Skip to content',
    switchTo: 'العربية',
    noResults: 'No projects in this category yet.',
    notFound: 'Page not found.',
    home: 'Home',
    email: 'Email',
    phone: 'Phone / WhatsApp',
    instagram: 'Instagram',
    whatsapp: 'WhatsApp',
    studio: 'Studio',
    openMap: 'Open map',
    visitStudio: 'Visit Quote Studio for Arts',
    explore: 'Explore the site',
    capabilities: 'Capabilities',
    cta: 'Have a project in mind?',
    form: {
      label: 'Contact form',
      name: 'Name',
      contact: 'Email or phone',
      message: 'Message',
      send: 'Send',
      sending: 'Sending…',
      sent: 'Your message has been sent. We will reply soon.',
      failed: 'Your message could not be sent. Try again, or email us.',
      errName: 'Enter your name.',
      errContact: 'Enter a valid email or phone number.',
      errMessage: 'Enter a message.',
      trap: 'Leave this field empty',
    },
    imageOf: (title: string, n: number) => `${title} — image ${n}`,
    description:
      'Quote Studio Lab — the fabrication and production branch of Quote Studio for Arts in Unaizah, Saudi Arabia: decor & interior execution, art works, sculptures & models, and 3D printing.',
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/**
 * Build a link that respects the configurable base path (/ or /lab/).
 * u('ar/work/') → '/ar/work/'  or  '/lab/ar/work/'
 */
export function u(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const clean = path.replace(/^\//, '');
  return base + clean;
}

/** Same page in the other language: swaps the /ar/ or /en/ segment. */
export function altPath(pathname: string, to: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  const swapped = rest.replace(/^(ar|en)(\/|$)/, `${to}/`);
  return base + (swapped === rest ? `${to}/` : swapped);
}

export const otherLang = (lang: Lang): Lang => (lang === 'ar' ? 'en' : 'ar');
