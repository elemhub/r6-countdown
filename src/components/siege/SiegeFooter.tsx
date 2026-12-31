import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';

export default async function SiegeFooter({ locale }: { locale: string }) {
    const t = await getTranslations({ locale, namespace: 'SiegeNav' });
    return (
        <footer className="siege foot">
            <div className="wrap foot-in">
                <nav aria-label={t('footer')}>
                    <Link href="/about">{t('about')}</Link>
                    <Link href="/contact">{t('contact')}</Link>
                    <Link href="/legal/privacy">{t('privacy')}</Link>
                    <Link href="/legal/terms">{t('terms')}</Link>
                </nav>
                <p>{t('legal')}</p>
            </div>
        </footer>
    );
}
