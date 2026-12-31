import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

export default function About() {
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <section id="about" className="section">
            <div className="wrap">
                <h2 className="section-title">{t.aboutTitle}</h2>
                <div className="grid gap-10 min-[761px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                    <div className="space-y-3.5">
                        {t.about.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                    <dl className="card space-y-3 px-6 py-[1.375rem]">
                        <div>
                            <dt className="font-bold">{t.universityLabel}</dt>
                            <dd>{t.university}</dd>
                        </div>
                        <div>
                            <dt className="font-bold">{t.majorLabel}</dt>
                            <dd>{t.major}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}
