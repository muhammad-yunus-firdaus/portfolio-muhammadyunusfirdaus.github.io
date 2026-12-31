import React, { useState } from 'react';
import { certificates } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import Gallery from './Gallery';

const FIRST_COUNT = 8;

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

                <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 [@media(max-width:359.98px)]:grid-cols-1">
                    {visible.map((cert, i) => (
                        <li key={cert.image} className="flex flex-col rounded border border-tinta/20 hover:border-tinta/60">
                            <button
                                type="button"
                                // Mounted only after "show all" is pressed, so focus moves to the first new card
                                autoFocus={i === FIRST_COUNT}
                                onClick={(e) => {
                                    // Safari does not focus a clicked button, and the dialog returns focus to it
                                    e.currentTarget.focus();
                                    setOpened(cert);
                                }}
                                className="block w-full rounded-t-[3px]"
                            >
                                <img
                                    src={`${process.env.PUBLIC_URL}/thumbs/certificates/${cert.image}`}
                                    width="480"
                                    height="340"
                                    alt={t.openCertificate(cert.title)}
                                    loading="lazy"
                                    className="aspect-[480/340] h-auto w-full rounded-t-[3px] object-contain"
                                />
                            </button>

                            <div className="flex flex-1 flex-col border-t border-tinta/20 p-3 md:p-4">
                                <h3 className="break-words font-semibold leading-snug">{cert.title}</h3>
                                <p className="mt-2 text-tinta/80">{cert.issuer}</p>
                                <p className="text-tinta/80">{cert.year}</p>
                                {cert.link && (
                                    <a
                                        href={cert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-auto inline-flex min-h-[2.75rem] min-w-[2.75rem] items-center self-start underline decoration-1 underline-offset-4 hover:decoration-[3px] active:text-tinta/80"
                                    >
                                        {t.verifyCertificate}
                                        <span className="sr-only"> {cert.title}</span>
                                    </a>
                                )}
                            </div>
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
