/** Languages, interface text and URL helpers. */
export const languages = ['ar', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'ar';

export const dir = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/**
 * The work categories, in the order the filters use. One with no projects stays hidden.
 * The key (left) is what you write in index.md.
 */
export const categories = {
  decor: { ar: 'تنفيذ ديكورات', en: 'Decor & Interior Execution', short_en: 'Decor & Interior' },
  furniture: { ar: 'الأثاث والمنتجات', en: 'Furniture & Products', short_en: 'Furniture & Products' },
  sculpture: { ar: 'مجسمات', en: 'Sculptures & Models', short_en: 'Sculptures & Models' },
  '3d-printing': { ar: 'طباعة ثلاثية الأبعاد', en: '3D Printing', short_en: '3D Printing' },
  art: { ar: 'أعمال فنية', en: 'Art Works', short_en: 'Art Works' },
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
    join: 'انضم إلينا',
    joinText: 'نبحث عن مصممين وحرفيين وفنيين يتقنون عملهم. عرّفنا بنفسك وبأعمالك، ونتواصل معك عند توفر فرصة تناسبك.',
    apply: 'قدّم الآن',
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
    capabilityList: ['التصميم', 'التصنيع', 'أعمال الخشب', 'أعمال المعادن', 'الطباعة ثلاثية الأبعاد', 'التركيب في الموقع'],
    how: 'كيف نعمل',
    steps: [
      ['الفكرة', 'نسمع منك ونزور الموقع ونتفق على المطلوب بوضوح.'],
      ['التصميم', 'نطوّر الفكرة والرسومات والمواد.'],
      ['التصنيع', 'نصنع القطع ونختبرها.'],
      ['التركيب', 'نركّب في الموقع ونسلّم المشروع.'],
    ],
    clients: 'من عملائنا',
    start: 'ابدأ مشروعك',
    startMsg: 'مرحباً مختبر ستوديو اقتباس، أرغب في بدء مشروع معكم.',
    similar: 'ابدأ مشروعاً مشابهاً',
    similarMsg: (title: string) => `مرحباً مختبر ستوديو اقتباس، أرغب في بدء مشروع مشابه لمشروع «${title}».`,
    ask: 'استفسر عن هذه القطعة',
    askMsg: (title: string) => `مرحباً مختبر ستوديو اقتباس، أرغب في الاستفسار عن قطعة «${title}».`,
    edition: 'الإصدار / التوفر',
    making: 'أثناء التصنيع',
    area: 'المساحة',
    duration: 'المدة',
    did: 'ما قمنا به',
    workDesc: 'أعمال مختبر ستوديو اقتباس في عنيزة: ديكورات مقاهٍ ونادٍ رياضي، ومجسمات كبيرة، وطباعة ثلاثية الأبعاد.',
    teamDesc: 'تعرّف على فريق مختبر ستوديو اقتباس في عنيزة: عبدالله الغاشم، فهد الغاشم، مياسم الفهيد، والماس الشويخ.',
    contactDesc: 'تواصل مع مختبر ستوديو اقتباس في عنيزة عبر واتساب أو البريد أو إنستغرام، أو أرسل لنا رسالة من الموقع.',
    portraitOf: (name: string) => `صورة شخصية: ${name}`,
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
      'مختبر ستوديو اقتباس — ذراع التصنيع والإنتاج في ستوديو اقتباس للفنون بعنيزة: تنفيذ ديكورات، مجسمات، وطباعة ثلاثية الأبعاد.',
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
    join: 'Join us',
    joinText: 'We look for designers, makers and technicians who are good at what they do. Tell us about yourself and your work, and we will contact you when an opportunity fits.',
    apply: 'Apply now',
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
    capabilityList: ['Design', 'Fabrication', 'Woodwork', 'Metalwork', '3D printing', 'On-site installation'],
    how: 'How we work',
    steps: [
      ['Idea', 'We listen, visit the space and agree on a clear brief.'],
      ['Design', 'We develop the concept, drawings and materials.'],
      ['Fabrication', 'We build and test the pieces.'],
      ['Installation', 'We install on site and hand over.'],
    ],
    clients: 'Selected clients',
    start: 'Start your project',
    startMsg: "Hello Quote Studio Lab, I'd like to start a project with you.",
    similar: 'Start a similar project',
    similarMsg: (title: string) => `Hello Quote Studio Lab, I'd like to start a project similar to "${title}".`,
    ask: 'Ask about this piece',
    askMsg: (title: string) => `Hello Quote Studio Lab, I'd like to ask about "${title}".`,
    edition: 'Edition / Availability',
    making: 'In the making',
    area: 'Area',
    duration: 'Duration',
    did: 'What we did',
    workDesc: 'Work by Quote Studio Lab in Unaizah: cafe and gym interiors, large sculptures and 3D printing.',
    teamDesc: 'Meet the Quote Studio Lab team in Unaizah: Abdullah Alghashim, Fahad Alghashim, Mayasem Alfehaid and Almas Al Shuwaikh.',
    contactDesc: 'Contact Quote Studio Lab in Unaizah by WhatsApp, email or Instagram, or send us a message from the site.',
    portraitOf: (name: string) => `Portrait of ${name}`,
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
      'Quote Studio Lab — the fabrication and production branch of Quote Studio for Arts in Unaizah, Saudi Arabia: decor & interior execution, sculptures & models, and 3D printing.',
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
