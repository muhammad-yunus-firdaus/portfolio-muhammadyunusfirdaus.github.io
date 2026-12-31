import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import ConfusionMatrix from './ConfusionMatrix';

const textLink =
    'inline-flex min-h-[2.75rem] items-center underline decoration-1 underline-offset-4 hover:decoration-[3px] active:text-tinta/80';

export default function Hero() {
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <section id="home" className="bg-latar px-4 pt-[calc(4rem+var(--safe-top))] text-tinta">
            <div className="mx-auto grid max-w-6xl gap-10 py-8 md:grid-cols-[minmax(0,1fr)_21rem] md:items-center md:py-16 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-16 lg:py-20 xl:grid-cols-[minmax(0,1fr)_34rem] short:items-start short:py-6">
                <div>
                    <h1 className="text-4xl font-extrabold leading-[1.1] md:text-[2.5rem] lg:text-5xl xl:text-6xl xl:leading-[1.05]">
                        {'Muhammad Yunus\u00a0Firdaus'}
                    </h1>
                    <p className="mt-5 max-w-[34rem] text-lg leading-7 lg:mt-6 lg:text-xl lg:leading-8">
                        {t.heroIntro}
                    </p>
                    <p className="mt-3 text-lg leading-7 lg:text-xl lg:leading-8">{t.heroLookingFor}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-base lg:mt-8 lg:text-lg">
                        <a
                            href="#projects"
                            className="inline-flex min-h-[3rem] items-center rounded bg-tinta px-5 font-semibold text-black hover:bg-tinta/80 active:underline"
                        >
                            {t.heroViewProjects}
                        </a>
                        {personalInfo.cvUrl && (
                            <a href={personalInfo.cvUrl} download className={textLink}>
                                {t.heroDownloadCv}
                            </a>
                        )}
                        <a href={`mailto:${personalInfo.email}`} className={textLink}>
                            {t.heroSendEmail}
                        </a>
                    </div>
                </div>

                <ConfusionMatrix />
            </div>
        </section>
    );
}
