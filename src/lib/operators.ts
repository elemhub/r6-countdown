import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { LOCALE_CODES } from '@/i18n/locales';
import type { Side } from '@/data/operators';

/**
 * Operator pages. Each operator has:
 *   content/operators/<slug>/data.json      facts shared by every language (stats, weapons, icons)
 *   content/operators/<slug>/<locale>.json  texts in one language
 * A page is only generated for the languages that have their file.
 * Allies and counters: the ones other sites recommend go first, our own picks after. The page does not say who recommends each one.
 * Texts may use inline Markdown (**bold**, [links](https://...)).
 */
const DIR = path.join(process.cwd(), 'content', 'operators');

export type Weapon = { id: string; name: string; kind: 'smg' | 'shotgun' | 'pistol' | 'revolver' | 'handshotgun' | 'ar' | 'lmg' | 'dmr' | 'mpistol' | 'slug' | 'handcannon' | 'shield'; damage?: number; rpm?: number; mag?: number };
export type OperatorData = {
    name: string; side: Side; icon?: string; /** Grammatical gender for the headings; masculine if missing. */ gender?: 'f'; season?: string; image?: string;
    health: number; speed: number; difficulty: number;
    primary: Weapon[]; secondary: Weapon[]; compare?: [string, string];
    timings?: { id: string; seconds: number }[];
};
type Titled = { title: string; text: string };
type Ally = { name: string; icon?: string; text: string };
export type OperatorText = {
    metaTitle: string; metaDescription: string; updated: string; intro: string; role: string; badge: string;
    verdict: { yes: string; no: string };
    device: { name: string; text: string[]; note?: string; timings?: Record<string, string>; numbers?: { k: string; v: string }[] };
    recommended: { slot: string; name: string; text: string }[]; recommendedSources: string;
    compare?: { title: string; text: string };
    gadgets: Titled[];
    play: string[]; allies: Ally[]; alliesNote?: string;
    counter: string[]; counters: Ally[]; countersNote?: string;
    get: Titled[];
    skins?: { name: string; text: string; tag: string; image?: string; }[]; skinsNote?: string;
    changes: { when: string; text: string }[];
    facts: { k: string; v: string }[];
    next: { name: string; text: string; href?: string; highlight?: boolean }[];
    sources: string;
};

const read = <T,>(file: string): T | null => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) as T : null);

export function getOperatorSlugs() {
    return fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((d) => fs.existsSync(path.join(DIR, d, 'data.json'))) : [];
}

/** Languages an operator page exists in. */
export const operatorLocales = (slug: string) => LOCALE_CODES.filter((l) => fs.existsSync(path.join(DIR, slug, `${l}.json`)));

export function getOperator(slug: string, locale: string) {
    const data = read<OperatorData>(path.join(DIR, slug, 'data.json'));
    const text = read<OperatorText>(path.join(DIR, slug, `${locale}.json`));
    return data && text ? { data, text } : null;
}

/** Operators with a page in this language, by name. */
export function getOperators(locale: string) {
    return getOperatorSlugs().flatMap((slug) => { const op = getOperator(slug, locale); return op ? [{ slug, ...op }] : []; })
        .sort((a, b) => a.data.name.localeCompare(b.data.name, locale));
}

/** Icon file: `ace` is ace.svg; the ones from Ubisoft's creator kits are PNG and carry their extension. */
export const iconSrc = (icon: string) => `/operators/${icon.includes('.') ? icon : `${icon}.svg`}`;

/** Inline Markdown to HTML; external links open in a new tab. */
export function inline(text: string) {
    return (marked.parseInline(text, { async: false }) as string)
        .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
}
