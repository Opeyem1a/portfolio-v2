import type { CSSProperties, ReactNode } from 'react';
import { t } from '@/lib/t';

type Orientation = 'horizontal' | 'vertical';

/** Tick lengths in px: every 10, every 50, every 100. */
const TICKS = [
    { every: 10, size: 3 },
    { every: 50, size: 6 },
    { every: 100, size: 10 },
];

/** Draws the ticks as stacked repeating gradients, hanging from the ruler's edge. */
function tickStyle(orientation: Orientation): CSSProperties {
    const horizontal = orientation === 'horizontal';
    const direction = horizontal ? 'to right' : 'to bottom';
    return {
        backgroundImage: TICKS.map(
            ({ every }) =>
                `repeating-linear-gradient(${direction}, currentColor 0 1px, transparent 1px ${every}px)`
        ).join(', '),
        backgroundSize: TICKS.map(({ size }) =>
            horizontal ? `100% ${size}px` : `${size}px 100%`
        ).join(', '),
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'top left',
    };
}

/**
 * A design-tool style pixel ruler: ticks every 10px, labels every 100px.
 * Decorative only. `length` is how far the labels run; the ruler clips to
 * its box.
 */
function Ruler({
    orientation = 'horizontal',
    length,
    className = '',
    hoverNone = false,
    children,
}: {
    orientation?: Orientation;
    length: number;
    className?: string;
    /** Hide the cursor blob over the ruler, e.g. when it shows its own marker. */
    hoverNone?: boolean;
    children?: ReactNode;
}) {
    const horizontal = orientation === 'horizontal';
    const labels = Array.from(
        { length: Math.floor(length / 100) + 1 },
        (_, i) => i * 100
    );

    return (
        <div
            aria-hidden
            data-hover-none={hoverNone || undefined}
            className={t({
                layout: 'relative overflow-hidden select-none',
                size: horizontal ? 'h-4 border-t' : 'w-4 border-l',
                color: 'border-line text-line',
                custom: className,
            })}
            style={tickStyle(orientation)}
        >
            {labels.map((n) => (
                <span
                    key={n}
                    className="absolute font-mono text-2xs text-faint tabular-nums"
                    style={
                        horizontal
                            ? { left: n + 3, top: 3 }
                            : { top: n + 3, left: 4 }
                    }
                >
                    {n}
                </span>
            ))}
            {children}
        </div>
    );
}

export default Ruler;
