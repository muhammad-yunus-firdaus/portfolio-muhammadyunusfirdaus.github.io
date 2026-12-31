import React, { useState } from 'react';
import { projects, socialLinks } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import Gallery from './Gallery';

const textLink =
    'inline-flex min-h-[2.75rem] items-center underline decoration-1 underline-offset-4 hover:decoration-[3px] active:text-tinta/80';

function Project({ project, onOpenGallery }) {
    const { lang } = useLanguage();
    const t = locales[lang];
    const text = project[lang];
    const imageCount = project.gallery.reduce((sum, set) => sum + set.images.length, 0);

    return (
        <article className="grid gap-x-12 gap-y-5 border-t border-tinta/20 py-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_1fr] xl:grid-cols-[minmax(0,1fr)_32rem]">
            <div>
                <h3 className="text-2xl font-bold leading-snug">{text.title}</h3>
                <p className="mt-1 text-tinta/80">
                    {project.year}, {text.type}
                </p>
            </div>

            {project.image && (
                <button
                    type="button"
                    onClick={(e) => {
                        // Safari does not focus a clicked button, and the dialog returns focus to it
                        e.currentTarget.focus();
                        onOpenGallery();
                    }}
                    className="group block w-full text-left lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
                >
                    <img
                        src={project.image.src}
                        width={project.image.width}
                        height={project.image.height}
                        alt={text.title}
                        loading="lazy"
                        className="h-auto w-full rounded border border-tinta/20"
                    />
                    <span className={`${textLink} group-hover:decoration-[3px]`}>{t.viewImages(imageCount)}</span>
                </button>
            )}

            <div className="max-w-[38rem] lg:col-start-1">
                <dl className="space-y-4 text-lg leading-7">
                    {['problem', 'work', 'result'].map((key) => (
                        <div key={key}>
                            <dt className="text-base font-bold">{t.projectLabels[key]}</dt>
                            <dd>{text[key]}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-4 text-tinta/80">
                    {t.projectLabels.technologies}: {project.technologies.join(', ')}
                </p>
                {(project.githubLink || project.demoLink) && (
                    <p className="mt-2 flex flex-wrap gap-x-6">
                        {project.githubLink && (
                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={textLink}>
                                {t.projectCode}
                                <span className="sr-only">: {text.title}</span>
                            </a>
                        )}
                        {project.demoLink && (
                            <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className={textLink}>
                                {t.projectDemo}
                                <span className="sr-only">: {text.title}</span>
                            </a>
                        )}
                    </p>
                )}
            </div>
        </article>
    );
}

export default function Projects() {
    const [opened, setOpened] = useState(null);
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <section className="px-4 py-16 text-base text-tinta">
            <div className="mx-auto max-w-6xl">
                <h2 className="mb-8 text-3xl font-bold md:text-4xl">{t.projectsTitle}</h2>

                {projects.map((project) => (
                    <Project key={project.id.title} project={project} onOpenGallery={() => setOpened(project)} />
                ))}

                <p className="border-t border-tinta/20 pt-6">
                    <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className={textLink}>
                        {t.viewMore}
                    </a>
                </p>
            </div>

            {opened && (
                <Gallery title={opened[lang].title} sets={opened.gallery} onClose={() => setOpened(null)} />
            )}
        </section>
    );
}
