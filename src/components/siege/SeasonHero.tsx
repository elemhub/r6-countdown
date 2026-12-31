'use client';
import { useLocale, useTranslations } from 'next-intl';
import { getSeasonState, seasonSlug } from '@/data/seasons';
import { EVENTS } from '@/data/events';
import { useNow } from './useNow';

const DAY = 86_400_000;
const day = (ms: number) => Math.floor(ms / DAY);
const two = (n: number) => String(n).padStart(2, '0');

/** Countdown and the "barricade": one board per day of the season. */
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

    const first = day(Date.parse(current.start));
    const total = day(endMs) - first;
    const broken = Math.min(total, Math.max(0, day(now) - first));
    const isEvent = (d: number) => EVENTS.some((e) => d >= day(Date.parse(e.date)) && d <= day(Date.parse(e.end ?? e.date)));
    const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
    const weeks = Array.from({ length: Math.ceil(total / 7) }, (_, w) => {
        const start = first + w * 7;
        const label = month.format(start * DAY);
        const changed = w === 0 || label !== month.format((start - 7) * DAY);
        return { label: changed ? label.charAt(0).toUpperCase() + label.slice(1, 3) : '', days: Array.from({ length: Math.min(7, total - w * 7) }, (_, d) => w * 7 + d) };
    });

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

                <div className="wall" role="img" aria-label={t('wall_label', { total, broken })} style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
                    {weeks.map((week, w) => (
                        <div className="week" key={w}>
                            {week.days.map((i) => i < broken ? (
                                <div className="board broken" key={i}>
                                    <i style={{ width: `${16 + (i * 37) % 23}%` }} />
                                    <i style={{ width: `${14 + (i * 53) % 25}%` }} />
                                </div>
                            ) : (
                                <div className={`board${i === broken ? ' today' : ''}${isEvent(first + i) ? ' event' : ''}`} key={i} />
                            ))}
                            <div className="week-label">{week.label}</div>
                        </div>
                    ))}
                </div>
                <div className="legend">
                    <p>{t('wall_text', { total, broken })}</p>
                    <div>
                        <span><i className="board today" />{t('today')}</span>
                        <span><i className="board event" />{t('event_day')}</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
