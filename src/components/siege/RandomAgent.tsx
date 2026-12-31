'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ATTACKERS, DEFENDERS, type Side } from '@/data/operators';

const LISTS: Record<Side, string[]> = { attack: ATTACKERS, defence: DEFENDERS };

export function RandomAgent() {
    const t = useTranslations('SiegeHome');
    const [pick, setPick] = useState<{ side: Side; i: number }>({ side: 'attack', i: ATTACKERS.length - 1 });
    const roll = (side: Side) => {
        const n = LISTS[side].length;
        let i = Math.floor(Math.random() * n);
        if (side === pick.side && i === pick.i) i = (i + 1) % n;
        setPick({ side, i });
    };
    return (
        <div className={`play roll ${pick.side}-bg`}>
            <div className="play-top">
                <h3>{t('random_title')}</h3>
                <div className="seg" role="group" aria-label={t('side')}>
                    {(['attack', 'defence'] as const).map((s) => (
                        <button key={s} type="button" aria-pressed={pick.side === s} onClick={() => roll(s)}
                            style={pick.side === s ? { background: 'var(--ink)', color: 'var(--bone)' } : undefined}>{t(s)}</button>
                    ))}
                </div>
            </div>
            <div className="rolled display" aria-live="polite">{LISTS[pick.side][pick.i]}</div>
            <button type="button" className="roll-btn" onClick={() => roll(pick.side)}>{t('roll')}</button>
        </div>
    );
}
