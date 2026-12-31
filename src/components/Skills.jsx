import React from 'react';
import { skills } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

export default function Skills() {
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <section id="skills" className="section">
            <div className="wrap">
                <h2 className="section-title">{t.skillsTitle}</h2>
                <ul className="grid grid-cols-2 gap-3.5 min-[861px]:grid-cols-5">
                    {skills.map(({ icon: Icon, color, id, en }) => (
                        <li key={id} className="card px-3 py-[1.375rem] text-center">
                            <Icon aria-hidden="true" className="mx-auto mb-3 text-4xl" style={{ color }} />
                            {lang === 'id' ? id : en}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
