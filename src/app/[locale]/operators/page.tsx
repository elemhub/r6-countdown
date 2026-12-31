import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { NEW_DESIGN_LOCALES, hasNewDesign } from '@/i18n/locales';
import { SITE_NAME, SITE_URL, pageMetadata } from '@/lib/seo';
import { getOperators } from '@/lib/operators';
import { PageHead } from '@/components/siege/PageHead';

type Params = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

/** Only for the languages with the new design: the others have no operator pages yet. */
export const generateStaticParams = () => NEW_DESIGN_LOCALES.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Params) {
    const { locale } = await params;
    if (!hasNewDesign(locale)) return {};
    const t = await getTranslations({ locale, namespace: 'SiegeOperators' });
    const meta = pageMetadata(locale, '/operators', `${t('meta_title')} | ${SITE_NAME}`, t('meta_description'));
    return { ...meta, alternates: { canonical: `/${locale}/operators`, languages: Object.fromEntries(NEW_DESIGN_LOCALES.map((l) => [l, `/${l}/operators`])) } };
}

export default async function OperatorsIndex({ params }: Params) {
    const { locale } = await params;
    if (!hasNewDesign(locale)) notFound();
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'SiegeOperators' });
    const o = await getTranslations({ locale, namespace: 'SiegeOperator' });
    const all = getOperators(locale);
    const jsonLd = {
        '@context': 'https://schema.org', '@type': 'ItemList', name: t('title'),
        itemListElement: all.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.data.name, url: `${SITE_URL}/${locale}/operators/${x.slug}` })),
    };
    return (
        <main className="siege flex-grow">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <PageHead label={o('breadcrumb')} crumbs={[{ name: o('home'), href: '/' }, { name: o('operators') }]} title={t('title')} intro={t('intro', { count: all.length })} />
            {(['attack', 'defence'] as const).map((side) => (
                <section key={side} className={`zone${side === 'defence' ? ' alt' : ''}`}><div className="wrap">
                    <h2 id={side}>{o(side)}</h2>
                    <div className="ag-list">
                        {all.filter((x) => x.data.side === side).map(({ slug, data, text }) => (
                            <Link className="ag" key={slug} href={`/operators/${slug}`}>
                                <span className={`ag-m display ${side}-bg`} aria-hidden="true">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    {data.icon ? <img src={`/operators/${data.icon}.svg`} alt="" width={84} height={84} /> : data.name.split(' ').pop()!.slice(0, 2)}
                                </span>
                                <span className="ag-t"><b className="display">{data.name}</b><span>{text.device.name}</span><small>{text.role}</small></span>
                            </Link>
                        ))}
                    </div>
                </div></section>
            ))}
        </main>
    );
}
