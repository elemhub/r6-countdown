import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { LOCALE_CODES, DEFAULT_LOCALE } from '@/i18n/locales';

/**
 * Long-form content written in Markdown, one file per language:
 *   content/guides/<slug>/<locale>.md   (frontmatter: title, description, updated)
 *   content/seasons/<id>/<locale>.md    (season deep dive shown on /seasons/<id>)
 *   content/pages/<name>/<locale>.md    (e.g. about)
 * Read at build time (static export). Internal links are written without the
 * locale (e.g. /guides/ranked) and get the page's locale prefixed here.
 */

const CONTENT_DIR = path.join(process.cwd(), 'content');

/** Guides in display order. Add a slug here and create content/guides/<slug>/<locale>.md. */
export const GUIDE_SLUGS = ['season-schedule', 'ranked', 'battle-pass', 'season-launch', 'year-12'] as const;
export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export type ContentDoc = {
    title: string;
    description: string;
    updated?: string;
    html: string;
    words: number;
};

function parseFrontmatter(raw: string) {
    const data: Record<string, string> = {};
    let body = raw;
    const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
    if (m) {
        for (const line of m[1].split('\n')) {
            const i = line.indexOf(':');
            if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
        }
        body = raw.slice(m[0].length);
    }
    return { data, body };
}

const localePattern = LOCALE_CODES.join('|');

function localizeLinks(html: string, locale: string) {
    return html
        // internal absolute links without a locale -> /<locale>/...
        .replace(new RegExp(`href="/(?!(?:${localePattern})(?:/|"))`, 'g'), `href="/${locale}/`)
        .replace(/href="\/([a-z]{2})\/"/g, 'href="/$1"')
        // external links open in a new tab
        .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
}

function readDoc(dir: string, locale: string, linkLocale = locale): ContentDoc | null {
    const file = path.join(CONTENT_DIR, dir, `${locale}.md`);
    if (!fs.existsSync(file)) return null;
    const { data, body } = parseFrontmatter(fs.readFileSync(file, 'utf8'));
    const html = localizeLinks(marked.parse(body, { async: false }) as string, linkLocale);
    const text = body.replace(/[#*_>\-\[\]()`|]/g, ' ');
    // CJK text has no spaces: count characters / 2 as a rough word equivalent.
    const cjk = (text.match(/[぀-ヿ㐀-鿿가-힯]/g) || []).length;
    const words = text.split(/\s+/).filter(Boolean).length + Math.round(cjk / 2);
    return { title: data.title ?? '', description: data.description ?? '', updated: data.updated, html, words };
}

export function getGuide(slug: string, locale: string) {
    return readDoc(path.join('guides', slug), locale) ?? readDoc(path.join('guides', slug), DEFAULT_LOCALE, locale);
}

export function getGuides(locale: string) {
    return GUIDE_SLUGS.map((slug) => ({ slug, doc: getGuide(slug, locale) })).filter(
        (g): g is { slug: GuideSlug; doc: ContentDoc } => g.doc !== null,
    );
}

/** Season deep dive, only in the requested language (no fallback: the page already has templated text). */
export function getSeasonArticle(id: string, locale: string) {
    return readDoc(path.join('seasons', id), locale);
}

export function getPageContent(name: string, locale: string) {
    return readDoc(path.join('pages', name), locale) ?? readDoc(path.join('pages', name), DEFAULT_LOCALE, locale);
}
