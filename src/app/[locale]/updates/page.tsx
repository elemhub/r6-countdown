import { pageMetadata } from '@/lib/seo';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { Link } from '@/i18n/routing';
import { hasNewDesign } from '@/i18n/locales';
import { PageHead } from '@/components/siege/PageHead';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Updates' });

    return pageMetadata(locale, '/updates', t('meta_title'), t('meta_description'));
}

// Update this date whenever the content of this page changes.
const UPDATED = '2026-11-26';

export default async function UpdatesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'Updates' });
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": t('section_1_title'),
        "description": t('section_1_desc'),
        "datePublished": "2026-11-26",
        "dateModified": UPDATED,
        "author": { "@type": "Organization", "name": "R6 Countdown", "url": "https://r6countdown.com" },
        "publisher": { "@type": "Organization", "name": "R6 Countdown", "url": "https://r6countdown.com" },
        "about": { "@type": "VideoGame", "name": "Tom Clancy's Rainbow Six Siege" },
    };

    if (hasNewDesign(locale)) {
        const p = await getTranslations({ locale, namespace: 'SiegePages' });
        const o = await getTranslations({ locale, namespace: 'SiegeOperator' });
        const change = (n: number) => ({ title: t(`change_${n}_title`), points: [t(`change_${n}_point_1`), t(`change_${n}_point_2`)] });
        const [first, second, ...rest] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(change);
        const Points = ({ list }: { list: string[] }) => <>{list.map((x) => <p key={x}>{x}</p>)}</>;
        return (
            <main className="siege flex-grow">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <PageHead label={o('breadcrumb')} crumbs={[{ name: o('home'), href: '/' }, { name: 'Vital Signal' }]} title={t('title')} intro={t('section_1_desc')} />
                <section className="wrap big-two">
                    <div className="defence-bg">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/operators/doc.svg" alt="" width={96} height={96} />
                        <h2>{first.title}</h2>
                        <Points list={first.points} />
                        <Link className="btn dark" href="/operators/doc">{p('see_operator', { name: 'Doc' })}</Link>
                    </div>
                    <div className="season-bg">
                        <h2>{second.title}</h2>
                        <Points list={second.points} />
                        <Link className="btn dark" href="/guides/ranked">{p('read')}</Link>
                    </div>
                </section>
                <section className="zone alt"><div className="wrap">
                    <h2>{p('more_changes')}</h2>
                    <div className="notes">{rest.map((c) => <div key={c.title}><h3 className="display">{c.title}</h3><div><Points list={c.points} /></div></div>)}</div>
                </div></section>
                <section id="year-12" className="zone"><div className="wrap">
                    <h2>{t('section_2_title')}</h2>
                    <div className="copy"><p>{t('section_2_desc')}</p><p className="soft">{t('rumor_alert_desc')}</p></div>
                    <Link className="link" href="/guides/year-12">{p('year12')}</Link>
                    <div className="ad-after"><AdPlaceholder slot="in-content" className="w-full" format="auto" /></div>
                </div></section>
            </main>
        );
    }

    return (
        <main className="flex-grow flex flex-col items-center justify-start p-6 md:p-12 max-w-4xl mx-auto w-full">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <h1 className="text-4xl md:text-5xl font-black text-white mb-8 text-center uppercase tracking-tighter">
                {t('title')}
            </h1>

            <div className="space-y-12 w-full">
                {/* Section 1: Balance Changes */}
                <section className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-2 w-2 bg-r6-orange rounded-full animate-pulse" />
                        <h2 className="text-2xl font-bold text-r6-orange uppercase tracking-wide">
                            {t('section_1_title')}
                        </h2>
                    </div>

                    <div className="prose prose-invert max-w-none">
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            {t('section_1_desc')}
                        </p>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Change 1 - ACE */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_1_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_1_point_1')}</li>
                                    <li>{t('change_1_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 2 - MUTE */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_2_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_2_point_1')}</li>
                                    <li>{t('change_2_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 3 - THATCHER */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_3_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_3_point_1')}</li>
                                    <li>{t('change_3_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 4 - HIBANA */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_4_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_4_point_1')}</li>
                                    <li>{t('change_4_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 5 - THERMITE */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_5_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_5_point_1')}</li>
                                    <li>{t('change_5_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 6 - MAVERICK */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_6_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_6_point_1')}</li>
                                    <li>{t('change_6_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 7 - ASH */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_7_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_7_point_1')}</li>
                                    <li>{t('change_7_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 8 - CASTLE & ARUNI */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_8_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_8_point_1')}</li>
                                    <li>{t('change_8_point_2')}</li>
                                </ul>
                            </div>

                            {/* Change 9 - WEAPONS */}
                            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
                                <h3 className="text-lg font-bold text-white mb-2">{t('change_9_title')}</h3>
                                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                                    <li>{t('change_9_point_1')}</li>
                                    <li>{t('change_9_point_2')}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Mid-Content Ad */}
                <div className="w-full flex justify-center py-6">
                    <AdPlaceholder slot="in-content" className="h-[250px] w-full max-w-[970px]" format="auto" />
                </div>

                {/* Section 2: Future Leaks */}
                <section id="year-12" className="scroll-mt-24 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-2 w-2 bg-purple-500 rounded-full" />
                        <h2 className="text-2xl font-bold text-white uppercase tracking-wide opacity-90">
                            {t('section_2_title')}
                        </h2>
                    </div>

                    <div className="prose prose-invert max-w-none">
                        <p className="text-gray-300 leading-relaxed">
                            {t('section_2_desc')}
                        </p>

                        <div className="mt-6 p-4 bg-r6-orange/10 border border-r6-orange/20 rounded-lg">
                            <h4 className="font-bold text-r6-orange mb-2">{t('rumor_alert_title')}</h4>
                            <p className="text-sm text-gray-400">{t('rumor_alert_desc')}</p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
