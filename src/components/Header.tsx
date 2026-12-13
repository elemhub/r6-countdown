'use client';
import { Link } from '@/i18n/routing';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';

export default function Header() {
    const t = useTranslations('Header');
    const pathname = usePathname();

    const isActive = (path: string) => {
        // Check if the current pathname ends with the given path (handling locales)
        return pathname.endsWith(path) || (path === '/' && pathname.split('/').length <= 2);
    };

    return (
        <header className="w-full border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-[1600px] mx-auto px-4 py-2 md:py-0 md:h-16 flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-6">
                {/* Logo / Home */}
                <Link href="/" className="flex shrink-0 items-center gap-2 font-bold text-xl hover:text-r6-orange transition-colors">
                    <span className="text-r6-orange">R6</span>
                    <span className="text-white">COUNTDOWN</span>
                </Link>

                {/* Navigation */}
                {/* On mobile the links sit on their own row and scroll sideways instead of overflowing. */}
                <nav className="flex items-center gap-5 md:gap-6 overflow-x-auto whitespace-nowrap -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <Link
                        href="/"
                        className={clsx(
                            "shrink-0 py-1 text-sm font-medium transition-colors hover:text-white",
                            isActive('/') ? "text-white" : "text-gray-400"
                        )}
                    >
                        {t('home')}
                    </Link>
                    <Link
                        href="/updates"
                        className={clsx(
                            "shrink-0 py-1 text-sm font-medium transition-colors hover:text-white",
                            isActive('/updates') ? "text-white" : "text-gray-400"
                        )}
                    >
                        {t('updates')}
                    </Link>
                    <Link
                        href="/history"
                        className={clsx(
                            "shrink-0 py-1 text-sm font-medium transition-colors hover:text-white",
                            isActive('/history') ? "text-white" : "text-gray-400"
                        )}
                    >
                        {t('history')}
                    </Link>
                    <Link
                        href="/guides"
                        className={clsx(
                            "shrink-0 py-1 text-sm font-medium transition-colors hover:text-white",
                            isActive('/guides') ? "text-white" : "text-gray-400"
                        )}
                    >
                        {t('guides')}
                    </Link>
                    <Link
                        href="/about"
                        className={clsx(
                            "shrink-0 py-1 text-sm font-medium transition-colors hover:text-white",
                            isActive('/about') ? "text-white" : "text-gray-400"
                        )}
                    >
                        {t('about')}
                    </Link>
                </nav>
            </div>
        </header>
    );
}
