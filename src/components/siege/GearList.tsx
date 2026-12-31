'use client';
import { useState, type ReactNode } from 'react';

/** Full weapon list: always open on desktop, behind a button on phones (see .fold in siege.css). */
export function GearList({ show, hide, children }: { show: string; hide: string; children: ReactNode }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <button type="button" className="fold-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? hide : show}</button>
            <div className="fold" data-open={open}>{children}</div>
        </>
    );
}
