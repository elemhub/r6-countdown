import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/seo';
import { getSeasonPages, seasonSlug } from '@/data/seasons';
import { GUIDE_SLUGS } from '@/lib/content';
import { NEW_DESIGN_LOCALES } from '@/i18n/locales';
import { getOperatorSlugs, operatorLocales } from '@/lib/operators';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const routes: { path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly' }[] = [
        { path: '', priority: 1, changeFrequency: 'daily' },
        { path: '/updates', priority: 0.8, changeFrequency: 'weekly' },
        { path: '/history', priority: 0.7, changeFrequency: 'monthly' },
        { path: '/guides', priority: 0.7, changeFrequency: 'weekly' },
        ...GUIDE_SLUGS.map((slug) => ({ path: `/guides/${slug}`, priority: 0.7, changeFrequency: 'monthly' as const })),
        { path: '/about', priority: 0.3, changeFrequency: 'yearly' },
        { path: '/contact', priority: 0.3, changeFrequency: 'yearly' },
        { path: '/legal/privacy', priority: 0.1, changeFrequency: 'yearly' },
        { path: '/legal/terms', priority: 0.1, changeFrequency: 'yearly' },
        ...getSeasonPages(Date.now()).map((s) => ({
            path: `/seasons/${seasonSlug(s.code)}`,
            priority: s.status === 'past' ? 0.4 : 0.8,
            changeFrequency: (s.status === 'past' ? 'yearly' : 'daily') as 'yearly' | 'daily',
        })),
    ];

    // Operator pages only exist in the languages that have their texts.
    const operators: MetadataRoute.Sitemap = getOperatorSlugs().flatMap((slug) => {
        const locales = operatorLocales(slug);
        const url = (l: string) => `${SITE_URL}/${l}/operators/${slug}`;
        return locales.map((locale) => ({
            url: url(locale),
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
            alternates: { languages: Object.fromEntries(locales.map((l) => [l, url(l)])) },
        }));
    });

    operators.push(...NEW_DESIGN_LOCALES.map((l) => ({ url: `${SITE_URL}/${l}/operators`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 })));

    return operators.concat(routes.flatMap(({ path, priority, changeFrequency }) =>
        routing.locales.map((locale) => ({
            url: `${SITE_URL}/${locale}${path}`,
            lastModified: new Date(),
            changeFrequency,
            priority,
            alternates: {
                languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
            },
        }))
    ));
}
