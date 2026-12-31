import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

/**
 * Image gallery in a native dialog. The browser traps focus, closes on Escape,
 * and returns focus to the element that was focused before showModal().
 * `sets` is a list of { label, images }, and an image is { src, id, en } with its alt text
 * in both languages. The set buttons appear when there is more than one set.
 */
export default function Gallery({ title, note, sets, onClose }) {
    const dialogRef = useRef(null);
    const [activeSet, setActiveSet] = useState(0);
    const [index, setIndex] = useState(0);
    const { lang } = useLanguage();
    const t = locales[lang];
    const { images } = sets[activeSet];
    const image = images[index];
    const hasMany = images.length > 1;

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

    return (
        <dialog
            ref={dialogRef}
            aria-label={title}
            className="gallery"
            onClose={onClose}
            onKeyDown={handleKeyDown}
            // The content covers the whole dialog, so only a click on the backdrop targets the dialog itself
            onClick={(e) => e.target === dialogRef.current && close()}
        >
            <div className="p-4">
                {sets.length > 1 && (
                    <div className="mb-3.5 flex flex-wrap gap-2">
                        {sets.map((set, i) => (
                            <button
                                key={set.label}
                                type="button"
                                aria-pressed={i === activeSet}
                                onClick={() => {
                                    setActiveSet(i);
                                    setIndex(0);
                                }}
                                className="btn min-h-[2.75rem] px-4 aria-pressed:border-tinta aria-pressed:bg-tinta aria-pressed:text-latar"
                            >
                                {set.label}
                            </button>
                        ))}
                    </div>
                )}

                <img src={image.src} alt={image[lang]} className="gallery-image" />

                {/* Sticky, so Close stays visible when a short screen makes the dialog scroll.
                    On narrow screens only the buttons stick, and the text scrolls with the image. */}
                <div className="max-md:contents md:sticky md:bottom-0 md:mt-1.5 md:flex md:items-center md:justify-between md:gap-6 md:bg-kartu md:py-2">
                    <div className="min-w-0 max-md:mt-3.5">
                        <p aria-live="polite">
                            {image[lang]}
                            {hasMany && `, ${t.position(index + 1, images.length)}`}
                        </p>
                        {note && <p className="text-base text-redup">{note}</p>}
                    </div>
                    <div className="flex flex-wrap justify-end gap-2.5 max-md:sticky max-md:bottom-0 max-md:mt-1 max-md:bg-kartu max-md:py-2 md:shrink-0 md:flex-nowrap">
                        {hasMany && (
                            <>
                                <button type="button" onClick={() => move(-1)} className="btn">
                                    {t.previous}
                                </button>
                                <button type="button" onClick={() => move(1)} className="btn">
                                    {t.next}
                                </button>
                            </>
                        )}
                        <button type="button" onClick={close} className="btn btn-primary">
                            {t.close}
                        </button>
                    </div>
                </div>
            </div>
        </dialog>
    );
}
