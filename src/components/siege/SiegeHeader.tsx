'use client';
import { useState, type ChangeEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { LOCALES, hasNewDesign } from '@/i18n/locales';

function LanguageSelect({ label }: { label: string }) {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const onChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const next = e.target.value;
        // Operator pages only exist in the languages that already have the new design.
        router.replace(pathname.startsWith('/operators') && !hasNewDesign(next) ? '/' : pathname, { locale: next });
    };
    return (
        <select className="lang" aria-label={label} defaultValue={locale} onChange={onChange}>
            {LOCALES.map((l) => <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>)}
        </select>
    );
}

export default function SiegeHeader() {
    const t = useTranslations('SiegeNav');
    const locale = useLocale();
    const [open, setOpen] = useState(false);
    const base = `/${locale}`;
    const links = [
        { href: `${base}#fechas`, label: t('calendar') },
        { href: `${base}/operators`, label: t('operators') },
        { href: `${base}#meta`, label: t('meta') },
        { href: `${base}/updates`, label: t('patches') },
        { href: `${base}#jugar`, label: t('random') },
        { href: `${base}/history`, label: t('seasons') },
        { href: `${base}/guides`, label: t('guides') },
    ];
    return (
        <header className="siege">
            <div className="wrap top">
                <a className="brand" href={base}><span className="accent">R6</span> COUNTDOWN</a>
                <nav className="nav-wide" aria-label={t('main')}>
                    {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
                </nav>
                <div>
                    <LanguageSelect label={t('language')} />
                    <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
                        {open ? t('close') : t('menu')}
                    </button>
                </div>
            </div>
            <nav id="menu" className={`nav-small${open ? ' open' : ''}`} aria-label={t('menu')}>
                {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
                <LanguageSelect label={t('language')} />
            </nav>
        </header>
    );
}
