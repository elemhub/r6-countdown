import { pageMetadata } from '@/lib/seo';
import { getTranslations } from 'next-intl/server';
import { setRequestLocale } from 'next-intl/server';
import { getPageContent } from '@/lib/content';
import { hasNewDesign } from '@/i18n/locales';
import { PageHead } from '@/components/siege/PageHead';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });

  return pageMetadata(locale, '/about', t('meta_title'), t('meta_description'));
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'About' });
  const content = getPageContent('about', locale);

  if (hasNewDesign(locale) && content) {
    const o = await getTranslations({ locale, namespace: 'SiegeOperator' });
    return (
      <main className="siege flex-grow">
        <PageHead label={o('breadcrumb')} crumbs={[{ name: o('home'), href: '/' }, { name: t('title') }]} title={t('title')} />
        <div className="wrap plain-page"><div className="prose-s" dangerouslySetInnerHTML={{ __html: content.html }} /></div>
      </main>
    );
  }

  return (
    <main className="flex-grow flex flex-col items-center min-h-[60vh] p-4 md:p-8 text-white">
      <div className="max-w-3xl w-full bg-black/40 backdrop-blur-sm border border-white/5 rounded-2xl p-8 md:p-12">
        <h1 className="text-4xl font-bold mb-6 text-r6-orange">{t('title')}</h1>
        {content ? (
          <div className="article" dangerouslySetInnerHTML={{ __html: content.html }} />
        ) : (
          <div className="space-y-6 text-gray-300">
            <p>{t('p1')}</p>
            <p>{t('p2')}</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">{t('mission_title')}</h2>
            <p>{t('mission_desc')}</p>
          </div>
        )}
      </div>
    </main>
  );
}
