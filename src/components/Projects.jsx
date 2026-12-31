import React, { useState } from 'react';
import { projects, socialLinks } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import Gallery from './Gallery';

const textLink =
    'inline-flex min-h-[2.75rem] items-center underline decoration-1 underline-offset-4 hover:decoration-[3px] active:text-tinta/80';

function ProjectCard({ project, onOpenGallery }) {
    const { lang } = useLanguage();
    const t = locales[lang];
    const text = project[lang];
    const imageCount = project.gallery.reduce((sum, set) => sum + set.images.length, 0);

    return (
        <article className="rounded border border-tinta/20 hover:border-tinta/60">
            {project.thumb && (
                <button
                    type="button"
                    onClick={(e) => {
                        // Safari does not focus a clicked button, and the dialog returns focus to it
                        e.currentTarget.focus();
                        onOpenGallery();
                    }}
                    className="block w-full rounded-t-[3px]"
                >
                    <img
                        src={project.thumb}
                        width="720"
                        height="405"
                        alt={t.viewImages(imageCount, text.title)}
                        loading="lazy"
                        className="aspect-video h-auto w-full rounded-t-[3px] bg-tinta object-contain"
                    />
                </button>
            )}

            <div className="p-4 md:p-5">
                <h3 className="text-xl font-bold leading-snug">{text.title}</h3>
                <p className="mt-1 text-tinta/80">
                    {project.year}, {text.type}
                </p>
                <p className="mt-3">{text.result}</p>
                <p className="mt-3 text-tinta/80">
                    {t.projectLabels.technologies}: {project.technologies.join(', ')}
                </p>

                {(project.githubLink || project.demoLink) && (
                    <p className="mt-1 flex flex-wrap gap-x-6">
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

                <details className="mt-1">
                    <summary className="cursor-pointer py-2.5 font-semibold hover:underline hover:underline-offset-4">
                        Detail
                        <span className="sr-only">: {text.title}</span>
                    </summary>
                    <dl className="space-y-3 py-1">
                        {['problem', 'work'].map((key) => (
                            <div key={key}>
                                <dt className="font-bold">{t.projectLabels[key]}</dt>
                                <dd>{text[key]}</dd>
                            </div>
                        ))}
                    </dl>
                </details>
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

                {/* items-start: opening one card's details does not stretch the card beside it */}
                <div className="grid items-start gap-4 md:grid-cols-2 md:gap-6">
                    {projects.map((project) => (
                        <ProjectCard key={project.id.title} project={project} onOpenGallery={() => setOpened(project)} />
                    ))}
                </div>

                <p className="mt-6">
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
