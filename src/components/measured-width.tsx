'use client';

import { useEffect, useRef, useState } from 'react';

/** A dimension line spanning its parent, labelled with the parent's live width. */
function MeasuredWidth({ className = '' }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState<number | null>(null);

    useEffect(() => {
        const parent = ref.current?.parentElement;
        if (!parent) return;
        const observer = new ResizeObserver(() => setWidth(parent.offsetWidth));
        observer.observe(parent);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden
            className={`flex items-center text-faint ${className}`}
        >
            <span className="h-2 w-px bg-current" />
            <span className="h-px flex-1 bg-current opacity-50" />
            <span className="px-1.5 font-mono text-2xs tabular-nums">
                {width ?? ''}
            </span>
            <span className="h-px flex-1 bg-current opacity-50" />
            <span className="h-2 w-px bg-current" />
        </div>
    );
}

export default MeasuredWidth;
