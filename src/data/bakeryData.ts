/**
 * ============================================================================
 * CRUMB THEORY — UNIFIED DATA BARREL
 * ============================================================================
 * Edit content in the dedicated files below:
 *   • ./siteContent.ts    — Bakery info, nav links, headings, images, copy
 *   • ./products.ts       — Product names, prices, descriptions & categories
 *   • ./galleryAndFaqs.ts — Gallery frames, community notes & FAQ answers
 */

export * from './siteContent';
export * from './products';
export * from './galleryAndFaqs';

import { BAKERY_INFO, COLLECTIONS_CONTENT, CUSTOM_CAKES_CONTENT, HERO_CONTENT } from './siteContent';

export const BRAND_CONFIG = {
  ...BAKERY_INFO,
  customizableContact: {
    neighborhoodNote: BAKERY_INFO.contact.neighborhoodNote,
    hoursNote: BAKERY_INFO.contact.hoursNote,
    emailPlaceholder: BAKERY_INFO.contact.emailPlaceholder,
    phonePlaceholder: BAKERY_INFO.contact.phonePlaceholder,
    socialNote: 'Replace these links in src/data/siteContent.ts with your bakery channels.',
  },
};

export const HERO_IMAGE = HERO_CONTENT.image;
export const WHOLESOME_BANNER_IMAGE = COLLECTIONS_CONTENT.wholesome.mainImage;
export const CAKE_PORTRAIT_IMAGE = CUSTOM_CAKES_CONTENT.portraitImage;
export const INDULGENT_FEATURE_IMAGE = COLLECTIONS_CONTENT.indulgent.mainImage;
