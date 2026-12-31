'use client';
import { useState } from 'react';

/** Official trailer. Nothing is loaded from YouTube until the visitor asks for it. */
export function Trailer({ id, title, label }: { id: string; title: string; label: string }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="pic trailer">
            {open
                ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                : <button type="button" onClick={() => setOpen(true)} aria-label={`${label}: ${title}`}><span aria-hidden="true" className="tri" />{label}</button>}
        </div>
    );
}
