/**
 * SITE SETTINGS — the one file for studio details, contact info and links.
 * Anything marked TODO is a placeholder waiting for real information.
 */
export const site = {
  name: { ar: 'ستوديو اقتباس لاب', en: 'Quote Studio Lab' },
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

  /** Link to the main Quote Studio for Arts website. TODO: real URL. */
  mainStudioUrl: 'https://example.com/', // TODO

  contact: {
    email: 'TODO@example.com', // TODO
    phoneDisplay: '+966 5X XXX XXXX', // TODO
    whatsapp: '9665XXXXXXXX', // TODO — digits only, with country code, for wa.me links
    instagram: 'TODO_handle', // TODO — without the @
    address: { ar: 'عنيزة، القصيم، المملكة العربية السعودية', en: 'Unaizah, Al Qassim, Saudi Arabia' },
    mapUrl: 'https://maps.google.com/?q=Unaizah', // TODO — paste the studio's Google Maps link
  },
};

export type Site = typeof site;
