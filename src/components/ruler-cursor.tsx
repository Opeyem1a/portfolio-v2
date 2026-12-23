'use client';

import { useEffect, useRef } from 'react';

/**
 * Crosshair guides that follow the pointer across the canvas they sit in,
 * with x and y readouts on the rulers. Only on devices with a fine,
 * hovering pointer. Moves by translate and writes readouts directly, so
 * React doesn't re-render per frame.
 */
function RulerCursor() {
    const ref = useRef<HTMLDivElement>(null);
    const xGuide = useRef<HTMLDivElement>(null);
    const yGuide = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = ref.current;
        const canvas = root?.parentElement;
        const x = xGuide.current;
        const y = yGuide.current;
        if (!root || !canvas || !x || !y) return;
        if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        let frame = 0;
        const onMove = (event: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = canvas.getBoundingClientRect();
                const left = event.clientX - rect.left;
                const top = event.clientY - rect.top;
                const inside =
                    left >= 0 &&
                    left <= rect.width &&
                    top >= 0 &&
                    top <= rect.height;
                root.style.opacity = inside ? '1' : '0';
                if (!inside) return;
                x.style.translate = `${left}px 0`;
                y.style.translate = `0 ${top}px`;
                x.lastElementChild!.textContent = String(Math.round(left));
                y.lastElementChild!.textContent = String(Math.round(top));
            });
        };

        window.addEventListener('pointermove', onMove);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
        };
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 motion-safe:transition-opacity motion-safe:duration-160"
        >
            <div ref={xGuide} className="absolute inset-y-0 left-0">
                <div className="absolute inset-y-0 left-0 border-l border-dashed border-link/60" />
                <span className="absolute top-px left-1 bg-bg px-0.5 font-mono text-2xs text-link tabular-nums" />
            </div>
            <div ref={yGuide} className="absolute inset-x-0 top-0">
                <div className="absolute inset-x-0 top-0 border-t border-dashed border-link/60" />
                <span className="absolute top-1 left-px rotate-180 bg-bg py-0.5 font-mono text-2xs text-link tabular-nums [writing-mode:vertical-lr]" />
            </div>
        </div>
    );
}

export default RulerCursor;
