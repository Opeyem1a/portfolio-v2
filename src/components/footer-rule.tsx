'use client';

import Ruler from '@/components/ruler';
import RulerCursor from '@/components/ruler-cursor';
import { useRulerVariant } from '@/components/ruler-prototype';

/** The footer's top edge: a pixel ruler, or a plain line. */
function FooterRule() {
    const variant = useRulerVariant();

    if (variant === 'off' || variant === 'edges') {
        return <div className="h-4 border-t border-line" />;
    }

    return (
        <Ruler length={600} hoverNone={variant === 'cursor'}>
            {variant === 'cursor' && <RulerCursor />}
        </Ruler>
    );
}

export default FooterRule;
