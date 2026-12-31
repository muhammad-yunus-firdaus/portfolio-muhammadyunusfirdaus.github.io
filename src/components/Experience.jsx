import React, { useState } from 'react';
import { orgExperience, workExperience } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import Gallery from './Gallery';

function Timeline({ title, items, onOpenPhotos }) {
    const { lang } = useLanguage();

    return (
        <div>
            <h3 className="mb-[1.125rem] text-xl font-bold leading-[1.3]">{title}</h3>
            <ul className="grid gap-[1.625rem] border-l border-[#444] pl-6">
                {items.map((item) => (
                    <li
                        key={item.id.title}
                        className="relative before:absolute before:-left-[30px] before:top-[9px] before:h-[11px] before:w-[11px] before:rounded-full before:border-2 before:border-tinta before:bg-latar before:content-['']"
                    >
                        <h4 className="text-[1.1875rem] font-bold leading-[1.35]">{item[lang].title}</h4>
                        <p className="text-redup">{item[lang].detail}</p>
                        <p>{item[lang].description}</p>
                        {item.photos && (
                            <div className="mt-3 flex flex-wrap gap-2.5">
                                {item.photos.map((photos) => (
                                    <button
                                        key={photos.id}
                                        type="button"
                                        onClick={(e) => {
                                            // Safari does not focus a clicked button, and the dialog returns focus to it
                                            e.currentTarget.focus();
                                            onOpenPhotos(photos);
                                        }}
                                        className="btn min-h-[2.75rem] px-4"
                                    >
                                        {photos[lang]}
                                    </button>
                                ))}
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Experience() {
    const [opened, setOpened] = useState(null);
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <section id="experience" className="section">
            <div className="wrap">
                <h2 className="section-title">{t.experienceTitle}</h2>
                <div className="grid gap-x-12 gap-y-6 min-[861px]:grid-cols-2">
                    <Timeline title={t.workTitle} items={workExperience} onOpenPhotos={setOpened} />
                    <Timeline title={t.orgTitle} items={orgExperience} />
                </div>
            </div>

            {opened && (
                <Gallery
                    title={opened[lang]}
                    sets={[{ images: opened.images.map((src) => ({ src, id: opened.id, en: opened.en })) }]}
                    onClose={() => setOpened(null)}
                />
            )}
        </section>
    );
}
