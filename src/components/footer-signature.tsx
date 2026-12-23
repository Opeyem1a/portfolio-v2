'use client';

import type { ReactNode } from 'react';
import { useRulerVariant } from '@/components/ruler-prototype';

const CORNERS = [
    '-top-0.75 -left-0.75',
    '-top-0.75 -right-0.75',
    '-bottom-0.75 -left-0.75',
    '-bottom-0.75 -right-0.75',
];

/** The sign-off line; in the "measure" variant, framed like a selected layer. */
function FooterSignature({ children }: { children: ReactNode }) {
    const variant = useRulerVariant();

    if (variant !== 'measure') {
        return <p className="text-xs text-muted">{children}</p>;
    }

    return (
        <p className="flex items-center gap-3 text-xs text-muted">
            <span className="relative border border-dashed border-faint/60 px-1">
                {children}
                {CORNERS.map((corner) => (
                    <span
                        key={corner}
                        aria-hidden
                        className={`absolute size-1.5 border border-faint bg-bg ${corner}`}
                    />
                ))}
            </span>
            <span aria-hidden className="font-mono text-2xs text-faint">
                13 / 19.5
            </span>
        </p>
    );
}

export default FooterSignature;
