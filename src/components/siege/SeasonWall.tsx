'use client';
import { useLocale, useTranslations } from 'next-intl';
import { EVENTS } from '@/data/events';

const DAY = 86_400_000;
const day = (ms: number) => Math.floor(ms / DAY);

/** The "barricade": one board per day of a season. Past days are broken, today is orange. */
export function SeasonWall({ start, end, now }: { start: string; end: string; now: number }) {
    const t = useTranslations('SiegeHome');
    const locale = useLocale();
    const first = day(Date.parse(start));
    const total = day(Date.parse(end)) - first;
    const broken = Math.min(total, Math.max(0, day(now) - first));
    const isEvent = (d: number) => EVENTS.some((e) => d >= day(Date.parse(e.date)) && d <= day(Date.parse(e.end ?? e.date)));
    const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
    const weeks = Array.from({ length: Math.ceil(total / 7) }, (_, w) => {
        const from = first + w * 7;
        const label = month.format(from * DAY);
        const changed = w === 0 || label !== month.format((from - 7) * DAY);
        return { label: changed ? label.charAt(0).toUpperCase() + label.slice(1, 3) : '', days: Array.from({ length: Math.min(7, total - w * 7) }, (_, d) => w * 7 + d) };
    });
    return (
        <>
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
        </>
    );
}
