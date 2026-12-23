'use client';

import { useEffect, useRef } from 'react';

/**
 * Marks the pointer's x position on the ruler it sits in, with a readout.
 * Only on devices with a fine, hovering pointer. Moves by translate and
 * writes the readout directly, so React doesn't re-render per frame.
 */
function RulerCursor() {
    const ref = useRef<HTMLDivElement>(null);
    const readout = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const marker = ref.current;
        const ruler = marker?.parentElement;
        if (!marker || !ruler) return;
        if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        let frame = 0;
        const onMove = (event: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = ruler.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const inside = x >= 0 && x <= rect.width;
                marker.style.opacity = inside ? '1' : '0';
                if (!inside) return;
                marker.style.translate = `${x}px 0`;
                if (readout.current) {
                    readout.current.textContent = `x ${Math.round(x)}`;
                }
            });
        };
        const onLeave = () => {
            marker.style.opacity = '0';
        };

        window.addEventListener('pointermove', onMove);
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener(
                'pointerleave',
                onLeave
            );
        };
    }, []);

    return (
        <div
            ref={ref}
            className="absolute inset-y-0 left-0 opacity-0 motion-safe:transition-opacity motion-safe:duration-160"
        >
            <div className="absolute inset-y-0 left-0 w-px bg-link" />
            <span
                ref={readout}
                className="absolute top-0.75 left-1 bg-bg pr-1 pl-0.5 font-mono text-2xs text-link tabular-nums"
            />
        </div>
    );
}

export default RulerCursor;
