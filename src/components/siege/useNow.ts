'use client';
import { useEffect, useState } from 'react';

/** Current time, ticking. Starts from the server value so the first render matches the HTML. */
export function useNow(initial: number, every = 1000) {
    const [now, setNow] = useState(initial);
    useEffect(() => {
        const first = setTimeout(() => setNow(Date.now()), 0);
        const timer = setInterval(() => setNow(Date.now()), every);
        return () => { clearTimeout(first); clearInterval(timer); };
    }, [every]);
    return now;
}
