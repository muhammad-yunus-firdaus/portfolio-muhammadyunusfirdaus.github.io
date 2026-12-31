import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

const sections = ['about', 'projects', 'experience', 'skills', 'certificates'];

const link = 'flex min-h-[2.75rem] items-center underline-offset-[5px] hover:underline';
const button = 'btn min-h-[2.75rem] shrink-0 px-3.5';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const menuButtonRef = useRef(null);
    const { lang, toggleLang } = useLanguage();
    const t = locales[lang];

    useEffect(() => {
        if (!isOpen) return undefined;
        const handleKey = (e) => {
            if (e.key !== 'Escape') return;
            setIsOpen(false);
            menuButtonRef.current?.focus();
        };
        document.addEventListener('keydown', handleKey);
        return () => document.removeEventListener('keydown', handleKey);
    }, [isOpen]);

    const close = () => setIsOpen(false);

    return (
        <header className="sticky top-0 z-[9] border-b border-garis-gelap bg-latar pt-[var(--safe-top)]">
            <div className="wrap flex min-h-[4.125rem] items-center gap-2.5 min-[941px]:gap-[1.375rem]">
                <a href="#home" onClick={close} className={`${link} mr-auto text-xl font-extrabold`}>
                    Yunus
                </a>

                {/* The menu button comes right before its links, so Tab goes into the open menu */}
                <button
                    ref={menuButtonRef}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls="main-menu"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`${button} min-[941px]:hidden`}
                >
                    Menu
                </button>

                <nav
                    id="main-menu"
                    className={`${isOpen ? 'block' : 'hidden'} max-[940px]:menu-panel absolute inset-x-0 top-full border-b border-garis-gelap bg-latar min-[941px]:static min-[941px]:block min-[941px]:border-0`}
                >
                    <ul className="wrap py-2 min-[941px]:flex min-[941px]:gap-[1.375rem] min-[941px]:p-0">
                        {sections.map((id) => (
                            <li key={id}>
                                <a href={`#${id}`} onClick={close} className={link}>
                                    {t.nav[id]}
                                </a>
                            </li>
                        ))}
                        {/* Below 400px the contact button does not fit in the bar */}
                        <li className="min-[400px]:hidden">
                            <a href="#contact" onClick={close} className={link}>
                                {t.contactMe}
                            </a>
                        </li>
                    </ul>
                </nav>

                <a href="#contact" onClick={close} className={`${button} btn-primary max-[399px]:hidden`}>
                    {t.contactMe}
                </a>
                <button
                    type="button"
                    lang={lang === 'id' ? 'en' : 'id'}
                    aria-label={t.switchLanguage}
                    onClick={toggleLang}
                    className={button}
                >
                    {t.otherLanguage}
                </button>
            </div>
        </header>
    );
}
