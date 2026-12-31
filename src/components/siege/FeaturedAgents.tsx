'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FEATURED, type Side } from '@/data/operators';

export function FeaturedAgents({ pages }: { pages: string[] }) {
    const t = useTranslations('SiegeHome');
    const locale = useLocale();
    const [filter, setFilter] = useState<Side | 'all'>('all');
    return (
        <>
            <div className="ag-head">
                <div>
                    <h2>{t('agents_title')}</h2>
                    <p>{t('agents_text')}</p>
                </div>
                <div className="seg" role="group" aria-label={t('filter')}>
                    {(['all', 'attack', 'defence'] as const).map((id) => (
                        <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
                            style={filter === id ? { background: 'var(--bone)', color: 'var(--ink)' } : undefined}>{t(id)}</button>
                    ))}
                </div>
            </div>
            <div className="ag-list">
                {FEATURED.filter((a) => filter === 'all' || a.side === filter).map((a) => {
                    const body = (
                        <>
                            <span className={`ag-m display ${a.side}-bg`} aria-hidden="true">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                {a.icon ? <img src={`/operators/${a.icon.includes('.') ? a.icon : `${a.icon}.svg`}`} alt="" width={84} height={84} /> : a.mono}
                            </span>
                            <span className="ag-t">
                                <b className="display">{a.name}</b>
                                <span>{t(`featured.${a.id}.gadget`)}</span>
                                <small>{t(a.side)}, {t(`featured.${a.id}.what`)}</small>
                            </span>
                        </>
                    );
                    return pages.includes(a.id)
                        ? <a className="ag" key={a.id} href={`/${locale}/operators/${a.id}`}>{body}</a>
                        : <div className="ag" key={a.id}>{body}</div>;
                })}
            </div>
        </>
    );
}
