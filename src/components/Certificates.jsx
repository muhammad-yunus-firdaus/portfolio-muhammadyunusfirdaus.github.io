import React, { useState } from 'react';
import { certificates } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import Gallery from './Gallery';

const FIRST_COUNT = 6;

export default function Certificates() {
    const [showAll, setShowAll] = useState(false);
    const [opened, setOpened] = useState(null);
    const { lang } = useLanguage();
    const t = locales[lang];

    const visible = showAll ? certificates : certificates.slice(0, FIRST_COUNT);

    return (
        <section className="px-4 py-16 text-base text-tinta">
            <div className="mx-auto max-w-6xl">
                <h2 className="mb-8 text-3xl font-bold md:text-4xl">{t.certificatesTitle}</h2>

                <ul className="border-b border-tinta/20">
                    {visible.map((cert, i) => (
                        <li
                            key={cert.image}
                            className="border-t border-tinta/20 py-3 md:grid md:grid-cols-[minmax(0,1fr)_18rem_6rem] md:items-center md:gap-x-6"
                        >
                            <button
                                type="button"
                                // Mounted only after "show all" is pressed, so focus moves to the first new row
                                autoFocus={i === FIRST_COUNT}
                                onClick={(e) => {
                                    // Safari does not focus a clicked button, and the dialog returns focus to it
                                    e.currentTarget.focus();
                                    setOpened(cert);
                                }}
                                className="min-h-[2.75rem] text-left text-lg font-semibold leading-snug underline decoration-1 underline-offset-4 hover:decoration-[3px] active:text-tinta/80"
                            >
                                {cert.title}
                            </button>
                            <p className="text-tinta/80">
                                {cert.issuer}, {cert.year}
                            </p>
                            {cert.link && (
                                <a
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[2.75rem] min-w-[2.75rem] items-center underline decoration-1 underline-offset-4 hover:decoration-[3px] active:text-tinta/80 md:justify-end md:justify-self-end"
                                >
                                    {t.verifyCertificate}
                                    <span className="sr-only"> {cert.title}</span>
                                </a>
                            )}
                        </li>
                    ))}
                </ul>

                {!showAll && certificates.length > FIRST_COUNT && (
                    <button
                        type="button"
                        onClick={() => setShowAll(true)}
                        className="mt-6 min-h-[2.75rem] rounded border border-tinta px-4 font-semibold hover:bg-salah active:bg-tinta active:text-black"
                    >
                        {t.showAllCertificates(certificates.length)}
                    </button>
                )}
            </div>

            {opened && (
                <Gallery
                    title={opened.title}
                    sets={[{ images: [`${process.env.PUBLIC_URL}/certificates/${opened.image}`] }]}
                    onClose={() => setOpened(null)}
                />
            )}
        </section>
    );
}
