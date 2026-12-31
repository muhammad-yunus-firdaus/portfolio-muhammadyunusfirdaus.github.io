import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

const sections = ['about', 'experience', 'skills', 'certificates', 'projects', 'contact'];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(null);
    const menuButtonRef = useRef(null);
    const { lang, toggleLang } = useLanguage();
    const t = locales[lang];

    /* ─── Scroll spy: the last section whose top passed 35% of the viewport ─── */
    useEffect(() => {
        let throttleTimeout = null;
        const updateActive = () => {
            throttleTimeout = null;
            const trigger = window.innerHeight * 0.35;
            const passed = sections.filter((id) => {
                const el = document.getElementById(id);
                return el && el.getBoundingClientRect().top <= trigger;
            });
            // On tall screens the last section can never reach the trigger line
            const atPageEnd =
                window.scrollY > 0 &&
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            setActiveSection(atPageEnd ? sections[sections.length - 1] : passed[passed.length - 1] ?? null);
        };
        const handleScroll = () => {
            if (!throttleTimeout) throttleTimeout = setTimeout(updateActive, 100);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        updateActive();
        return () => {
            window.removeEventListener('scroll', handleScroll);
            clearTimeout(throttleTimeout);
        };
    }, []);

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

    return (
        <header className="fixed top-0 z-50 w-full border-b border-tinta/20 bg-latar px-4 text-base text-tinta">
            <nav className="mx-auto flex h-[calc(4rem-1px)] max-w-6xl items-center justify-between">
                <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[2.75rem] items-center text-xl font-extrabold hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                    Yunus
                </a>

                <button
                    ref={menuButtonRef}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls="main-menu"
                    onClick={() => setIsOpen(!isOpen)}
                    className="min-h-[2.75rem] rounded border border-tinta px-4 font-semibold hover:bg-salah active:bg-tinta active:text-black lg:hidden"
                >
                    Menu
                </button>

                <ul
                    id="main-menu"
                    className={`${isOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-tinta/20 bg-latar px-4 py-2 lg:static lg:flex lg:max-h-none lg:items-center lg:gap-6 lg:overflow-visible lg:border-0 lg:p-0`}
                >
                    {sections.map((id) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={activeSection === id ? 'true' : undefined}
                                onClick={() => setIsOpen(false)}
                                className="nav-link"
                            >
                                {t.navLabels[id]}
                            </a>
                        </li>
                    ))}
                    <li>
                        <button
                            type="button"
                            lang={lang === 'id' ? 'en' : 'id'}
                            onClick={toggleLang}
                            className="my-2 min-h-[2.75rem] rounded border border-tinta px-4 font-semibold hover:bg-salah active:bg-tinta active:text-black lg:my-0"
                        >
                            {t.switchLanguage}
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
