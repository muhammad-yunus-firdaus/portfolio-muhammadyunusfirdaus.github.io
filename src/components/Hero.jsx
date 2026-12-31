import React, { useRef } from 'react';
import { githubUrl, profilePhoto } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import allowsMouseMotion from '../mouseMotion';

const MAX_TILT = 14; // degrees, from edge to edge

export default function Hero() {
    const photoRef = useRef(null);
    const { lang } = useLanguage();
    const t = locales[lang];

    const tilt = (e) => {
        if (e.pointerType !== 'mouse' || !allowsMouseMotion()) return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        photoRef.current.style.transform = `rotateX(${y * -MAX_TILT}deg) rotateY(${x * MAX_TILT}deg)`;
    };

    const straighten = () => {
        photoRef.current.style.transform = '';
    };

    return (
        <section
            id="home"
            className="wrap grid items-center gap-[clamp(1.75rem,6vw,5.625rem)] py-[clamp(2rem,5vw,4rem)] min-[761px]:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"
        >
            <div className="max-[760px]:text-center">
                <h1 className="text-[clamp(2.375rem,5.8vw,4.375rem)] font-extrabold leading-[1.04] tracking-[-0.015em]">
                    <span className="mb-[0.3em] block text-[0.5em] font-semibold tracking-normal">{t.greeting}</span>{' '}
                    {'Muhammad Yunus\u00a0Firdaus'}
                </h1>
                <p className="mt-3.5 text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-normal text-redup">{t.student}</p>
                <p className="mt-5 max-w-[32em] max-[760px]:mx-auto text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-normal">{t.intro}</p>
                <div className="mt-7 flex flex-wrap gap-3 max-[760px]:justify-center">
                    <a className="btn btn-primary" href="#projects">
                        {t.viewProjects}
                    </a>
                    <a className="btn" href={githubUrl}>
                        GitHub
                    </a>
                </div>
            </div>

            <div
                className="w-full max-w-[280px] [perspective:900px] max-[760px]:order-first max-[760px]:mx-auto max-[760px]:max-w-[224px] min-[761px]:justify-self-end"
                onPointerMove={tilt}
                onPointerLeave={straighten}
            >
                <img
                    ref={photoRef}
                    src={profilePhoto}
                    width="420"
                    height="560"
                    alt={t.photoAlt}
                    fetchPriority="high"
                    className="h-auto w-full rounded-[14px] transition-transform duration-200 ease-out"
                />
            </div>
        </section>
    );
}
