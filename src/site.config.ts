/**
 * SITE SETTINGS — the one file for studio details, contact info and links.
 * Anything marked TODO is a placeholder waiting for real information.
 */
export const site = {
  name: { ar: 'مختبر ستوديو اقتباس', en: 'Quote Studio Lab' },
  parent: { ar: 'ستوديو اقتباس للفنون', en: 'Quote Studio for Arts' },

  /**
   * Logo files live in /public/brand/. Replace the files, keep the names.
   * ratio = width ÷ height of each file (only change it if the new file has a different shape).
   */
  logo: {
    header: 'brand/logo-mark.svg', // symbol only — top corner
    headerRatio: 712 / 1132,
    footer: 'brand/logo.svg', // full logo with "Quote Studio Lab"
    footerRatio: 752 / 1286,
    favicon: 'brand/favicon.svg',
  },

  /** Link to the main Quote Studio for Arts website. */
  mainStudioUrl: 'https://quotestudio.sa/',

  /** "Join us" application form. If it changes, change it in public/_redirects (/join) too. */
  joinUrl: 'https://quotestudio.sa/join/?from=lab',

  contact: {
    email: 'info@quotestudiolab.com',
    phoneDisplay: '+966 55 326 6115',
    whatsapp: '966553266115', // digits only, with country code, for wa.me links
    instagram: 'quotestudiolab', // without the @
    address: { ar: 'عنيزة، القصيم، المملكة العربية السعودية', en: 'Unaizah, Al Qassim, Saudi Arabia' },
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Quote%20Studio%20For%20Arts%20Unayzah%2056468',
  },
};

/**
 * Clients on the home page. Logo: public/brand/clients/<logo>.svg (or .png);
 * without a file the name is shown. `project` is the project folder it links to.
 */
export const clients = [
  { logo: 'frc', ar: 'نادي FRC الرياضي', en: 'FRC', project: 'frc-club' },
  { logo: 'backyard', ar: 'باكيارد', en: 'Backyard Cafe', project: 'backyard-cafe' },
  { logo: 'outframe', ar: 'أوت فريم', en: 'OUTFRAME', project: 'umbrella-sculpture' },
  { logo: 'eywa', ar: 'إيوا', en: 'Eywa', project: 'giant-eyeglasses' },
  { logo: 'fay', ar: 'مقهى في', en: 'Fay Cafe', project: 'cafe-fi' },
  { logo: 'sayir', ar: 'شاي ساير', en: 'Sayir Tea', project: 'shahi-sayer' },
];

/** WhatsApp link that opens with a message already written. */
export const whatsapp = (text: string) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

/** True when a value is filled in (not empty, not a TODO / example placeholder). Unfilled items are hidden on the site. */
export const isSet = (v?: string) => !!v && !/TODO|XXX|example\.com/i.test(v);

export type Site = typeof site;
