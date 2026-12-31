import React, { useState } from 'react';
import { FaPlay } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

const focusOnMount = (element) => element?.focus();
const fill = 'h-full w-full object-cover';

/** Demo video that loads after a click, or a labelled illustration while there is no video. */
export default function ProjectMedia({ video, poster, illustration }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <div className="relative aspect-[2/1] bg-[#171310] min-[861px]:aspect-auto min-[861px]:min-h-[330px]">
            {/* Out of the flow, so the text beside it decides the height of the card */}
            <div className="absolute inset-0">
                {!video && (
                    <>
                        <img
                            src={illustration[lang]}
                            width="960"
                            height="480"
                            alt={t.illustrationAlt}
                            loading="lazy"
                            className={fill}
                        />
                        <span className="absolute right-2 top-2 rounded-md bg-latar px-2.5 py-0.5 text-base min-[861px]:right-3 min-[861px]:top-3">
                            {t.illustration}
                        </span>
                    </>
                )}

                {video && isPlaying && (
                    <video
                        ref={focusOnMount}
                        src={video}
                        poster={poster || undefined}
                        controls
                        autoPlay
                        muted
                        playsInline
                        className="h-full w-full object-contain"
                    />
                )}

                {video && !isPlaying && (
                    <>
                        {poster && (
                            <img src={poster} width="960" height="480" alt="" loading="lazy" className={fill} />
                        )}
                        <button
                            type="button"
                            onClick={() => setIsPlaying(true)}
                            className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3.5 whitespace-nowrap rounded-full bg-tinta py-[7px] pl-[7px] pr-5 text-left leading-tight text-latar hover:bg-[#e2e2e2]"
                        >
                            <span className="grid h-11 w-11 place-items-center rounded-full bg-latar text-tinta">
                                <FaPlay aria-hidden="true" />
                            </span>
                            <span>
                                <b className="block">{t.watchDemo}</b>
                                <span className="block text-base text-[#444] max-[860px]:hidden">{t.silentVideo}</span>
                            </span>
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
