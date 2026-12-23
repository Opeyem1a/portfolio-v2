'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import SegmentedControl from '@/components/segmented-control';

/**
 * PROTOTYPE: lets the owner compare ruler treatments on a preview deploy.
 * Picks from `?ruler=` and keeps the URL in step. Remove once one is chosen.
 */
const VARIANTS = ['off', 'rule', 'cursor', 'measure', 'edges'] as const;

type Variant = (typeof VARIANTS)[number];

const RulerVariantContext = createContext<Variant>('rule');

function useRulerVariant() {
    return useContext(RulerVariantContext);
}

function RulerPrototype({ children }: { children: ReactNode }) {
    const [variant, setVariant] = useState<Variant>('rule');

    useEffect(() => {
        const param = new URLSearchParams(location.search).get('ruler');
        const match = VARIANTS.find((v) => v === param);
        if (match) setVariant(match);
    }, []);

    const choose = (next: Variant) => {
        setVariant(next);
        const url = new URL(location.href);
        url.searchParams.set('ruler', next);
        history.replaceState(null, '', url);
    };

    return (
        <RulerVariantContext.Provider value={variant}>
            {children}
            <div className="fixed right-4 bottom-4 z-50 max-sm:inset-x-4">
                <SegmentedControl
                    label="Ruler prototype"
                    options={VARIANTS}
                    value={variant}
                    onChange={choose}
                />
            </div>
        </RulerVariantContext.Provider>
    );
}

export default RulerPrototype;
export { useRulerVariant };
export type { Variant };
