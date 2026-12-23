import type { CSSProperties } from 'react';
import { t } from '@/lib/t';

type Orientation = 'horizontal' | 'vertical';

/** Tick lengths in px: every 10, every 50, every 100. */
const TICKS = [
    { every: 10, size: 4 },
    { every: 50, size: 7 },
    { every: 100, size: 16 },
];

/** Draws the ticks as stacked repeating gradients, rising from the ruler's inner edge. */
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
        backgroundPosition: horizontal ? 'bottom left' : 'top right',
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
}: {
    orientation?: Orientation;
    length: number;
    className?: string;
}) {
    const horizontal = orientation === 'horizontal';
    const labels = Array.from(
        { length: Math.floor(length / 100) },
        (_, i) => (i + 1) * 100
    );

    return (
        <div
            aria-hidden
            className={t({
                layout: 'overflow-hidden select-none',
                size: horizontal ? 'h-4 border-b' : 'w-4 border-r',
                color: 'border-faint/50 bg-bg text-faint/60',
                custom: className,
            })}
            style={tickStyle(orientation)}
        >
            {labels.map((n) => (
                <span
                    key={n}
                    className={t({
                        layout: 'absolute',
                        font: 'font-mono text-2xs text-faint tabular-nums',
                        rotate: horizontal ? '' : 'origin-top-left -rotate-90',
                    })}
                    style={
                        horizontal
                            ? { left: n + 3, top: 1 }
                            : { top: n - 3, left: 1 }
                    }
                >
                    {n}
                </span>
            ))}
        </div>
    );
}

export default Ruler;
