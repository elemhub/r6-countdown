'use client';
import { useTranslations } from 'next-intl';
import { SeasonWall } from './SeasonWall';
import { useNow } from './useNow';

const two = (n: number) => String(n).padStart(2, '0');

/** Countdown of a season page, with the barricade while the season is live. */
export function SeasonClock({ target, label, initialNow, wall }: { target: string; label: string; initialNow: number; wall?: { start: string; end: string } }) {
    const t = useTranslations('SiegeHome');
    const now = useNow(initialNow);
    const left = Math.max(0, Date.parse(target) - now);
    const days = Math.floor(left / 86_400_000);
    return (
        <>
            <p className="clock-label">{label}</p>
            <div className="clock line" role="timer">
                <div><b>{days}</b><small> {t('days', { n: days }).toUpperCase()}</small></div>
                <div>{two(Math.floor(left / 3_600_000) % 24)}<small> {t('h').toUpperCase()}</small></div>
                <div>{two(Math.floor(left / 60_000) % 60)}<small> {t('min').toUpperCase()}</small></div>
                <div>{two(Math.floor(left / 1000) % 60)}<small> {t('s').toUpperCase()}</small></div>
            </div>
            {wall && <SeasonWall start={wall.start} end={wall.end} now={now} />}
        </>
    );
}
