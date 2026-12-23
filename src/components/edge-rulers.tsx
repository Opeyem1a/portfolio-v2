'use client';

import Ruler from '@/components/ruler';
import { useRulerVariant } from '@/components/ruler-prototype';

/** Rulers along the page's bottom and left edges, like a design canvas. */
function EdgeRulers() {
    const variant = useRulerVariant();
    if (variant !== 'edges') return null;

    return (
        <>
            <Ruler length={4000} className="absolute inset-x-0 bottom-0" />
            <Ruler
                orientation="vertical"
                length={8000}
                className="absolute inset-y-0 left-0"
            />
        </>
    );
}

export default EdgeRulers;
