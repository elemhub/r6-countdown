import type { ReactNode } from 'react';
import { Link } from '@/i18n/routing';

/** Breadcrumb, title and intro shared by the inner pages. The last crumb has no link. */
export function PageHead({ label, crumbs, title, intro, children }: {
    label: string; crumbs: { name: string; href?: string }[]; title: string; intro?: string; children?: ReactNode;
}) {
    return (
        <div className="wrap page-head">
            <nav className="crumbs" aria-label={label}>
                {crumbs.flatMap((c, i) => [
                    ...(i ? [<span key={`s${i}`} aria-hidden="true">/</span>] : []),
                    c.href ? <Link key={c.name} href={c.href}>{c.name}</Link> : <span key={c.name}>{c.name}</span>,
                ])}
            </nav>
            <h1>{title}</h1>
            {intro && <p className="lead">{intro}</p>}
            {children}
        </div>
    );
}
