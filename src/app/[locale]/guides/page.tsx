import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { getGuides } from '@/lib/content';
import { hasNewDesign } from '@/i18n/locales';
import { PageHead } from '@/components/siege/PageHead';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Guides' });
    return pageMetadata(locale, '/guides', t('meta_title'), t('meta_description'));
}

export default async function GuidesIndex({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'Guides' });
    const tHeader = await getTranslations({ locale, namespace: 'Header' });
    const guides = getGuides(locale);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": t('title'),
        "itemListElement": guides.map((g, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "url": `${SITE_URL}/${locale}/guides/${g.slug}`,
            "name": g.doc.title,
        })),
    };

    if (hasNewDesign(locale)) {
        const o = await getTranslations({ locale, namespace: 'SiegeOperator' });
        const time = (words: number) => t('reading_time', { minutes: Math.max(1, Math.round(words / 220)) });
        const [first, ...rest] = guides;
        return (
            <main className="siege flex-grow">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <PageHead label={o('breadcrumb')} crumbs={[{ name: tHeader('home'), href: '/' }, { name: tHeader('guides') }]} title={t('title')} intro={t('subtitle')} />
                <section className="wrap guides">
                    <Link className="lead-guide season-bg" href={`/guides/${first.slug}`}>
                        <h2>{first.doc.title}</h2>
                        <p>{first.doc.description}</p>
                        <span className="btn dark">{t('read_guide')}</span>
                    </Link>
                    <div className="guide-rows">
                        {rest.map((g) => (
                            <Link key={g.slug} href={`/guides/${g.slug}`}>
                                <h2>{g.doc.title}</h2>
                                <div><p>{g.doc.description}</p><small>{time(g.doc.words)}</small></div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="flex-grow flex flex-col items-center p-6 md:p-12 max-w-4xl mx-auto w-full">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <nav aria-label="Breadcrumb" className="w-full text-xs text-gray-500 mb-6">
                <Link href="/" className="hover:text-r6-orange">{tHeader('home')}</Link>
                {' / '}
                <span className="text-gray-300">{tHeader('guides')}</span>
            </nav>
            <header className="w-full text-center mb-10">
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter">{t('title')}</h1>
                <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
            </header>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                {guides.map((g) => (
                    <Link
                        key={g.slug}
                        href={`/guides/${g.slug}`}
                        className="group block bg-black/40 border border-white/10 rounded-2xl p-6 hover:border-r6-orange/50 transition-colors"
                    >
                        <h2 className="text-xl font-bold text-white group-hover:text-r6-orange transition-colors">{g.doc.title}</h2>
                        <p className="text-gray-400 mt-2 text-sm leading-relaxed">{g.doc.description}</p>
                        <span className="inline-block mt-4 text-r6-orange text-sm font-bold">
                            {t('read_guide')} · {t('reading_time', { minutes: Math.max(1, Math.round(g.doc.words / 220)) })} →
                        </span>
                    </Link>
                ))}
            </div>
        </main>
    );
}
