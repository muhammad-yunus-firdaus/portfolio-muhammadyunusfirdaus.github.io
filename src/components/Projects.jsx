import React, { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { featuredProject, projects } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';
import Gallery from './Gallery';
import ProjectMedia from './ProjectMedia';

function FeaturedProject() {
    const { lang } = useLanguage();
    const t = locales[lang];
    const { year, technologies, video, poster, illustration } = featuredProject;
    const text = featuredProject[lang];

    return (
        <article className="card overflow-hidden min-[861px]:grid min-[861px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <ProjectMedia video={video} poster={poster} illustration={illustration} />
            <div className="grid content-center gap-[1.125rem] p-[clamp(1.25rem,3vw,2.125rem)]">
                <div className="space-y-2">
                    <h3 className="text-[clamp(1.375rem,2.6vw,1.875rem)] font-bold leading-[1.3]">{text.title}</h3>
                    <p className="text-redup">{year}</p>
                    <p>{text.description}</p>
                </div>
                <p>
                    <b className="block">{t.technologies}</b>
                    {technologies}
                </p>
            </div>
        </article>
    );
}

function ProjectCard({ project, onOpenGallery }) {
    const { lang } = useLanguage();
    const t = locales[lang];
    const text = project[lang];

    const openGallery = (e) => {
        // Safari does not focus a clicked button, and the dialog returns focus to it
        e.currentTarget.focus();
        onOpenGallery();
    };

    return (
        <article className="card flex flex-col">
            <button
                type="button"
                aria-label={`${t.viewImages}: ${text.title}`}
                onClick={openGallery}
                className="block aspect-video w-full rounded-t-[11px] bg-tinta"
            >
                <img
                    src={project.thumb}
                    width="720"
                    height="405"
                    alt=""
                    loading="lazy"
                    className={`h-full w-full rounded-t-[11px] ${project.isChart ? 'object-contain' : 'object-cover object-top'}`}
                />
            </button>
            <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                    <h3 className="text-xl font-bold leading-[1.3]">{text.title}</h3>
                    <p className="text-redup">{project.year}</p>
                </div>
                <p>{text.description}</p>
                <p className="text-redup">{project.technologies}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-1.5">
                    <button type="button" onClick={openGallery} className="btn min-h-[2.75rem] px-4">
                        Preview
                        <span className="sr-only">: {text.title}</span>
                    </button>
                    {project.repo && (
                        <a
                            href={project.repo}
                            aria-label={`${t.code}: ${text.title}`}
                            title="GitHub"
                            className="btn min-h-[2.75rem] min-w-[2.75rem] px-2.5"
                        >
                            <FaGithub aria-hidden="true" className="h-6 w-6" />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    const [opened, setOpened] = useState(null);
    const { lang } = useLanguage();
    const t = locales[lang];

    return (
        <section id="projects" className="section">
            <div className="wrap">
                <h2 className="section-title">{t.projectsTitle}</h2>
                <FeaturedProject />
                <div className="mt-5 grid gap-5 min-[861px]:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard key={project.thumb} project={project} onOpenGallery={() => setOpened(project)} />
                    ))}
                </div>
            </div>

            {opened && (
                <Gallery
                    title={opened[lang].title}
                    sets={opened.gallery}
                    onClose={() => setOpened(null)}
                />
            )}
        </section>
    );
}
