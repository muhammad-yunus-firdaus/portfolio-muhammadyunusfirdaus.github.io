import React, { useState } from 'react';
import { certificates } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import Gallery from './Gallery';

const FIRST_COUNT = 8;

export default function Certificates() {
    const [filter, setFilter] = useState('all');
    const [showAll, setShowAll] = useState(false);
    const [opened, setOpened] = useState(null);
    const { lang } = useLanguage();
    const t = locales[lang];

    const matching = certificates.filter(({ category }) => filter === 'all' || category === filter);
    const visible = showAll ? matching : matching.slice(0, FIRST_COUNT);

    return (
        <section id="certificates" className="section">
            <div className="wrap">
                <h2 className="section-title">{t.certificatesTitle}</h2>

                <div className="mb-[1.375rem] flex flex-wrap gap-2">
                    {Object.entries(t.certificateFilters).map(([key, label]) => (
                        <button
                            key={key}
                            type="button"
                            aria-pressed={key === filter}
                            onClick={() => {
                                setFilter(key);
                                setShowAll(false);
                            }}
                            className="min-h-[2.75rem] rounded-lg border border-garis-sedang px-4 hover:border-tinta aria-pressed:bg-tinta aria-pressed:font-bold aria-pressed:text-latar"
                        >
                            {label}
                        </button>
                    ))}
                </div>

                <ul className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1 min-[861px]:grid-cols-4 min-[861px]:gap-[1.125rem]">
                    {visible.map((cert, i) => (
                        <li key={cert.image} className="card">
                            <button
                                type="button"
                                aria-label={`${t.viewCertificate} ${cert.title}`}
                                // Mounted only after "show all" is pressed, so focus moves to the first new card
                                autoFocus={i === FIRST_COUNT}
                                onClick={(e) => {
                                    // Safari does not focus a clicked button, and the dialog returns focus to it
                                    e.currentTarget.focus();
                                    setOpened(cert);
                                }}
                                className="block aspect-[3/2] w-full rounded-t-[11px] bg-[#161616]"
                            >
                                <img
                                    src={`${process.env.PUBLIC_URL}/thumbs/certificates/${cert.image}`}
                                    width="480"
                                    height="320"
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full rounded-t-[11px] object-contain"
                                />
                            </button>
                            <div className="px-4 pb-4 pt-3.5">
                                <h3 className="break-words text-[1.0625rem] font-bold leading-[1.3]">{cert.title}</h3>
                                <p className="text-base leading-[1.6] text-redup">
                                    {cert.issuer}, {cert.year}
                                </p>
                                {cert.link && (
                                    <a
                                        href={cert.link}
                                        className="inline-flex min-h-[2.75rem] items-center underline underline-offset-[5px]"
                                    >
                                        {t.verifyCertificate}
                                        <span className="sr-only">: {cert.title}</span>
                                    </a>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>

                {matching.length > FIRST_COUNT && (
                    <button type="button" onClick={() => setShowAll(!showAll)} className="btn mt-[1.375rem]">
                        {showAll ? t.showFewer : t.showAll(matching.length)}
                    </button>
                )}
            </div>

            {opened && (
                <Gallery
                    title={opened.title}
                    sets={[
                        {
                            images: [
                                {
                                    src: `${process.env.PUBLIC_URL}/certificates/${opened.image}`,
                                    id: opened.title,
                                    en: opened.title,
                                },
                            ],
                        },
                    ]}
                    onClose={() => setOpened(null)}
                />
            )}
        </section>
    );
}
