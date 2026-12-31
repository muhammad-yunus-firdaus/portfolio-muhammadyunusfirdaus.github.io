import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

const button =
    'min-h-[2.75rem] shrink-0 rounded border border-tinta px-4 font-semibold hover:bg-salah active:bg-tinta active:text-black';

/**
 * Image gallery in a native dialog. The browser traps focus, closes on Escape,
 * and returns focus to the element that was focused before showModal().
 * `sets` is a list of { label, images }. The set buttons appear when there is more than one.
 */
export default function Gallery({ title, sets, onClose }) {
    const dialogRef = useRef(null);
    const [activeSet, setActiveSet] = useState(0);
    const [index, setIndex] = useState(0);
    const { lang } = useLanguage();
    const t = locales[lang].gallery;
    const { label, images } = sets[activeSet];

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog.open) dialog.showModal();
    }, []);

    const close = () => dialogRef.current.close();
    const move = (step) => setIndex((i) => (i + step + images.length) % images.length);

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
    };

    const name = label ? `${title}, ${label}` : title;

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="gallery-title"
            className="gallery"
            onClose={onClose}
            onKeyDown={handleKeyDown}
            onClick={(e) => {
                // Everything except the image, the title, and the buttons counts as outside
                if (!e.target.closest('img, h2, p, button')) close();
            }}
        >
            <div className="flex shrink-0 items-start justify-between gap-4">
                <h2 id="gallery-title" className="min-w-0 self-center break-words text-lg font-semibold leading-snug">
                    {title}
                </h2>
                <button type="button" onClick={close} className={button}>
                    {t.close}
                </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-1 -mx-1">
                {sets.length > 1 && (
                    <div className="flex shrink-0 flex-wrap gap-2">
                        {sets.map((set, i) => (
                            <button
                                key={set.label}
                                type="button"
                                aria-pressed={i === activeSet}
                                onClick={() => {
                                    setActiveSet(i);
                                    setIndex(0);
                                }}
                                className={`${button} aria-pressed:bg-tinta aria-pressed:text-black`}
                            >
                                {set.label}
                            </button>
                        ))}
                    </div>
                )}

                <div className="relative min-h-[10rem] flex-1">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <img
                            key={images[index]}
                            src={images[index]}
                            alt={images.length > 1 ? t.imageAlt(name, index + 1) : name}
                            className="max-h-full max-w-full"
                        />
                    </div>
                </div>

                {images.length > 1 && (
                    <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-2">
                        <button type="button" onClick={() => move(-1)} className={button}>
                            {t.previous}
                        </button>
                        <p aria-live="polite" className="tabular-nums">
                            {t.position(index + 1, images.length)}
                        </p>
                        <button type="button" onClick={() => move(1)} className={button}>
                            {t.next}
                        </button>
                    </div>
                )}
            </div>
        </dialog>
    );
}
