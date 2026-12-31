import React from 'react';
import { contacts } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

export default function Contact() {
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <section id="contact" className="section">
            <div className="wrap">
                <h2 className="section-title">{t.contactMe}</h2>
                <ul className="grid gap-4 min-[861px]:grid-cols-2">
                    {contacts.map(({ icon: Icon, label, value, href }) => (
                        <li key={label}>
                            <a href={href} className="card flex items-center gap-[1.125rem] p-5">
                                <Icon aria-hidden="true" className="shrink-0 text-[1.75rem]" />
                                <span className="min-w-0 [overflow-wrap:anywhere]">
                                    <b className="block">{label}</b>
                                    {value}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
