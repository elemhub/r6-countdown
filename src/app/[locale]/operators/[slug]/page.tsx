import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SITE_NAME, SITE_URL, pageMetadata } from '@/lib/seo';
import { DEFAULT_LOCALE, LOCALE_CODES } from '@/i18n/locales';
import { getOperator, getOperatorSlugs, inline, operatorLocales, type Weapon } from '@/lib/operators';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { Trailer } from '@/components/siege/Trailer';
import { GearList } from '@/components/siege/GearList';

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return getOperatorSlugs().flatMap((slug) => operatorLocales(slug).map((locale) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Params) {
    const { locale, slug } = await params;
    const op = getOperator(slug, locale);
    if (!op) return {};
    const path = `/operators/${slug}`;
    const meta = pageMetadata(locale, path, `${op.text.metaTitle} | ${SITE_NAME}`, op.text.metaDescription);
    // hreflang only for the languages this page exists in.
    const available = operatorLocales(slug);
    const languages: Record<string, string> = Object.fromEntries(available.map((l) => [l, `/${l}${path}`]));
    if (available.includes(DEFAULT_LOCALE)) languages['x-default'] = `/${DEFAULT_LOCALE}${path}`;
    return { ...meta, alternates: { canonical: `/${locale}${path}`, languages }, openGraph: { ...meta.openGraph, type: 'article' as const } };
}

const Html = ({ text, className }: { text: string; className?: string }) => <p className={className} dangerouslySetInnerHTML={{ __html: inline(text) }} />;
const Icon = ({ name, alt = '', size }: { name: string; alt?: string; size: number }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/operators/${name}.svg`} alt={alt} width={size} height={size} />
);
/** Official icon, or the initials while there is no icon file. */
const Badge = ({ icon, name, size, alt }: { icon?: string; name: string; size: number; alt?: string }) => (icon
    ? <Icon name={icon} size={size} alt={alt} />
    : <span className="mono display" style={{ '--s': `${size}px` } as React.CSSProperties} aria-hidden="true">{name.split(' ').pop()!.slice(0, 2)}</span>);
const Picture = ({ src, text }: { src?: string; text: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <div className="pic">{src ? <img src={src} alt={text} loading="lazy" /> : text}</div>
);

export default async function OperatorPage({ params }: Params) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const op = getOperator(slug, locale);
    if (!op || !(LOCALE_CODES as string[]).includes(locale)) notFound();
    const { data, text } = op;
    const t = await getTranslations({ locale, namespace: 'SiegeOperator' });
    const home = `/${locale}`;
    const url = `${SITE_URL}/${locale}/operators/${slug}`;
    const num = new Intl.NumberFormat(locale);
    const local = (href: string) => `${home}${href.replace(/^\/#/, '#')}`;

    const stats = [['health', data.health], ['speed', data.speed], ['difficulty', data.difficulty]] as const;
    const timings = data.timings ?? [];
    const longest = Math.max(...timings.map((x) => x.seconds));
    const skins = text.skins ?? [];
    const g = data.gender ?? 'm';
    const weapon = (w: Weapon) => t(`weapon.${w.kind}`, { damage: w.damage ?? 0, mag: w.mag ?? 0 });
    const duel = data.compare?.map((id) => data.primary.find((w) => w.id === id)!) ?? [];
    const metrics = duel.length === 2 ? (['damage', 'rpm', 'mag'] as const).map((k) => {
        const [a, b] = duel.map((w) => w[k] ?? 0);
        const max = Math.max(a, b);
        return { k, a, b, aw: Math.round((a / max) * 100), bw: Math.round((b / max) * 100) };
    }) : [];

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: t('home'), item: `${SITE_URL}/${locale}` },
                    { '@type': 'ListItem', position: 2, name: t('operators'), item: `${SITE_URL}/${locale}/operators` },
                    { '@type': 'ListItem', position: 3, name: data.name, item: url },
                ],
            },
            {
                '@type': 'Article', headline: text.metaTitle, description: text.metaDescription, inLanguage: locale, mainEntityOfPage: url, dateModified: text.updated,
                about: { '@type': 'VideoGame', name: "Tom Clancy's Rainbow Six Siege" },
                author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/${locale}/about` },
                publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
            },
        ],
    };

    const Ops = ({ list }: { list: typeof text.allies }) => (
        <ul className="ops">
            {list.map((o) => <li key={o.name}><Badge icon={o.icon} name={o.name} size={64} /><div><div className="display">{o.name}</div><p>{o.text}</p></div></li>)}
        </ul>
    );

    return (
        <main className="siege op flex-grow" style={{ '--side': `var(--${data.side})` } as React.CSSProperties}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="wrap">
                <nav className="crumbs" aria-label={t('breadcrumb')}>
                    <a href={home}>{t('home')}</a><span aria-hidden="true">/</span><a href={`${home}/operators`}>{t('operators')}</a><span aria-hidden="true">/</span><span>{data.name}</span>
                </nav>
                <div className="op-hero">
                    <div className={`op-title${data.name.length > 3 ? ' long' : ''}${Math.max(...data.name.split(' ').map((x) => x.length)) > 9 ? ' xl' : ''}`}>
                        <h1>{data.name}</h1>
                        <p>{text.intro}</p>
                        {data.season ? <a className="badge" href={`${home}/seasons/${data.season}`}>{text.badge}</a> : <span className="badge">{text.badge}</span>}
                    </div>
                    <div className={`op-panel ${data.side}-bg`}>
                        {data.image
                            ? <Picture src={data.image} text={t('image', { name: data.name })} />
                            : <div className="pic art" aria-hidden="true"><Badge icon={data.icon} name={data.name} size={300} /></div>}
                        <div className="op-side">
                            <div className="op-id">
                                {data.image && <Badge icon={data.icon} name={data.name} size={112} alt={t('icon', { name: data.name })} />}
                                <div className="display">{t(data.side)}<br />{text.role}</div>
                            </div>
                            {stats.map(([k, n]) => (
                                <div key={k}>
                                    <div className="stat-h"><span>{t(k)}</span><span>{t('of3', { n })}</span></div>
                                    <div className="stat-b" aria-hidden="true">{[1, 2, 3].map((i) => <i key={i} className={i <= n ? 'on' : ''} />)}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="wrap idx-bar">
                <nav className="idx" aria-label={t('index')}>
                    {(['device', 'loadout', 'play', 'counter', 'get', 'skins', 'changes'] as const).filter((id) => id !== 'skins' || skins.length > 0).map((id) => <a key={id} href={`#${id}`}>{t(`nav.${id}`, { g })}</a>)}
                </nav>
            </div>

            <section className="wrap verdict-sec">
                <div className="verdict">
                    <h2>{t('verdict')}</h2>
                    <Html text={text.verdict.yes} />
                    <Html text={text.verdict.no} />
                </div>
            </section>

            <section className="zone plain"><div className="wrap">
                <h2 id="device">{text.device.name}</h2>
                <div className="device">
                    <div className="copy">
                        {text.device.text.map((p) => <Html key={p} text={p} />)}
                        {text.device.note && <p className="soft">{text.device.note}</p>}
                    </div>
                    <div>
                        <strong>{t(timings.length ? 'timings' : 'numbers')}</strong>
                        {text.device.numbers && <div className="rows nums">{text.device.numbers.map((n) => <div key={n.k}><span>{n.k}</span><span className="display">{n.v}</span></div>)}</div>}
                        {timings.map((x) => (
                            <div key={x.id}>
                                <div className="time"><span>{text.device.timings?.[x.id]}</span><span className="display">{num.format(x.seconds)} s</span></div>
                                <div className="bar" aria-hidden="true"><i style={{ width: `${(x.seconds / longest) * 100}%` }} /></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div></section>

            <section className="zone alt">
                <div className="wrap">
                    <h2 id="loadout">{t('loadout')}</h2>
                    <div className="rec-box">
                        <h3>{t('recommended')}</h3>
                        <div className="rec">
                            {text.recommended.map((r) => <div key={r.slot}><b>{r.slot}</b><div className="display">{r.name}</div><p>{r.text}</p></div>)}
                        </div>
                        <Html className="rec-src" text={text.recommendedSources} />
                    </div>
                    {text.compare && metrics.length > 0 && (
                        <div className="versus">
                            <div>
                                <h3>{text.compare.title}</h3>
                                <p>{text.compare.text}</p>
                                <div className="key">{duel.map((w) => <span key={w.id}><i />{w.name}</span>)}</div>
                            </div>
                            <div>
                                {metrics.map((m) => (
                                    <div className="duel" key={m.k}>
                                        <b>{t(m.k)}</b>
                                        <div className="bar"><i style={{ width: `${m.aw}%` }} /></div><div className="display">{m.a}</div>
                                        <div className="bar b"><i style={{ width: `${m.bw}%` }} /></div><div className="display">{m.b}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <h3 className="gear-t">{t('gear')}</h3>
                    <GearList show={t('show_gear')} hide={t('hide_gear')}>
                        {(['primary', 'secondary'] as const).map((slot) => (
                            <div key={slot}><h4>{t(slot)}</h4><ul>{data[slot].map((w) => <li key={w.id}><div className="display">{w.name}</div><span>{weapon(w)}</span></li>)}</ul></div>
                        ))}
                        <div><h4>{t('gadget')}</h4><ul>{text.gadgets.map((g) => <li key={g.title}><div className="display">{g.title}</div><span>{g.text}</span></li>)}</ul></div>
                    </GearList>
                </div>
            </section>

            <section className="zone"><div className="wrap with-ad">
                    <div className="play-col">
                        <h2 id="play">{t('play', { g })}</h2>
                        <div className="copy">{text.play.map((p) => <Html key={p} text={p} />)}</div>
                        <h3>{t('allies')}</h3>
                        <Ops list={text.allies} />
                        {text.alliesNote && <Html className="cite" text={text.alliesNote} />}
                    </div>
                    <aside className="ad-side"><AdPlaceholder slot="sidebar-right" className="h-[600px] w-full" format="vertical" /></aside>
            </div></section>

            <section className="zone alt against"><div className="wrap">
                    <div className="play-col">
                        <h2 id="counter">{t('counter', { g })}</h2>
                        <div className="copy">{text.counter.map((p) => <Html key={p} text={p} />)}</div>
                        <h3>{t('counters')}</h3>
                        <Ops list={text.counters} />
                        {text.countersNote && <Html className="cite" text={text.countersNote} />}
                    </div>
            </div></section>

            <section className="zone"><div className="wrap">
                <h2 id="get">{t('get', { g })}</h2>
                <div className="get">{text.get.map((g) => <div key={g.title}><h3>{g.title}</h3><p>{g.text}</p></div>)}</div>
            </div></section>

            {skins.length > 0 && <section className="zone alt"><div className="wrap">
                <h2 id="skins">{t('skins')}</h2>
                <div className="skins">
                    {skins.map((s) => (
                        <div key={s.name}>
                            {s.image ? <Picture src={s.image} text={s.name} /> : s.video && <Trailer id={s.video} title={s.name} label={t('trailer')} />}
                            <div className="t"><h3 className="display">{s.name}</h3><Html text={s.text} /><small>{s.tag}</small></div>
                        </div>
                    ))}
                </div>
                {text.skinsNote && <p className="soft" style={{ marginTop: 18 }}>{text.skinsNote}</p>}
            </div></section>}

            <section className={`zone${skins.length ? '' : ' alt'}`}><div className="wrap two split">
                <div>
                    <h2 id="changes" className="sm">{t('changes')}</h2>
                    <div className="rows chg">{text.changes.map((c) => <div key={c.when}><strong>{c.when}</strong><span>{c.text}</span></div>)}</div>
                </div>
                <div>
                    <h2 className="sm">{t('facts')}</h2>
                    <dl className="rows facts">{text.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl>
                </div>
            </div></section>

            <section className={`zone${skins.length ? ' alt' : ''}`}><div className="wrap">
                <h2 className="sm">{t('next')}</h2>
                <div className="next">
                    {text.next.map((n) => <a key={n.name} href={n.href ? local(n.href) : undefined} className={n.highlight ? `${data.side}-bg` : undefined}><span className="display">{n.name}</span><span>{n.text}</span></a>)}
                </div>
                <Html className="sources" text={text.sources} />
            </div></section>
        </main>
    );
}
