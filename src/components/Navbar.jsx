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

    // Rendered twice so the tab order matches both layouts: beside "Menu" on small
    // screens, after the links on large ones. Only one is displayed at a time.
    const languageButton = (
        <button
            type="button"
            lang={lang === 'id' ? 'en' : 'id'}
            onClick={toggleLang}
            className="min-h-[2.75rem] rounded border border-tinta px-4 font-semibold hover:bg-salah active:bg-tinta active:text-black"
        >
            {t.switchLanguage}
        </button>
    );

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-tinta/20 bg-latar pl-[calc(1rem+var(--safe-left))] pr-[calc(1rem+var(--safe-right))] pt-[var(--safe-top)] text-base text-tinta">
            <nav className="mx-auto flex h-[calc(4rem-1px)] max-w-6xl items-center justify-between">
                <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[2.75rem] items-center text-xl font-extrabold hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                    Yunus
                </a>

                <div className="flex gap-2 lg:hidden">
                    {languageButton}
                    <button
                        ref={menuButtonRef}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls="main-menu"
                        onClick={() => setIsOpen(!isOpen)}
                        className="min-h-[2.75rem] rounded border border-tinta px-4 font-semibold hover:bg-salah active:bg-tinta active:text-black"
                    >
                        Menu
                    </button>
                </div>

                <ul
                    id="main-menu"
                    className={`${isOpen ? 'block' : 'hidden'} menu-panel absolute inset-x-0 top-full border-b border-tinta/20 bg-latar lg:static lg:flex lg:items-center lg:gap-6 lg:border-0`}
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
                    <li className="hidden lg:block">{languageButton}</li>
                </ul>
            </nav>
        </header>
    );
}
