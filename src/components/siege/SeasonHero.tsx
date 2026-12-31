'use client';
import { useLocale, useTranslations } from 'next-intl';
import { getSeasonState, seasonSlug } from '@/data/seasons';
import { SeasonWall } from './SeasonWall';
import { useNow } from './useNow';

const DAY = 86_400_000;
const two = (n: number) => String(n).padStart(2, '0');

/** Home countdown to the end of the current season. */
export function SeasonHero({ initialNow }: { initialNow: number }) {
    const t = useTranslations('SiegeHome');
    const locale = useLocale();
    const now = useNow(initialNow);
    const { current, next, end, endEstimated } = getSeasonState(now);
    const endMs = Date.parse(end);
    const left = Math.max(0, endMs - now);
    const days = Math.floor(left / DAY);
    const name = current.name ?? current.code;
    const estimated = endEstimated ? 'yes' : 'no';

    return (
        <section id="inicio" className="hero">
            <div className="wrap">
                <h1>{t('title', { name })}</h1>
                <div className="count">
                    <div className="clock" role="timer">
                        <div className="days">{days}</div>
                        <div className="rest">
                            <div>{t('days', { n: days }).toUpperCase()}</div>
                            <div>{two(Math.floor(left / 3_600_000) % 24)}<small> {t('h').toUpperCase()}</small></div>
                            <div>{two(Math.floor(left / 60_000) % 60)}<small> {t('min').toUpperCase()}</small></div>
                            <div>{two(Math.floor(left / 1000) % 60)}<small> {t('s').toUpperCase()}</small></div>
                        </div>
                    </div>
                    <div className="count-text">
                        <p>{t.rich('end', {
                            b: (chunks) => <strong>{chunks}</strong>,
                            estimated,
                            date: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' }).format(endMs).replace(',', ''),
                            time: new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' }).format(endMs),
                            next: next.name ? `${next.code} ${next.name}` : next.code,
                        })}</p>
                        <div className="btns">
                            <a className="btn season" href="#fechas">{t('see_calendar')}</a>
                            <a className="btn line" href={`/${locale}/seasons/${seasonSlug(current.code)}`}>{t('whats_new', { name })}</a>
                        </div>
                    </div>
                </div>

                <SeasonWall start={current.start} end={end} now={now} />
            </div>
        </section>
    );
}
