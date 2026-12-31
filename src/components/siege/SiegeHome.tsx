import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { getSchedule, seasonSlug } from '@/data/seasons';
import { getGuides } from '@/lib/content';
import { getOperatorSlugs, operatorLocales } from '@/lib/operators';
import { SeasonHero } from './SeasonHero';
import { NextDates } from './NextDates';
import { FeaturedAgents } from './FeaturedAgents';
import { RandomAgent } from './RandomAgent';

type Props = { locale: string; now: number; faqTitle: string; faqs: { key: string; q: string; a: string }[] };

const GUESSES = [
    { name: 'Ash', side: 'attack', unit: 'FBI SWAT', year: '2015 ↑', ok: [false, false, false] },
    { name: 'Doc', side: 'defence', unit: 'GIGN', year: '2015 ↑', ok: [true, false, false] },
    { name: 'Echo', side: 'defence', unit: 'SAT', year: '2016 ✓', ok: [true, false, true] },
] as const;

export async function SiegeHome({ locale, now, faqTitle, faqs }: Props) {
    const t = await getTranslations({ locale, namespace: 'SiegeHome' });
    const schedule = getSchedule(now, 1);
    const date = (iso: string, year: boolean) =>
        new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', ...(year ? { year: 'numeric' } : {}), timeZone: 'UTC' }).format(new Date(iso));
    const year = /^Y(\d+)/.exec(schedule[0].code)?.[1] ?? '';
    const pages = getOperatorSlugs().filter((s) => (operatorLocales(s) as string[]).includes(locale));
    const patch = t.raw('patch') as string[];

    return (
        <main className="siege flex-grow">
            <SeasonHero initialNow={now} />

            <section id="fechas" className="zone"><div className="wrap with-ad">
                <div>
                    <h2>{t('dates_title')}</h2>
                    <NextDates initialNow={now} />
                </div>
                <aside className="ad-side"><AdPlaceholder slot="sidebar-right" className="h-[600px] w-full" format="vertical" /></aside>
            </div></section>

            <section id="agentes" className="zone alt">
                <div className="wrap"><FeaturedAgents pages={pages} /><Link className="btn dark all" href="/operators">{t('agents_all')}</Link></div>
            </section>

            <section id="jugar" className="zone"><div className="wrap">
                <h2>{t('play_title')}</h2>
                <div className="plays">
                    <RandomAgent />
                    <div className="play game">
                        <div>
                            <h3>{t('game_title')}</h3>
                            <p className="soft">{t('game_text')}</p>
                        </div>
                        <div className="guess">
                            <span className="h">{t('game_guess')}</span><span className="h">{t('game_side')}</span><span className="h">{t('game_unit')}</span><span className="h">{t('game_year')}</span>
                            {GUESSES.flatMap((g) => [
                                <span className="n" key={g.name}>{g.name}</span>,
                                <span className={g.ok[0] ? 'ok' : ''} key={`${g.name}s`}>{t(g.side)}{g.ok[0] ? ' ✓' : ''}</span>,
                                <span className={g.ok[1] ? 'ok' : ''} key={`${g.name}u`}>{g.unit}</span>,
                                <span className={g.ok[2] ? 'ok' : ''} key={`${g.name}y`}>{g.year}</span>,
                            ])}
                        </div>
                        <span className="soon">{t('soon')}</span>
                    </div>
                </div>
            </div></section>

            <section className="zone alt"><div className="wrap two split">
                <div id="meta">
                    <h2 className="sm">{t('bans_title')}</h2>
                    <p className="soft" style={{ marginTop: 10 }}>{t('bans_text')}</p>
                    <div className="bans">
                        <div className="attack-bg"><b>{t('attack')}</b><Link className="display" href="/operators/solid-snake">1. Solid Snake</Link><Link className="display" href="/operators/ace">2. Ace</Link></div>
                        <div className="defence-bg"><b>{t('defence')}</b><Link className="display" href="/operators/mira">1. Mira</Link><Link className="display" href="/operators/kaid">2. Kaid</Link></div>
                    </div>
                </div>
                <div id="parches">
                    <h2 className="sm">{t('patch_title')}</h2>
                    <p className="soft" style={{ marginTop: 10 }}>{t('patch_text')}</p>
                    <ul className="rows">{patch.map((p) => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}</ul>
                    <Link className="link" href="/updates">{t('patch_all')}</Link>
                </div>
            </div></section>

            <section className="zone">
                <div className="wrap ad-row"><AdPlaceholder slot="top-banner" className="w-full" /></div>
                <div className="wrap two split">
                <div id="temporadas">
                    <h2 className="sm">{t('year_title', { year })}</h2>
                    <div className="year">
                        {schedule.map((s) => (
                            <Link key={s.code} href={`/seasons/${seasonSlug(s.code)}`} className={s.status === 'live' ? 'live' : s.status === 'upcoming' ? 'tba' : ''}>
                                <span>{s.name ? `${s.code} ${s.name}` : t('tba', { code: s.code })}</span>
                                <span>{date(s.start, false)} – {date(s.end, true)}{s.endEstimated ? ` (${t('est')})` : ''}</span>
                            </Link>
                        ))}
                    </div>
                    <Link className="link" href="/history">{t('year_all')}</Link>
                </div>
                <div id="guias">
                    <h2 className="sm">{t('guides_title')}</h2>
                    <div className="rows">{getGuides(locale).map((g) => <Link key={g.slug} href={`/guides/${g.slug}`}>{g.doc.title}</Link>)}</div>
                    <Link className="link" href="/guides">{t('guides_all')}</Link>
                </div>
                </div>
            </section>

            <section className="zone alt"><div className="wrap">
                <h2>{faqTitle}</h2>
                <div className="rows faq">
                    {faqs.map((f, i) => (
                        <details key={f.key} open={i === 0}>
                            <summary>{f.q}</summary>
                            <p dangerouslySetInnerHTML={{ __html: f.a }} />
                        </details>
                    ))}
                </div>
            </div></section>
        </main>
    );
}
