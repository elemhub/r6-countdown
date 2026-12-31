'use client';
import { useLocale, useTranslations } from 'next-intl';
import { getSeasonState } from '@/data/seasons';
import { EVENTS, UNDATED_EVENTS } from '@/data/events';
import { useNow } from './useNow';

const DAY = 86_400_000;
const day = (ms: number) => Math.floor(ms / DAY);

export function NextDates({ initialNow }: { initialNow: number }) {
    const t = useTranslations('SiegeHome');
    const locale = useLocale();
    const now = useNow(initialNow, 60_000);
    const { current, end, endEstimated } = getSeasonState(now);
    const rows = [
        ...EVENTS.filter((e) => day(Date.parse(e.end ?? e.date)) >= day(now)).map((e) => ({
            id: e.id, at: day(Date.parse(e.date)), name: t(`events.${e.id}.name`), when: t(`events.${e.id}.when`),
        })),
        {
            id: 'pass', at: day(Date.parse(end)), name: t('pass_name', { name: current.name ?? current.code }),
            when: t('pass_when', { date: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(Date.parse(end)), estimated: endEstimated ? 'yes' : 'no' }),
        },
    ].sort((a, b) => a.at - b.at);
    return (
        <div className="rows">
            {rows.map((r) => {
                const n = Math.max(0, r.at - day(now));
                return (
                    <div className="ev" key={r.id}>
                        <div className="ev-n"><b>{n}</b><span>{t('days', { n }).toUpperCase()}</span></div>
                        <div><strong>{r.name}</strong><p>{r.when}</p></div>
                    </div>
                );
            })}
            {UNDATED_EVENTS.map((id) => (
                <div className="ev" key={id}>
                    <div className="ev-n"><b>?</b></div>
                    <div><strong>{t(`events.${id}.name`)}</strong><p>{t(`events.${id}.when`)}</p></div>
                </div>
            ))}
        </div>
    );
}
