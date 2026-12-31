import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { pageMetadata, SITE_URL, SITE_NAME } from '@/lib/seo';
import { GUIDE_SLUGS, getGuide, getGuides } from '@/lib/content';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { hasNewDesign } from '@/i18n/locales';
import { PageHead } from '@/components/siege/PageHead';
import { Prose } from '@/components/siege/Prose';

export const dynamicParams = false;

export function generateStaticParams() {
    return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
    const { locale, slug } = await params;
    const doc = getGuide(slug, locale);
    if (!doc) return {};
    const meta = pageMetadata(locale, `/guides/${slug}`, `${doc.title} | ${SITE_NAME}`, doc.description);
    return { ...meta, openGraph: { ...meta.openGraph, type: 'article' as const } };
}

export default async function GuidePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const doc = getGuide(slug, locale);
    if (!doc) notFound();

    const t = await getTranslations({ locale, namespace: 'Guides' });
    const tHeader = await getTranslations({ locale, namespace: 'Header' });
    const others = getGuides(locale).filter((g) => g.slug !== slug);
    const pageUrl = `${SITE_URL}/${locale}/guides/${slug}`;
    const updated = doc.updated
        ? new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(doc.updated))
        : null;

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": tHeader('home'), "item": `${SITE_URL}/${locale}` },
                    { "@type": "ListItem", "position": 2, "name": tHeader('guides'), "item": `${SITE_URL}/${locale}/guides` },
                    { "@type": "ListItem", "position": 3, "name": doc.title, "item": pageUrl },
                ],
            },
            {
                "@type": "Article",
                "headline": doc.title,
                "description": doc.description,
                "inLanguage": locale,
                "mainEntityOfPage": pageUrl,
                ...(doc.updated ? { "dateModified": doc.updated } : {}),
                "author": { "@type": "Organization", "name": SITE_NAME, "url": `${SITE_URL}/${locale}/about` },
                "publisher": { "@type": "Organization", "name": SITE_NAME, "url": SITE_URL },
            },
        ],
    };

    if (hasNewDesign(locale)) {
        const p = await getTranslations({ locale, namespace: 'SiegePages' });
        const o = await getTranslations({ locale, namespace: 'SiegeOperator' });
        return (
            <main className="siege flex-grow">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <PageHead label={o('breadcrumb')} crumbs={[{ name: tHeader('home'), href: '/' }, { name: tHeader('guides'), href: '/guides' }]} title={doc.title} intro={doc.description}>
                    <p className="meta">{updated ? `${t('updated', { date: updated })}, ` : ''}{t('reading_time', { minutes: Math.max(1, Math.round(doc.words / 220)) })}</p>
                </PageHead>
                <article className="zone"><div className="wrap">
                    <Prose html={doc.html} tocTitle={p('toc')} />
                    <div className="ad-after"><AdPlaceholder slot="guide-page" className="w-full" format="auto" /></div>
                </div></article>
                <section className="zone alt"><div className="wrap">
                    <h2>{t('related_title')}</h2>
                    <div className="rows titles">{others.map((g) => <Link key={g.slug} href={`/guides/${g.slug}`}>{g.doc.title}</Link>)}</div>
                </div></section>
            </main>
        );
    }

    return (
        <main className="flex-grow flex flex-col items-center p-6 md:p-12 max-w-3xl mx-auto w-full">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <nav aria-label="Breadcrumb" className="w-full text-xs text-gray-500 mb-6">
                <Link href="/" className="hover:text-r6-orange">{tHeader('home')}</Link>
                {' / '}
                <Link href="/guides" className="hover:text-r6-orange">{tHeader('guides')}</Link>
            </nav>

            <article className="w-full">
                <header className="mb-8">
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">{doc.title}</h1>
                    <p className="text-gray-400 mt-4 text-lg">{doc.description}</p>
                    <p className="text-gray-500 text-xs mt-3 uppercase tracking-widest">
                        {updated ? `${t('updated', { date: updated })} · ` : ''}
                        {t('reading_time', { minutes: Math.max(1, Math.round(doc.words / 220)) })}
                    </p>
                </header>
                <div className="article" dangerouslySetInnerHTML={{ __html: doc.html }} />
            </article>

            <div className="w-full flex justify-center py-8">
                <AdPlaceholder slot="guide-page" className="w-full" format="auto" />
            </div>

            <section className="w-full">
                <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-r6-orange pl-4">{t('related_title')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {others.map((g) => (
                        <Link key={g.slug} href={`/guides/${g.slug}`} className="block bg-black/40 border border-white/10 rounded-xl p-4 hover:border-r6-orange/50">
                            <span className="text-white font-semibold">{g.doc.title}</span>
                        </Link>
                    ))}
                </div>
                <div className="flex flex-wrap gap-4 mt-6 text-sm">
                    <Link href="/guides" className="text-r6-orange font-bold hover:underline">← {t('back')}</Link>
                    <Link href="/" className="text-gray-400 hover:text-white">{t('back_countdown')}</Link>
                </div>
            </section>
        </main>
    );
}
