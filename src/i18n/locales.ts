// Single source of truth for the site's languages.
// To add a language: add it here and create messages/<code>.json (same keys as en.json).
// Routing, sitemap, hreflang, the language switcher, the root redirect and JSON-LD all read from this list.
export const LOCALES = [
    { code: 'en', name: 'English', og: 'en_US' },
    { code: 'es', name: 'Español', og: 'es_ES' },
    { code: 'fr', name: 'Français', og: 'fr_FR' },
    { code: 'de', name: 'Deutsch', og: 'de_DE' },
    { code: 'pt', name: 'Português', og: 'pt_BR' },
    { code: 'it', name: 'Italiano', og: 'it_IT' },
    { code: 'pl', name: 'Polski', og: 'pl_PL' },
    { code: 'tr', name: 'Türkçe', og: 'tr_TR' },
    { code: 'ru', name: 'Русский', og: 'ru_RU' },
    { code: 'ja', name: '日本語', og: 'ja_JP' },
    { code: 'ko', name: '한국어', og: 'ko_KR' },
] as const;

export type LocaleCode = (typeof LOCALES)[number]['code'];

export const LOCALE_CODES = LOCALES.map((l) => l.code) as LocaleCode[];

export const DEFAULT_LOCALE: LocaleCode = 'en';

/** Languages already on the 2027 design (header, footer, home and operator pages). The rest keep the previous one. */
export const NEW_DESIGN_LOCALES: LocaleCode[] = ['es'];
export const hasNewDesign = (locale: string) => (NEW_DESIGN_LOCALES as string[]).includes(locale);
