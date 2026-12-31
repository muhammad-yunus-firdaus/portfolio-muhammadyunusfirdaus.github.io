import React, { useEffect, useRef } from 'react';
import allowsMouseMotion from '../mouseMotion';

/** One soft light that follows the cursor. It only moves with transform, so it stays cheap. */
function Light() {
    const ref = useRef(null);

    useEffect(() => {
        const root = document.documentElement;
        const { style } = ref.current;
        let frame = 0;
        let x = 0;
        let y = 0;
        const handleMove = (e) => {
            x = e.clientX;
            y = e.clientY;
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                style.opacity = 1;
                style.transform = `translate3d(${x}px, ${y}px, 0)`;
            });
        };
        const handleLeave = () => {
            style.opacity = 0;
        };
        window.addEventListener('pointermove', handleMove, { passive: true });
        root.addEventListener('pointerleave', handleLeave);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', handleMove);
            root.removeEventListener('pointerleave', handleLeave);
        };
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className="pointer-events-none fixed -left-[350px] -top-[350px] z-[5] h-[700px] w-[700px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.13),rgba(255,255,255,0.05)_45%,transparent)] opacity-0 transition-opacity duration-[400ms] will-change-transform"
        />
    );
}

export default function CursorLight() {
    return allowsMouseMotion() ? <Light /> : null;
}
