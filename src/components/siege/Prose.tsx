/** Long Markdown text with a table of contents built from its headings. */
export function withToc(html: string, tag: 'h2' | 'h3' = 'h2') {
    const toc: { id: string; text: string }[] = [];
    const out = html.replace(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'), (_, inner: string) => {
        const text = inner.replace(/<[^>]+>/g, '');
        const id = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || `s${toc.length + 1}`;
        toc.push({ id, text });
        return `<h2 id="${id}">${inner}</h2>`;
    });
    return { html: out, toc };
}

export function Prose({ html, tocTitle, tag }: { html: string; tocTitle: string; tag?: 'h2' | 'h3' }) {
    const doc = withToc(html, tag);
    return (
        <div className="read">
            {doc.toc.length > 1 && (
                <nav className="toc" aria-label={tocTitle}>
                    <b>{tocTitle}</b>
                    <ul>{doc.toc.map((h) => <li key={h.id}><a href={`#${h.id}`} dangerouslySetInnerHTML={{ __html: h.text }} /></li>)}</ul>
                </nav>
            )}
            <div className="prose-s" dangerouslySetInnerHTML={{ __html: doc.html }} />
        </div>
    );
}
